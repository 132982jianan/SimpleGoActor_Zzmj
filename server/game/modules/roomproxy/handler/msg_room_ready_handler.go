package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy"
)

/*
玩家切换准备/取消准备协议处理器
*/
type MsgRoomReadyHandler struct {
	roomProxyService *roomproxy.RoomProxyService `inject:""` //将客户端牌桌与房内聊天指令代理转发至目标独立 Room 节点
}

func (msgRoomReadyHandler *MsgRoomReadyHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.RoomReadyReq) {
	msgRoomReadyHandler.roomProxyService.HandleRoomReady(playerActor, req)
}
