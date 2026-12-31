package crypto

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"strings"
)

/*
Portal 签发给客户端用于直连 Game WS 鉴权的短期登录票据载荷
*/
type LoginTokenPayload struct {
	LoginType int32  `json:"t"`   //登录类型（1=LoginDebug，2=LoginWx）
	LoginName string `json:"n"`   //登录账号名（微信为 OpenID）
	ExpireAt  int64  `json:"exp"` //票据过期时间戳（毫秒）
}

/*
功能: FormatAccountKey 构造全局唯一账号主键（"{loginType}:{loginName}"）
*/
func FormatAccountKey(loginType int32, loginName string) string {
	return fmt.Sprintf("%d:%s", loginType, strings.TrimSpace(loginName))
}

/*
功能: SignLoginToken 使用 HMAC-SHA256 签发 Portal -> Game 短期登录票据
*/
func SignLoginToken(secret string, payload LoginTokenPayload) (string, error) {
	rawJSON, err := json.Marshal(payload)
	if err != nil {
		return "", err
	}
	encodedPayload := base64.RawURLEncoding.EncodeToString(rawJSON)
	mac := hmac.New(sha256.New, []byte(secret))
	_, _ = mac.Write([]byte(encodedPayload))
	signature := base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
	return encodedPayload + "." + signature, nil
}

/*
功能: VerifyLoginToken 校验登录票据 HMAC 签名、身份匹配与过期时间
*/
func VerifyLoginToken(secret string, token string, loginType int32, loginName string, nowMillis int64) (*LoginTokenPayload, error) {
	parts := strings.Split(strings.TrimSpace(token), ".")
	if len(parts) != 2 {
		return nil, fmt.Errorf("invalid token format")
	}
	expectedMac := hmac.New(sha256.New, []byte(secret))
	_, _ = expectedMac.Write([]byte(parts[0]))
	expectedSig := base64.RawURLEncoding.EncodeToString(expectedMac.Sum(nil))
	if !hmac.Equal([]byte(parts[1]), []byte(expectedSig)) {
		return nil, fmt.Errorf("token signature mismatch")
	}

	rawJSON, err := base64.RawURLEncoding.DecodeString(parts[0])
	if err != nil {
		return nil, fmt.Errorf("decode token payload failed: %w", err)
	}
	var payload LoginTokenPayload
	if err := json.Unmarshal(rawJSON, &payload); err != nil {
		return nil, fmt.Errorf("unmarshal token payload failed: %w", err)
	}
	if payload.LoginType != loginType || payload.LoginName != strings.TrimSpace(loginName) {
		return nil, fmt.Errorf("token identity mismatch")
	}
	if payload.ExpireAt > 0 && nowMillis > payload.ExpireAt {
		return nil, fmt.Errorf("token expired")
	}
	return &payload, nil
}
