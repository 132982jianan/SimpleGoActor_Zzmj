package actorhandler

import (
	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/game/modules/player"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
Game 节点 PlayerActor 消息注册器（实现 di.ActorHandler）
*/
type PlayerActorHandler struct {
	playerService *player.PlayerService `inject:""` //处理玩家上下线、业务消息分发、远端推包与单写者资产落盘
}

/*
功能: RegisterActorHandlers 注册 PlayerActor 全部邮箱消息处理器
*/
func (playerActorHandler *PlayerActorHandler) RegisterActorHandlers() {
	playerBuilder := actor.Serve[playeractor.PlayerActorID, *playeractor.PlayerActorState]()

	/***************玩家请求***************/

	//功能：（Game.AccountActor -> Game.PlayerActor）玩家登录上线加载档案、校验活跃房间并检测救济金。
	actor.ProtoRequestSpawn[*rpcpb.PlayerOnlineAsk, *rpcpb.PlayerOnlineAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerOnline)

	//功能：（Game.SessionActor -> Game.PlayerActor）分发已认证玩家的大厅、商城、战绩与牌桌业务上行请求。
	actor.ProtoRequest[*rpcpb.PlayerClientRequestAsk, *rpcpb.PlayerClientRequestAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerClientRequest)

	/***************非玩家请求***************/

	//功能：（Game.AccountActor -> Game.PlayerActor）会话断开时刷盘、退出匹配队列并通知所在 RoomActor。
	actor.ProtoRequest[*rpcpb.PlayerOfflineAsk, *rpcpb.PlayerOfflineAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerOffline)

	//功能：（Game.GameRpcImpl -> Game.PlayerActor）接收远端推送的客户端下行消息并转发至 SessionActor。
	actor.ProtoRequest[*rpcpb.PlayerPushClientMsgAsk, *rpcpb.PlayerPushClientMsgAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerPushClientMsg)

	//功能：（Game.GameRpcImpl -> Game.PlayerActor）匹配场配桌成功绑定房号并推送入桌。
	actor.ProtoRequestSpawn[*rpcpb.PlayerMatchRoomAssignedAsk, *rpcpb.PlayerMatchRoomAssignedAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerMatchRoomAssigned)

	//功能：（Game.GameRpcImpl -> Game.PlayerActor）小局结算串行入账金币/4%抽水流水、追加战绩并检查救济金。
	actor.ProtoRequestSpawn[*rpcpb.PlayerSettleRoundCoinsAsk, *rpcpb.PlayerSettleRoundCoinsAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerSettleRoundCoins)

	//功能：（Game.GameRpcImpl -> Game.PlayerActor）离座/低金币被踢/强解后清理玩家当前房号。
	actor.ProtoRequestSpawn[*rpcpb.PlayerRoomEndedAsk, *rpcpb.PlayerRoomEndedAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerRoomEnded)

	//功能：（Game.GameRpcImpl -> Game.PlayerActor）Insight 后台增减在线玩家金币/大洋/喇叭并实时推送。
	actor.ProtoRequestSpawn[*rpcpb.PlayerModifyCurrencyAsk, *rpcpb.PlayerModifyCurrencyAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerModifyCurrency)

	//功能：（Game.GameRpcImpl -> Game.PlayerActor）Insight 后台查询在线玩家实时内存摘要。
	actor.ProtoRequest[*rpcpb.PlayerGetSummaryAsk, *rpcpb.PlayerGetSummaryAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerGetSummary)

	//功能：（Game.PlayerActor.Tick -> Game.PlayerActor）周期脏数据自动落盘。
	actor.ProtoRequest[*rpcpb.PlayerFlushTickAsk, *rpcpb.PlayerFlushTickAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerFlushTick)

	//功能：（Game.PlayerService.Stop -> Game.PlayerActor）优雅停服强制刷盘并退出玩家 Actor。
	actor.ProtoRequest[*rpcpb.PlayerShutdownAsk, *rpcpb.PlayerShutdownAnswer](playerBuilder, playerActorHandler.playerService.HandlePlayerShutdown)
}
