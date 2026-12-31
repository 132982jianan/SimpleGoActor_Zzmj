package manager

import (
	"fmt"
	"strconv"
	"strings"

	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/id"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/insight/modules/auth"
	"simplegoactor/server/insight/modules/gateway/httputil"
	"simplegoactor/server/insight/modules/player/model"
)

/*
Insight 郑州麻将玩家查档、金币/大洋/喇叭充扣与金币流水查询管理器
*/
type PlayerAdminManager struct {
	authService *auth.AuthService `inject:""` //记录资产调整关键操作审计日志
	idService   *id.IDService     `inject:""` //离线后台调账时分配流水 ID
}

/*
功能: HandleSearchPlayers 按玩家 ID、账号名或昵称检索玩家档案并查询 Center 在线位置
*/
func (playerAdminManager *PlayerAdminManager) HandleSearchPlayers(rawKeyword string) ([]model.PlayerSummaryItem, error) {
	if mongo.Db.DbPlayer == nil {
		return nil, httputil.ServiceUnavailable("player db unavailable")
	}
	keyword := strings.TrimSpace(rawKeyword)
	schema := mongo.Schema[db.DbPlayer]()

	var docs []*db.DbPlayer
	var err error
	if keyword == "" {
		docs, err = mongo.Db.DbPlayer.FindMany(mongo.All[db.DbPlayer](), mongo.SortBy(mongo.Desc(schema, &schema.UpdatedAt)), 50)
	} else if parsedID, parseErr := strconv.ParseInt(keyword, 10, 64); parseErr == nil && parsedID > 0 {
		if singleDoc, findErr := mongo.Db.DbPlayer.FindOne(parsedID); findErr == nil && singleDoc != nil {
			docs = []*db.DbPlayer{singleDoc}
		}
	} else {
		docs, err = mongo.Db.DbPlayer.FindMany(
			mongo.Or(
				mongo.Eq(schema, &schema.AccountKey, keyword),
				mongo.Eq(schema, &schema.LoginName, keyword),
				mongo.Eq(schema, &schema.Nickname, keyword),
			),
			mongo.SortBy(mongo.Desc(schema, &schema.UpdatedAt)),
			50,
		)
	}
	if err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}

	results := make([]model.PlayerSummaryItem, 0, len(docs))
	for _, doc := range docs {
		item := model.PlayerSummaryItem{
			PlayerID:         doc.PlayerID,
			AccountKey:       doc.AccountKey,
			LoginType:        doc.LoginType,
			LoginName:        doc.LoginName,
			Nickname:         doc.Nickname,
			Sex:              doc.Sex,
			Coins:            doc.Coins,
			Beans:            doc.Beans,
			Speakers:         doc.Speakers,
			DailyReliefCount: doc.DailyReliefCount,
			ActiveAreaID:     doc.ActiveAreaID,
			CurrentRoomID:    doc.CurrentRoomID,
			ClientIP:         doc.ClientIP,
			UpdatedAt:        doc.UpdatedAt,
		}
		if rpc.HasDefaultCluster() {
			if onlineAns, qErr := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryOnlinePlayer, &rpcpb.CenterQueryOnlineAsk{
				PlayerId: doc.PlayerID,
			}); qErr == nil && onlineAns != nil && onlineAns.GetOnline() {
				item.Online = true
				item.GameNodeID = onlineAns.GetGameNodeId()
				if liveAns, lErr := rpc.CallGame(onlineAns.GetGameNodeId(), rpcpb.GameRpcServiceClient.GmGetPlayerSummary, &rpcpb.GameGmGetPlayerSummaryAsk{
					PlayerId: doc.PlayerID,
				}); lErr == nil && liveAns != nil && liveAns.GetOk() {
					item.Coins = liveAns.GetCoins()
					item.Beans = liveAns.GetBeans()
					item.Speakers = liveAns.GetSpeakers()
					item.ActiveAreaID = liveAns.GetActiveAreaId()
					item.CurrentRoomID = liveAns.GetCurrentRoomId()
					item.UpdatedAt = liveAns.GetUpdatedAt()
				}
			}
		}
		results = append(results, item)
	}
	return results, nil
}

/*
功能: HandleModifyCurrency 给指定玩家增减金币/大洋/喇叭（在线经 PlayerActor 串行入账推包，离线直接落盘并记流水）
*/
func (playerAdminManager *PlayerAdminManager) HandleModifyCurrency(
	principal *httputil.AdminPrincipal,
	remoteIP string,
	req *model.PlayerModifyCurrencyRequest,
) (map[string]any, error) {
	if req == nil || req.PlayerID <= 0 {
		return nil, httputil.BadRequest("playerId 必须为正整数")
	}
	if req.CoinsDelta == 0 && req.BeansDelta == 0 && req.SpeakersDelta == 0 {
		return nil, httputil.BadRequest("coinsDelta、beansDelta、speakersDelta 不能同时为 0")
	}
	reason := strings.TrimSpace(req.Reason)
	if reason == "" {
		reason = "管理员后台调整"
	}

	if rpc.HasDefaultCluster() {
		if onlineAns, qErr := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryOnlinePlayer, &rpcpb.CenterQueryOnlineAsk{
			PlayerId: req.PlayerID,
		}); qErr == nil && onlineAns != nil && onlineAns.GetOnline() && onlineAns.GetGameNodeId() > 0 {
			rpcAns, rpcErr := rpc.CallGame(onlineAns.GetGameNodeId(), rpcpb.GameRpcServiceClient.ModifyPlayerCurrency, &rpcpb.GameModifyPlayerCurrencyAsk{
				PlayerId:      req.PlayerID,
				CoinsDelta:    req.CoinsDelta,
				BeansDelta:    req.BeansDelta,
				SpeakersDelta: req.SpeakersDelta,
				Operator:      principal.Username,
				Reason:        reason,
			})
			if rpcErr != nil || rpcAns == nil || !rpcAns.GetOk() {
				msg := "在线入账失败"
				if rpcAns != nil && rpcAns.GetMessage() != "" {
					msg = rpcAns.GetMessage()
				}
				return nil, httputil.BadRequest(msg)
			}
			playerAdminManager.authService.RecordAuditLog(
				principal.Username, "player", "player.currency",
				fmt.Sprintf("player:%d", req.PlayerID),
				fmt.Sprintf("online coinsDelta=%d beansDelta=%d speakersDelta=%d reason=%s", req.CoinsDelta, req.BeansDelta, req.SpeakersDelta, reason),
				true, "ok", remoteIP,
			)
			return map[string]any{
				"playerId":    req.PlayerID,
				"online":      true,
				"newCoins":    rpcAns.GetNewCoins(),
				"newBeans":    rpcAns.GetNewBeans(),
				"newSpeakers": rpcAns.GetNewSpeakers(),
			}, nil
		}
	}

	if mongo.Db.DbPlayer == nil {
		return nil, httputil.ServiceUnavailable("player db unavailable")
	}
	doc, err := mongo.Db.DbPlayer.FindOne(req.PlayerID)
	if err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}
	if doc == nil {
		return nil, httputil.NotFound("未找到该玩家档案")
	}
	nextCoins := doc.Coins + req.CoinsDelta
	nextBeans := doc.Beans + req.BeansDelta
	nextSpeakers := doc.Speakers + req.SpeakersDelta
	if nextCoins < 0 || nextBeans < 0 || nextSpeakers < 0 {
		return nil, httputil.BadRequest("扣减后余额不能为负数")
	}
	doc.Coins = nextCoins
	doc.Beans = nextBeans
	doc.Speakers = nextSpeakers
	doc.UpdatedAt = clock.NowMillis()
	if err := mongo.Db.DbPlayer.Replace(doc.PlayerID, doc); err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}
	if mongo.Db.DbMoneyLog != nil && playerAdminManager.idService != nil {
		if logID, idErr := playerAdminManager.idService.NextMoneyLogID(); idErr == nil {
			_, _ = mongo.Db.DbMoneyLog.Insert(&db.DbMoneyLog{
				LogID:         logID,
				PlayerID:      doc.PlayerID,
				Nickname:      doc.Nickname,
				ChangeType:    define.MoneyLogGmAdjust,
				CoinsDelta:    req.CoinsDelta,
				AfterCoins:    doc.Coins,
				BeansDelta:    req.BeansDelta,
				AfterBeans:    doc.Beans,
				SpeakersDelta: req.SpeakersDelta,
				Remark:        reason + "(" + principal.Username + ")",
				CreatedAt:     clock.NowMillis(),
			})
		}
	}

	playerAdminManager.authService.RecordAuditLog(
		principal.Username, "player", "player.currency",
		fmt.Sprintf("player:%d", req.PlayerID),
		fmt.Sprintf("offline coinsDelta=%d beansDelta=%d speakersDelta=%d reason=%s", req.CoinsDelta, req.BeansDelta, req.SpeakersDelta, reason),
		true, "ok", remoteIP,
	)
	return map[string]any{
		"playerId":    req.PlayerID,
		"online":      false,
		"newCoins":    doc.Coins,
		"newBeans":    doc.Beans,
		"newSpeakers": doc.Speakers,
	}, nil
}

/*
功能: HandleListMoneyLogs 按玩家 ID 与变动类型查询最近金币/抽水/商城/救济金流水
*/
func (playerAdminManager *PlayerAdminManager) HandleListMoneyLogs(rawPlayerID string, rawChangeType string) ([]*db.DbMoneyLog, error) {
	if mongo.Db.DbMoneyLog == nil {
		return nil, httputil.ServiceUnavailable("money log db unavailable")
	}
	schema := mongo.Schema[db.DbMoneyLog]()
	var filter mongo.Filter[db.DbMoneyLog] = mongo.All[db.DbMoneyLog]()
	if pid, err := strconv.ParseInt(strings.TrimSpace(rawPlayerID), 10, 64); err == nil && pid > 0 {
		filter = mongo.Eq(schema, &schema.PlayerID, pid)
	}
	if ct, err := strconv.ParseInt(strings.TrimSpace(rawChangeType), 10, 32); err == nil && ct > 0 {
		ctFilter := mongo.Eq(schema, &schema.ChangeType, int32(ct))
		if strings.TrimSpace(rawPlayerID) != "" {
			filter = mongo.And(filter, ctFilter)
		} else {
			filter = ctFilter
		}
	}
	docs, err := mongo.Db.DbMoneyLog.FindMany(filter, mongo.SortBy(mongo.Desc(schema, &schema.CreatedAt)), 100)
	if err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}
	return docs, nil
}
