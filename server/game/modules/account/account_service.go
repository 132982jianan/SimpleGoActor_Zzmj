package account

import (
	"log/slog"
	"strings"

	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/crypto"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	accountactor "simplegoactor/server/game/modules/account/actor"
	"simplegoactor/server/game/modules/account/manager"
	accountutil "simplegoactor/server/game/modules/account/util"
	"simplegoactor/server/game/modules/player"
	"simplegoactor/server/game/modules/session"
	sessionactor "simplegoactor/server/game/modules/session/actor"
)

/*
账号领域对外唯一服务入口（同时实现 session/manager.SessionEventListener）
*/
type AccountService struct {
	accountManager *manager.AccountManager `inject:""` //在 AccountActor 内串行执行票据鉴权、创角与跨 Game 顶号
	sessionService *session.SessionService `inject:""` //在 SessionActor 内直接回发登录与创角响应
	playerService  *player.PlayerService   `inject:""` //将会话已认证的业务上行消息转发至对应 PlayerActor
}

/*
功能: Name 返回服务名称
*/
func (accountService *AccountService) Name() string {
	return "AccountService"
}

/*
功能: Order 返回账号领域启动优先级
*/
func (accountService *AccountService) Order() int {
	return di.OrderAccount
}

/*
功能: Init 无额外动作
*/
func (accountService *AccountService) Init() error {
	return nil
}

/*
功能: Start 无额外动作
*/
func (accountService *AccountService) Start() error {
	return nil
}

/*
功能: Stop 优雅停服关闭所有活跃 AccountActor
*/
func (accountService *AccountService) Stop() error {
	return actor.FinalizeProto[accountactor.AccountActorID](&rpcpb.AccountShutdownAsk{})
}

/*
功能: HandlePlayerLoginRequest 在 SessionActor 内受理客户端 PlayerLoginReq 并同步调用 AccountActor 完成鉴权
*/
func (accountService *AccountService) HandlePlayerLoginRequest(
	sessionActor *sessionactor.SessionActor,
	loginReq *clientpb.PlayerLoginReq,
) {
	// 1. 校验当前会话尚未登录并构造全局账号主键
	if sessionActor.State.PlayerID > 0 {
		accountService.sessionService.SendProtoDirect(sessionActor, clientpb.MsgId_PLAYER_LOGIN_RESP, &clientpb.PlayerLoginResp{
			Code:         clientpb.ErrorCode_LOGIN_ALREADY_ONLINE,
			ServerTimeMs: clock.NowMillis(),
		})
		return
	}
	accountKey := crypto.FormatAccountKey(int32(loginReq.GetLoginType()), loginReq.GetLoginName())

	// 2. 同步调用目标 AccountActor 执行票据验证、跨 Game 顶号互踢与加载角色
	loginAns, err := accountService.CallAccountActorLogin(accountKey, &rpcpb.AccountLoginInternalAsk{
		SessionId: sessionActor.State.SessionID,
		LoginType: int32(loginReq.GetLoginType()),
		LoginName: strings.TrimSpace(loginReq.GetLoginName()),
		Token:     loginReq.GetToken(),
		ClientIp:  sessionActor.State.RemoteAddr,
	})
	if err != nil || loginAns == nil || !loginAns.GetOk() {
		errCode := clientpb.ErrorCode_ERROR_CODE_UNKNOWN
		if loginAns != nil && loginAns.GetCode() != 0 {
			errCode = clientpb.ErrorCode(loginAns.GetCode())
		}
		accountService.sessionService.SendProtoDirect(sessionActor, clientpb.MsgId_PLAYER_LOGIN_RESP, &clientpb.PlayerLoginResp{
			Code:         errCode,
			ServerTimeMs: clock.NowMillis(),
		})
		return
	}

	// 3. 绑定会话认证状态（若尚未创角仅绑定 AccountKey 等待 CreateRoleReq）
	sessionActor.State.Account = loginAns.GetAccountKey()
	sessionActor.State.PlayerID = loginAns.GetPlayerId()

	accountService.sessionService.SendProtoDirect(sessionActor, clientpb.MsgId_PLAYER_LOGIN_RESP, &clientpb.PlayerLoginResp{
		Code:           clientpb.ErrorCode_ERROR_CODE_OK,
		NeedCreateRole: loginAns.GetNeedCreateRole(),
		Brief:          accountutil.UnmarshalPlayerBrief(loginAns.GetBriefRaw()),
		ActiveRoomId:   loginAns.GetActiveRoomId(),
		ServerTimeMs:   clock.NowMillis(),
	})
}

/*
功能: HandleCreateRoleRequest 在 SessionActor 内受理首次登录创角请求
*/
func (accountService *AccountService) HandleCreateRoleRequest(
	sessionActor *sessionactor.SessionActor,
	createRoleReq *clientpb.CreateRoleReq,
) {
	if sessionActor.State.Account == "" {
		accountService.sessionService.SendProtoDirect(sessionActor, clientpb.MsgId_CREATE_ROLE_RESP, &clientpb.CreateRoleResp{
			Code: clientpb.ErrorCode_ERROR_CODE_NOT_LOGGED_IN,
		})
		return
	}

	createAns, err := accountService.CallAccountActorCreateRole(sessionActor.State.Account, &rpcpb.AccountCreateRoleInternalAsk{
		SessionId:  sessionActor.State.SessionID,
		AccountKey: sessionActor.State.Account,
		Nickname:   createRoleReq.GetNickname(),
		Sex:        createRoleReq.GetSex(),
		ClientIp:   sessionActor.State.RemoteAddr,
	})
	if err != nil || createAns == nil || !createAns.GetOk() {
		errCode := clientpb.ErrorCode_ERROR_CODE_UNKNOWN
		if createAns != nil && createAns.GetCode() != 0 {
			errCode = clientpb.ErrorCode(createAns.GetCode())
		}
		accountService.sessionService.SendProtoDirect(sessionActor, clientpb.MsgId_CREATE_ROLE_RESP, &clientpb.CreateRoleResp{
			Code: errCode,
		})
		return
	}

	sessionActor.State.PlayerID = createAns.GetPlayerId()
	accountService.sessionService.SendProtoDirect(sessionActor, clientpb.MsgId_CREATE_ROLE_RESP, &clientpb.CreateRoleResp{
		Code:  clientpb.ErrorCode_ERROR_CODE_OK,
		Brief: accountutil.UnmarshalPlayerBrief(createAns.GetBriefRaw()),
	})
}

/*
功能: CallAccountActorLogin 同步调用 AccountActor 执行登录认证
*/
func (accountService *AccountService) CallAccountActorLogin(
	accountKey string,
	ask *rpcpb.AccountLoginInternalAsk,
) (*rpcpb.AccountLoginInternalAnswer, error) {
	return actor.CallProto[*rpcpb.AccountLoginInternalAnswer](
		accountactor.AccountActorID{Account: accountKey},
		ask,
	)
}

/*
功能: CallAccountActorCreateRole 同步调用 AccountActor 执行首次创角
*/
func (accountService *AccountService) CallAccountActorCreateRole(
	accountKey string,
	ask *rpcpb.AccountCreateRoleInternalAsk,
) (*rpcpb.AccountCreateRoleInternalAnswer, error) {
	return actor.CallProto[*rpcpb.AccountCreateRoleInternalAnswer](
		accountactor.AccountActorID{Account: accountKey},
		ask,
	)
}

/*
功能: CallAccountActorKick 同步调用 AccountActor 驱逐旧会话（跨 Game 顶号或后台踢人）
*/
func (accountService *AccountService) CallAccountActorKick(
	accountKey string,
	ask *rpcpb.AccountKickInternalAsk,
) (*rpcpb.AccountKickInternalAnswer, error) {
	return actor.CallProto[*rpcpb.AccountKickInternalAnswer](
		accountactor.AccountActorID{Account: accountKey},
		ask,
	)
}

/*
功能: CallAccountActorSessionClosed 实现 SessionEventListener：通知 AccountActor 会话已关闭
*/
func (accountService *AccountService) CallAccountActorSessionClosed(sessionID int64, accountKey string, playerID int64) {
	if accountKey != "" {
		_, err := actor.CallProto[*rpcpb.AccountSessionClosedAnswer](
			accountactor.AccountActorID{Account: accountKey},
			&rpcpb.AccountSessionClosedAsk{SessionId: sessionID},
		)
		if err != nil {
			slog.Debug("account actor session closed skipped", "accountKey", accountKey, "error", err)
		}
		return
	}
	if playerID > 0 {
		_ = accountService.playerService.PostPlayerActorOffline(playerID, sessionID)
	}
}

/*
功能: PostPlayerActorClientMsg 实现 SessionEventListener：将已登录玩家的业务请求异步投递至 PlayerActor
*/
func (accountService *AccountService) PostPlayerActorClientMsg(playerID int64, sessionID int64, msgID int32, seq int32, body []byte) {
	accountService.playerService.PostPlayerActorClientRequest(playerID, sessionID, msgID, seq, body)
}

/*
功能: HandleAccountLoginInternal ActorHandler 回调：账号登录认证
*/
func (accountService *AccountService) HandleAccountLoginInternal(
	accountActor *accountactor.AccountActor,
	ask *rpcpb.AccountLoginInternalAsk,
) (*rpcpb.AccountLoginInternalAnswer, error) {
	return accountService.accountManager.HandleAccountLoginInternal(accountActor, ask)
}

/*
功能: HandleAccountCreateRoleInternal ActorHandler 回调：首次创角
*/
func (accountService *AccountService) HandleAccountCreateRoleInternal(
	accountActor *accountactor.AccountActor,
	ask *rpcpb.AccountCreateRoleInternalAsk,
) (*rpcpb.AccountCreateRoleInternalAnswer, error) {
	return accountService.accountManager.HandleAccountCreateRoleInternal(accountActor, ask)
}

/*
功能: HandleAccountKickInternal ActorHandler 回调：顶号与后台踢下线
*/
func (accountService *AccountService) HandleAccountKickInternal(
	accountActor *accountactor.AccountActor,
	ask *rpcpb.AccountKickInternalAsk,
) (*rpcpb.AccountKickInternalAnswer, error) {
	return accountService.accountManager.HandleAccountKickInternal(accountActor, ask)
}

/*
功能: HandleAccountSessionClosed ActorHandler 回调：会话断开清理
*/
func (accountService *AccountService) HandleAccountSessionClosed(
	accountActor *accountactor.AccountActor,
	ask *rpcpb.AccountSessionClosedAsk,
) (*rpcpb.AccountSessionClosedAnswer, error) {
	return accountService.accountManager.HandleAccountSessionClosed(accountActor, ask)
}

/*
功能: HandleAccountShutdown ActorHandler 回调：优雅停服关闭
*/
func (accountService *AccountService) HandleAccountShutdown(
	accountActor *accountactor.AccountActor,
	_ *rpcpb.AccountShutdownAsk,
) (*rpcpb.AccountShutdownAnswer, error) {
	return accountService.accountManager.HandleAccountShutdown(accountActor)
}
