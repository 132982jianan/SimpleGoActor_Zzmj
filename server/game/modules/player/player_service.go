package player

import (
	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/player/manager"
)

/*
玩家领域对外唯一服务入口
*/
type PlayerService struct {
	playerManager *manager.PlayerManager `inject:""` //在 PlayerActor 内处理上线加载、单写者资产、救济金与业务分发
}

func (playerService *PlayerService) Name() string {
	return "PlayerService"
}

func (playerService *PlayerService) Order() int {
	return di.OrderPlayer
}

func (playerService *PlayerService) Init() error {
	return nil
}

func (playerService *PlayerService) Start() error {
	return nil
}

func (playerService *PlayerService) Stop() error {
	return actor.FinalizeProto[playeractor.PlayerActorID](&rpcpb.PlayerShutdownAsk{})
}

func (playerService *PlayerService) CallPlayerActorOnline(
	playerID int64,
	sessionID int64,
	accountKey string,
	clientIP string,
) (*rpcpb.PlayerOnlineAnswer, error) {
	return actor.CallProto[*rpcpb.PlayerOnlineAnswer](
		playeractor.PlayerActorID{PlayerID: playerID},
		&rpcpb.PlayerOnlineAsk{
			SessionId:  sessionID,
			AccountKey: accountKey,
			ClientIp:   clientIP,
		},
	)
}

func (playerService *PlayerService) PostPlayerActorOffline(playerID int64, sessionID int64) error {
	return actor.PostProto(
		playeractor.PlayerActorID{PlayerID: playerID},
		&rpcpb.PlayerOfflineAsk{SessionId: sessionID},
	)
}

func (playerService *PlayerService) PostPlayerActorClientRequest(playerID int64, sessionID int64, msgID int32, seq int32, body []byte) {
	_ = actor.PostProto(
		playeractor.PlayerActorID{PlayerID: playerID},
		&rpcpb.PlayerClientRequestAsk{
			SessionId: sessionID,
			MsgId:     msgID,
			Seq:       seq,
			Body:      body,
		},
	)
}

func (playerService *PlayerService) PostPlayerActorPushRaw(playerID int64, msgID int32, body []byte) {
	_ = actor.PostProto(
		playeractor.PlayerActorID{PlayerID: playerID},
		&rpcpb.PlayerPushClientMsgAsk{
			MsgId: msgID,
			Body:  body,
		},
	)
}

func (playerService *PlayerService) BroadcastPlayerActorPushRaw(msgID int32, body []byte) int32 {
	_ = actor.BroadcastProto[playeractor.PlayerActorID](&rpcpb.PlayerPushClientMsgAsk{
		MsgId: msgID,
		Body:  body,
	})
	return int32(actor.ActiveCount[playeractor.PlayerActorID]())
}

func (playerService *PlayerService) PostPlayerActorMatchRoomAssigned(playerID int64, ask *rpcpb.PlayerMatchRoomAssignedAsk) {
	_ = actor.PostProto(playeractor.PlayerActorID{PlayerID: playerID}, ask)
}

func (playerService *PlayerService) PostPlayerActorSettleRoundCoins(playerID int64, ask *rpcpb.PlayerSettleRoundCoinsAsk) {
	_ = actor.PostProto(playeractor.PlayerActorID{PlayerID: playerID}, ask)
}

func (playerService *PlayerService) PostPlayerActorRoomEnded(playerID int64, ask *rpcpb.PlayerRoomEndedAsk) {
	_ = actor.PostProto(playeractor.PlayerActorID{PlayerID: playerID}, ask)
}

func (playerService *PlayerService) CallPlayerActorModifyCurrency(
	playerID int64,
	ask *rpcpb.PlayerModifyCurrencyAsk,
) (*rpcpb.PlayerModifyCurrencyAnswer, error) {
	return actor.CallProto[*rpcpb.PlayerModifyCurrencyAnswer](
		playeractor.PlayerActorID{PlayerID: playerID},
		ask,
	)
}

func (playerService *PlayerService) CallPlayerActorGetSummary(playerID int64) (*rpcpb.PlayerGetSummaryAnswer, error) {
	return actor.CallProto[*rpcpb.PlayerGetSummaryAnswer](
		playeractor.PlayerActorID{PlayerID: playerID},
		&rpcpb.PlayerGetSummaryAsk{},
	)
}

func (playerService *PlayerService) SendProtoToPlayer(playerActor *playeractor.PlayerActor, msgID clientpb.MsgId, protoMessage proto.Message) {
	playerService.playerManager.SendProtoToPlayer(playerActor, msgID, protoMessage)
}

func (playerService *PlayerService) SavePlayerNow(playerActor *playeractor.PlayerActor) {
	playerService.playerManager.SavePlayerNow(playerActor)
}

func (playerService *PlayerService) WriteMoneyLog(
	doc *db.DbPlayer,
	changeType int32,
	areaID int32,
	roomID string,
	gameIndex int32,
	coinsDelta int64,
	taxCoins int64,
	beansDelta int64,
	speakersDelta int32,
	remark string,
) {
	playerService.playerManager.WriteMoneyLog(doc, changeType, areaID, roomID, gameIndex, coinsDelta, taxCoins, beansDelta, speakersDelta, remark)
}

func (playerService *PlayerService) HandlePlayerOnline(a *playeractor.PlayerActor, ask *rpcpb.PlayerOnlineAsk) (*rpcpb.PlayerOnlineAnswer, error) {
	return playerService.playerManager.HandlePlayerOnline(a, ask)
}

func (playerService *PlayerService) HandlePlayerOffline(a *playeractor.PlayerActor, ask *rpcpb.PlayerOfflineAsk) (*rpcpb.PlayerOfflineAnswer, error) {
	return playerService.playerManager.HandlePlayerOffline(a, ask)
}

func (playerService *PlayerService) HandlePlayerClientRequest(a *playeractor.PlayerActor, ask *rpcpb.PlayerClientRequestAsk) (*rpcpb.PlayerClientRequestAnswer, error) {
	return playerService.playerManager.HandlePlayerClientRequest(a, ask)
}

func (playerService *PlayerService) HandlePlayerPushClientMsg(a *playeractor.PlayerActor, ask *rpcpb.PlayerPushClientMsgAsk) (*rpcpb.PlayerPushClientMsgAnswer, error) {
	return playerService.playerManager.HandlePlayerPushClientMsg(a, ask)
}

func (playerService *PlayerService) HandlePlayerMatchRoomAssigned(a *playeractor.PlayerActor, ask *rpcpb.PlayerMatchRoomAssignedAsk) (*rpcpb.PlayerMatchRoomAssignedAnswer, error) {
	return playerService.playerManager.HandlePlayerMatchRoomAssigned(a, ask)
}

func (playerService *PlayerService) HandlePlayerSettleRoundCoins(a *playeractor.PlayerActor, ask *rpcpb.PlayerSettleRoundCoinsAsk) (*rpcpb.PlayerSettleRoundCoinsAnswer, error) {
	return playerService.playerManager.HandlePlayerSettleRoundCoins(a, ask)
}

func (playerService *PlayerService) HandlePlayerRoomEnded(a *playeractor.PlayerActor, ask *rpcpb.PlayerRoomEndedAsk) (*rpcpb.PlayerRoomEndedAnswer, error) {
	return playerService.playerManager.HandlePlayerRoomEnded(a, ask)
}

func (playerService *PlayerService) HandlePlayerModifyCurrency(a *playeractor.PlayerActor, ask *rpcpb.PlayerModifyCurrencyAsk) (*rpcpb.PlayerModifyCurrencyAnswer, error) {
	return playerService.playerManager.HandlePlayerModifyCurrency(a, ask)
}

func (playerService *PlayerService) HandlePlayerGetSummary(a *playeractor.PlayerActor, _ *rpcpb.PlayerGetSummaryAsk) (*rpcpb.PlayerGetSummaryAnswer, error) {
	return playerService.playerManager.HandlePlayerGetSummary(a)
}

func (playerService *PlayerService) HandlePlayerFlushTick(a *playeractor.PlayerActor, _ *rpcpb.PlayerFlushTickAsk) (*rpcpb.PlayerFlushTickAnswer, error) {
	return playerService.playerManager.HandlePlayerFlushTick(a)
}

func (playerService *PlayerService) HandlePlayerShutdown(a *playeractor.PlayerActor, _ *rpcpb.PlayerShutdownAsk) (*rpcpb.PlayerShutdownAnswer, error) {
	return playerService.playerManager.HandlePlayerShutdown(a)
}
