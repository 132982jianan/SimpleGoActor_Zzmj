package actorhandler

import (
	"simplegoactor/server/center/modules/onlineroute"
	onlinerouteactor "simplegoactor/server/center/modules/onlineroute/actor"
	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/proto/rpcpb"
)

/*
Center 节点 OnlineRouteActor 消息注册器（实现 di.ActorHandler）
*/
type OnlineRouteActorHandler struct {
	onlineRouteService *onlineroute.OnlineRouteService `inject:""` //处理全服在线路由登记、注销与查询
}

/*
功能: RegisterActorHandlers 注册 OnlineRouteActor 全部邮箱消息处理器
*/
func (onlineRouteActorHandler *OnlineRouteActorHandler) RegisterActorHandlers() {
	routeBuilder := actor.Serve[onlinerouteactor.OnlineRouteActorID, *onlinerouteactor.OnlineRouteActorState]()

	/***************玩家请求***************/

	//功能：（Game.AccountActor -> Center.OnlineRouteActor）登记玩家最新所在 Game 节点并返回旧在线连接供互踢。
	actor.ProtoRequestSpawn[*rpcpb.CenterRegisterOnlineAsk, *rpcpb.CenterRegisterOnlineAnswer](routeBuilder, onlineRouteActorHandler.onlineRouteService.HandleRegisterOnline)

	//功能：（Game.AccountActor -> Center.OnlineRouteActor）会话断开时按 sessionId 幂等注销玩家在线路由。
	actor.ProtoRequestSpawn[*rpcpb.CenterUnregisterOnlineAsk, *rpcpb.CenterUnregisterOnlineAnswer](routeBuilder, onlineRouteActorHandler.onlineRouteService.HandleUnregisterOnline)

	/***************非玩家请求***************/

	//功能：（Insight / Room -> Center.OnlineRouteActor）按 playerId 或 accountKey 定位玩家当前所在 Game 节点。
	actor.ProtoRequestSpawn[*rpcpb.CenterQueryOnlineAsk, *rpcpb.CenterQueryOnlineAnswer](routeBuilder, onlineRouteActorHandler.onlineRouteService.HandleQueryOnline)

	//功能：（Center.OnlineRouteService.Stop -> Center.OnlineRouteActor）优雅停服关闭在线路由 Actor。
	actor.ProtoRequest[*rpcpb.CenterActorShutdownAsk, *rpcpb.CenterActorShutdownAnswer](routeBuilder, onlineRouteActorHandler.onlineRouteService.HandleShutdown)
}
