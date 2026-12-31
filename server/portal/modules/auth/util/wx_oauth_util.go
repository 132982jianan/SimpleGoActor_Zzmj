package util

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"time"

	"simplegoactor/server/portal/modules/auth/model"
)

/*
功能: FetchWxProfileByCode 调用微信开放平台 OAuth2 接口通过 code 换取唯一 OpenID 与基础资料
*/
func FetchWxProfileByCode(appID string, appSecret string, code string) (*model.WxUserInfoResponse, error) {
	httpClient := &http.Client{Timeout: 6 * time.Second}

	tokenURL := fmt.Sprintf(
		"https://api.weixin.qq.com/sns/oauth2/access_token?appid=%s&secret=%s&code=%s&grant_type=authorization_code",
		url.QueryEscape(appID),
		url.QueryEscape(appSecret),
		url.QueryEscape(code),
	)
	tokenResp, err := httpClient.Get(tokenURL)
	if err != nil {
		return nil, err
	}
	defer tokenResp.Body.Close()

	var tokenData model.WxAccessTokenResponse
	if err := json.NewDecoder(tokenResp.Body).Decode(&tokenData); err != nil {
		return nil, err
	}
	if tokenData.ErrCode != 0 || tokenData.OpenID == "" {
		return nil, fmt.Errorf("wx access_token errcode=%d errmsg=%s", tokenData.ErrCode, tokenData.ErrMsg)
	}

	userInfoURL := fmt.Sprintf(
		"https://api.weixin.qq.com/sns/userinfo?access_token=%s&openid=%s",
		url.QueryEscape(tokenData.AccessToken),
		url.QueryEscape(tokenData.OpenID),
	)
	userResp, err := httpClient.Get(userInfoURL)
	if err != nil {
		return &model.WxUserInfoResponse{OpenID: tokenData.OpenID}, nil
	}
	defer userResp.Body.Close()

	var userData model.WxUserInfoResponse
	if err := json.NewDecoder(userResp.Body).Decode(&userData); err != nil || userData.OpenID == "" {
		return &model.WxUserInfoResponse{OpenID: tokenData.OpenID}, nil
	}
	return &userData, nil
}
