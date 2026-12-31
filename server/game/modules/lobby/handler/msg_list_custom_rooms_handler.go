package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
分页刷新自定房列表协议处理器
*/
type MsgListCustomRoomsHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //处理大厅选场、自定房、商城与战绩查询
}

func (h *MsgListCustomRoomsHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.ListCustomRoomsReq) {
	h.lobbyService.HandleListCustomRooms(playerActor, req)
}
