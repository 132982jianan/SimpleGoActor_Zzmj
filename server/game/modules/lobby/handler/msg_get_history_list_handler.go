package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
查询玩家大局战绩列表协议处理器
*/
type MsgGetHistoryListHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //读取玩家最近大局战绩摘要列表
}

/*
功能: Handle 处理查询大局战绩列表请求
*/
func (msgGetHistoryListHandler *MsgGetHistoryListHandler) Handle(playerActor *playeractor.PlayerActor, _ *clientpb.GetHistoryListReq) {
	msgGetHistoryListHandler.lobbyService.HandleGetHistoryList(playerActor)
}
