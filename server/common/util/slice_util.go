package util

import (
	"sort"
	"strings"
)

/*
功能: ContainsInt32 判断 int32 切片中是否包含指定目标值
*/
func ContainsInt32(values []int32, target int32) bool {
	for _, value := range values {
		if value == target {
			return true
		}
	}
	return false
}

/*
功能: RemoveInt32Once 从 int32 切片中移除首个匹配的目标值并返回更新后的切片
*/
func RemoveInt32Once(values []int32, target int32) []int32 {
	for idx, value := range values {
		if value == target {
			return append(values[:idx], values[idx+1:]...)
		}
	}
	return values
}

/*
功能: DedupePositiveInt32 过滤非正整数并对 int32 切片去重且按升序稳定排列
*/
func DedupePositiveInt32(values []int32) []int32 {
	if len(values) == 0 {
		return []int32{}
	}
	seen := make(map[int32]struct{}, len(values))
	result := make([]int32, 0, len(values))
	for _, value := range values {
		if value <= 0 {
			continue
		}
		if _, exists := seen[value]; exists {
			continue
		}
		seen[value] = struct{}{}
		result = append(result, value)
	}
	sort.Slice(result, func(leftIndex, rightIndex int) bool {
		return result[leftIndex] < result[rightIndex]
	})
	return result
}

/*
功能: ContainsStringIgnoreCase 判断字符串切片中是否包含目标字符串（忽略首尾空白与大小写）
*/
func ContainsStringIgnoreCase(values []string, target string) bool {
	for _, value := range values {
		if strings.EqualFold(strings.TrimSpace(value), target) {
			return true
		}
	}
	return false
}

/*
功能: NormalizeUniqueStrings 去除首尾空白、过滤空字符串并按原序去重
*/
func NormalizeUniqueStrings(rawValues []string) []string {
	if len(rawValues) == 0 {
		return make([]string, 0)
	}
	seen := make(map[string]bool, len(rawValues))
	cleaned := make([]string, 0, len(rawValues))
	for _, rawValue := range rawValues {
		trimmed := strings.TrimSpace(rawValue)
		if trimmed == "" || seen[trimmed] {
			continue
		}
		seen[trimmed] = true
		cleaned = append(cleaned, trimmed)
	}
	return cleaned
}

/*
功能: ParseCSVSet 解析逗号分隔的标识列表为去重集合（空白输入返回 nil）
*/
func ParseCSVSet(rawCSV string) map[string]bool {
	trimmed := strings.TrimSpace(rawCSV)
	if trimmed == "" {
		return nil
	}
	result := make(map[string]bool)
	for _, part := range strings.Split(trimmed, ",") {
		item := strings.TrimSpace(part)
		if item != "" {
			result[item] = true
		}
	}
	return result
}
