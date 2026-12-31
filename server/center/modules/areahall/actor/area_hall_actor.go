package actor

import "simplegoactor/server/common/actor"

// AreaHallActor Center 节点全局唯一的 7 档区域大厅与房间目录无锁 Actor
// 串行管理 1~6 档金币场匹配队列、7 档自定房分页列表、6 位房号分配与 Room 节点负载均衡。
type AreaHallActor = actor.Actor[AreaHallActorID, *AreaHallActorState]
