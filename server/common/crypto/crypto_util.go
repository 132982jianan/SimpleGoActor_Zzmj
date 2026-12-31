package crypto

import (
	"bytes"
	"crypto/rand"
	"crypto/rsa"
	"crypto/x509"
	"fmt"
)

/*
功能: GenerateAES128Key 随机生成 128-bit（16 字节）AES 会话密钥
*/
func GenerateAES128Key() ([]byte, error) {
	aesKey := make([]byte, AESKeySizeBytes)
	if _, err := rand.Read(aesKey); err != nil {
		return nil, fmt.Errorf("generate random AES key failed: %w", err)
	}
	return aesKey, nil
}

/*
功能: EncryptWithClientRSAPublicKey 使用客户端上传的 X.509 SPKI DER 公钥按 RSA/ECB/PKCS1Padding 加密数据
*/
func EncryptWithClientRSAPublicKey(x509PublicKeyDER []byte, plaintext []byte) ([]byte, error) {
	parsedKey, err := x509.ParsePKIXPublicKey(x509PublicKeyDER)
	if err != nil {
		return nil, fmt.Errorf("%w: %v", ErrInvalidRSAPublicKey, err)
	}
	rsaPublicKey, ok := parsedKey.(*rsa.PublicKey)
	if !ok {
		return nil, ErrInvalidRSAPublicKey
	}
	ciphertext, err := rsa.EncryptPKCS1v15(rand.Reader, rsaPublicKey, plaintext)
	if err != nil {
		return nil, fmt.Errorf("RSA PKCS1v15 encrypt failed: %w", err)
	}
	return ciphertext, nil
}

/*
功能: pkcs5Pad 对明文字节切片执行 PKCS5 块对齐填充
*/
func pkcs5Pad(data []byte, blockSize int) []byte {
	paddingLen := blockSize - (len(data) % blockSize)
	paddingBytes := bytes.Repeat([]byte{byte(paddingLen)}, paddingLen)
	paddedResult := make([]byte, 0, len(data)+paddingLen)
	paddedResult = append(paddedResult, data...)
	paddedResult = append(paddedResult, paddingBytes...)
	return paddedResult
}

/*
功能: pkcs5Unpad 校验并移除解密后字节切片末尾的 PKCS5 填充字节
*/
func pkcs5Unpad(data []byte, blockSize int) ([]byte, error) {
	if len(data) == 0 || len(data)%blockSize != 0 {
		return nil, ErrInvalidCiphertext
	}
	paddingLen := int(data[len(data)-1])
	if paddingLen <= 0 || paddingLen > blockSize || paddingLen > len(data) {
		return nil, ErrInvalidCiphertext
	}
	for i := len(data) - paddingLen; i < len(data); i++ {
		if int(data[i]) != paddingLen {
			return nil, ErrInvalidCiphertext
		}
	}
	unpaddedResult := make([]byte, len(data)-paddingLen)
	copy(unpaddedResult, data[:len(data)-paddingLen])
	return unpaddedResult, nil
}
