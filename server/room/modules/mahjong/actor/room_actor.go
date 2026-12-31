package actor

import "simplegoactor/server/common/actor"

// RoomActor 单个 6 位房间号独占的郑州麻将牌桌无锁 Actor
// 串行处理 4 座位入座、两次掷骰子、翻牌定混儿、摸打碰杠自摸胡、15 秒超时托管、实时金币结算与 4% 抽水。
type RoomActor = actor.Actor[RoomActorID, *RoomActorState]
