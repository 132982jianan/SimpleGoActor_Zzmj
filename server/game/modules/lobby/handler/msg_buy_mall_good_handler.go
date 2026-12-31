package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/lobby"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
购买本地商城商品（大洋兑换金币+喇叭）协议处理器
*/
type MsgBuyMallGoodHandler struct {
	lobbyService *lobby.LobbyService `inject:""` //处理大厅选场、自定房、商城与战绩查询
}

func (h *MsgBuyMallGoodHandler) Handle(playerActor *playeractor.PlayerActor, req *clientpb.BuyMallGoodReq) {
	h.lobbyService.HandleBuyMallGood(playerActor, req)
}
