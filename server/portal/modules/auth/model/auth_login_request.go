package model

/*
Portal 统一登录 HTTP 请求载荷（无游客登录：仅支持 LoginDebug 账号输入与 LoginWx 微信授权）
*/
type AuthLoginRequest struct {
	LoginType int32  `json:"loginType"` //登录类型（1=LoginDebug，2=LoginWx）
	LoginName string `json:"loginName"` //账号名（LoginDebug 时必填）
	WxCode    string `json:"wxCode"`    //微信 OAuth 回调授权码（LoginWx 时必填）
}
