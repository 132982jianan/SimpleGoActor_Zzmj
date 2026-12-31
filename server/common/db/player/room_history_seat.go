package player

/*
战绩摘要中的单个座位金币变动记录
*/
type RoomHistorySeat struct {
	PlayerID   int64  //玩家 ID
	Nickname   string //玩家昵称
	DeltaCoins int64  //税后净变动金币
}
