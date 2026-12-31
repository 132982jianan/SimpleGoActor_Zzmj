package lobby

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby/manager"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
大厅、7 档选场、自定房、本地商城、世界喇叭与战绩回放领域对外唯一服务入口
*/
type LobbyService struct {
	lobbyManager *manager.LobbyManager `inject:""` //执行余额刷新、7 档选场匹配、自定房、商城、喇叭与战绩回放查询
}

func (lobbyService *LobbyService) HandleGetPlayerStatus(playerActor *playeractor.PlayerActor) {
	lobbyService.lobbyManager.HandleGetPlayerStatus(playerActor)
}

func (lobbyService *LobbyService) HandleGetAreaHallList(playerActor *playeractor.PlayerActor) {
	lobbyService.lobbyManager.HandleGetAreaHallList(playerActor)
}

func (lobbyService *LobbyService) HandleEnterAreaHall(playerActor *playeractor.PlayerActor, req *clientpb.EnterAreaHallReq) {
	lobbyService.lobbyManager.HandleEnterAreaHall(playerActor, req)
}

func (lobbyService *LobbyService) HandleLeaveAreaHall(playerActor *playeractor.PlayerActor) {
	lobbyService.lobbyManager.HandleLeaveAreaHall(playerActor)
}

func (lobbyService *LobbyService) HandleListCustomRooms(playerActor *playeractor.PlayerActor, req *clientpb.ListCustomRoomsReq) {
	lobbyService.lobbyManager.HandleListCustomRooms(playerActor, req)
}

func (lobbyService *LobbyService) HandleCreateCustomRoom(playerActor *playeractor.PlayerActor, req *clientpb.CreateCustomRoomReq) {
	lobbyService.lobbyManager.HandleCreateCustomRoom(playerActor, req)
}

func (lobbyService *LobbyService) HandleEnterCustomRoom(playerActor *playeractor.PlayerActor, req *clientpb.EnterCustomRoomReq) {
	lobbyService.lobbyManager.HandleEnterCustomRoom(playerActor, req)
}

func (lobbyService *LobbyService) HandleReconnectRoom(playerActor *playeractor.PlayerActor, req *clientpb.ReconnectRoomReq) {
	lobbyService.lobbyManager.HandleReconnectRoom(playerActor, req)
}

func (lobbyService *LobbyService) HandleGetMallInfo(playerActor *playeractor.PlayerActor) {
	lobbyService.lobbyManager.HandleGetMallInfo(playerActor)
}

func (lobbyService *LobbyService) HandleBuyMallGood(playerActor *playeractor.PlayerActor, req *clientpb.BuyMallGoodReq) {
	lobbyService.lobbyManager.HandleBuyMallGood(playerActor, req)
}

func (lobbyService *LobbyService) HandleSendWorldSpeaker(playerActor *playeractor.PlayerActor, req *clientpb.SendWorldSpeakerReq) {
	lobbyService.lobbyManager.HandleSendWorldSpeaker(playerActor, req)
}

func (lobbyService *LobbyService) HandleGetHistoryList(playerActor *playeractor.PlayerActor) {
	lobbyService.lobbyManager.HandleGetHistoryList(playerActor)
}

func (lobbyService *LobbyService) HandleGetRoomGames(playerActor *playeractor.PlayerActor, req *clientpb.GetRoomGamesReq) {
	lobbyService.lobbyManager.HandleGetRoomGames(playerActor, req)
}

func (lobbyService *LobbyService) HandleGetGameReplay(playerActor *playeractor.PlayerActor, req *clientpb.GetGameReplayReq) {
	lobbyService.lobbyManager.HandleGetGameReplay(playerActor, req)
}
