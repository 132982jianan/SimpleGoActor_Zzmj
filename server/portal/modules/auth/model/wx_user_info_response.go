package model

/*
微信 OAuth2 用户资料响应结构
*/
type WxUserInfoResponse struct {
	OpenID     string `json:"openid"`     //微信用户唯一 OpenID
	Nickname   string `json:"nickname"`   //微信昵称
	Sex        int32  `json:"sex"`        //性别（1=男 2=女）
	HeadImgURL string `json:"headimgurl"` //头像 URL
	ErrCode    int    `json:"errcode"`    //微信错误码
	ErrMsg     string `json:"errmsg"`     //微信错误说明
}
