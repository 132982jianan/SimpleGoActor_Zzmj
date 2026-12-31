package model

/*
微信 OAuth2 令牌交换响应结构
*/
type WxAccessTokenResponse struct {
	AccessToken string `json:"access_token"` //微信接口调用凭证
	OpenID      string `json:"openid"`       //微信用户唯一 OpenID
	ErrCode     int    `json:"errcode"`      //微信错误码
	ErrMsg      string `json:"errmsg"`       //微信错误说明
}
