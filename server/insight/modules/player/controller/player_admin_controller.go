package controller

import (
	"net/http"

	"simplegoactor/server/insight/modules/auth"
	"simplegoactor/server/insight/modules/gateway/httputil"
	"simplegoactor/server/insight/modules/player"
)

/*
Insight 郑州麻将玩家管理、资产发放与金币流水 HTTP 控制器
*/
type PlayerAdminController struct {
	authService        *auth.AuthService          `inject:""` //校验后台 JWT 与角色权限
	playerAdminService *player.PlayerAdminService `inject:""` //处理玩家检索、资产充扣与流水查询
}

func (playerAdminController *PlayerAdminController) RegisterRoutes(serveMux *http.ServeMux) {
	serveMux.HandleFunc("GET /api/admin/players", httputil.HandleAuthGet(playerAdminController.authService, playerAdminController.playerAdminService.HandleSearchPlayers))
	serveMux.HandleFunc("POST /api/admin/players/currency", httputil.HandleWriteJSON(playerAdminController.authService, playerAdminController.playerAdminService.HandleModifyCurrency))
	serveMux.HandleFunc("GET /api/admin/money-logs", httputil.HandleAuthGet(playerAdminController.authService, playerAdminController.playerAdminService.HandleListMoneyLogs))
}
