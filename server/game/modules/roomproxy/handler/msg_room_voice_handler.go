package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy"
)

/*
房内 Web 语音消息协议处理器
*/
type MsgRoomVoiceHandler struct {
	roomProxyService *roomproxy.RoomProxyService `inject:""` //将客户端牌桌与房内聊天指令代理转发至目标独立 Room 节点
}

/*
功能: Handle 处理客户端 RoomVoiceReq 请求并转发至独立 Room 节点
*/
func (msgRoomVoiceHandler *MsgRoomVoiceHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.RoomVoiceReq) {
	msgRoomVoiceHandler.roomProxyService.HandleRoomVoice(playerActor, req)
}
