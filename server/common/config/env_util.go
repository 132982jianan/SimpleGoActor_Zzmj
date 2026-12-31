package config

import (
	"os"
	"strconv"
	"strings"
)

/*
功能: overrideString 使用环境变量覆盖字符串配置项
*/
func overrideString(target *string, envKey string) bool {
	if envValue, exists := os.LookupEnv(envKey); exists && strings.TrimSpace(envValue) != "" {
		*target = strings.TrimSpace(envValue)
		return true
	}
	return false
}

/*
功能: overrideInt 使用环境变量覆盖整型配置项
*/
func overrideInt(target *int, envKey string) bool {
	if envValue, exists := os.LookupEnv(envKey); exists && strings.TrimSpace(envValue) != "" {
		if parsed, err := strconv.Atoi(strings.TrimSpace(envValue)); err == nil {
			*target = parsed
			return true
		}
	}
	return false
}

/*
功能: overrideInt32 使用环境变量覆盖 32 位整型配置项
*/
func overrideInt32(target *int32, envKey string) bool {
	if envValue, exists := os.LookupEnv(envKey); exists && strings.TrimSpace(envValue) != "" {
		if parsed, err := strconv.ParseInt(strings.TrimSpace(envValue), 10, 32); err == nil {
			*target = int32(parsed)
			return true
		}
	}
	return false
}

/*
功能: overrideInt64 使用环境变量覆盖 64 位整型配置项
*/
func overrideInt64(target *int64, envKey string) bool {
	if envValue, exists := os.LookupEnv(envKey); exists && strings.TrimSpace(envValue) != "" {
		if parsed, err := strconv.ParseInt(strings.TrimSpace(envValue), 10, 64); err == nil {
			*target = parsed
			return true
		}
	}
	return false
}
