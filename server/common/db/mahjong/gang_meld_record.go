package mahjong

/*
杠牌副露持久化子文档
*/
type GangMeldRecord struct {
	Tile     int32 //杠的牌 ID
	GangType int32 //杠类型（1=暗杠 2=点杠 3=补杠）
	FromSeat int32 //被杠座位号（暗杠为 -1）
}
