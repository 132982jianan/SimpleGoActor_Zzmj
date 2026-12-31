package player

/*
单场/单局郑州麻将战绩摘要（嵌入 DbPlayer.History，保留最近 20 条）
*/
type RoomHistorySummary struct {
	RoomUUID   string            //房间全局唯一 UUID
	RoomID     string            //6 位房间号
	AreaID     int32             //所属场次 ID（1..7）
	BaseMoney  int64             //底分
	TotalGames int32             //实际完成局数
	CreateTime int64             //创建时间戳（秒）
	Seats      []RoomHistorySeat //4 座位战绩汇总
}
