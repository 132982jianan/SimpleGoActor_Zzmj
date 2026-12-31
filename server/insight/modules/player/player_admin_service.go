package player

import (
	"simplegoactor/server/insight/modules/gateway/httputil"
	"simplegoactor/server/insight/modules/player/manager"
	"simplegoactor/server/insight/modules/player/model"
)

/*
Insight 郑州麻将玩家管理、资产充扣与金币流水领域对外唯一服务入口
*/
type PlayerAdminService struct {
	playerAdminManager *manager.PlayerAdminManager `inject:""` //执行玩家检索、金币/大洋/喇叭充扣与流水查询
}

func (playerAdminService *PlayerAdminService) HandleSearchPlayers(adminContext *httputil.AdminContext) (any, error) {
	keyword := adminContext.Request.URL.Query().Get("keyword")
	if keyword == "" {
		keyword = adminContext.Request.URL.Query().Get("playerId")
	}
	if keyword == "" {
		keyword = adminContext.Request.URL.Query().Get("account")
	}
	return playerAdminService.playerAdminManager.HandleSearchPlayers(keyword)
}

func (playerAdminService *PlayerAdminService) HandleModifyCurrency(
	adminContext *httputil.AdminContext,
	req *model.PlayerModifyCurrencyRequest,
) (any, error) {
	return playerAdminService.playerAdminManager.HandleModifyCurrency(adminContext.Principal, adminContext.RemoteIP, req)
}

func (playerAdminService *PlayerAdminService) HandleListMoneyLogs(adminContext *httputil.AdminContext) (any, error) {
	q := adminContext.Request.URL.Query()
	return playerAdminService.playerAdminManager.HandleListMoneyLogs(q.Get("playerId"), q.Get("changeType"))
}
