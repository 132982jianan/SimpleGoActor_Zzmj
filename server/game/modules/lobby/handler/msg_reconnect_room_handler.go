package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
断线重连恢复房间协议处理器
*/
type MsgReconnectRoomHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //恢复玩家在未结束房间中的路由并拉取全量牌局快照
}

/*
功能: Handle 处理断线重连恢复房间请求
*/
func (msgReconnectRoomHandler *MsgReconnectRoomHandler) Handle(playerActor *playeractor.PlayerActor, reconnectRoomReq *clientpb.ReconnectRoomReq) {
	msgReconnectRoomHandler.lobbyService.HandleReconnectRoom(playerActor, reconnectRoomReq)
}
