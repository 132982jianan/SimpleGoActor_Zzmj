package model

/*
单条碰牌副露记录
*/
type PengRecordModel struct {
	Tile     int32 //碰的牌 ID（0 ~ 33）
	FromSeat int32 //原出牌被碰的座位号（0 ~ 3）
}
