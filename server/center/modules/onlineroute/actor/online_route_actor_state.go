package actor

import "simplegoactor/server/center/modules/onlineroute/model"

/*
OnlineRouteActor 独占内存状态（零互斥锁）
*/
type OnlineRouteActorState struct {
	Account2SessionMap map[string]*model.OnlineSessionEntry //accountKey -> 在线占位条目
	Player2SessionMap  map[int64]*model.OnlineSessionEntry  //playerID -> 在线占位条目
}
