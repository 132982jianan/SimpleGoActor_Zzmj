package roomops

import (
	"strconv"

	"simplegoactor/server/insight/modules/gateway/httputil"
	"simplegoactor/server/insight/modules/roomops/manager"
	"simplegoactor/server/insight/modules/roomops/model"
)

/*
Insight 郑州麻将场次与房间监控、强解、战绩与时钟运维领域对外唯一服务入口
*/
type RoomOpsService struct {
	roomOpsManager *manager.RoomOpsManager `inject:""` //执行场次监控、活跃房间查询、强解、战绩检索与逻辑时钟控制
}

func (roomOpsService *RoomOpsService) HandleListAreaHalls(_ *httputil.AdminContext) (any, error) {
	return roomOpsService.roomOpsManager.HandleListAreaHalls()
}

func (roomOpsService *RoomOpsService) HandleListActiveRooms(adminContext *httputil.AdminContext) (any, error) {
	q := adminContext.Request.URL.Query()
	page, _ := strconv.Atoi(q.Get("page"))
	pageSize, _ := strconv.Atoi(q.Get("pageSize"))
	areaID, _ := strconv.Atoi(q.Get("areaId"))
	return roomOpsService.roomOpsManager.HandleListActiveRooms(int32(page), int32(pageSize), q.Get("roomId"), int32(areaID))
}

func (roomOpsService *RoomOpsService) HandleGetRoomDetail(adminContext *httputil.AdminContext) (any, error) {
	return roomOpsService.roomOpsManager.HandleGetRoomDetail(adminContext.Request.URL.Query().Get("roomId"))
}

func (roomOpsService *RoomOpsService) HandleForceDissolveRoom(adminContext *httputil.AdminContext, req *model.ForceDissolveRoomRequest) (any, error) {
	return roomOpsService.roomOpsManager.HandleForceDissolveRoom(adminContext.Principal, adminContext.RemoteIP, req)
}

func (roomOpsService *RoomOpsService) HandleListGameRecords(adminContext *httputil.AdminContext) (any, error) {
	q := adminContext.Request.URL.Query()
	return roomOpsService.roomOpsManager.HandleListGameRecords(q.Get("roomId"), q.Get("playerId"))
}

func (roomOpsService *RoomOpsService) HandleGetClock(_ *httputil.AdminContext) (any, error) {
	return roomOpsService.roomOpsManager.HandleGetClock()
}

func (roomOpsService *RoomOpsService) HandleAdvanceClock(adminContext *httputil.AdminContext, req *model.ClockAdvanceRequest) (any, error) {
	return roomOpsService.roomOpsManager.HandleAdvanceClock(adminContext.Principal, adminContext.RemoteIP, req)
}
