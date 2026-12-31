package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
离开区域大厅/取消匹配排队协议处理器
*/
type MsgLeaveAreaHallHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //处理大厅选场、自定房、商城与战绩查询
}

func (h *MsgLeaveAreaHallHandler) Handle(playerActor *playeractor.PlayerActor, _ *clientpb.LeaveAreaHallReq) {
	h.lobbyService.HandleLeaveAreaHall(playerActor)
}
