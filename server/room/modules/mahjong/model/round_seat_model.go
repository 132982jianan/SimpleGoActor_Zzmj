package model

import "simplegoactor/server/common/define"

/*
单小局单座位手牌与副露运行态模型
*/
type RoundSeatModel struct {
	SeatIndex int32                             //座位号（0 ~ 3）
	PlayerID  int64                             //玩家 ID
	Holds     []int32                           //当前手牌列表（牌 ID 0 ~ 33）
	CountMap  [define.MahjongTileTypeNum]int32  //各牌 ID 手牌计数数组（O(1) 判定）
	DrawnTile int32                             //当前回合刚摸起的一张牌（无则为 -1）
	Folds     []int32                           //已打出的弃牌河列表
	Pengs     []PengRecordModel                 //碰牌副露列表
	Gangs     []GangRecordModel                 //杠牌副露列表（暗杠/点杠/补杠）
}
