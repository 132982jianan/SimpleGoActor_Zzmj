package controller

import (
	"encoding/json"
	"errors"
	"net/http"

	"simplegoactor/server/portal/modules/auth"
	"simplegoactor/server/portal/modules/auth/model"
	"simplegoactor/server/portal/modules/gateway/httputil"
)

/*
Portal 统一登录 HTTP 控制器，仅挂载 POST /api/login 声明式路由
*/
type AuthController struct {
	authService *auth.AuthService `inject:""` //执行 LoginType+LoginName 鉴权与 Game WS 地址分配
}

/*
功能: RegisterRoutes 向 Portal HTTP 多路复用器注册统一登录路由
*/
func (authController *AuthController) RegisterRoutes(serveMux *http.ServeMux) {
	//功能：（Client -> Portal.AuthService）执行账号/微信登录鉴权并分配低负载 Game WS 连接地址。
	serveMux.HandleFunc("/api/login", httputil.WithCORS(authController.handlePostLogin))
}

/*
功能: handlePostLogin 解码 POST /api/login 请求体并写出 JSON 响应
*/
func (authController *AuthController) handlePostLogin(responseWriter http.ResponseWriter, httpRequest *http.Request) {
	if httpRequest.Method != http.MethodPost {
		httputil.WriteError(responseWriter, http.StatusMethodNotAllowed, "仅支持 POST 请求")
		return
	}
	var loginRequest model.AuthLoginRequest
	if err := json.NewDecoder(httpRequest.Body).Decode(&loginRequest); err != nil {
		httputil.WriteError(responseWriter, http.StatusBadRequest, "请求 JSON 参数解析失败")
		return
	}
	responseBody, err := authController.authService.HandleAuthLogin(&loginRequest, httputil.ExtractRemoteIP(httpRequest))
	if err != nil {
		var httpError *httputil.HttpError
		if errors.As(err, &httpError) && httpError.StatusCode > 0 {
			httputil.WriteError(responseWriter, httpError.StatusCode, httpError.Message)
			return
		}
		httputil.WriteError(responseWriter, http.StatusInternalServerError, err.Error())
		return
	}
	httputil.WriteJSON(responseWriter, http.StatusOK, responseBody)
}
