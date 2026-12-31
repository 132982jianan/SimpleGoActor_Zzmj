package actor

import "simplegoactor/server/common/actor"

// OnlineRouteActor 全服玩家在线路由与跨 Game 节点顶号仲裁 Actor
type OnlineRouteActor = actor.Actor[OnlineRouteActorID, *OnlineRouteActorState]
