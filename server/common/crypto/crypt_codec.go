package crypto

import (
	"crypto/aes"
	"crypto/cipher"
	"errors"
)

const (
	// AESKeySizeBytes 128-bit AES 密钥长度（16 字节）
	AESKeySizeBytes = 16
)

var (
	// ErrInvalidRSAPublicKey 客户端上报的 RSA X.509 公钥无效
	ErrInvalidRSAPublicKey = errors.New("invalid client RSA X.509 public key")
	// ErrInvalidAESKey AES 密钥长度非法
	ErrInvalidAESKey = errors.New("AES key must be 16 bytes")
	// ErrInvalidCiphertext 密文长度非法或 PKCS5 填充损坏
	ErrInvalidCiphertext = errors.New("invalid AES-ECB ciphertext or padding")
)

/*
提供与 SimpleKtActor 完全兼容的 AES-128/ECB/PKCS5Padding 全帧加解密能力
*/
type AESECBCodec struct {
	cipherBlock cipher.Block //Go 标准库 AES 对称加密块实例
}

/*
功能: NewAESECBCodec 基于 16 字节 AES 密钥构造编解码器
*/
func NewAESECBCodec(aesKey []byte) (*AESECBCodec, error) {
	if len(aesKey) != AESKeySizeBytes {
		return nil, ErrInvalidAESKey
	}
	cipherBlock, err := aes.NewCipher(aesKey)
	if err != nil {
		return nil, err
	}
	return &AESECBCodec{cipherBlock: cipherBlock}, nil
}

/*
功能: Encrypt 使用 AES-128/ECB/PKCS5Padding 加密明文
*/
func (aesECBCodec *AESECBCodec) Encrypt(plaintext []byte) []byte {
	blockSize := aesECBCodec.cipherBlock.BlockSize()
	paddedBytes := pkcs5Pad(plaintext, blockSize)
	ciphertext := make([]byte, len(paddedBytes))
	for offset := 0; offset < len(paddedBytes); offset += blockSize {
		aesECBCodec.cipherBlock.Encrypt(ciphertext[offset:offset+blockSize], paddedBytes[offset:offset+blockSize])
	}
	return ciphertext
}

/*
功能: Decrypt 使用 AES-128/ECB/PKCS5Padding 解密密文
*/
func (aesECBCodec *AESECBCodec) Decrypt(ciphertext []byte) ([]byte, error) {
	blockSize := aesECBCodec.cipherBlock.BlockSize()
	if len(ciphertext) == 0 || len(ciphertext)%blockSize != 0 {
		return nil, ErrInvalidCiphertext
	}
	decryptedBytes := make([]byte, len(ciphertext))
	for offset := 0; offset < len(ciphertext); offset += blockSize {
		aesECBCodec.cipherBlock.Decrypt(decryptedBytes[offset:offset+blockSize], ciphertext[offset:offset+blockSize])
	}
	return pkcs5Unpad(decryptedBytes, blockSize)
}
