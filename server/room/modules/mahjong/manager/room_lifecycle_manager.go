package manager

import (
	"log/slog"
	"strings"
	"time"

	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
郑州麻将房间生命周期管理器（匹配场批量建房、自定房建房/密码加入、任意阶段重连、离座移交房主、断线离线与管理员强解）
*/
type RoomLifecycleManager struct {
	roomPushManager  *RoomPushManager  `inject:""` //向玩家和 Center 异步推包与上报状态
	roomProtoManager *RoomProtoManager `inject:""` //房间快照、全量重连同步与 db_room 持久化
	roomTimerManager *RoomTimerManager `inject:""` //调度开局延迟定时器与取消定时器
}

/*
功能: HandleCreateMatchedRoom 处理 Center 匹配场凑满 4 人后的批量建房落座并延迟 1 秒自动开局
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleCreateMatchedRoom(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomCreateMatchedAsk,
) (*rpcpb.RoomCreateMatchedAnswer, error) {
	if len(ask.GetPlayers()) != define.MahjongSeatCount {
		return &rpcpb.RoomCreateMatchedAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_INVALID_PARAM)}, nil
	}
	nowMs := clock.NowMillis()
	room := &model.RoomModel{
		RoomUUID:   ask.GetRoomUuid(),
		RoomID:     ask.GetRoomId(),
		AreaID:     ask.GetAreaId(),
		AreaType:   clientpb.AreaType_AREA_TYPE_MATCH,
		BaseMoney:  ask.GetBaseMoney(),
		OwnerID:    ask.GetPlayers()[0].GetPlayerId(),
		BankerSeat: 0,
		CreateTime: nowMs / 1000,
		UpdatedAt:  nowMs,
	}
	for i := int32(0); i < define.MahjongSeatCount; i++ {
		p := ask.GetPlayers()[i]
		room.Seats[i] = &model.RoomSeatModel{
			SeatIndex:  i,
			PlayerID:   p.GetPlayerId(),
			Nickname:   p.GetNickname(),
			Sex:        p.GetSex(),
			HeadImgURL: p.GetHeadImgUrl(),
			ClientIP:   p.GetClientIp(),
			Coins:      p.GetCoins(),
			GameNodeID: p.GetGameNodeId(),
			Online:     true,
			Ready:      true,
			Trustee:    false,
		}
	}
	roomActor.State.Room = room
	roomLifecycleManager.roomProtoManager.PersistRoomMirror(room)
	roomLifecycleManager.roomTimerManager.ScheduleTimer(room, time.Second, define.RoomTimerStartDelay)

	snapRaw, _ := proto.Marshal(roomLifecycleManager.roomProtoManager.BuildRoomSnapshot(room))
	return &rpcpb.RoomCreateMatchedAnswer{
		ErrorCode:       int32(clientpb.ErrorCode_ERROR_CODE_OK),
		RoomSnapshotRaw: snapRaw,
	}, nil
}

/*
功能: HandleCreateCustomRoom 处理第 7 档自定房创建并让房主落座 0 号位
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleCreateCustomRoom(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomCreateCustomAsk,
) (*rpcpb.RoomCreateCustomAnswer, error) {
	creator := ask.GetCreator()
	if creator == nil || creator.GetPlayerId() <= 0 || ask.GetBaseMoney() <= 0 {
		return &rpcpb.RoomCreateCustomAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_INVALID_PARAM)}, nil
	}
	minMult := int64(config.Global().MinCoinsMultiplier)
	if minMult <= 0 {
		minMult = 5
	}
	if creator.GetCoins() < ask.GetBaseMoney()*minMult {
		return &rpcpb.RoomCreateCustomAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_COINS_NOT_ENOUGH)}, nil
	}

	nowMs := clock.NowMillis()
	room := &model.RoomModel{
		RoomUUID:   ask.GetRoomUuid(),
		RoomID:     ask.GetRoomId(),
		AreaID:     define.AreaIDCustomRoom,
		AreaType:   clientpb.AreaType_AREA_TYPE_CUSTOM,
		BaseMoney:  ask.GetBaseMoney(),
		Password:   strings.TrimSpace(ask.GetPassword()),
		OwnerID:    creator.GetPlayerId(),
		BankerSeat: 0,
		CreateTime: nowMs / 1000,
		UpdatedAt:  nowMs,
	}
	room.Seats[0] = &model.RoomSeatModel{
		SeatIndex:  0,
		PlayerID:   creator.GetPlayerId(),
		Nickname:   creator.GetNickname(),
		Sex:        creator.GetSex(),
		HeadImgURL: creator.GetHeadImgUrl(),
		ClientIP:   creator.GetClientIp(),
		Coins:      creator.GetCoins(),
		GameNodeID: creator.GetGameNodeId(),
		Online:     true,
		Ready:      false,
		Trustee:    false,
	}
	roomActor.State.Room = room
	roomLifecycleManager.roomProtoManager.PersistRoomMirror(room)

	snapRaw, _ := proto.Marshal(roomLifecycleManager.roomProtoManager.BuildRoomSnapshot(room))
	return &rpcpb.RoomCreateCustomAnswer{
		ErrorCode:       int32(clientpb.ErrorCode_ERROR_CODE_OK),
		RoomSnapshotRaw: snapRaw,
	}, nil
}

/*
功能: HandleJoinCustomRoom 处理玩家加入第 7 档自定房（校验未开局、密码、5 倍底分与空位）
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleJoinCustomRoom(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomJoinCustomAsk,
) (*rpcpb.RoomJoinCustomAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomJoinCustomAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	if room.Round != nil {
		return &rpcpb.RoomJoinCustomAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_GAME_ALREADY_BEGAN)}, nil
	}
	if room.Password != "" && room.Password != strings.TrimSpace(ask.GetPassword()) {
		return &rpcpb.RoomJoinCustomAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_PASSWORD_WRONG)}, nil
	}
	player := ask.GetPlayer()
	if player == nil || player.GetPlayerId() <= 0 {
		return &rpcpb.RoomJoinCustomAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_INVALID_PARAM)}, nil
	}
	minMult := int64(config.Global().MinCoinsMultiplier)
	if minMult <= 0 {
		minMult = 5
	}
	if player.GetCoins() < room.BaseMoney*minMult {
		return &rpcpb.RoomJoinCustomAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_COINS_NOT_ENOUGH)}, nil
	}

	// 已在房内则视为重入刷新路由
	if existingIdx := findSeatIndexByPlayer(room, player.GetPlayerId()); existingIdx >= 0 {
		seat := room.Seats[existingIdx]
		seat.Online = true
		seat.GameNodeID = player.GetGameNodeId()
		seat.Coins = player.GetCoins()
		snapRaw, _ := proto.Marshal(roomLifecycleManager.roomProtoManager.BuildRoomSnapshot(room))
		return &rpcpb.RoomJoinCustomAnswer{
			ErrorCode:       int32(clientpb.ErrorCode_ERROR_CODE_OK),
			RoomSnapshotRaw: snapRaw,
		}, nil
	}

	emptySeat := int32(define.MahjongSeatNone)
	for i := int32(0); i < define.MahjongSeatCount; i++ {
		if room.Seats[i] == nil {
			emptySeat = i
			break
		}
	}
	if emptySeat == define.MahjongSeatNone {
		return &rpcpb.RoomJoinCustomAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_FULL)}, nil
	}

	seat := &model.RoomSeatModel{
		SeatIndex:  emptySeat,
		PlayerID:   player.GetPlayerId(),
		Nickname:   player.GetNickname(),
		Sex:        player.GetSex(),
		HeadImgURL: player.GetHeadImgUrl(),
		ClientIP:   player.GetClientIp(),
		Coins:      player.GetCoins(),
		GameNodeID: player.GetGameNodeId(),
		Online:     true,
		Ready:      false,
		Trustee:    false,
	}
	room.Seats[emptySeat] = seat
	room.UpdatedAt = clock.NowMillis()

	roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_JOINED_PUSH, &clientpb.RoomSeatJoinedPush{
		Seat:       roomLifecycleManager.roomProtoManager.BuildRoomSeatInfo(seat, emptySeat),
		OwnerId:    room.OwnerID,
		BankerSeat: room.BankerSeat,
	}, emptySeat)
	roomLifecycleManager.roomProtoManager.PersistRoomMirror(room)
	roomLifecycleManager.roomPushManager.PostCenterUpdateMeta(room)

	snapRaw, _ := proto.Marshal(roomLifecycleManager.roomProtoManager.BuildRoomSnapshot(room))
	return &rpcpb.RoomJoinCustomAnswer{
		ErrorCode:       int32(clientpb.ErrorCode_ERROR_CODE_OK),
		RoomSnapshotRaw: snapRaw,
	}, nil
}

/*
功能: HandleReconnectPlayer 玩家断线重连恢复房间（支持任意阶段与自己回合重连，彻底修复旧版 reEnter_wait 限制）
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleReconnectPlayer(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomReconnectAsk,
) (*rpcpb.RoomReconnectAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomReconnectAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	player := ask.GetPlayer()
	seatIdx := findSeatIndexByPlayer(room, player.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomReconnectAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}

	seat := room.Seats[seatIdx]
	seat.Online = true
	seat.GameNodeID = player.GetGameNodeId()
	seat.Coins = player.GetCoins()
	seat.ClientIP = player.GetClientIp()

	roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_STATE_PUSH, &clientpb.RoomSeatStatePush{
		PlayerId:  seat.PlayerID,
		SeatIndex: seatIdx,
		Online:    true,
	}, seatIdx)

	snapRaw, _ := proto.Marshal(roomLifecycleManager.roomProtoManager.BuildRoomSnapshot(room))
	var syncRaw []byte
	if room.Round != nil {
		if syncPush := roomLifecycleManager.roomProtoManager.BuildGameSyncPush(room, seatIdx); syncPush != nil {
			syncRaw, _ = proto.Marshal(syncPush)
		}
	}
	return &rpcpb.RoomReconnectAnswer{
		ErrorCode:       int32(clientpb.ErrorCode_ERROR_CODE_OK),
		RoomSnapshotRaw: snapRaw,
		GameSyncRaw:     syncRaw,
	}, nil
}

/*
功能: HandleLeaveRoom 处理未开局退出房间（房主离开自动移交下位玩家，房间无人则自动销毁）
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleLeaveRoom(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomLeaveAsk,
) (*rpcpb.RoomLeaveAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomLeaveAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	if room.Round != nil {
		return &rpcpb.RoomLeaveAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_GAME_ALREADY_BEGAN)}, nil
	}
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomLeaveAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}

	roomLifecycleManager.removeSeatInIdle(roomActor, seatIdx, clientpb.SeatLeaveReason_SEAT_LEAVE_MANUAL)
	return &rpcpb.RoomLeaveAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleSetPlayerOffline 处理玩家 WS 断线（未开局直接离房；已开局置离线并自动开启托管）
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleSetPlayerOffline(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomSetPlayerOfflineAsk,
) (*rpcpb.RoomSetPlayerOfflineAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomSetPlayerOfflineAnswer{Ok: true}, nil
	}
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomSetPlayerOfflineAnswer{Ok: true}, nil
	}
	seat := room.Seats[seatIdx]
	// 防竞态：若玩家已重连到新的 GameNodeID，忽略旧连接的离线事件
	if ask.GetGameNodeId() > 0 && seat.GameNodeID != ask.GetGameNodeId() {
		return &rpcpb.RoomSetPlayerOfflineAnswer{Ok: true}, nil
	}

	if room.Round == nil {
		// 未开局掉线直接移出房间并通知原 PlayerActor 清理房号
		removed := seat
		roomLifecycleManager.removeSeatInIdle(roomActor, seatIdx, clientpb.SeatLeaveReason_SEAT_LEAVE_OFFLINE)
		roomLifecycleManager.roomPushManager.PostGameNotifyRoomEnded(removed, room.RoomID, "未开局断线自动离房")
		return &rpcpb.RoomSetPlayerOfflineAnswer{Ok: true}, nil
	}

	// 牌局进行中：标记离线并自动转入系统托管
	seat.Online = false
	roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_STATE_PUSH, &clientpb.RoomSeatStatePush{
		PlayerId:  seat.PlayerID,
		SeatIndex: seatIdx,
		Online:    false,
	}, seatIdx)
	if !seat.Trustee {
		seat.Trustee = true
		roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_TRUSTEE_PUSH, &clientpb.RoomTrusteePush{
			PlayerId:  seat.PlayerID,
			SeatIndex: seatIdx,
			Trustee:   true,
		}, define.MahjongSeatNone)
	}
	return &rpcpb.RoomSetPlayerOfflineAnswer{Ok: true}, nil
}

/*
功能: HandleForceDissolveRoom 处理 Insight 管理员一键强制解散活跃房间
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleForceDissolveRoom(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomForceDissolveAsk,
) (*rpcpb.RoomForceDissolveAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomForceDissolveAnswer{Ok: false, Message: "房间不存在或已解散"}, nil
	}
	reason := strings.TrimSpace(ask.GetReason())
	if reason == "" {
		reason = "管理员强制解散房间"
	}
	roomLifecycleManager.roomTimerManager.CancelTimer(room)
	roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_DISMISSED_PUSH, &clientpb.RoomDismissedPush{
		RoomId: room.RoomID,
		Reason: reason,
	}, define.MahjongSeatNone)

	for i := int32(0); i < define.MahjongSeatCount; i++ {
		if seat := room.Seats[i]; seat != nil && seat.PlayerID > 0 {
			roomLifecycleManager.roomPushManager.PostGameNotifyRoomEnded(seat, room.RoomID, reason)
		}
	}

	room.Destroyed = true
	room.Round = nil
	roomLifecycleManager.roomProtoManager.DeleteRoomMirror(room.RoomUUID)
	roomLifecycleManager.roomPushManager.PostCenterReleaseRoute(room, roomLifecycleManager.roomProtoManager.CurrentNodeID())
	slog.Info("room force dissolved by admin", "roomId", room.RoomID, "operator", ask.GetOperator(), "reason", reason)
	roomActor.Close()
	return &rpcpb.RoomForceDissolveAnswer{Ok: true, Message: "强解成功"}, nil
}

/*
功能: HandleGetRoomSnapshot 返回单个活跃房间实时牌桌详情供 Insight 后台展示
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleGetRoomSnapshot(
	roomActor *roomactor.RoomActor,
) (*rpcpb.RoomGetSnapshotAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomGetSnapshotAnswer{Found: false}, nil
	}
	snapRaw, _ := proto.Marshal(roomLifecycleManager.roomProtoManager.BuildRoomSnapshot(room))
	ans := &rpcpb.RoomGetSnapshotAnswer{
		Found:           true,
		RoomId:          room.RoomID,
		RoomUuid:        room.RoomUUID,
		AreaId:          room.AreaID,
		BaseMoney:       room.BaseMoney,
		Phase:           int32(clientpb.RoomPhase_ROOM_PHASE_IDLE),
		NumOfGames:      room.NumOfGames,
		FanTile:         define.MahjongTileNone,
		HunTile:         define.MahjongTileNone,
		CreateTime:      room.CreateTime,
		RoomSnapshotRaw: snapRaw,
	}
	if room.Round != nil {
		ans.Phase = int32(room.Round.Phase)
		ans.RemainNormal = int32(len(room.Round.FirstWall))
		ans.RemainGang = int32(len(room.Round.GangWall))
		ans.FanTile = room.Round.FanTile
		ans.HunTile = room.Round.HunTile
	}
	return ans, nil
}

/*
功能: HandleShutdown 优雅停服取消定时器、持久化活跃房间镜像并关闭 RoomActor
*/
func (roomLifecycleManager *RoomLifecycleManager) HandleShutdown(
	roomActor *roomactor.RoomActor,
) (*rpcpb.RoomShutdownAnswer, error) {
	if room := roomActor.State.Room; room != nil && !room.Destroyed {
		roomLifecycleManager.roomTimerManager.CancelTimer(room)
		roomLifecycleManager.roomProtoManager.PersistRoomMirror(room)
	}
	roomActor.Close()
	return &rpcpb.RoomShutdownAnswer{Ok: true}, nil
}

// ==================== 内部辅助函数 ====================

func (roomLifecycleManager *RoomLifecycleManager) removeSeatInIdle(
	roomActor *roomactor.RoomActor,
	seatIdx int32,
	reason clientpb.SeatLeaveReason,
) {
	room := roomActor.State.Room
	seat := room.Seats[seatIdx]
	if seat == nil {
		return
	}
	leftPID := seat.PlayerID
	room.Seats[seatIdx] = nil
	roomLifecycleManager.roomTimerManager.CancelTimer(room)

	// 查找剩余首位玩家作为潜在新房主/新庄家
	firstSeat := int32(define.MahjongSeatNone)
	for i := int32(0); i < define.MahjongSeatCount; i++ {
		if room.Seats[i] != nil && room.Seats[i].PlayerID > 0 {
			firstSeat = i
			break
		}
	}
	if firstSeat == define.MahjongSeatNone {
		room.Destroyed = true
		roomLifecycleManager.roomProtoManager.DeleteRoomMirror(room.RoomUUID)
		roomLifecycleManager.roomPushManager.PostCenterReleaseRoute(room, roomLifecycleManager.roomProtoManager.CurrentNodeID())
		roomActor.Close()
		return
	}

	if room.OwnerID == leftPID {
		room.OwnerID = room.Seats[firstSeat].PlayerID
	}
	if room.BankerSeat == seatIdx {
		if ownerSeat := findSeatIndexByPlayer(room, room.OwnerID); ownerSeat >= 0 {
			room.BankerSeat = ownerSeat
		} else {
			room.BankerSeat = firstSeat
		}
	}
	room.UpdatedAt = clock.NowMillis()

	roomLifecycleManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_LEFT_PUSH, &clientpb.RoomSeatLeftPush{
		SeatIndex:     seatIdx,
		PlayerId:      leftPID,
		Reason:        reason,
		NewOwnerId:    room.OwnerID,
		NewBankerSeat: room.BankerSeat,
	}, define.MahjongSeatNone)
	roomLifecycleManager.roomProtoManager.PersistRoomMirror(room)
	roomLifecycleManager.roomPushManager.PostCenterUpdateMeta(room)
}

func countSeatedPlayers(room *model.RoomModel) int32 {
	if room == nil {
		return 0
	}
	var count int32
	for i := int32(0); i < define.MahjongSeatCount; i++ {
		if room.Seats[i] != nil && room.Seats[i].PlayerID > 0 {
			count++
		}
	}
	return count
}

func postRawToPlayer(gameNodeID int32, playerID int64, msgID clientpb.MsgId, body []byte) {
	if gameNodeID <= 0 || playerID <= 0 || len(body) == 0 {
		return
	}
	rpc.PostGame(gameNodeID, rpcpb.GameRpcServiceClient.PushClientMsg, &rpcpb.GamePushClientMsgAsk{
		PlayerIds: []int64{playerID},
		MsgId:     int32(msgID),
		Body:      body,
	})
}
