package auth

import (
	"simplegoactor/server/portal/modules/auth/manager"
	"simplegoactor/server/portal/modules/auth/model"
)

/*
Portal 账号登录与 Game WS 路由对外唯一领域服务入口
*/
type AuthService struct {
	authManager *manager.AuthManager `inject:""` //执行 LoginType+LoginName 鉴权、票据签发与低负载 Game 节点分配
}

/*
功能: HandleAuthLogin 处理统一登录认证并返回 Game 节点加密 WS 地址
*/
func (authService *AuthService) HandleAuthLogin(request *model.AuthLoginRequest, clientIP string) (*model.AuthLoginResponse, error) {
	return authService.authManager.HandleAuthLogin(request, clientIP)
}
