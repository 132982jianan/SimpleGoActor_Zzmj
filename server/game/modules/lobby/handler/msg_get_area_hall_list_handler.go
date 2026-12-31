package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
拉取 7 个区域大厅列表协议处理器
*/
type MsgGetAreaHallListHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //处理大厅选场、自定房、商城与战绩查询
}

func (h *MsgGetAreaHallListHandler) Handle(playerActor *playeractor.PlayerActor, _ *clientpb.GetAreaHallListReq) {
	h.lobbyService.HandleGetAreaHallList(playerActor)
}
