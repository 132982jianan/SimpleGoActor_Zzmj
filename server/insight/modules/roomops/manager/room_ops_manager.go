package manager

import (
	"fmt"
	"strconv"
	"strings"

	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/insight/modules/auth"
	"simplegoactor/server/insight/modules/gateway/httputil"
	"simplegoactor/server/insight/modules/roomops/model"
)

/*
Insight 郑州麻将 7 档场次监控、活跃房间监控强解、战绩查询与全局逻辑时钟管理器
*/
type RoomOpsManager struct {
	authService *auth.AuthService `inject:""` //记录管理员强解房间与时钟调整审计日志
}

/*
功能: HandleListAreaHalls 查询 7 个区域大厅实时在线人数、底分与容量
*/
func (roomOpsManager *RoomOpsManager) HandleListAreaHalls() (any, error) {
	if !rpc.HasDefaultCluster() {
		return nil, httputil.ServiceUnavailable("cluster rpc unavailable")
	}
	ans, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.GetAreaHallList, &rpcpb.CenterGetAreaHallListAsk{})
	if err != nil || ans == nil || !ans.GetOk() {
		return nil, httputil.ServiceUnavailable("查询中心服 7 档区域大厅失败")
	}
	resp := &clientpb.GetAreaHallListResp{}
	_ = proto.Unmarshal(ans.GetAreaHallListRaw(), resp)
	items := make([]map[string]any, 0, len(resp.GetAreas()))
	for _, a := range resp.GetAreas() {
		items = append(items, map[string]any{
			"areaId":      a.GetAreaId(),
			"areaType":    int32(a.GetAreaType()),
			"name":        a.GetName(),
			"baseMoney":   a.GetBaseMoney(),
			"minCoins":    a.GetMinCoins(),
			"capacity":    a.GetCapacity(),
			"onlineCount": a.GetOnlineCount(),
		})
	}
	return items, nil
}

/*
功能: HandleListActiveRooms 从 Center 分页查询全服活跃郑州麻将房间列表
*/
func (roomOpsManager *RoomOpsManager) HandleListActiveRooms(page int32, pageSize int32, roomID string, areaID int32) (map[string]any, error) {
	if !rpc.HasDefaultCluster() {
		return nil, httputil.ServiceUnavailable("cluster rpc unavailable")
	}
	ans, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.ListActiveRooms, &rpcpb.CenterListActiveRoomsAsk{
		Page:     page,
		PageSize: pageSize,
		RoomId:   strings.TrimSpace(roomID),
		AreaId:   areaID,
	})
	if err != nil || ans == nil {
		return nil, httputil.ServiceUnavailable("查询中心服活跃房间列表失败")
	}
	items := make([]map[string]any, 0, len(ans.GetItems()))
	for _, it := range ans.GetItems() {
		items = append(items, map[string]any{
			"roomId":      it.GetRoomId(),
			"roomUuid":    it.GetRoomUuid(),
			"roomNodeId":  it.GetRoomNodeId(),
			"areaId":      it.GetAreaId(),
			"baseMoney":   it.GetBaseMoney(),
			"ownerId":     it.GetOwnerId(),
			"playerCount": it.GetPlayerCount(),
			"playing":     it.GetPlaying(),
			"createdAt":   it.GetCreatedAt(),
		})
	}
	return map[string]any{
		"total": ans.GetTotal(),
		"items": items,
	}, nil
}

/*
功能: HandleGetRoomDetail 查询指定 6 位房号的实时牌桌详情与 4 座位状态
*/
func (roomOpsManager *RoomOpsManager) HandleGetRoomDetail(roomID string) (map[string]any, error) {
	trimmed := strings.TrimSpace(roomID)
	if trimmed == "" {
		return nil, httputil.BadRequest("roomId 不能为空")
	}
	routeAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryRoomRoute, &rpcpb.CenterQueryRoomRouteAsk{RoomId: trimmed})
	if err != nil || routeAns == nil {
		return nil, httputil.ServiceUnavailable("查询中心服房间路由失败")
	}
	if !routeAns.GetFound() {
		return nil, httputil.NotFound("房间不存在或已解散")
	}

	snapAns, err := rpc.CallRoom(routeAns.GetRoomNodeId(), rpcpb.RoomRpcServiceClient.GetRoomSnapshot, &rpcpb.RoomGetSnapshotAsk{
		RoomId: trimmed,
	})
	if err != nil || snapAns == nil || !snapAns.GetFound() {
		return nil, httputil.NotFound("目标 Room 节点上未找到该活跃房间")
	}

	pbSnap := &clientpb.RoomSnapshot{}
	_ = proto.Unmarshal(snapAns.GetRoomSnapshotRaw(), pbSnap)
	seats := make([]map[string]any, 0, len(pbSnap.GetSeats()))
	for _, s := range pbSnap.GetSeats() {
		seats = append(seats, map[string]any{
			"seatIndex": s.GetSeatIndex(),
			"playerId":  s.GetPlayerId(),
			"nickname":  s.GetNickname(),
			"coins":     s.GetCoins(),
			"online":    s.GetOnline(),
			"ready":     s.GetReady(),
			"trustee":   s.GetTrustee(),
			"clientIp":  s.GetClientIp(),
		})
	}
	return map[string]any{
		"roomId":       snapAns.GetRoomId(),
		"roomUuid":     snapAns.GetRoomUuid(),
		"roomNodeId":   routeAns.GetRoomNodeId(),
		"areaId":       snapAns.GetAreaId(),
		"baseMoney":    snapAns.GetBaseMoney(),
		"phase":        snapAns.GetPhase(),
		"numOfGames":   snapAns.GetNumOfGames(),
		"remainNormal": snapAns.GetRemainNormal(),
		"remainGang":   snapAns.GetRemainGang(),
		"fanTile":      snapAns.GetFanTile(),
		"hunTile":      snapAns.GetHunTile(),
		"createTime":   snapAns.GetCreateTime(),
		"seats":        seats,
	}, nil
}

/*
功能: HandleForceDissolveRoom 管理员一键强制解散指定房间并写入操作审计日志
*/
func (roomOpsManager *RoomOpsManager) HandleForceDissolveRoom(
	principal *httputil.AdminPrincipal,
	remoteIP string,
	req *model.ForceDissolveRoomRequest,
) (map[string]any, error) {
	roomID := strings.TrimSpace(req.RoomID)
	if roomID == "" {
		return nil, httputil.BadRequest("roomId 不能为空")
	}
	routeAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryRoomRoute, &rpcpb.CenterQueryRoomRouteAsk{RoomId: roomID})
	if err != nil || routeAns == nil || !routeAns.GetFound() {
		return nil, httputil.NotFound("房间不存在或已结束")
	}
	reason := strings.TrimSpace(req.Reason)
	if reason == "" {
		reason = "管理员强制解散"
	}
	ans, rpcErr := rpc.CallRoom(routeAns.GetRoomNodeId(), rpcpb.RoomRpcServiceClient.ForceDissolveRoom, &rpcpb.RoomForceDissolveAsk{
		RoomId:   roomID,
		Operator: principal.Username,
		Reason:   reason,
	})
	if rpcErr != nil || ans == nil || !ans.GetOk() {
		msg := "强解房间失败"
		if ans != nil && ans.GetMessage() != "" {
			msg = ans.GetMessage()
		}
		return nil, httputil.ServiceUnavailable(msg)
	}
	_, _ = rpc.CallCenter(rpcpb.CenterRpcServiceClient.ReleaseRoomRoute, &rpcpb.CenterReleaseRoomRouteAsk{
		RoomId:     roomID,
		RoomUuid:   routeAns.GetRoomUuid(),
		RoomNodeId: routeAns.GetRoomNodeId(),
		AreaId:     routeAns.GetAreaId(),
	})
	roomOpsManager.authService.RecordAuditLog(
		principal.Username, "room", "room.force_dissolve",
		"room:"+roomID,
		fmt.Sprintf("roomNodeId=%d reason=%s", routeAns.GetRoomNodeId(), reason),
		true, "ok", remoteIP,
	)
	return map[string]any{
		"roomId":  roomID,
		"message": ans.GetMessage(),
	}, nil
}

/*
功能: HandleListGameRecords 按房间号或玩家 ID 检索郑州麻将历史小局结算记录
*/
func (roomOpsManager *RoomOpsManager) HandleListGameRecords(rawRoomID string, rawPlayerID string) ([]*db.DbGameRecord, error) {
	if mongo.Db.DbGameRecord == nil {
		return nil, httputil.ServiceUnavailable("game record db unavailable")
	}
	schema := mongo.Schema[db.DbGameRecord]()
	var filter mongo.Filter[db.DbGameRecord] = mongo.All[db.DbGameRecord]()
	if roomID := strings.TrimSpace(rawRoomID); roomID != "" {
		filter = mongo.Eq(schema, &schema.RoomID, roomID)
	} else if pidStr := strings.TrimSpace(rawPlayerID); pidStr != "" {
		if pid, err := strconv.ParseInt(pidStr, 10, 64); err == nil && pid > 0 {
			filter = mongo.Contains(schema, &schema.PlayerIDs, pid)
		}
	}
	docs, err := mongo.Db.DbGameRecord.FindMany(filter, mongo.SortBy(mongo.Desc(schema, &schema.CreateTime)), 50)
	if err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}
	return docs, nil
}

/*
功能: HandleGetClock 查询全集群当前逻辑时钟状态
*/
func (roomOpsManager *RoomOpsManager) HandleGetClock() (map[string]any, error) {
	ans, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.GetClockOffset, &rpcpb.CenterGetClockOffsetAsk{})
	if err != nil || ans == nil {
		return map[string]any{
			"offsetMs":     clock.OffsetMillis(),
			"serverTimeMs": clock.NowMillis(),
		}, nil
	}
	clock.SetOffsetMillis(ans.GetOffsetMs())
	return map[string]any{
		"physicalTimeMs": ans.GetServerTimeMs() - ans.GetOffsetMs(),
		"offsetMs":       ans.GetOffsetMs(),
		"serverTimeMs":   ans.GetServerTimeMs(),
	}, nil
}

/*
功能: HandleAdvanceClock 管理员快进或重置全集群逻辑时钟
*/
func (roomOpsManager *RoomOpsManager) HandleAdvanceClock(
	principal *httputil.AdminPrincipal,
	remoteIP string,
	req *model.ClockAdvanceRequest,
) (map[string]any, error) {
	ans, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.SyncClockAdvance, &rpcpb.CenterSyncClockAdvanceAsk{
		DeltaMs:   req.DeltaSeconds * 1000,
		ResetZero: req.ResetZero,
	})
	if err != nil || ans == nil || !ans.GetOk() {
		return nil, httputil.ServiceUnavailable("调整中心服逻辑时钟失败")
	}
	clock.SetOffsetMillis(ans.GetOffsetMs())
	roomOpsManager.authService.RecordAuditLog(
		principal.Username, "clock", "clock.advance", "global_clock",
		fmt.Sprintf("deltaSec=%d resetZero=%v newOffsetMs=%d", req.DeltaSeconds, req.ResetZero, ans.GetOffsetMs()),
		true, "ok", remoteIP,
	)
	return map[string]any{
		"physicalTimeMs": ans.GetServerTimeMs() - ans.GetOffsetMs(),
		"offsetMs":       ans.GetOffsetMs(),
		"serverTimeMs":   ans.GetServerTimeMs(),
	}, nil
}
