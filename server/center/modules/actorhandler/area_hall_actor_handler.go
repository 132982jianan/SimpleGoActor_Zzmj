package actorhandler

import (
	"simplegoactor/server/center/modules/areahall"
	areahallactor "simplegoactor/server/center/modules/areahall/actor"
	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/proto/rpcpb"
)

/*
Center 节点 AreaHallActor 消息注册器（实现 di.ActorHandler）
*/
type AreaHallActorHandler struct {
	areaHallService *areahall.AreaHallService `inject:""` //处理 7 档区域大厅匹配、自定房目录与 6 位房号路由
}

/*
功能: RegisterActorHandlers 注册 AreaHallActor 全部邮箱消息处理器
*/
func (areaHallActorHandler *AreaHallActorHandler) RegisterActorHandlers() {
	hallBuilder := actor.Serve[areahallactor.AreaHallActorID, *areahallactor.AreaHallActorState]()

	/***************玩家请求***************/

	//功能：（Game.PlayerActor -> Center.AreaHallActor）拉取 7 个区域大厅实时在线人数。
	actor.ProtoRequestSpawn[*rpcpb.CenterGetAreaHallListAsk, *rpcpb.CenterGetAreaHallListAnswer](hallBuilder, areaHallActorHandler.areaHallService.HandleGetAreaHallList)

	//功能：（Game.PlayerActor -> Center.AreaHallActor）进入区域大厅（1~6 进队列，7 进自定场）。
	actor.ProtoRequestSpawn[*rpcpb.CenterEnterAreaHallAsk, *rpcpb.CenterEnterAreaHallAnswer](hallBuilder, areaHallActorHandler.areaHallService.HandleEnterAreaHall)

	//功能：（Game.PlayerActor -> Center.AreaHallActor）离开区域大厅或取消匹配排队。
	actor.ProtoRequestSpawn[*rpcpb.CenterLeaveAreaHallAsk, *rpcpb.CenterLeaveAreaHallAnswer](hallBuilder, areaHallActorHandler.areaHallService.HandleLeaveAreaHall)

	//功能：（Game.PlayerActor -> Center.AreaHallActor）分页查询第 7 档自定房列表。
	actor.ProtoRequestSpawn[*rpcpb.CenterListCustomRoomsAsk, *rpcpb.CenterListCustomRoomsAnswer](hallBuilder, areaHallActorHandler.areaHallService.HandleListCustomRooms)

	//功能：（Game.PlayerActor -> Center.AreaHallActor）为自定房分配全局唯一 6 位房号并挑选低负载 Room 节点。
	actor.ProtoRequestSpawn[*rpcpb.CenterAllocCustomRoomAsk, *rpcpb.CenterAllocCustomRoomAnswer](hallBuilder, areaHallActorHandler.areaHallService.HandleAllocCustomRoom)

	//功能：（Game.PlayerActor -> Center.AreaHallActor）查询指定 6 位房号当前所在的 Room 节点。
	actor.ProtoRequestSpawn[*rpcpb.CenterQueryRoomRouteAsk, *rpcpb.CenterQueryRoomRouteAnswer](hallBuilder, areaHallActorHandler.areaHallService.HandleQueryRoomRoute)

	/***************非玩家请求***************/

	//功能：（Room.RoomActor -> Center.AreaHallActor）异步同步自定房人数、房主与开局状态。
	actor.ProtoRequestSpawn[*rpcpb.CenterUpdateRoomMetaAsk, *rpcpb.CenterUpdateRoomMetaAnswer](hallBuilder, areaHallActorHandler.areaHallService.HandleUpdateRoomMeta)

	//功能：（Room.RoomActor -> Center.AreaHallActor）房间销毁后释放 6 位房号路由并扣减负载计数。
	actor.ProtoRequestSpawn[*rpcpb.CenterReleaseRoomRouteAsk, *rpcpb.CenterReleaseRoomRouteAnswer](hallBuilder, areaHallActorHandler.areaHallService.HandleReleaseRoomRoute)

	//功能：（Insight -> Center.AreaHallActor）分页列出全服活跃房间目录供运维监控。
	actor.ProtoRequestSpawn[*rpcpb.CenterListActiveRoomsAsk, *rpcpb.CenterListActiveRoomsAnswer](hallBuilder, areaHallActorHandler.areaHallService.HandleListActiveRooms)

	//功能：（Center.AreaHallService.Tick -> Center.AreaHallActor）每 5 秒检查 1~6 档匹配队列凑满 4 人建房。
	actor.ProtoRequestSpawn[*rpcpb.AreaHallMatchTickAsk, *rpcpb.AreaHallMatchTickAnswer](hallBuilder, areaHallActorHandler.areaHallService.HandleMatchTick)

	//功能：（Center.AreaHallService.Stop -> Center.AreaHallActor）优雅停服关闭全局区域大厅 Actor。
	actor.ProtoRequest[*rpcpb.CenterActorShutdownAsk, *rpcpb.CenterActorShutdownAnswer](hallBuilder, areaHallActorHandler.areaHallService.HandleShutdown)
}
