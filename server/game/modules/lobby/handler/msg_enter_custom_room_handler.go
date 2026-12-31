package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
加入指定自定房（支持密码校验）协议处理器
*/
type MsgEnterCustomRoomHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //处理大厅选场、自定房、商城与战绩查询
}

func (h *MsgEnterCustomRoomHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.EnterCustomRoomReq) {
	h.lobbyService.HandleEnterCustomRoom(playerActor, req)
}
