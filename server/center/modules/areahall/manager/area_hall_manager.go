package manager

import (
	"fmt"
	"log/slog"
	"sort"
	"strings"

	"google.golang.org/protobuf/proto"

	"simplegoactor/server/center/modules/areahall/actor"
	"simplegoactor/server/center/modules/areahall/model"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/etcd"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	commonutil "simplegoactor/server/common/util"
)

/*
Center 7 档区域大厅、金币自动匹配与自定房目录管理器（在唯一 AreaHallActor 内串行执行，零锁）
*/
type AreaHallManager struct {
}

/*
功能: ensureLoaded 首次访问时加载 Luban 7 档区域大厅配置并从 db_room 恢复尚未销毁的活跃房间路由
*/
func (areaHallManager *AreaHallManager) ensureLoaded(areaActor *actor.AreaHallActor) {
	if areaActor.State.AreaMap == nil {
		areaActor.State.AreaMap = make(map[int32]*model.AreaHallEntry)
	}
	if areaActor.State.Player2AreaMap == nil {
		areaActor.State.Player2AreaMap = make(map[int64]int32)
	}
	if areaActor.State.RoomID2RouteMap == nil {
		areaActor.State.RoomID2RouteMap = make(map[string]*model.RoomRouteEntry)
	}
	if areaActor.State.Node2RoomCount == nil {
		areaActor.State.Node2RoomCount = make(map[int32]int32)
	}
	if areaActor.State.Loaded {
		return
	}
	areaActor.State.Loaded = true

	// 1. 初始化 Luban 7 档区域大厅
	for _, cfg := range config.Tables().TbAreaHallConfig.GetDataList() {
		areaActor.State.AreaMap[cfg.AreaId] = &model.AreaHallEntry{
			AreaID:    cfg.AreaId,
			AreaType:  int32(cfg.AreaType),
			Name:      cfg.Name,
			BaseMoney: cfg.BaseMoney,
			Capacity:  cfg.Capacity,
			Members:   make(map[int64]*model.MatchQueueMember),
		}
	}

	// 2. 从 MongoDB db_room 恢复未销毁的活跃房间路由
	if mongo.Db.DbRoom == nil {
		return
	}
	docs, err := mongo.Db.DbRoom.FindMany(mongo.All[db.DbRoom](), mongo.Sort[db.DbRoom]{}, 10000)
	if err != nil {
		return
	}
	for _, doc := range docs {
		if doc.RoomID == "" {
			continue
		}
		var playerCount int32
		ownerName := ""
		var ownerSex int32
		ownerAvatar := ""
		for _, seat := range doc.Seats {
			if seat.PlayerID > 0 {
				playerCount++
				if seat.PlayerID == doc.Conf.OwnerID {
					ownerName = seat.Nickname
					ownerSex = seat.Sex
					ownerAvatar = seat.HeadImgURL
				}
			}
		}
		entry := &model.RoomRouteEntry{
			RoomID:      doc.RoomID,
			RoomUUID:    doc.RoomUUID,
			RoomNodeID:  doc.RoomNodeID,
			AreaID:      doc.Conf.AreaID,
			BaseMoney:   doc.Conf.BaseMoney,
			Locked:      doc.Conf.Locked,
			OwnerID:     doc.Conf.OwnerID,
			OwnerName:   ownerName,
			OwnerSex:    ownerSex,
			OwnerAvatar: ownerAvatar,
			PlayerCount: playerCount,
			Playing:     doc.NumOfGames > 0,
			CreatedAt:   doc.CreateTime * 1000,
		}
		areaActor.State.RoomID2RouteMap[entry.RoomID] = entry
		if entry.RoomNodeID > 0 {
			areaActor.State.Node2RoomCount[entry.RoomNodeID]++
		}
	}
}

/*
功能: HandleGetAreaHallList 返回 7 个区域大厅的实时在线人数与准入配置
*/
func (areaHallManager *AreaHallManager) HandleGetAreaHallList(
	areaActor *actor.AreaHallActor,
	_ *rpcpb.CenterGetAreaHallListAsk,
) (*rpcpb.CenterGetAreaHallListAnswer, error) {
	areaHallManager.ensureLoaded(areaActor)
	raw, err := areaHallManager.marshalAreaHallListResp(areaActor)
	if err != nil {
		return &rpcpb.CenterGetAreaHallListAnswer{Ok: false}, nil
	}
	return &rpcpb.CenterGetAreaHallListAnswer{
		Ok:              true,
		AreaHallListRaw: raw,
	}, nil
}

/*
功能: HandleEnterAreaHall 玩家进入指定区域大厅（1~6 加入匹配队列，7 进入自定场返回第 1 页房间列表）
*/
func (areaHallManager *AreaHallManager) HandleEnterAreaHall(
	areaActor *actor.AreaHallActor,
	ask *rpcpb.CenterEnterAreaHallAsk,
) (*rpcpb.CenterEnterAreaHallAnswer, error) {
	areaHallManager.ensureLoaded(areaActor)

	// 1. 校验区域合法性、人数容量与 5 倍底分准入金币
	areaEntry, exists := areaActor.State.AreaMap[ask.GetAreaId()]
	if !exists || areaEntry == nil {
		return &rpcpb.CenterEnterAreaHallAnswer{
			Ok:        false,
			ErrorCode: int32(clientpb.ErrorCode_LOBBY_AREA_NOT_FOUND),
		}, nil
	}
	minMult := int64(config.Global().MinCoinsMultiplier)
	if minMult <= 0 {
		minMult = 5
	}
	if areaEntry.AreaType == int32(clientpb.AreaType_AREA_TYPE_MATCH) && ask.GetCoins() < areaEntry.BaseMoney*minMult {
		return &rpcpb.CenterEnterAreaHallAnswer{
			Ok:        false,
			ErrorCode: int32(clientpb.ErrorCode_LOBBY_COINS_NOT_ENOUGH),
		}, nil
	}

	// 2. 先从旧区域移除防止重复入队
	areaHallManager.removePlayerFromAnyArea(areaActor, ask.GetPlayerId())
	if areaHallManager.calcAreaOnlineCount(areaActor, areaEntry.AreaID) >= areaEntry.Capacity {
		return &rpcpb.CenterEnterAreaHallAnswer{
			Ok:        false,
			ErrorCode: int32(clientpb.ErrorCode_LOBBY_AREA_FULL),
		}, nil
	}

	// 3. 登记至目标区域大厅
	member := &model.MatchQueueMember{
		PlayerID:   ask.GetPlayerId(),
		Nickname:   ask.GetNickname(),
		Sex:        ask.GetSex(),
		HeadImgURL: ask.GetHeadImgUrl(),
		ClientIP:   ask.GetClientIp(),
		Coins:      ask.GetCoins(),
		GameNodeID: ask.GetGameNodeId(),
		AreaID:     areaEntry.AreaID,
		EnqueuedAt: clock.NowMillis(),
	}
	areaEntry.Members[member.PlayerID] = member
	if areaEntry.AreaType == int32(clientpb.AreaType_AREA_TYPE_MATCH) {
		areaEntry.QueueOrder = append(areaEntry.QueueOrder, member.PlayerID)
	}
	areaActor.State.Player2AreaMap[member.PlayerID] = areaEntry.AreaID

	// 4. 构造返回（自定场附带第 1 页房间列表）并广播大厅人数变更
	answer := &rpcpb.CenterEnterAreaHallAnswer{Ok: true}
	if areaEntry.AreaID == define.AreaIDCustomRoom {
		pageRaw, _ := proto.Marshal(areaHallManager.buildCustomRoomPage(areaActor, 1, define.CustomRoomPageSize))
		answer.CustomRoomPageRaw = pageRaw
	}
	areaHallManager.broadcastAreaHallCounts(areaActor)
	return answer, nil
}

/*
功能: HandleLeaveAreaHall 玩家离开区域大厅或取消匹配排队
*/
func (areaHallManager *AreaHallManager) HandleLeaveAreaHall(
	areaActor *actor.AreaHallActor,
	ask *rpcpb.CenterLeaveAreaHallAsk,
) (*rpcpb.CenterLeaveAreaHallAnswer, error) {
	areaHallManager.ensureLoaded(areaActor)
	removed := areaHallManager.removePlayerFromAnyArea(areaActor, ask.GetPlayerId())
	if removed {
		areaHallManager.broadcastAreaHallCounts(areaActor)
	}
	raw, _ := areaHallManager.marshalAreaHallListResp(areaActor)
	return &rpcpb.CenterLeaveAreaHallAnswer{
		Ok:              true,
		AreaHallListRaw: raw,
	}, nil
}

/*
功能: HandleListCustomRooms 分页返回第 7 档自定房列表
*/
func (areaHallManager *AreaHallManager) HandleListCustomRooms(
	areaActor *actor.AreaHallActor,
	ask *rpcpb.CenterListCustomRoomsAsk,
) (*rpcpb.CenterListCustomRoomsAnswer, error) {
	areaHallManager.ensureLoaded(areaActor)
	pageRaw, err := proto.Marshal(areaHallManager.buildCustomRoomPage(areaActor, ask.GetPage(), ask.GetPageSize()))
	if err != nil {
		return &rpcpb.CenterListCustomRoomsAnswer{Ok: false}, nil
	}
	return &rpcpb.CenterListCustomRoomsAnswer{
		Ok:                true,
		CustomRoomPageRaw: pageRaw,
	}, nil
}

/*
功能: HandleAllocCustomRoom 为第 7 档自定房分配全局唯一 6 位房号并挑选低负载 Room 节点
*/
func (areaHallManager *AreaHallManager) HandleAllocCustomRoom(
	areaActor *actor.AreaHallActor,
	ask *rpcpb.CenterAllocCustomRoomAsk,
) (*rpcpb.CenterAllocCustomRoomAnswer, error) {
	areaHallManager.ensureLoaded(areaActor)
	roomID, roomUUID, roomNodeID, errCode := areaHallManager.allocRoomSlot(areaActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		return &rpcpb.CenterAllocCustomRoomAnswer{
			Ok:        false,
			ErrorCode: int32(errCode),
		}, nil
	}

	// 1. 房主从自定场未入房列表移出，防止继续收到大厅房间列表推送
	areaHallManager.removePlayerFromAnyArea(areaActor, ask.GetOwnerId())

	// 2. 登记自定房路由与展示元数据
	entry := &model.RoomRouteEntry{
		RoomID:      roomID,
		RoomUUID:    roomUUID,
		RoomNodeID:  roomNodeID,
		AreaID:      define.AreaIDCustomRoom,
		BaseMoney:   ask.GetBaseMoney(),
		Locked:      ask.GetLocked(),
		OwnerID:     ask.GetOwnerId(),
		OwnerName:   ask.GetOwnerName(),
		OwnerSex:    ask.GetOwnerSex(),
		OwnerAvatar: ask.GetOwnerAvatar(),
		PlayerCount: 1,
		Playing:     false,
		CreatedAt:   clock.NowMillis(),
	}
	areaActor.State.RoomID2RouteMap[roomID] = entry
	areaActor.State.Node2RoomCount[roomNodeID]++

	areaHallManager.broadcastCustomRoomList(areaActor)
	areaHallManager.broadcastAreaHallCounts(areaActor)

	return &rpcpb.CenterAllocCustomRoomAnswer{
		Ok:         true,
		RoomId:     roomID,
		RoomUuid:   roomUUID,
		RoomNodeId: roomNodeID,
	}, nil
}

/*
功能: HandleQueryRoomRoute 根据 6 位房号查询目标 Room 节点与元数据
*/
func (areaHallManager *AreaHallManager) HandleQueryRoomRoute(
	areaActor *actor.AreaHallActor,
	ask *rpcpb.CenterQueryRoomRouteAsk,
) (*rpcpb.CenterQueryRoomRouteAnswer, error) {
	areaHallManager.ensureLoaded(areaActor)
	roomID := strings.TrimSpace(ask.GetRoomId())
	if roomID == "" {
		return &rpcpb.CenterQueryRoomRouteAnswer{Found: false}, nil
	}
	entry, exists := areaActor.State.RoomID2RouteMap[roomID]
	if !exists || entry == nil {
		return &rpcpb.CenterQueryRoomRouteAnswer{Found: false}, nil
	}
	if _, alive := rpc.GetHealthyRoomNode(entry.RoomNodeID); !alive {
		healthyRooms := rpc.ListHealthyNodes(etcd.NodeKindRoom)
		if len(healthyRooms) > 0 {
			if areaActor.State.Node2RoomCount[entry.RoomNodeID] > 0 {
				areaActor.State.Node2RoomCount[entry.RoomNodeID]--
			}
			entry.RoomNodeID = healthyRooms[0].RoutingID()
			areaActor.State.Node2RoomCount[entry.RoomNodeID]++
		}
	}
	return &rpcpb.CenterQueryRoomRouteAnswer{
		Found:      true,
		RoomId:     entry.RoomID,
		RoomUuid:   entry.RoomUUID,
		RoomNodeId: entry.RoomNodeID,
		AreaId:     entry.AreaID,
		BaseMoney:  entry.BaseMoney,
	}, nil
}

/*
功能: HandleUpdateRoomMeta 房间内人数/房主/开局状态变化后更新目录并向自定场未入房玩家广播最新列表
*/
func (areaHallManager *AreaHallManager) HandleUpdateRoomMeta(
	areaActor *actor.AreaHallActor,
	ask *rpcpb.CenterUpdateRoomMetaAsk,
) (*rpcpb.CenterUpdateRoomMetaAnswer, error) {
	areaHallManager.ensureLoaded(areaActor)
	entry, exists := areaActor.State.RoomID2RouteMap[strings.TrimSpace(ask.GetRoomId())]
	if !exists || entry == nil {
		return &rpcpb.CenterUpdateRoomMetaAnswer{Ok: true}, nil
	}
	if ask.GetRoomUuid() != "" && entry.RoomUUID != ask.GetRoomUuid() {
		return &rpcpb.CenterUpdateRoomMetaAnswer{Ok: true}, nil
	}
	entry.OwnerID = ask.GetOwnerId()
	entry.OwnerName = ask.GetOwnerName()
	entry.OwnerSex = ask.GetOwnerSex()
	entry.OwnerAvatar = ask.GetOwnerAvatar()
	entry.PlayerCount = ask.GetPlayerCount()
	entry.Playing = ask.GetPlaying()

	if entry.AreaID == define.AreaIDCustomRoom {
		areaHallManager.broadcastCustomRoomList(areaActor)
	}
	areaHallManager.broadcastAreaHallCounts(areaActor)
	return &rpcpb.CenterUpdateRoomMetaAnswer{Ok: true}, nil
}

/*
功能: HandleReleaseRoomRoute 房间销毁后释放 6 位房号并扣减 Room 节点负载计数
*/
func (areaHallManager *AreaHallManager) HandleReleaseRoomRoute(
	areaActor *actor.AreaHallActor,
	ask *rpcpb.CenterReleaseRoomRouteAsk,
) (*rpcpb.CenterReleaseRoomRouteAnswer, error) {
	areaHallManager.ensureLoaded(areaActor)
	roomID := strings.TrimSpace(ask.GetRoomId())
	entry, exists := areaActor.State.RoomID2RouteMap[roomID]
	if !exists || entry == nil {
		return &rpcpb.CenterReleaseRoomRouteAnswer{Ok: true}, nil
	}
	if ask.GetRoomUuid() != "" && entry.RoomUUID != ask.GetRoomUuid() {
		return &rpcpb.CenterReleaseRoomRouteAnswer{Ok: true}, nil
	}
	wasCustom := entry.AreaID == define.AreaIDCustomRoom
	delete(areaActor.State.RoomID2RouteMap, roomID)
	if areaActor.State.Node2RoomCount[entry.RoomNodeID] > 0 {
		areaActor.State.Node2RoomCount[entry.RoomNodeID]--
	}
	if wasCustom {
		areaHallManager.broadcastCustomRoomList(areaActor)
	}
	areaHallManager.broadcastAreaHallCounts(areaActor)
	return &rpcpb.CenterReleaseRoomRouteAnswer{Ok: true}, nil
}

/*
功能: HandleListActiveRooms 分页返回全服活跃房间目录（供 Insight 后台监控）
*/
func (areaHallManager *AreaHallManager) HandleListActiveRooms(
	areaActor *actor.AreaHallActor,
	ask *rpcpb.CenterListActiveRoomsAsk,
) (*rpcpb.CenterListActiveRoomsAnswer, error) {
	areaHallManager.ensureLoaded(areaActor)
	filterRoomID := strings.TrimSpace(ask.GetRoomId())
	filterAreaID := ask.GetAreaId()

	allItems := make([]*rpcpb.ActiveRoomRouteItem, 0, len(areaActor.State.RoomID2RouteMap))
	for _, entry := range areaActor.State.RoomID2RouteMap {
		if filterRoomID != "" && entry.RoomID != filterRoomID {
			continue
		}
		if filterAreaID > 0 && entry.AreaID != filterAreaID {
			continue
		}
		allItems = append(allItems, &rpcpb.ActiveRoomRouteItem{
			RoomId:      entry.RoomID,
			RoomUuid:    entry.RoomUUID,
			RoomNodeId:  entry.RoomNodeID,
			AreaId:      entry.AreaID,
			BaseMoney:   entry.BaseMoney,
			OwnerId:     entry.OwnerID,
			PlayerCount: entry.PlayerCount,
			Playing:     entry.Playing,
			CreatedAt:   entry.CreatedAt,
		})
	}
	sort.Slice(allItems, func(i, j int) bool {
		return allItems[i].GetCreatedAt() > allItems[j].GetCreatedAt()
	})

	total := int32(len(allItems))
	page := int(ask.GetPage())
	if page <= 0 {
		page = 1
	}
	pageSize := int(ask.GetPageSize())
	if pageSize <= 0 {
		pageSize = 20
	}
	startIdx := (page - 1) * pageSize
	if startIdx >= len(allItems) {
		return &rpcpb.CenterListActiveRoomsAnswer{Total: total}, nil
	}
	endIdx := startIdx + pageSize
	if endIdx > len(allItems) {
		endIdx = len(allItems)
	}
	return &rpcpb.CenterListActiveRoomsAnswer{
		Total: total,
		Items: allItems[startIdx:endIdx],
	}, nil
}

/*
功能: HandleMatchTick 周期检查 1~6 档金币匹配队列，每满 4 名真人立即向低负载 Room 节点建房并异步推送入桌
*/
func (areaHallManager *AreaHallManager) HandleMatchTick(
	areaActor *actor.AreaHallActor,
	_ *rpcpb.AreaHallMatchTickAsk,
) (*rpcpb.AreaHallMatchTickAnswer, error) {
	areaHallManager.ensureLoaded(areaActor)
	anyMatched := false

	for areaID := int32(1); areaID <= 6; areaID++ {
		areaEntry := areaActor.State.AreaMap[areaID]
		if areaEntry == nil || areaEntry.AreaType != int32(clientpb.AreaType_AREA_TYPE_MATCH) {
			continue
		}
		for len(areaEntry.QueueOrder) >= define.MahjongSeatCount {
			// 1. 取出队头 4 名有效排队玩家
			batch := make([]*model.MatchQueueMember, 0, define.MahjongSeatCount)
			for len(batch) < define.MahjongSeatCount && len(areaEntry.QueueOrder) > 0 {
				pid := areaEntry.QueueOrder[0]
				areaEntry.QueueOrder = areaEntry.QueueOrder[1:]
				member, exists := areaEntry.Members[pid]
				if !exists || member == nil {
					continue
				}
				delete(areaEntry.Members, pid)
				delete(areaActor.State.Player2AreaMap, pid)
				batch = append(batch, member)
			}
			if len(batch) < define.MahjongSeatCount {
				// 不足 4 人则放回队列头部
				for idx := len(batch) - 1; idx >= 0; idx-- {
					m := batch[idx]
					areaEntry.Members[m.PlayerID] = m
					areaEntry.QueueOrder = append([]int64{m.PlayerID}, areaEntry.QueueOrder...)
					areaActor.State.Player2AreaMap[m.PlayerID] = areaEntry.AreaID
				}
				break
			}

			// 2. 分配唯一 6 位房号与低负载 Room 节点
			roomID, roomUUID, roomNodeID, errCode := areaHallManager.allocRoomSlot(areaActor)
			if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
				// 无健康 Room 节点，将 4 人放回队头等待下一次 Tick
				for idx := len(batch) - 1; idx >= 0; idx-- {
					m := batch[idx]
					areaEntry.Members[m.PlayerID] = m
					areaEntry.QueueOrder = append([]int64{m.PlayerID}, areaEntry.QueueOrder...)
					areaActor.State.Player2AreaMap[m.PlayerID] = areaEntry.AreaID
				}
				break
			}

			// 3. 同步 CallRoom 批量建房落座（DAG: Center -> Room）
			playersMeta := make([]*rpcpb.RoomPlayerMeta, 0, define.MahjongSeatCount)
			for _, m := range batch {
				playersMeta = append(playersMeta, &rpcpb.RoomPlayerMeta{
					PlayerId:   m.PlayerID,
					Nickname:   m.Nickname,
					Sex:        m.Sex,
					HeadImgUrl: m.HeadImgURL,
					ClientIp:   m.ClientIP,
					Coins:      m.Coins,
					GameNodeId: m.GameNodeID,
				})
			}
			createAns, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.CreateMatchedRoom, &rpcpb.RoomCreateMatchedAsk{
				RoomId:    roomID,
				RoomUuid:  roomUUID,
				AreaId:    areaEntry.AreaID,
				BaseMoney: areaEntry.BaseMoney,
				Players:   playersMeta,
			})
			if err != nil || createAns == nil || createAns.GetErrorCode() != int32(clientpb.ErrorCode_ERROR_CODE_OK) {
				slog.Error("create matched room failed, requeuing players", "areaId", areaID, "roomNodeId", roomNodeID, "error", err)
				for idx := len(batch) - 1; idx >= 0; idx-- {
					m := batch[idx]
					areaEntry.Members[m.PlayerID] = m
					areaEntry.QueueOrder = append([]int64{m.PlayerID}, areaEntry.QueueOrder...)
					areaActor.State.Player2AreaMap[m.PlayerID] = areaEntry.AreaID
				}
				break
			}

			// 4. 登记活跃房间路由并异步 PostGame 通知 4 名玩家配桌成功入房
			owner := batch[0]
			areaActor.State.RoomID2RouteMap[roomID] = &model.RoomRouteEntry{
				RoomID:      roomID,
				RoomUUID:    roomUUID,
				RoomNodeID:  roomNodeID,
				AreaID:      areaEntry.AreaID,
				BaseMoney:   areaEntry.BaseMoney,
				Locked:      false,
				OwnerID:     owner.PlayerID,
				OwnerName:   owner.Nickname,
				OwnerSex:    owner.Sex,
				OwnerAvatar: owner.HeadImgURL,
				PlayerCount: define.MahjongSeatCount,
				Playing:     true,
				CreatedAt:   clock.NowMillis(),
			}
			areaActor.State.Node2RoomCount[roomNodeID]++
			anyMatched = true

			for _, m := range batch {
				rpc.PostGame(m.GameNodeID, rpcpb.GameRpcServiceClient.NotifyMatchRoomAssigned, &rpcpb.GameNotifyMatchRoomAssignedAsk{
					PlayerId:        m.PlayerID,
					AreaId:          areaEntry.AreaID,
					RoomId:          roomID,
					RoomNodeId:      roomNodeID,
					RoomSnapshotRaw: createAns.GetRoomSnapshotRaw(),
				})
			}
		}
	}

	if anyMatched {
		areaHallManager.broadcastAreaHallCounts(areaActor)
	}
	return &rpcpb.AreaHallMatchTickAnswer{Ok: true}, nil
}

/*
功能: HandleShutdown 优雅停服关闭 AreaHallActor
*/
func (areaHallManager *AreaHallManager) HandleShutdown(
	areaActor *actor.AreaHallActor,
) (*rpcpb.CenterActorShutdownAnswer, error) {
	areaActor.Close()
	return &rpcpb.CenterActorShutdownAnswer{Ok: true}, nil
}

// ==================== 内部辅助方法 ====================

func (areaHallManager *AreaHallManager) allocRoomSlot(
	areaActor *actor.AreaHallActor,
) (string, string, int32, clientpb.ErrorCode) {
	healthyRooms := rpc.ListHealthyNodes(etcd.NodeKindRoom)
	if len(healthyRooms) == 0 {
		return "", "", 0, clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE
	}
	chosenNodeID := healthyRooms[0].RoutingID()
	bestLoad := areaActor.State.Node2RoomCount[chosenNodeID]
	for _, roomNode := range healthyRooms[1:] {
		nodeID := roomNode.RoutingID()
		if load := areaActor.State.Node2RoomCount[nodeID]; load < bestLoad {
			bestLoad = load
			chosenNodeID = nodeID
		}
	}

	roomIDLen := int(config.Global().RoomIdLength)
	if roomIDLen <= 0 {
		roomIDLen = 6
	}
	var roomID string
	for attempt := 0; attempt < 128; attempt++ {
		candidate := commonutil.GenerateNumericCode(roomIDLen)
		if _, exists := areaActor.State.RoomID2RouteMap[candidate]; !exists {
			roomID = candidate
			break
		}
	}
	if roomID == "" {
		return "", "", 0, clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE
	}
	roomUUID := fmt.Sprintf("%d%s", clock.NowMillis(), roomID)
	return roomID, roomUUID, chosenNodeID, clientpb.ErrorCode_ERROR_CODE_OK
}

func (areaHallManager *AreaHallManager) removePlayerFromAnyArea(areaActor *actor.AreaHallActor, playerID int64) bool {
	if playerID <= 0 {
		return false
	}
	oldAreaID, exists := areaActor.State.Player2AreaMap[playerID]
	if !exists {
		return false
	}
	delete(areaActor.State.Player2AreaMap, playerID)
	entry := areaActor.State.AreaMap[oldAreaID]
	if entry == nil {
		return true
	}
	delete(entry.Members, playerID)
	if len(entry.QueueOrder) > 0 {
		filtered := entry.QueueOrder[:0]
		for _, pid := range entry.QueueOrder {
			if pid != playerID {
				filtered = append(filtered, pid)
			}
		}
		entry.QueueOrder = filtered
	}
	return true
}

func (areaHallManager *AreaHallManager) calcAreaOnlineCount(areaActor *actor.AreaHallActor, areaID int32) int32 {
	var total int32
	if entry := areaActor.State.AreaMap[areaID]; entry != nil {
		total += int32(len(entry.Members))
	}
	for _, route := range areaActor.State.RoomID2RouteMap {
		if route.AreaID == areaID {
			total += route.PlayerCount
		}
	}
	return total
}

func (areaHallManager *AreaHallManager) buildAreaHallList(areaActor *actor.AreaHallActor) []*clientpb.AreaHallInfo {
	minMult := int64(config.Global().MinCoinsMultiplier)
	if minMult <= 0 {
		minMult = 5
	}
	ids := make([]int32, 0, len(areaActor.State.AreaMap))
	for id := range areaActor.State.AreaMap {
		ids = append(ids, id)
	}
	sort.Slice(ids, func(i, j int) bool { return ids[i] < ids[j] })

	list := make([]*clientpb.AreaHallInfo, 0, len(ids))
	for _, id := range ids {
		entry := areaActor.State.AreaMap[id]
		minCoins := int64(0)
		if entry.AreaType == int32(clientpb.AreaType_AREA_TYPE_MATCH) {
			minCoins = entry.BaseMoney * minMult
		}
		list = append(list, &clientpb.AreaHallInfo{
			AreaId:      entry.AreaID,
			AreaType:    clientpb.AreaType(entry.AreaType),
			Name:        entry.Name,
			BaseMoney:   entry.BaseMoney,
			MinCoins:    minCoins,
			Capacity:    entry.Capacity,
			OnlineCount: areaHallManager.calcAreaOnlineCount(areaActor, entry.AreaID),
		})
	}
	return list
}

func (areaHallManager *AreaHallManager) marshalAreaHallListResp(areaActor *actor.AreaHallActor) ([]byte, error) {
	return proto.Marshal(&clientpb.GetAreaHallListResp{
		Code:  clientpb.ErrorCode_ERROR_CODE_OK,
		Areas: areaHallManager.buildAreaHallList(areaActor),
	})
}

func (areaHallManager *AreaHallManager) buildCustomRoomPage(
	areaActor *actor.AreaHallActor,
	page int32,
	pageSize int32,
) *clientpb.CustomRoomPageData {
	if page <= 0 {
		page = 1
	}
	if pageSize <= 0 {
		pageSize = define.CustomRoomPageSize
	}
	rooms := make([]*model.RoomRouteEntry, 0)
	for _, route := range areaActor.State.RoomID2RouteMap {
		if route.AreaID == define.AreaIDCustomRoom {
			rooms = append(rooms, route)
		}
	}
	sort.Slice(rooms, func(i, j int) bool {
		if rooms[i].Playing != rooms[j].Playing {
			return !rooms[i].Playing
		}
		return rooms[i].CreatedAt > rooms[j].CreatedAt
	})

	total := int32(len(rooms))
	maxPage := int32(1)
	if total > 0 {
		maxPage = (total + pageSize - 1) / pageSize
	}
	if page > maxPage {
		page = maxPage
	}
	startIdx := int((page - 1) * pageSize)
	endIdx := startIdx + int(pageSize)
	if endIdx > len(rooms) {
		endIdx = len(rooms)
	}

	briefs := make([]*clientpb.CustomRoomBrief, 0, max(0, endIdx-startIdx))
	if startIdx < len(rooms) {
		for _, r := range rooms[startIdx:endIdx] {
			briefs = append(briefs, &clientpb.CustomRoomBrief{
				RoomId:      r.RoomID,
				OwnerName:   r.OwnerName,
				OwnerSex:    r.OwnerSex,
				OwnerAvatar: r.OwnerAvatar,
				BaseMoney:   r.BaseMoney,
				PlayerCount: r.PlayerCount,
				Locked:      r.Locked,
				Playing:     r.Playing,
			})
		}
	}
	return &clientpb.CustomRoomPageData{
		CurPage:    page,
		MaxPage:    maxPage,
		TotalRooms: total,
		Rooms:      briefs,
	}
}

func (areaHallManager *AreaHallManager) broadcastAreaHallCounts(areaActor *actor.AreaHallActor) {
	body, err := proto.Marshal(&clientpb.AreaHallListPush{
		Areas: areaHallManager.buildAreaHallList(areaActor),
	})
	if err != nil {
		return
	}
	rpc.BroadcastGames(rpcpb.GameRpcServiceClient.PushClientMsg, &rpcpb.GamePushClientMsgAsk{
		Broadcast: true,
		MsgId:     int32(clientpb.MsgId_AREA_HALL_LIST_PUSH),
		Body:      body,
	})
}

func (areaHallManager *AreaHallManager) broadcastCustomRoomList(areaActor *actor.AreaHallActor) {
	customArea := areaActor.State.AreaMap[define.AreaIDCustomRoom]
	if customArea == nil || len(customArea.Members) == 0 {
		return
	}
	body, err := proto.Marshal(&clientpb.CustomRoomListPush{
		CustomRoomPage: areaHallManager.buildCustomRoomPage(areaActor, 1, define.CustomRoomPageSize),
	})
	if err != nil {
		return
	}
	node2Players := make(map[int32][]int64)
	for _, member := range customArea.Members {
		if member.GameNodeID > 0 {
			node2Players[member.GameNodeID] = append(node2Players[member.GameNodeID], member.PlayerID)
		}
	}
	for gameNodeID, playerIDs := range node2Players {
		rpc.PostGame(gameNodeID, rpcpb.GameRpcServiceClient.PushClientMsg, &rpcpb.GamePushClientMsgAsk{
			PlayerIds: playerIDs,
			MsgId:     int32(clientpb.MsgId_CUSTOM_ROOM_LIST_PUSH),
			Body:      body,
		})
	}
}
