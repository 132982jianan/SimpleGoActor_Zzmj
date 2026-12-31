package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
创建第 7 档自定房协议处理器
*/
type MsgCreateCustomRoomHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //处理大厅选场、自定房、商城与战绩查询
}

func (h *MsgCreateCustomRoomHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.CreateCustomRoomReq) {
	h.lobbyService.HandleCreateCustomRoom(playerActor, req)
}
