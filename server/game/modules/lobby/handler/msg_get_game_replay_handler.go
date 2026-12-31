package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
查询指定小局完整录像回放详情协议处理器
*/
type MsgGetGameReplayHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //读取指定小局起手快照与紧凑动作流供回放
}

/*
功能: Handle 处理查询小局录像回放详情请求
*/
func (msgGetGameReplayHandler *MsgGetGameReplayHandler) Handle(playerActor *playeractor.PlayerActor, getGameReplayReq *clientpb.GetGameReplayReq) {
	msgGetGameReplayHandler.lobbyService.HandleGetGameReplay(playerActor, getGameReplayReq)
}
