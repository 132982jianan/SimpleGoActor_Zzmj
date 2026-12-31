package handler

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/account"
	sessionactor "simplegoactor/server/game/modules/session/actor"
)

/*
首次登录创建角色协议处理器
*/
type MsgCreateRoleHandler struct {
	accountService *account.AccountService `inject:""` //执行首次创角、分配玩家数字 ID 并上线 PlayerActor
}

/*
功能: Handle 处理首次登录创角请求
*/
func (msgCreateRoleHandler *MsgCreateRoleHandler) Handle(sessionActor *sessionactor.SessionActor, createRoleReq *clientpb.CreateRoleReq) {
	msgCreateRoleHandler.accountService.HandleCreateRoleRequest(sessionActor, createRoleReq)
}
