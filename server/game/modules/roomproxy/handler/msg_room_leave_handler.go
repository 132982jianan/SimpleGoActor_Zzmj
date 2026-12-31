package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy"
)

/*
未开局非房主退房协议处理器
*/
type MsgRoomLeaveHandler struct {
	roomProxyService *roomproxy.RoomProxyService `inject:""` //将客户端牌桌与房内聊天指令代理转发至目标独立 Room 节点
}

/*
功能: Handle 处理客户端 RoomLeaveReq 请求并转发至独立 Room 节点
*/
func (msgRoomLeaveHandler *MsgRoomLeaveHandler) Handle(playerActor *playeractor.PlayerActor, _ *clientpb.RoomLeaveReq) {
	msgRoomLeaveHandler.roomProxyService.HandleRoomLeave(playerActor)
}
