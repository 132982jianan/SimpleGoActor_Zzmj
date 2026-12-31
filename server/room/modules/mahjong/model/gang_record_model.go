package model

import "simplegoactor/server/common/proto/clientpb"

/*
单条杠牌副露记录
*/
type GangRecordModel struct {
	Tile     int32             //杠的牌 ID（0 ~ 33）
	GangType clientpb.GangType //杠类型（暗杠/点杠/补杠）
	FromSeat int32             //被杠座位号（暗杠为 -1；点杠为放杠位；补杠为原被碰位）
}
