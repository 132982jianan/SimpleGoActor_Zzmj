package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
查询房间内各小局战绩列表协议处理器
*/
type MsgGetRoomGamesHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //查询指定房间 UUID 下所有小局输赢概览
}

/*
功能: Handle 处理查询房间小局列表请求
*/
func (msgGetRoomGamesHandler *MsgGetRoomGamesHandler) Handle(playerActor *playeractor.PlayerActor, getRoomGamesReq *clientpb.GetRoomGamesReq) {
	msgGetRoomGamesHandler.lobbyService.HandleGetRoomGames(playerActor, getRoomGamesReq)
}
