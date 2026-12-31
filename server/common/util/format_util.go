package util

import (
	"fmt"
	"math"
)

/*
功能: FormatBytesHuman 将字节数格式化为易读的 Byte/KB/MB/GB 字符串
*/
func FormatBytesHuman(sizeBytes int64) string {
	const (
		kb int64 = 1024        //1 KB 字节数
		mb       = 1024 * kb   //1 MB 字节数
		gb       = 1024 * mb   //1 GB 字节数
	)
	switch {
	case sizeBytes >= gb:
		return fmt.Sprintf("%.2f GB", float64(sizeBytes)/float64(gb))
	case sizeBytes >= mb:
		return fmt.Sprintf("%.2f MB", float64(sizeBytes)/float64(mb))
	case sizeBytes >= kb:
		return fmt.Sprintf("%.1f KB", float64(sizeBytes)/float64(kb))
	default:
		return fmt.Sprintf("%d B", sizeBytes)
	}
}

/*
功能: RoundTwoDecimals 将浮点数四舍五入保留两位小数
*/
func RoundTwoDecimals(value float64) float64 {
	return math.Round(value*100) / 100
}
