package areahall

import (
	"time"

	"simplegoactor/server/center/modules/areahall/actor"
	"simplegoactor/server/center/modules/areahall/manager"
	commonactor "simplegoactor/server/common/actor"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/proto/rpcpb"
)

/*
Center 7 档区域大厅与房间目录对外唯一服务入口（托管 AreaHallActor 生命周期与 5 秒匹配配桌 Tick）
*/
type AreaHallService struct {
	areaHallManager *manager.AreaHallManager `inject:""` //在唯一 AreaHallActor 内执行匹配队列、自定房列表与房号路由
	stopTickCh      chan struct{}                        //停止周期配桌协程通道
}

/*
功能: Name 返回服务名称
*/
func (areaHallService *AreaHallService) Name() string {
	return "AreaHallService"
}

/*
功能: Order 返回业务模块启动优先级
*/
func (areaHallService *AreaHallService) Order() int {
	return di.OrderBusiness
}

/*
功能: Init 初始化停止通道
*/
func (areaHallService *AreaHallService) Init() error {
	areaHallService.stopTickCh = make(chan struct{})
	return nil
}

/*
功能: Start 启动金币匹配场周期配桌定时驱动（按 Luban GlobalConfig.MatchIntervalSec，默认 5 秒）
*/
func (areaHallService *AreaHallService) Start() error {
	intervalSec := int(config.Global().MatchIntervalSec)
	if intervalSec <= 0 {
		intervalSec = 5
	}
	stopCh := areaHallService.stopTickCh
	go func() {
		ticker := time.NewTicker(time.Duration(intervalSec) * time.Second)
		defer ticker.Stop()
		for {
			select {
			case <-stopCh:
				return
			case <-ticker.C:
				_, _ = commonactor.CallProto[*rpcpb.AreaHallMatchTickAnswer](
					actor.AreaHallActorID{SingletonID: actor.AreaHallSingletonID},
					&rpcpb.AreaHallMatchTickAsk{},
				)
			}
		}
	}()
	return nil
}

/*
功能: Stop 停止周期配桌协程并优雅关闭全局 AreaHallActor
*/
func (areaHallService *AreaHallService) Stop() error {
	if areaHallService.stopTickCh != nil {
		close(areaHallService.stopTickCh)
		areaHallService.stopTickCh = nil
	}
	_, _ = commonactor.CallProto[*rpcpb.CenterActorShutdownAnswer](
		actor.AreaHallActorID{SingletonID: actor.AreaHallSingletonID},
		&rpcpb.CenterActorShutdownAsk{},
	)
	return nil
}

// ==================== 对外 CallAreaHallActor* 强类型封装 ====================

func (areaHallService *AreaHallService) CallAreaHallActorGetList(ask *rpcpb.CenterGetAreaHallListAsk) (*rpcpb.CenterGetAreaHallListAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterGetAreaHallListAnswer](actor.AreaHallActorID{SingletonID: actor.AreaHallSingletonID}, ask)
}

func (areaHallService *AreaHallService) CallAreaHallActorEnter(ask *rpcpb.CenterEnterAreaHallAsk) (*rpcpb.CenterEnterAreaHallAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterEnterAreaHallAnswer](actor.AreaHallActorID{SingletonID: actor.AreaHallSingletonID}, ask)
}

func (areaHallService *AreaHallService) CallAreaHallActorLeave(ask *rpcpb.CenterLeaveAreaHallAsk) (*rpcpb.CenterLeaveAreaHallAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterLeaveAreaHallAnswer](actor.AreaHallActorID{SingletonID: actor.AreaHallSingletonID}, ask)
}

func (areaHallService *AreaHallService) CallAreaHallActorListCustomRooms(ask *rpcpb.CenterListCustomRoomsAsk) (*rpcpb.CenterListCustomRoomsAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterListCustomRoomsAnswer](actor.AreaHallActorID{SingletonID: actor.AreaHallSingletonID}, ask)
}

func (areaHallService *AreaHallService) CallAreaHallActorAllocCustomRoom(ask *rpcpb.CenterAllocCustomRoomAsk) (*rpcpb.CenterAllocCustomRoomAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterAllocCustomRoomAnswer](actor.AreaHallActorID{SingletonID: actor.AreaHallSingletonID}, ask)
}

func (areaHallService *AreaHallService) CallAreaHallActorQueryRoomRoute(ask *rpcpb.CenterQueryRoomRouteAsk) (*rpcpb.CenterQueryRoomRouteAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterQueryRoomRouteAnswer](actor.AreaHallActorID{SingletonID: actor.AreaHallSingletonID}, ask)
}

func (areaHallService *AreaHallService) CallAreaHallActorUpdateRoomMeta(ask *rpcpb.CenterUpdateRoomMetaAsk) (*rpcpb.CenterUpdateRoomMetaAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterUpdateRoomMetaAnswer](actor.AreaHallActorID{SingletonID: actor.AreaHallSingletonID}, ask)
}

func (areaHallService *AreaHallService) CallAreaHallActorReleaseRoomRoute(ask *rpcpb.CenterReleaseRoomRouteAsk) (*rpcpb.CenterReleaseRoomRouteAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterReleaseRoomRouteAnswer](actor.AreaHallActorID{SingletonID: actor.AreaHallSingletonID}, ask)
}

func (areaHallService *AreaHallService) CallAreaHallActorListActiveRooms(ask *rpcpb.CenterListActiveRoomsAsk) (*rpcpb.CenterListActiveRoomsAnswer, error) {
	return commonactor.CallProto[*rpcpb.CenterListActiveRoomsAnswer](actor.AreaHallActorID{SingletonID: actor.AreaHallSingletonID}, ask)
}

// ==================== ActorHandler 邮箱回调 ====================

func (areaHallService *AreaHallService) HandleGetAreaHallList(a *actor.AreaHallActor, ask *rpcpb.CenterGetAreaHallListAsk) (*rpcpb.CenterGetAreaHallListAnswer, error) {
	return areaHallService.areaHallManager.HandleGetAreaHallList(a, ask)
}

func (areaHallService *AreaHallService) HandleEnterAreaHall(a *actor.AreaHallActor, ask *rpcpb.CenterEnterAreaHallAsk) (*rpcpb.CenterEnterAreaHallAnswer, error) {
	return areaHallService.areaHallManager.HandleEnterAreaHall(a, ask)
}

func (areaHallService *AreaHallService) HandleLeaveAreaHall(a *actor.AreaHallActor, ask *rpcpb.CenterLeaveAreaHallAsk) (*rpcpb.CenterLeaveAreaHallAnswer, error) {
	return areaHallService.areaHallManager.HandleLeaveAreaHall(a, ask)
}

func (areaHallService *AreaHallService) HandleListCustomRooms(a *actor.AreaHallActor, ask *rpcpb.CenterListCustomRoomsAsk) (*rpcpb.CenterListCustomRoomsAnswer, error) {
	return areaHallService.areaHallManager.HandleListCustomRooms(a, ask)
}

func (areaHallService *AreaHallService) HandleAllocCustomRoom(a *actor.AreaHallActor, ask *rpcpb.CenterAllocCustomRoomAsk) (*rpcpb.CenterAllocCustomRoomAnswer, error) {
	return areaHallService.areaHallManager.HandleAllocCustomRoom(a, ask)
}

func (areaHallService *AreaHallService) HandleQueryRoomRoute(a *actor.AreaHallActor, ask *rpcpb.CenterQueryRoomRouteAsk) (*rpcpb.CenterQueryRoomRouteAnswer, error) {
	return areaHallService.areaHallManager.HandleQueryRoomRoute(a, ask)
}

func (areaHallService *AreaHallService) HandleUpdateRoomMeta(a *actor.AreaHallActor, ask *rpcpb.CenterUpdateRoomMetaAsk) (*rpcpb.CenterUpdateRoomMetaAnswer, error) {
	return areaHallService.areaHallManager.HandleUpdateRoomMeta(a, ask)
}

func (areaHallService *AreaHallService) HandleReleaseRoomRoute(a *actor.AreaHallActor, ask *rpcpb.CenterReleaseRoomRouteAsk) (*rpcpb.CenterReleaseRoomRouteAnswer, error) {
	return areaHallService.areaHallManager.HandleReleaseRoomRoute(a, ask)
}

func (areaHallService *AreaHallService) HandleListActiveRooms(a *actor.AreaHallActor, ask *rpcpb.CenterListActiveRoomsAsk) (*rpcpb.CenterListActiveRoomsAnswer, error) {
	return areaHallService.areaHallManager.HandleListActiveRooms(a, ask)
}

func (areaHallService *AreaHallService) HandleMatchTick(a *actor.AreaHallActor, ask *rpcpb.AreaHallMatchTickAsk) (*rpcpb.AreaHallMatchTickAnswer, error) {
	return areaHallService.areaHallManager.HandleMatchTick(a, ask)
}

func (areaHallService *AreaHallService) HandleShutdown(a *actor.AreaHallActor, _ *rpcpb.CenterActorShutdownAsk) (*rpcpb.CenterActorShutdownAnswer, error) {
	return areaHallService.areaHallManager.HandleShutdown(a)
}
