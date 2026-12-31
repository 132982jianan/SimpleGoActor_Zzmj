package util

import (
	"crypto/rand"
	"encoding/hex"
	mathrand "math/rand/v2"
)

/*
功能: GenerateRandomHex 生成指定字节长度的高熵加密随机十六进制字符串
*/
func GenerateRandomHex(byteLen int) string {
	if byteLen <= 0 {
		return ""
	}
	randomBytes := make([]byte, byteLen)
	_, _ = rand.Read(randomBytes)
	return hex.EncodeToString(randomBytes)
}

/*
功能: GenerateNumericCode 生成指定长度的纯数字随机编码（首字符非 0，适用于 6 位房间号等展示）
*/
func GenerateNumericCode(length int) string {
	if length <= 0 {
		return ""
	}
	digits := make([]byte, length)
	digits[0] = byte('1' + mathrand.IntN(9))
	for idx := 1; idx < length; idx++ {
		digits[idx] = byte('0' + mathrand.IntN(10))
	}
	return string(digits)
}
