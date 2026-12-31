package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy"
)

/*
庄家第 1 次掷骰子协议处理器
*/
type MsgRoomRollDice1Handler struct {
	roomProxyService *roomproxy.RoomProxyService `inject:""` //代理转发郑州麻将牌桌指令
}

func (h *MsgRoomRollDice1Handler) Handle(playerActor *playeractor.PlayerActor, _ *clientpb.RoomRollDice1Req) {
	h.roomProxyService.HandleRoomRollDice1(playerActor)
}
