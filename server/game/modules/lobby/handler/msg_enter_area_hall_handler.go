package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
进入区域大厅（匹配场排队或进入自定场）协议处理器
*/
type MsgEnterAreaHallHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //处理大厅选场、自定房、商城与战绩查询
}

func (h *MsgEnterAreaHallHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.EnterAreaHallReq) {
	h.lobbyService.HandleEnterAreaHall(playerActor, req)
}
