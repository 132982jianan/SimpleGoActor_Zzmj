package actorhandler

import (
	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/game/modules/account"
	accountactor "simplegoactor/server/game/modules/account/actor"
)

/*
Game 节点 AccountActor 消息注册器（实现 di.ActorHandler）
*/
type AccountActorHandler struct {
	accountService *account.AccountService `inject:""` //处理账号登录鉴权、创角、顶号互踢与会话断开清理
}

/*
功能: RegisterActorHandlers 注册 AccountActor 全部邮箱消息处理器
*/
func (accountActorHandler *AccountActorHandler) RegisterActorHandlers() {
	accountBuilder := actor.Serve[accountactor.AccountActorID, *accountactor.AccountActorState]()

	/***************玩家请求***************/

	//功能：（Game.SessionActor -> Game.AccountActor）校验登录票据、跨 Game 顶号互踢并加载玩家档案。
	actor.ProtoRequestSpawn[*rpcpb.AccountLoginInternalAsk, *rpcpb.AccountLoginInternalAnswer](accountBuilder, accountActorHandler.accountService.HandleAccountLoginInternal)

	//功能：（Game.SessionActor -> Game.AccountActor）首次登录创建唯一麻将玩家角色并分配初始房卡。
	actor.ProtoRequest[*rpcpb.AccountCreateRoleInternalAsk, *rpcpb.AccountCreateRoleInternalAnswer](accountBuilder, accountActorHandler.accountService.HandleAccountCreateRoleInternal)

	/***************非玩家请求***************/

	//功能：（Game.GameRpcImpl -> Game.AccountActor）跨 Game 节点顶号或管理员强制踢下线驱逐旧会话。
	actor.ProtoRequest[*rpcpb.AccountKickInternalAsk, *rpcpb.AccountKickInternalAnswer](accountBuilder, accountActorHandler.accountService.HandleAccountKickInternal)

	//功能：（Game.SessionActor -> Game.AccountActor）底层连接断开时解绑会话、注销在线路由并通知玩家离线。
	actor.ProtoRequest[*rpcpb.AccountSessionClosedAsk, *rpcpb.AccountSessionClosedAnswer](accountBuilder, accountActorHandler.accountService.HandleAccountSessionClosed)

	//功能：（Game.AccountService.Stop -> Game.AccountActor）优雅停服关闭账号 Actor。
	actor.ProtoRequest[*rpcpb.AccountShutdownAsk, *rpcpb.AccountShutdownAnswer](accountBuilder, accountActorHandler.accountService.HandleAccountShutdown)
}
