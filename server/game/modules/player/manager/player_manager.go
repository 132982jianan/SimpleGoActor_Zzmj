package manager

import (
	"log/slog"
	"time"

	"google.golang.org/protobuf/proto"

	commonactor "simplegoactor/server/common/actor"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/db"
	dbplayer "simplegoactor/server/common/db/player"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/id"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/game/modules/network"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/player/model"
	"simplegoactor/server/game/modules/session"
)

/*
郑州麻将玩家领域管理器（单写者资产、每日破产救济金、金币流水、配桌绑定、小局结算入账与业务分发）
*/
type PlayerManager struct {
	appConfig           *config.AppConfig            `inject:""` //读取本 Game 节点槽位 ID
	idService           *id.IDService                `inject:""` //分配全局唯一金币流水 ID
	clientMsgDispatcher *network.ClientMsgDispatcher `inject:""` //按 MsgId 分发已认证玩家的业务上行协议
	sessionService      *session.SessionService      `inject:""` //向玩家当前在线 SessionActor 投递下行响应与推送
}

/*
功能: HandlePlayerOnline 加载玩家主档、核验活跃房间、检查每日破产救济金并绑定在线会话
*/
func (playerManager *PlayerManager) HandlePlayerOnline(
	playerActor *playeractor.PlayerActor,
	onlineAsk *rpcpb.PlayerOnlineAsk,
) (*rpcpb.PlayerOnlineAnswer, error) {
	// 1. 懒加载 MongoDB 玩家档案至内存状态
	if playerActor.State.Player == nil || playerActor.State.Player.Doc == nil {
		if mongo.Db.DbPlayer == nil {
			return &rpcpb.PlayerOnlineAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ERROR_CODE_UNKNOWN)}, nil
		}
		playerDoc, err := mongo.Db.DbPlayer.FindOne(playerActor.ID.PlayerID)
		if err != nil || playerDoc == nil {
			return &rpcpb.PlayerOnlineAnswer{Ok: false, Code: int32(clientpb.ErrorCode_LOGIN_NEED_CREATE_ROLE)}, nil
		}
		playerActor.State.Player = &model.PlayerModel{Doc: playerDoc}

		saveIntervalSec := int(config.Global().PlayerSaveIntervalSec)
		if saveIntervalSec <= 0 {
			saveIntervalSec = 180
		}
		playerManager.startPlayerFlushTicker(playerActor, time.Duration(saveIntervalSec)*time.Second)
		playerActor.OnClose(func() {
			playerManager.SavePlayerNow(playerActor)
		})
	}

	// 2. 更新最新在线会话 ID 与客户端 IP
	playerModel := playerActor.State.Player
	playerModel.SessionID = onlineAsk.GetSessionId()
	if onlineAsk.GetClientIp() != "" && playerModel.Doc.ClientIP != onlineAsk.GetClientIp() {
		playerModel.Doc.ClientIP = onlineAsk.GetClientIp()
		playerModel.Dirty = true
	}

	// 3. 若档案记录了活跃房间号，向 Center 核验房间是否仍在运行（已销毁则自动清理）
	activeRoomID := playerModel.Doc.CurrentRoomID
	if activeRoomID != "" {
		routeAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryRoomRoute, &rpcpb.CenterQueryRoomRouteAsk{
			RoomId: activeRoomID,
		})
		if err == nil && routeAns != nil && routeAns.GetFound() {
			playerModel.ActiveRoomNodeID = routeAns.GetRoomNodeId()
		} else if err == nil && routeAns != nil && !routeAns.GetFound() {
			playerModel.Doc.CurrentRoomID = ""
			playerModel.ActiveRoomNodeID = 0
			playerModel.Dirty = true
			activeRoomID = ""
			playerManager.SavePlayerNow(playerActor)
		}
	}

	// 4. 登录后自动检测每日破产救济金（金币 < 800 送 2000，日限 2 次，还原旧版 everyDaySend）
	playerManager.CheckAndGrantDailyRelief(playerActor, true)

	// 5. 序列化玩家简要档案返回
	briefBytes, err := proto.Marshal(playerModel.BuildPlayerBrief())
	if err != nil {
		return &rpcpb.PlayerOnlineAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ERROR_CODE_UNKNOWN)}, nil
	}
	return &rpcpb.PlayerOnlineAnswer{
		Ok:           true,
		Code:         int32(clientpb.ErrorCode_ERROR_CODE_OK),
		BriefRaw:     briefBytes,
		ActiveRoomId: activeRoomID,
	}, nil
}

/*
功能: HandlePlayerOffline 处理会话断开：刷盘、自动退出区域大厅/匹配队列，并通知所在 RoomActor 标记离线或离房
*/
func (playerManager *PlayerManager) HandlePlayerOffline(
	playerActor *playeractor.PlayerActor,
	offlineAsk *rpcpb.PlayerOfflineAsk,
) (*rpcpb.PlayerOfflineAnswer, error) {
	if playerActor.State.Player == nil {
		return &rpcpb.PlayerOfflineAnswer{Ok: true}, nil
	}
	playerModel := playerActor.State.Player
	if offlineAsk.GetSessionId() > 0 && playerModel.SessionID != offlineAsk.GetSessionId() {
		return &rpcpb.PlayerOfflineAnswer{Ok: true}, nil
	}
	playerModel.SessionID = 0
	playerManager.SavePlayerNow(playerActor)

	// 1. 若玩家正在区域大厅排队或浏览自定房列表，自动移出 Center 队列
	if playerModel.InAreaHall || playerModel.Doc.ActiveAreaID > 0 {
		oldArea := playerModel.Doc.ActiveAreaID
		playerModel.InAreaHall = false
		if playerModel.Doc.CurrentRoomID == "" {
			playerModel.Doc.ActiveAreaID = 0
		}
		rpc.PostCenter(rpcpb.CenterRpcServiceClient.LeaveAreaHall, &rpcpb.CenterLeaveAreaHallAsk{
			PlayerId:   playerModel.Doc.PlayerID,
			AreaId:     oldArea,
			GameNodeId: playerManager.appConfig.Node.ID,
		})
	}

	// 2. 若玩家正在房间内，异步通知目标 Room 节点（未开局直接踢出，已开局离线转托管）
	if playerModel.Doc.CurrentRoomID != "" && playerModel.ActiveRoomNodeID > 0 {
		rpc.PostRoom(playerModel.ActiveRoomNodeID, rpcpb.RoomRpcServiceClient.SetPlayerOffline, &rpcpb.RoomSetPlayerOfflineAsk{
			RoomId:     playerModel.Doc.CurrentRoomID,
			PlayerId:   playerModel.Doc.PlayerID,
			GameNodeId: playerManager.appConfig.Node.ID,
		})
	}
	return &rpcpb.PlayerOfflineAnswer{Ok: true}, nil
}

/*
功能: HandlePlayerClientRequest 在 PlayerActor 邮箱内串行分发已认证玩家的全部业务上行请求
*/
func (playerManager *PlayerManager) HandlePlayerClientRequest(
	playerActor *playeractor.PlayerActor,
	requestAsk *rpcpb.PlayerClientRequestAsk,
) (*rpcpb.PlayerClientRequestAnswer, error) {
	if playerActor.State.Player == nil || playerActor.State.Player.Doc == nil {
		return &rpcpb.PlayerClientRequestAnswer{Ok: false}, nil
	}
	messageID := clientpb.MsgId(requestAsk.GetMsgId())
	dispatched := network.Dispatch(playerManager.clientMsgDispatcher, playerActor, messageID, requestAsk.GetBody())
	if !dispatched {
		slog.Warn("unhandled player client request", "playerId", playerActor.ID.PlayerID, "msgId", messageID.String())
	}
	return &rpcpb.PlayerClientRequestAnswer{Ok: dispatched}, nil
}

/*
功能: HandlePlayerPushClientMsg 将 RoomActor 或 Center 发来的下行协议字节投递给玩家当前在线 SessionActor
*/
func (playerManager *PlayerManager) HandlePlayerPushClientMsg(
	playerActor *playeractor.PlayerActor,
	pushAsk *rpcpb.PlayerPushClientMsgAsk,
) (*rpcpb.PlayerPushClientMsgAnswer, error) {
	if playerActor.State.Player == nil || playerActor.State.Player.SessionID <= 0 {
		return &rpcpb.PlayerPushClientMsgAnswer{Pushed: false}, nil
	}
	playerManager.sessionService.PostSessionActorSendRaw(playerActor.State.Player.SessionID, pushAsk.GetMsgId(), pushAsk.GetBody())
	return &rpcpb.PlayerPushClientMsgAnswer{Pushed: true}, nil
}

/*
功能: HandlePlayerMatchRoomAssigned 匹配场配桌成功后绑定玩家房号并向客户端下发 MatchRoomAssignedPush
*/
func (playerManager *PlayerManager) HandlePlayerMatchRoomAssigned(
	playerActor *playeractor.PlayerActor,
	ask *rpcpb.PlayerMatchRoomAssignedAsk,
) (*rpcpb.PlayerMatchRoomAssignedAnswer, error) {
	if !playerManager.ensurePlayerLoaded(playerActor) {
		return &rpcpb.PlayerMatchRoomAssignedAnswer{Ok: false}, nil
	}
	playerModel := playerActor.State.Player
	playerModel.InAreaHall = false
	playerModel.Doc.ActiveAreaID = ask.GetAreaId()
	playerModel.Doc.CurrentRoomID = ask.GetRoomId()
	playerModel.ActiveRoomNodeID = ask.GetRoomNodeId()
	playerModel.Dirty = true
	playerManager.SavePlayerNow(playerActor)

	snap := &clientpb.RoomSnapshot{}
	if err := proto.Unmarshal(ask.GetRoomSnapshotRaw(), snap); err == nil {
		playerManager.SendProtoToPlayer(playerActor, clientpb.MsgId_MATCH_ROOM_ASSIGNED_PUSH, &clientpb.MatchRoomAssignedPush{
			AreaId: ask.GetAreaId(),
			Room:   snap,
		})
	}
	return &rpcpb.PlayerMatchRoomAssignedAnswer{Ok: true}, nil
}

/*
功能: HandlePlayerSettleRoundCoins 串行入账郑州麻将小局金币、4% 抽水流水、追加战绩并检测每日破产救济金
*/
func (playerManager *PlayerManager) HandlePlayerSettleRoundCoins(
	playerActor *playeractor.PlayerActor,
	ask *rpcpb.PlayerSettleRoundCoinsAsk,
) (*rpcpb.PlayerSettleRoundCoinsAnswer, error) {
	if !playerManager.ensurePlayerLoaded(playerActor) {
		return &rpcpb.PlayerSettleRoundCoinsAnswer{Ok: false}, nil
	}
	playerModel := playerActor.State.Player
	doc := playerModel.Doc

	// 1. 原子计算税后最新金币（不扣成负数）
	delta := ask.GetCoinsDelta()
	nextCoins := doc.Coins + delta
	if nextCoins < 0 {
		delta = -doc.Coins
		nextCoins = 0
	}
	doc.Coins = nextCoins
	playerModel.Dirty = true

	// 2. 写入金币与 4% 抽水变动流水 db_money_log
	if delta != 0 || ask.GetTaxCoins() > 0 {
		changeType := define.MoneyLogRoundWin
		remark := "郑州麻将自摸赢钱"
		if delta < 0 {
			changeType = define.MoneyLogRoundLose
			remark = "郑州麻将牌局结算"
		}
		playerManager.WriteMoneyLog(doc, changeType, ask.GetAreaId(), ask.GetRoomId(), ask.GetGameIndex(), delta, ask.GetTaxCoins(), 0, 0, remark)
	}

	// 3. 追加最近对局战绩摘要（按 HistoryLimit 截断）
	if len(ask.GetHistorySummaryRaw()) > 0 {
		pbSummary := &clientpb.RoomHistorySummary{}
		if err := proto.Unmarshal(ask.GetHistorySummaryRaw(), pbSummary); err == nil && pbSummary.GetRoomUuid() != "" {
			seats := make([]dbplayer.RoomHistorySeat, 0, len(pbSummary.GetSeats()))
			for _, s := range pbSummary.GetSeats() {
				seats = append(seats, dbplayer.RoomHistorySeat{
					PlayerID:   s.GetPlayerId(),
					Nickname:   s.GetNickname(),
					DeltaCoins: s.GetDeltaCoins(),
				})
			}
			newItem := dbplayer.RoomHistorySummary{
				RoomUUID:   pbSummary.GetRoomUuid(),
				RoomID:     pbSummary.GetRoomId(),
				AreaID:     pbSummary.GetAreaId(),
				BaseMoney:  pbSummary.GetBaseMoney(),
				TotalGames: pbSummary.GetTotalGames(),
				CreateTime: pbSummary.GetCreateTime(),
				Seats:      seats,
			}
			historyLimit := int(config.Global().HistoryLimit)
			if historyLimit <= 0 {
				historyLimit = 20
			}
			updated := make([]dbplayer.RoomHistorySummary, 0, len(doc.History)+1)
			updated = append(updated, newItem)
			for _, existing := range doc.History {
				if existing.RoomUUID == newItem.RoomUUID {
					continue
				}
				updated = append(updated, existing)
				if len(updated) >= historyLimit {
					break
				}
			}
			doc.History = updated
			playerModel.Dirty = true
		}
	}

	playerManager.SavePlayerNow(playerActor)

	// 4. 推送最新资产余额
	if delta != 0 {
		playerManager.SendProtoToPlayer(playerActor, clientpb.MsgId_PLAYER_CURRENCY_PUSH, &clientpb.PlayerCurrencyPush{
			Coins:      doc.Coins,
			Beans:      doc.Beans,
			Speakers:   doc.Speakers,
			CoinsDelta: delta,
			Reason:     "郑州麻将牌局结算",
		})
	}

	// 5. 检查是否触发每日破产救济金
	playerManager.CheckAndGrantDailyRelief(playerActor, true)

	return &rpcpb.PlayerSettleRoundCoinsAnswer{
		Ok:       true,
		NewCoins: doc.Coins,
	}, nil
}

/*
功能: HandlePlayerRoomEnded 房间离座/金币不足踢出/管理员强解后清理玩家当前房号
*/
func (playerManager *PlayerManager) HandlePlayerRoomEnded(
	playerActor *playeractor.PlayerActor,
	endedAsk *rpcpb.PlayerRoomEndedAsk,
) (*rpcpb.PlayerRoomEndedAnswer, error) {
	if !playerManager.ensurePlayerLoaded(playerActor) {
		return &rpcpb.PlayerRoomEndedAnswer{Ok: false}, nil
	}
	playerModel := playerActor.State.Player
	doc := playerModel.Doc
	if endedAsk.GetRoomId() == "" || doc.CurrentRoomID == endedAsk.GetRoomId() {
		doc.CurrentRoomID = ""
		doc.ActiveAreaID = 0
		playerModel.ActiveRoomNodeID = 0
		playerModel.InAreaHall = false
		playerModel.Dirty = true
		playerManager.SavePlayerNow(playerActor)
	}
	return &rpcpb.PlayerRoomEndedAnswer{Ok: true}, nil
}

/*
功能: HandlePlayerModifyCurrency 处理 Insight 后台对在线玩家的金币/大洋/喇叭调整，串行落库并写流水
*/
func (playerManager *PlayerManager) HandlePlayerModifyCurrency(
	playerActor *playeractor.PlayerActor,
	modifyAsk *rpcpb.PlayerModifyCurrencyAsk,
) (*rpcpb.PlayerModifyCurrencyAnswer, error) {
	if !playerManager.ensurePlayerLoaded(playerActor) {
		return &rpcpb.PlayerModifyCurrencyAnswer{Ok: false, Message: "玩家档案不存在"}, nil
	}
	doc := playerActor.State.Player.Doc
	nextCoins := doc.Coins + modifyAsk.GetCoinsDelta()
	nextBeans := doc.Beans + modifyAsk.GetBeansDelta()
	nextSpeakers := doc.Speakers + modifyAsk.GetSpeakersDelta()
	if nextCoins < 0 || nextBeans < 0 || nextSpeakers < 0 {
		return &rpcpb.PlayerModifyCurrencyAnswer{Ok: false, Message: "扣减后余额不能为负数"}, nil
	}
	doc.Coins = nextCoins
	doc.Beans = nextBeans
	doc.Speakers = nextSpeakers
	playerActor.State.Player.Dirty = true
	playerManager.SavePlayerNow(playerActor)

	reason := modifyAsk.GetReason()
	if reason == "" {
		reason = "运维后台资产调整"
	}
	playerManager.WriteMoneyLog(
		doc,
		define.MoneyLogGmAdjust,
		0, "", 0,
		modifyAsk.GetCoinsDelta(),
		0,
		modifyAsk.GetBeansDelta(),
		modifyAsk.GetSpeakersDelta(),
		reason+"("+modifyAsk.GetOperator()+")",
	)

	playerManager.SendProtoToPlayer(playerActor, clientpb.MsgId_PLAYER_CURRENCY_PUSH, &clientpb.PlayerCurrencyPush{
		Coins:         doc.Coins,
		Beans:         doc.Beans,
		Speakers:      doc.Speakers,
		CoinsDelta:    modifyAsk.GetCoinsDelta(),
		BeansDelta:    modifyAsk.GetBeansDelta(),
		SpeakersDelta: modifyAsk.GetSpeakersDelta(),
		Reason:        reason,
	})
	return &rpcpb.PlayerModifyCurrencyAnswer{
		Ok:          true,
		Message:     "ok",
		NewCoins:    doc.Coins,
		NewBeans:    doc.Beans,
		NewSpeakers: doc.Speakers,
	}, nil
}

/*
功能: HandlePlayerGetSummary 返回在线玩家实时内存摘要（供 Insight 运维后台只读）
*/
func (playerManager *PlayerManager) HandlePlayerGetSummary(
	playerActor *playeractor.PlayerActor,
) (*rpcpb.PlayerGetSummaryAnswer, error) {
	if playerActor.State.Player == nil || playerActor.State.Player.Doc == nil {
		return &rpcpb.PlayerGetSummaryAnswer{Ok: false}, nil
	}
	playerModel := playerActor.State.Player
	doc := playerModel.Doc
	return &rpcpb.PlayerGetSummaryAnswer{
		Ok:            true,
		PlayerId:      doc.PlayerID,
		AccountKey:    doc.AccountKey,
		Nickname:      doc.Nickname,
		Sex:           doc.Sex,
		Coins:         doc.Coins,
		Beans:         doc.Beans,
		Speakers:      doc.Speakers,
		ActiveAreaId:  doc.ActiveAreaID,
		CurrentRoomId: doc.CurrentRoomID,
		Online:        playerModel.SessionID > 0,
		UpdatedAt:     doc.UpdatedAt,
	}, nil
}

/*
功能: HandlePlayerFlushTick 周期脏数据定时落盘
*/
func (playerManager *PlayerManager) HandlePlayerFlushTick(
	playerActor *playeractor.PlayerActor,
) (*rpcpb.PlayerFlushTickAnswer, error) {
	playerManager.SavePlayerNow(playerActor)
	return &rpcpb.PlayerFlushTickAnswer{Ok: true}, nil
}

/*
功能: HandlePlayerShutdown 停服强制刷盘并关闭 PlayerActor
*/
func (playerManager *PlayerManager) HandlePlayerShutdown(
	playerActor *playeractor.PlayerActor,
) (*rpcpb.PlayerShutdownAnswer, error) {
	playerManager.SavePlayerNow(playerActor)
	playerActor.Close()
	return &rpcpb.PlayerShutdownAnswer{Ok: true}, nil
}

/*
功能: CheckAndGrantDailyRelief 检测并在满足条件时自动发放每日破产救济金（金币 < 800 送 2000，日限 2 次）
*/
func (playerManager *PlayerManager) CheckAndGrantDailyRelief(playerActor *playeractor.PlayerActor, pushClient bool) bool {
	if playerActor == nil || playerActor.State.Player == nil || playerActor.State.Player.Doc == nil {
		return false
	}
	doc := playerActor.State.Player.Doc
	globalCfg := config.Global()
	if doc.Coins >= globalCfg.ReliefThreshold || globalCfg.ReliefAmount <= 0 || globalCfg.ReliefDailyLimit <= 0 {
		return false
	}
	today := time.UnixMilli(clock.NowMillis()).Format("20060102")
	if doc.DailyReliefDate != today {
		doc.DailyReliefDate = today
		doc.DailyReliefCount = 0
	}
	if doc.DailyReliefCount >= globalCfg.ReliefDailyLimit {
		return false
	}

	doc.DailyReliefCount++
	doc.Coins += globalCfg.ReliefAmount
	playerActor.State.Player.Dirty = true
	playerManager.SavePlayerNow(playerActor)

	playerManager.WriteMoneyLog(
		doc,
		define.MoneyLogRelief,
		0, "", 0,
		globalCfg.ReliefAmount,
		0, 0, 0,
		"每日破产救济金自动赠送",
	)

	if pushClient {
		playerManager.SendProtoToPlayer(playerActor, clientpb.MsgId_DAILY_RELIEF_PUSH, &clientpb.DailyReliefPush{
			TodayCount: doc.DailyReliefCount,
			MaxCount:   globalCfg.ReliefDailyLimit,
			GrantCoins: globalCfg.ReliefAmount,
			NewCoins:   doc.Coins,
		})
	}
	return true
}

/*
功能: WriteMoneyLog 持久化一条金币/大洋/喇叭变动与抽水流水记录至 db_money_log
*/
func (playerManager *PlayerManager) WriteMoneyLog(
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
	if doc == nil || mongo.Db.DbMoneyLog == nil || playerManager.idService == nil {
		return
	}
	logID, err := playerManager.idService.NextMoneyLogID()
	if err != nil {
		return
	}
	entry := &db.DbMoneyLog{
		LogID:         logID,
		PlayerID:      doc.PlayerID,
		Nickname:      doc.Nickname,
		ChangeType:    changeType,
		AreaID:        areaID,
		RoomID:        roomID,
		GameIndex:     gameIndex,
		CoinsDelta:    coinsDelta,
		TaxCoins:      taxCoins,
		AfterCoins:    doc.Coins,
		BeansDelta:    beansDelta,
		AfterBeans:    doc.Beans,
		SpeakersDelta: speakersDelta,
		Remark:        remark,
		CreatedAt:     clock.NowMillis(),
	}
	if _, err := mongo.Db.DbMoneyLog.Insert(entry); err != nil {
		slog.Error("insert db_money_log failed", "playerId", doc.PlayerID, "changeType", changeType, "error", err)
	}
}

/*
功能: SendProtoToPlayer 向当前在线玩家关联的 SessionActor 发送 Protobuf 响应或推送
*/
func (playerManager *PlayerManager) SendProtoToPlayer(
	playerActor *playeractor.PlayerActor,
	messageID clientpb.MsgId,
	protoMessage proto.Message,
) {
	if playerActor == nil || playerActor.State.Player == nil || playerActor.State.Player.SessionID <= 0 {
		return
	}
	playerManager.sessionService.PostSessionActorSendProto(playerActor.State.Player.SessionID, messageID, protoMessage)
}

/*
功能: SavePlayerNow 若当前玩家档案存在脏标记则立即同步持久化至 MongoDB db_player
*/
func (playerManager *PlayerManager) SavePlayerNow(playerActor *playeractor.PlayerActor) {
	if playerActor == nil || playerActor.State.Player == nil || playerActor.State.Player.Doc == nil {
		return
	}
	if !playerActor.State.Player.Dirty {
		return
	}
	doc := playerActor.State.Player.Doc
	doc.UpdatedAt = clock.NowMillis()
	if mongo.Db.DbPlayer != nil {
		if err := mongo.Db.DbPlayer.Replace(doc.PlayerID, doc); err != nil {
			slog.Error("save db_player failed", "playerId", doc.PlayerID, "error", err)
			return
		}
	}
	playerActor.State.Player.Dirty = false
}

func (playerManager *PlayerManager) ensurePlayerLoaded(playerActor *playeractor.PlayerActor) bool {
	if playerActor.State.Player != nil && playerActor.State.Player.Doc != nil {
		return true
	}
	if mongo.Db.DbPlayer == nil {
		return false
	}
	doc, err := mongo.Db.DbPlayer.FindOne(playerActor.ID.PlayerID)
	if err != nil || doc == nil {
		return false
	}
	playerActor.State.Player = &model.PlayerModel{Doc: doc}
	return true
}

func (playerManager *PlayerManager) startPlayerFlushTicker(playerActor *playeractor.PlayerActor, interval time.Duration) {
	actorID := playerActor.ID
	doneCh := playerActor.Done()
	go func() {
		ticker := time.NewTicker(interval)
		defer ticker.Stop()
		for {
			select {
			case <-doneCh:
				return
			case <-ticker.C:
				_ = commonactor.PostProto(actorID, &rpcpb.PlayerFlushTickAsk{})
			}
		}
	}()
}
