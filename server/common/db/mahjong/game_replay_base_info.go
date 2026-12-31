package mahjong

/*
小局回放基础盘面信息子文档
*/
type GameReplayBaseInfo struct {
	AreaID         int32     //所属场次 ID
	BaseMoney      int64     //本桌底分
	BankerSeat     int32     //本局庄家座位号（0 ~ 3）
	Dice1          []int32   //第 1 次双骰子点数（长度 2）
	SecondDiceSeat int32     //第 2 次掷骰子座位号（0 ~ 3）
	Dice2          []int32   //第 2 次双骰子点数（长度 2）
	FanTile        int32     //本局明牌 ID（0 ~ 33）
	HunTile        int32     //本局混牌 ID（0 ~ 33）
	SeatHolds      [][]int32 //4 家起手手牌（长度 4）
}
