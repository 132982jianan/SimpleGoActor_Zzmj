package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy"
)

/*
指定方位玩家第 2 次掷骰子协议处理器
*/
type MsgRoomRollDice2Handler struct {
	roomProxyService *roomproxy.RoomProxyService `inject:""` //代理转发郑州麻将牌桌指令
}

func (h *MsgRoomRollDice2Handler) Handle(playerActor *playeractor.PlayerActor, _ *clientpb.RoomRollDice2Req) {
	h.roomProxyService.HandleRoomRollDice2(playerActor)
}
