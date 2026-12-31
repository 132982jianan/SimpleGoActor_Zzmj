package mahjong

/*
郑州麻将房间配置子文档
*/
type RoomConf struct {
	AreaID    int32 //所属区域 ID（1..6=匹配场，7=自定场）
	AreaType  int32 //区域类型（1=匹配场，2=自定场）
	BaseMoney int64 //本桌底分
	Locked    bool  //是否设置密码（自定房）
	OwnerID   int64 //当前房主玩家 ID
}
