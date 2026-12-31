package mahjong

/*
单小局单座位结算详情子文档
*/
type SeatRoundResult struct {
	SeatIndex      int32            //座位号
	PlayerID       int64            //玩家 ID
	Nickname       string           //昵称
	HeadImgURL     string           //头像 URL
	IsWinner       bool             //是否本局自摸赢家
	Holds          []int32          //结算摊牌手牌
	Pengs          []PengMeldRecord //碰牌副露列表
	Gangs          []GangMeldRecord //杠牌副露列表
	AnGangCount    int32            //暗杠次数
	MingGangCount  int32            //明杠+补杠次数
	BeiGangCount   int32            //被杠次数
	RawDelta       int64            //税前金币净输赢
	TaxCoins       int64            //赢家 4% 台费抽水额
	FinalDelta     int64            //税后实际金币变动
	AfterCoins     int64            //结算后最新金币数
	KickedLowCoins bool             //是否因金币不足被移出房间
}
