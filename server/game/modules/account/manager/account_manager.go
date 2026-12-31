package manager

import (
	"log/slog"
	"strings"
	"unicode/utf8"

	"simplegoactor/server/common/access"
	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/configcenter"
	"simplegoactor/server/common/crypto"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/id"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	accountactor "simplegoactor/server/game/modules/account/actor"
	"simplegoactor/server/game/modules/player"
	sessionactor "simplegoactor/server/game/modules/session/actor"
)

/*
Game 节点账号认证与跨 Game 节点顶号互踢管理器（运行于 AccountActor 邮箱内）
*/
type AccountManager struct {
	appConfig            *config.AppConfig                  `inject:""` //读取本 Game 节点槽位 ID
	runtimeConfigService *configcenter.RuntimeConfigService `inject:""` //读取热更新 deploy.yml 登录票据密钥与 debug.yml 开关
	idService            *id.IDService                      `inject:""` //创角时分配 100001 起步的全局唯一数字玩家 ID
	playerService        *player.PlayerService              `inject:""` //触发 PlayerActor 上线加载与离线刷盘
}

/*
功能: HandleAccountLoginInternal 校验 Portal 票据、登记 Center 全服在线路由、执行跨 Game 顶号互踢并加载玩家角色
*/
func (accountManager *AccountManager) HandleAccountLoginInternal(
	accountActor *accountactor.AccountActor,
	loginAsk *rpcpb.AccountLoginInternalAsk,
) (*rpcpb.AccountLoginInternalAnswer, error) {
	// 1. 校验 LoginType + LoginName 与 Portal 签发的 HMAC 票据
	loginType := loginAsk.GetLoginType()
	loginName := strings.TrimSpace(loginAsk.GetLoginName())
	if loginName == "" || (loginType != int32(clientpb.LoginType_LOGIN_TYPE_DEBUG) && loginType != int32(clientpb.LoginType_LOGIN_TYPE_WX)) {
		return &rpcpb.AccountLoginInternalAnswer{Ok: false, Code: int32(clientpb.ErrorCode_LOGIN_INVALID_ACCOUNT)}, nil
	}

	nowMs := clock.NowMillis()
	deployCfg := accountManager.runtimeConfigService.Deploy()
	if _, err := crypto.VerifyLoginToken(deployCfg.LoginTokenSecret, loginAsk.GetToken(), loginType, loginName, nowMs); err != nil {
		return &rpcpb.AccountLoginInternalAnswer{Ok: false, Code: int32(clientpb.ErrorCode_LOGIN_TOKEN_INVALID)}, nil
	}

	accountKey := crypto.FormatAccountKey(loginType, loginName)

	// 2. 二次校验全局账号与 IP 封禁状态
	if blockDoc, err := access.CheckLoginBlocked(accountKey, 0, loginAsk.GetClientIp(), nowMs); err == nil && blockDoc != nil {
		return &rpcpb.AccountLoginInternalAnswer{Ok: false, Code: int32(clientpb.ErrorCode_LOGIN_ACCOUNT_BLOCKED)}, nil
	}

	// 3. 查询或兜底创建全局账号文档
	accountDoc, err := accountManager.loadOrInitAccountDoc(accountKey, loginType, loginName, loginAsk.GetClientIp(), nowMs)
	if err != nil {
		return &rpcpb.AccountLoginInternalAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ERROR_CODE_UNKNOWN)}, nil
	}

	// 4. 若本 Game 节点内已有旧会话在线则先踢出旧连接
	oldLocalSessionID := accountActor.State.SessionID
	if oldLocalSessionID > 0 && oldLocalSessionID != loginAsk.GetSessionId() {
		accountManager.postSessionActorForceClose(oldLocalSessionID, clientpb.LogoutReason_LOGOUT_OTHER_LOGIN, "您的账号已在其他设备登录")
	}

	// 5. 向 Center OnlineRouteActor 登记最新在线位置，若此前在其他 Game 节点在线则异步跨节点互踢
	myGameNodeID := accountManager.appConfig.Node.ID
	regAns, regErr := rpc.CallCenter(rpcpb.CenterRpcServiceClient.RegisterOnlinePlayer, &rpcpb.CenterRegisterOnlineAsk{
		AccountKey: accountKey,
		PlayerId:   accountDoc.PlayerID,
		GameNodeId: myGameNodeID,
		SessionId:  loginAsk.GetSessionId(),
	})
	if regErr == nil && regAns != nil && regAns.GetHadOldSession() {
		if regAns.GetOldGameNodeId() != myGameNodeID && regAns.GetOldGameNodeId() > 0 {
			rpc.PostGame(regAns.GetOldGameNodeId(), rpcpb.GameRpcServiceClient.KickPlayer, &rpcpb.GameKickPlayerAsk{
				AccountKey:   accountKey,
				PlayerId:     regAns.GetOldPlayerId(),
				SessionId:    regAns.GetOldSessionId(),
				LogoutReason: int32(clientpb.LogoutReason_LOGOUT_OTHER_LOGIN),
				Message:      "您的账号已在其他设备登录",
			})
		}
	}

	accountActor.State.AccountKey = accountKey
	accountActor.State.LoginType = loginType
	accountActor.State.LoginName = loginName
	accountActor.State.SessionID = loginAsk.GetSessionId()
	accountActor.State.PlayerID = accountDoc.PlayerID

	// 6. 若为首次登录且尚未创角，微信登录若已有微信昵称可直接建角，否则提示客户端进入创角页
	if accountDoc.PlayerID <= 0 {
		if loginType == int32(clientpb.LoginType_LOGIN_TYPE_WX) && strings.TrimSpace(accountDoc.WxNickname) != "" {
			createdPlayer, createErr := accountManager.createPlayerForAccount(accountDoc, accountDoc.WxNickname, accountDoc.WxSex, loginAsk.GetClientIp(), nowMs)
			if createErr == nil && createdPlayer != nil {
				accountActor.State.PlayerID = createdPlayer.PlayerID
				accountManager.registerOnlineWithPlayerID(accountKey, createdPlayer.PlayerID, myGameNodeID, loginAsk.GetSessionId())
			}
		}
		if accountActor.State.PlayerID <= 0 {
			return &rpcpb.AccountLoginInternalAnswer{
				Ok:             true,
				Code:           int32(clientpb.ErrorCode_ERROR_CODE_OK),
				NeedCreateRole: true,
				AccountKey:     accountKey,
			}, nil
		}
	}

	// 7. 角色已存在时唤醒 PlayerActor 上线加载档案并核验未结束房间状态
	onlineAns, err := accountManager.playerService.CallPlayerActorOnline(
		accountActor.State.PlayerID,
		loginAsk.GetSessionId(),
		accountKey,
		loginAsk.GetClientIp(),
	)
	if err != nil || onlineAns == nil || !onlineAns.GetOk() {
		errCode := int32(clientpb.ErrorCode_ERROR_CODE_UNKNOWN)
		if onlineAns != nil && onlineAns.GetCode() != 0 {
			errCode = onlineAns.GetCode()
		}
		return &rpcpb.AccountLoginInternalAnswer{Ok: false, Code: errCode}, nil
	}

	return &rpcpb.AccountLoginInternalAnswer{
		Ok:             true,
		Code:           int32(clientpb.ErrorCode_ERROR_CODE_OK),
		NeedCreateRole: false,
		PlayerId:       accountActor.State.PlayerID,
		AccountKey:     accountKey,
		BriefRaw:       onlineAns.GetBriefRaw(),
		ActiveRoomId:   onlineAns.GetActiveRoomId(),
	}, nil
}

/*
功能: HandleAccountCreateRoleInternal 处理首次登录创角请求（分配 6 位起步玩家 ID、发放初始金币/房卡并上线 PlayerActor）
*/
func (accountManager *AccountManager) HandleAccountCreateRoleInternal(
	accountActor *accountactor.AccountActor,
	createAsk *rpcpb.AccountCreateRoleInternalAsk,
) (*rpcpb.AccountCreateRoleInternalAnswer, error) {
	// 1. 校验会话与账号一致性及昵称合法性
	if accountActor.State.SessionID != createAsk.GetSessionId() || accountActor.State.AccountKey == "" {
		return &rpcpb.AccountCreateRoleInternalAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ERROR_CODE_NOT_LOGGED_IN)}, nil
	}
	if accountActor.State.PlayerID > 0 {
		return &rpcpb.AccountCreateRoleInternalAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ROLE_ALREADY_EXISTS)}, nil
	}
	nickname := strings.TrimSpace(createAsk.GetNickname())
	nickRuneLen := utf8.RuneCountInString(nickname)
	if nickRuneLen < 1 || nickRuneLen > 16 {
		return &rpcpb.AccountCreateRoleInternalAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ROLE_NICKNAME_INVALID)}, nil
	}

	// 2. 加载账号主档并在数据库创建角色文档
	nowMs := clock.NowMillis()
	accountDoc, err := accountManager.loadOrInitAccountDoc(
		accountActor.State.AccountKey,
		accountActor.State.LoginType,
		accountActor.State.LoginName,
		createAsk.GetClientIp(),
		nowMs,
	)
	if err != nil {
		return &rpcpb.AccountCreateRoleInternalAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ERROR_CODE_UNKNOWN)}, nil
	}
	if accountDoc.PlayerID > 0 {
		return &rpcpb.AccountCreateRoleInternalAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ROLE_ALREADY_EXISTS)}, nil
	}

	createdPlayer, err := accountManager.createPlayerForAccount(accountDoc, nickname, createAsk.GetSex(), createAsk.GetClientIp(), nowMs)
	if err != nil {
		return &rpcpb.AccountCreateRoleInternalAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ERROR_CODE_UNKNOWN)}, nil
	}

	accountActor.State.PlayerID = createdPlayer.PlayerID
	accountManager.registerOnlineWithPlayerID(accountActor.State.AccountKey, createdPlayer.PlayerID, accountManager.appConfig.Node.ID, createAsk.GetSessionId())

	// 3. 唤醒 PlayerActor 完成正式上线
	onlineAns, err := accountManager.playerService.CallPlayerActorOnline(
		createdPlayer.PlayerID,
		createAsk.GetSessionId(),
		accountActor.State.AccountKey,
		createAsk.GetClientIp(),
	)
	if err != nil || onlineAns == nil || !onlineAns.GetOk() {
		return &rpcpb.AccountCreateRoleInternalAnswer{Ok: false, Code: int32(clientpb.ErrorCode_ERROR_CODE_UNKNOWN)}, nil
	}

	return &rpcpb.AccountCreateRoleInternalAnswer{
		Ok:       true,
		Code:     int32(clientpb.ErrorCode_ERROR_CODE_OK),
		PlayerId: createdPlayer.PlayerID,
		BriefRaw: onlineAns.GetBriefRaw(),
	}, nil
}

/*
功能: HandleAccountKickInternal 处理跨 Game 节点顶号或管理员踢下线指令
*/
func (accountManager *AccountManager) HandleAccountKickInternal(
	accountActor *accountactor.AccountActor,
	kickAsk *rpcpb.AccountKickInternalAsk,
) (*rpcpb.AccountKickInternalAnswer, error) {
	if accountActor.State.SessionID <= 0 {
		return &rpcpb.AccountKickInternalAnswer{Ok: true}, nil
	}
	if kickAsk.GetTargetSessionId() > 0 && accountActor.State.SessionID != kickAsk.GetTargetSessionId() {
		return &rpcpb.AccountKickInternalAnswer{Ok: true}, nil
	}

	kickedSessionID := accountActor.State.SessionID
	kickedPlayerID := accountActor.State.PlayerID
	accountActor.State.SessionID = 0

	if kickedPlayerID > 0 {
		_ = accountManager.playerService.PostPlayerActorOffline(kickedPlayerID, kickedSessionID)
	}
	reason := clientpb.LogoutReason(kickAsk.GetLogoutReason())
	if reason == clientpb.LogoutReason_LOGOUT_REASON_NONE {
		reason = clientpb.LogoutReason_LOGOUT_OTHER_LOGIN
	}
	msg := kickAsk.GetMessage()
	if msg == "" {
		msg = "您的账号已被强制下线"
	}
	accountManager.postSessionActorForceClose(kickedSessionID, reason, msg)
	return &rpcpb.AccountKickInternalAnswer{Ok: true}, nil
}

/*
功能: HandleAccountSessionClosed 处理底层会话断开，幂等解绑会话、注销 Center 在线路由并触发玩家离线
*/
func (accountManager *AccountManager) HandleAccountSessionClosed(
	accountActor *accountactor.AccountActor,
	closedAsk *rpcpb.AccountSessionClosedAsk,
) (*rpcpb.AccountSessionClosedAnswer, error) {
	if accountActor.State.SessionID != closedAsk.GetSessionId() {
		return &rpcpb.AccountSessionClosedAnswer{Ok: true}, nil
	}
	closedSessionID := accountActor.State.SessionID
	playerID := accountActor.State.PlayerID
	accountKey := accountActor.State.AccountKey
	accountActor.State.SessionID = 0

	if playerID > 0 {
		_ = accountManager.playerService.PostPlayerActorOffline(playerID, closedSessionID)
	}
	if accountKey != "" {
		rpc.PostCenter(rpcpb.CenterRpcServiceClient.UnregisterOnlinePlayer, &rpcpb.CenterUnregisterOnlineAsk{
			AccountKey: accountKey,
			PlayerId:   playerID,
			GameNodeId: accountManager.appConfig.Node.ID,
			SessionId:  closedSessionID,
		})
	}
	accountActor.Close()
	return &rpcpb.AccountSessionClosedAnswer{Ok: true}, nil
}

/*
功能: HandleAccountShutdown 优雅停服关闭 AccountActor
*/
func (accountManager *AccountManager) HandleAccountShutdown(
	accountActor *accountactor.AccountActor,
) (*rpcpb.AccountShutdownAnswer, error) {
	accountActor.Close()
	return &rpcpb.AccountShutdownAnswer{Ok: true}, nil
}

/*
功能: loadOrInitAccountDoc 查询或兜底初始化 db_account 文档
*/
func (accountManager *AccountManager) loadOrInitAccountDoc(
	accountKey string,
	loginType int32,
	loginName string,
	clientIP string,
	nowMs int64,
) (*db.DbAccount, error) {
	if mongo.Db.DbAccount == nil {
		return &db.DbAccount{
			AccountKey: accountKey,
			LoginType:  loginType,
			LoginName:  loginName,
		}, nil
	}
	doc, err := mongo.Db.DbAccount.FindOne(accountKey)
	if err != nil {
		return nil, err
	}
	if doc != nil {
		doc.LastLoginAt = nowMs
		doc.LastLoginIP = clientIP
		doc.UpdatedAt = nowMs
		_ = mongo.Db.DbAccount.Replace(accountKey, doc)
		return doc, nil
	}
	newDoc := &db.DbAccount{
		AccountKey:  accountKey,
		LoginType:   loginType,
		LoginName:   loginName,
		LastLoginAt: nowMs,
		LastLoginIP: clientIP,
		CreatedAt:   nowMs,
		UpdatedAt:   nowMs,
	}
	_, _ = mongo.Db.DbAccount.Insert(newDoc)
	return newDoc, nil
}

/*
功能: createPlayerForAccount 分配唯一玩家数字 ID、创建 DbPlayer 文档并回绑至 DbAccount
*/
func (accountManager *AccountManager) createPlayerForAccount(
	accountDoc *db.DbAccount,
	nickname string,
	sex int32,
	clientIP string,
	nowMs int64,
) (*db.DbPlayer, error) {
	playerID, err := accountManager.idService.NextPlayerID()
	if err != nil {
		return nil, err
	}
	globalCfg := config.Global()

	playerDoc := &db.DbPlayer{
		PlayerID:   playerID,
		AccountKey: accountDoc.AccountKey,
		LoginType:  accountDoc.LoginType,
		LoginName:  accountDoc.LoginName,
		Nickname:   nickname,
		Sex:        sex,
		HeadImgURL: accountDoc.WxHeadImgURL,
		Coins:      globalCfg.InitCoins,
		Beans:      globalCfg.InitBeans,
		Speakers:   globalCfg.InitSpeakers,
		ClientIP:   clientIP,
		CreatedAt:  nowMs,
		UpdatedAt:  nowMs,
	}
	if mongo.Db.DbPlayer != nil {
		if _, err := mongo.Db.DbPlayer.Insert(playerDoc); err != nil {
			return nil, err
		}
	}
	accountDoc.PlayerID = playerID
	accountDoc.UpdatedAt = nowMs
	if mongo.Db.DbAccount != nil {
		_ = mongo.Db.DbAccount.Replace(accountDoc.AccountKey, accountDoc)
	}
	slog.Info("created mahjong player role", "accountKey", accountDoc.AccountKey, "playerId", playerID, "nickname", nickname)
	return playerDoc, nil
}

/*
功能: registerOnlineWithPlayerID 异步同步最新 playerId 到 Center OnlineRouteActor
*/
func (accountManager *AccountManager) registerOnlineWithPlayerID(accountKey string, playerID int64, gameNodeID int32, sessionID int64) {
	rpc.PostCenter(rpcpb.CenterRpcServiceClient.RegisterOnlinePlayer, &rpcpb.CenterRegisterOnlineAsk{
		AccountKey: accountKey,
		PlayerId:   playerID,
		GameNodeId: gameNodeID,
		SessionId:  sessionID,
	})
}

/*
功能: postSessionActorForceClose 异步通知指定 SessionActor 下发踢下线并关闭连接
*/
func (accountManager *AccountManager) postSessionActorForceClose(sessionID int64, reason clientpb.LogoutReason, message string) {
	_ = actor.PostProto(
		sessionactor.SessionActorID{SessionID: sessionID},
		&rpcpb.SessionForceCloseAsk{
			LogoutReason: int32(reason),
			Message:      message,
		},
	)
}
