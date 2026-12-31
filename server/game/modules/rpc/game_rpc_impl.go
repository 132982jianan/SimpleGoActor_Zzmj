package rpc

import (
	"context"

	"google.golang.org/grpc"
	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/game/modules/account"
	"simplegoactor/server/game/modules/player"
	playeractor "simplegoactor/server/game/modules/player/actor"
	sessionactor "simplegoactor/server/game/modules/session/actor"
)

/*
Game 接入与大厅逻辑服对外 gRPC 接口实现（跨节点顶号、Room 推包、配桌通知、小局金币结算、后台资产调整与监控）
*/
type GameRpcImpl struct {
	rpcpb.UnimplementedGameRpcServiceServer                         //gRPC 生成的默认未实现服务基类
	appConfig                               *config.AppConfig       `inject:""` //读取本 Game 节点槽位 ID
	actorManager                            *actor.ActorManager     `inject:""` //统计本节点活跃 SessionActor 与 PlayerActor 数量
	accountService                          *account.AccountService `inject:""` //执行跨节点顶号或管理踢下线
	playerService                           *player.PlayerService   `inject:""` //转发 Room 推包、配桌、小局结算与后台调账
}

func (gameRpcImpl *GameRpcImpl) RegisterGRPC(grpcServer *grpc.Server) {
	rpcpb.RegisterGameRpcServiceServer(grpcServer, gameRpcImpl)
}

func (gameRpcImpl *GameRpcImpl) KickPlayer(_ context.Context, ask *rpcpb.GameKickPlayerAsk) (*rpcpb.GameKickPlayerAnswer, error) {
	if ask.GetAccountKey() != "" {
		_, _ = gameRpcImpl.accountService.CallAccountActorKick(ask.GetAccountKey(), &rpcpb.AccountKickInternalAsk{
			TargetSessionId: ask.GetSessionId(),
			LogoutReason:    ask.GetLogoutReason(),
			Message:         ask.GetMessage(),
		})
	} else if ask.GetSessionId() > 0 {
		_ = actor.PostProto(sessionactor.SessionActorID{SessionID: ask.GetSessionId()}, &rpcpb.SessionForceCloseAsk{
			LogoutReason: ask.GetLogoutReason(),
			Message:      ask.GetMessage(),
		})
	}
	return &rpcpb.GameKickPlayerAnswer{Ok: true, Message: "ok"}, nil
}

func (gameRpcImpl *GameRpcImpl) PushClientMsg(_ context.Context, ask *rpcpb.GamePushClientMsgAsk) (*rpcpb.GamePushClientMsgAnswer, error) {
	if ask.GetBroadcast() {
		count := gameRpcImpl.playerService.BroadcastPlayerActorPushRaw(ask.GetMsgId(), ask.GetBody())
		return &rpcpb.GamePushClientMsgAnswer{Ok: true, PushedCount: count}, nil
	}
	pushed := int32(0)
	for _, targetPlayerID := range ask.GetPlayerIds() {
		if targetPlayerID <= 0 {
			continue
		}
		gameRpcImpl.playerService.PostPlayerActorPushRaw(targetPlayerID, ask.GetMsgId(), ask.GetBody())
		pushed++
	}
	return &rpcpb.GamePushClientMsgAnswer{Ok: true, PushedCount: pushed}, nil
}

func (gameRpcImpl *GameRpcImpl) NotifyMatchRoomAssigned(_ context.Context, ask *rpcpb.GameNotifyMatchRoomAssignedAsk) (*rpcpb.GameNotifyMatchRoomAssignedAnswer, error) {
	if ask.GetPlayerId() > 0 {
		gameRpcImpl.playerService.PostPlayerActorMatchRoomAssigned(ask.GetPlayerId(), &rpcpb.PlayerMatchRoomAssignedAsk{
			AreaId:          ask.GetAreaId(),
			RoomId:          ask.GetRoomId(),
			RoomNodeId:      ask.GetRoomNodeId(),
			RoomSnapshotRaw: ask.GetRoomSnapshotRaw(),
		})
	}
	return &rpcpb.GameNotifyMatchRoomAssignedAnswer{Ok: true}, nil
}

func (gameRpcImpl *GameRpcImpl) SettleRoundCoins(_ context.Context, ask *rpcpb.GameSettleRoundCoinsAsk) (*rpcpb.GameSettleRoundCoinsAnswer, error) {
	if ask.GetPlayerId() > 0 {
		gameRpcImpl.playerService.PostPlayerActorSettleRoundCoins(ask.GetPlayerId(), &rpcpb.PlayerSettleRoundCoinsAsk{
			AreaId:            ask.GetAreaId(),
			RoomId:            ask.GetRoomId(),
			GameIndex:         ask.GetGameIndex(),
			CoinsDelta:        ask.GetCoinsDelta(),
			TaxCoins:          ask.GetTaxCoins(),
			HistorySummaryRaw: ask.GetHistorySummaryRaw(),
		})
	}
	return &rpcpb.GameSettleRoundCoinsAnswer{Ok: true}, nil
}

func (gameRpcImpl *GameRpcImpl) NotifyRoomEnded(_ context.Context, ask *rpcpb.GameNotifyRoomEndedAsk) (*rpcpb.GameNotifyRoomEndedAnswer, error) {
	if ask.GetPlayerId() > 0 {
		gameRpcImpl.playerService.PostPlayerActorRoomEnded(ask.GetPlayerId(), &rpcpb.PlayerRoomEndedAsk{
			RoomId: ask.GetRoomId(),
			Reason: ask.GetReason(),
		})
	}
	return &rpcpb.GameNotifyRoomEndedAnswer{Ok: true}, nil
}

func (gameRpcImpl *GameRpcImpl) ModifyPlayerCurrency(_ context.Context, ask *rpcpb.GameModifyPlayerCurrencyAsk) (*rpcpb.GameModifyPlayerCurrencyAnswer, error) {
	ans, err := gameRpcImpl.playerService.CallPlayerActorModifyCurrency(ask.GetPlayerId(), &rpcpb.PlayerModifyCurrencyAsk{
		CoinsDelta:    ask.GetCoinsDelta(),
		BeansDelta:    ask.GetBeansDelta(),
		SpeakersDelta: ask.GetSpeakersDelta(),
		Operator:      ask.GetOperator(),
		Reason:        ask.GetReason(),
	})
	if err != nil || ans == nil {
		return &rpcpb.GameModifyPlayerCurrencyAnswer{Ok: false, Message: "在线玩家调度失败"}, nil
	}
	return &rpcpb.GameModifyPlayerCurrencyAnswer{
		Ok:          ans.GetOk(),
		Message:     ans.GetMessage(),
		NewCoins:    ans.GetNewCoins(),
		NewBeans:    ans.GetNewBeans(),
		NewSpeakers: ans.GetNewSpeakers(),
	}, nil
}

func (gameRpcImpl *GameRpcImpl) SyncClockOffset(_ context.Context, ask *rpcpb.GameSyncClockOffsetAsk) (*rpcpb.GameSyncClockOffsetAnswer, error) {
	clock.SetOffsetMillis(ask.GetOffsetMs())
	nowMs := clock.NowMillis()
	if bodyBytes, err := proto.Marshal(&clientpb.ClockSyncPush{
		ServerTimeMs: nowMs,
		OffsetMs:     ask.GetOffsetMs(),
	}); err == nil {
		gameRpcImpl.playerService.BroadcastPlayerActorPushRaw(int32(clientpb.MsgId_CLOCK_SYNC_PUSH), bodyBytes)
	}
	return &rpcpb.GameSyncClockOffsetAnswer{Ok: true, ServerTimeMs: nowMs}, nil
}

func (gameRpcImpl *GameRpcImpl) GetNodeStats(_ context.Context, _ *rpcpb.GameGetNodeStatsAsk) (*rpcpb.GameGetNodeStatsAnswer, error) {
	return &rpcpb.GameGetNodeStatsAnswer{
		NodeId:         gameRpcImpl.appConfig.Node.ID,
		OnlineSessions: int32(actor.ActiveCountWith[sessionactor.SessionActorID](gameRpcImpl.actorManager)),
		OnlinePlayers:  int32(actor.ActiveCountWith[playeractor.PlayerActorID](gameRpcImpl.actorManager)),
		ServerTimeMs:   clock.NowMillis(),
	}, nil
}

func (gameRpcImpl *GameRpcImpl) GmGetPlayerSummary(_ context.Context, ask *rpcpb.GameGmGetPlayerSummaryAsk) (*rpcpb.GameGmGetPlayerSummaryAnswer, error) {
	ans, err := gameRpcImpl.playerService.CallPlayerActorGetSummary(ask.GetPlayerId())
	if err != nil || ans == nil || !ans.GetOk() {
		return &rpcpb.GameGmGetPlayerSummaryAnswer{Ok: false}, nil
	}
	return &rpcpb.GameGmGetPlayerSummaryAnswer{
		Ok:            true,
		PlayerId:      ans.GetPlayerId(),
		AccountKey:    ans.GetAccountKey(),
		Nickname:      ans.GetNickname(),
		Sex:           ans.GetSex(),
		Coins:         ans.GetCoins(),
		Beans:         ans.GetBeans(),
		Speakers:      ans.GetSpeakers(),
		ActiveAreaId:  ans.GetActiveAreaId(),
		CurrentRoomId: ans.GetCurrentRoomId(),
		Online:        ans.GetOnline(),
		UpdatedAt:     ans.GetUpdatedAt(),
	}, nil
}
