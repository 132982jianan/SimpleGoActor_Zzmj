package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy"
)

/*
玩家杠牌协议处理器
*/
type MsgRoomGangHandler struct {
	roomProxyService *roomproxy.RoomProxyService `inject:""` //将客户端牌桌与房内聊天指令代理转发至目标独立 Room 节点
}

/*
功能: Handle 处理客户端 RoomGangReq 请求并转发至独立 Room 节点
*/
func (msgRoomGangHandler *MsgRoomGangHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.RoomGangReq) {
	msgRoomGangHandler.roomProxyService.HandleRoomGang(playerActor, req)
}
