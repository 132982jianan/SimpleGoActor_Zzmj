package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy"
)

/*
玩家手动开启/取消托管协议处理器
*/
type MsgRoomTrusteeHandler struct {
	roomProxyService *roomproxy.RoomProxyService `inject:""` //代理转发郑州麻将牌桌指令
}

func (h *MsgRoomTrusteeHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.RoomTrusteeReq) {
	h.roomProxyService.HandleRoomTrustee(playerActor, req)
}
