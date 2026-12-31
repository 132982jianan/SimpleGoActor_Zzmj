package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
刷新玩家房卡与金币状态协议处理器
*/
type MsgGetPlayerStatusHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //查询当前玩家最新金币、房卡与活跃房间号
}

/*
功能: Handle 处理刷新玩家余额状态请求
*/
func (msgGetPlayerStatusHandler *MsgGetPlayerStatusHandler) Handle(playerActor *playeractor.PlayerActor, _ *clientpb.GetPlayerStatusReq) {
	msgGetPlayerStatusHandler.lobbyService.HandleGetPlayerStatus(playerActor)
}
