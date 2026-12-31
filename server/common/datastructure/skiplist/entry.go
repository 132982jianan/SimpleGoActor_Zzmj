package skiplist

import "cmp"

/*
跳表存储的排行条目（按 Score DESC, UpdatedAt ASC, Key ASC 严格全序排列）
*/
type Entry[K cmp.Ordered] struct {
	Key       K     //跳表排序主键
	Score     int64 //排行榜或赛季积分
	UpdatedAt int64 //记录最近更新时间戳（毫秒）
}

/*
功能: lessThan 定义严格全序：分高靠前 -> 同分先达靠前 -> Key 升序兜底
*/
func (entry Entry[K]) lessThan(other Entry[K]) bool {
	if entry.Score != other.Score {
		return entry.Score > other.Score
	}
	if entry.UpdatedAt != other.UpdatedAt {
		return entry.UpdatedAt < other.UpdatedAt
	}
	return entry.Key < other.Key
}
