package model

/*
全集群分布式逻辑时钟快进/重置请求
*/
type ClockAdvanceRequest struct {
	DeltaSeconds int64 `json:"deltaSeconds"` //快进秒数（正数向前快进）
	ResetZero    bool  `json:"resetZero"`    //是否重置逻辑时钟偏移为 0
}
