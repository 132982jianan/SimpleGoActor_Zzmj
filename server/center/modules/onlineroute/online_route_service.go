package onlineroute

import (
	"simplegoactor/server/center/modules/onlineroute/actor"
	"simplegoactor/server/center/modules/onlineroute/manager"
	commonactor "simplegoactor/server/common/actor"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/proto/rpcpb"
)

/*
全服在线路由服务对外唯一入口（托管 OnlineRouteActor 生命周期与调用转发）
*/
type OnlineRouteService struct {
	onlineRouteManager *manager.OnlineRouteManager `inject:""` //在唯一 OnlineRouteActor 内维护玩家在线路由与顶号仲裁
}

/*
功能: Name 返回服务名称
*/
func (onlineRouteService *OnlineRouteService) Name() string {
	return "OnlineRouteService"
}

/*
功能: Order 返回业务模块启动优先级
*/
func (onlineRouteService *OnlineRouteService) Order() int {
	return di.OrderBusiness
}

/*
功能: Init 无额外初始化动作
*/
func (onlineRouteService *OnlineRouteService) Init() error {
	return nil
}

/*
功能: Start 启动完成
*/
func (onlineRouteService *OnlineRouteService) Start() error {
	return nil
}

/*
功能: Stop 优雅停服关闭全局 OnlineRouteActor
*/
func (onlineRouteService *OnlineRouteService) Stop() error {
	_, _ = commonactor.CallProto[*rpcpb.CenterActorShutdownAnswer](
		actor.OnlineRouteActorID{SingletonID: actor.OnlineRouteSingletonID},
		&rpcpb.CenterActorShutdownAsk{},
	)
	return nil
}

/*
功能: CallOnlineRouteActorRegister 登记玩家最新在线路由并检测旧会话
*/
func (onlineRouteService *OnlineRouteService) CallOnlineRouteActorRegister(
	ask *rpcpb.CenterRegisterOnlineAsk,
) (*rpcpb.CenterRegisterOnlineAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterRegisterOnlineAnswer](
		actor.OnlineRouteActorID{SingletonID: actor.OnlineRouteSingletonID},
		ask,
	)
}

/*
功能: CallOnlineRouteActorUnregister 注销玩家在线路由
*/
func (onlineRouteService *OnlineRouteService) CallOnlineRouteActorUnregister(
	ask *rpcpb.CenterUnregisterOnlineAsk,
) (*rpcpb.CenterUnregisterOnlineAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterUnregisterOnlineAnswer](
		actor.OnlineRouteActorID{SingletonID: actor.OnlineRouteSingletonID},
		ask,
	)
}

/*
功能: CallOnlineRouteActorQuery 查询指定玩家当前在线节点
*/
func (onlineRouteService *OnlineRouteService) CallOnlineRouteActorQuery(
	ask *rpcpb.CenterQueryOnlineAsk,
) (*rpcpb.CenterQueryOnlineAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterQueryOnlineAnswer](
		actor.OnlineRouteActorID{SingletonID: actor.OnlineRouteSingletonID},
		ask,
	)
}

/*
功能: HandleRegisterOnline ActorHandler 回调：登记在线占位
*/
func (onlineRouteService *OnlineRouteService) HandleRegisterOnline(
	onlineRouteActor *actor.OnlineRouteActor,
	ask *rpcpb.CenterRegisterOnlineAsk,
) (*rpcpb.CenterRegisterOnlineAnswer, error) {
	return onlineRouteService.onlineRouteManager.HandleRegisterOnline(onlineRouteActor, ask)
}

/*
功能: HandleUnregisterOnline ActorHandler 回调：注销在线占位
*/
func (onlineRouteService *OnlineRouteService) HandleUnregisterOnline(
	onlineRouteActor *actor.OnlineRouteActor,
	ask *rpcpb.CenterUnregisterOnlineAsk,
) (*rpcpb.CenterUnregisterOnlineAnswer, error) {
	return onlineRouteService.onlineRouteManager.HandleUnregisterOnline(onlineRouteActor, ask)
}

/*
功能: HandleQueryOnline ActorHandler 回调：查询在线路由
*/
func (onlineRouteService *OnlineRouteService) HandleQueryOnline(
	onlineRouteActor *actor.OnlineRouteActor,
	ask *rpcpb.CenterQueryOnlineAsk,
) (*rpcpb.CenterQueryOnlineAnswer, error) {
	return onlineRouteService.onlineRouteManager.HandleQueryOnline(onlineRouteActor, ask)
}

/*
功能: HandleShutdown ActorHandler 回调：停服关闭
*/
func (onlineRouteService *OnlineRouteService) HandleShutdown(
	onlineRouteActor *actor.OnlineRouteActor,
	_ *rpcpb.CenterActorShutdownAsk,
) (*rpcpb.CenterActorShutdownAnswer, error) {
	return onlineRouteService.onlineRouteManager.HandleShutdown(onlineRouteActor)
}
