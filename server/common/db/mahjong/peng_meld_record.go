package mahjong

/*
碰牌副露持久化子文档
*/
type PengMeldRecord struct {
	Tile     int32 //碰的牌 ID
	FromSeat int32 //被碰座位号
}
