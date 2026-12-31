package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
发送全服世界喇叭广播协议处理器
*/
type MsgSendWorldSpeakerHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //处理大厅选场、自定房、商城与世界喇叭
}

func (h *MsgSendWorldSpeakerHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.SendWorldSpeakerReq) {
	h.lobbyService.HandleSendWorldSpeaker(playerActor, req)
}
