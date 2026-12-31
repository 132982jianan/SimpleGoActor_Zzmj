package model

import (
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
)

/*
单小局郑州麻将运行态模型（每小局重新创建）
*/
type RoundGameModel struct {
	GameIndex        int32                              //第几小局（1 起）
	Phase            clientpb.RoomPhase                 //当前单局状态机阶段
	PhaseDeadlineMs  int64                              //当前阶段截止逻辑时间戳（毫秒，供断线重连计算剩余秒数）
	BankerSeat       int32                              //本局庄家座位号（0 ~ 3）
	Dice1            [2]int32                           //第 1 次双骰子点数（未掷为 0）
	Dice1Rolled      bool                               //是否已完成第 1 次掷骰
	SecondDiceSeat   int32                              //第 2 次掷骰座位号（未确定为 -1）
	Dice2            [2]int32                           //第 2 次双骰子点数（未掷为 0）
	Dice2Rolled      bool                               //是否已完成第 2 次掷骰
	FirstWall        []int32                            //常规摸牌墙（初始 122 张，发牌后余 69 张）
	GangWall         []int32                            //杠后补牌专用牌墙（初始 12 张）
	TailWall         []int32                            //留底翻混牌（2 张，TailWall[0] 为明牌）
	FanTile          int32                              //本局明牌 ID（未发牌为 -1）
	HunTile          int32                              //本局混牌/癞子 ID（未发牌为 -1）
	TurnSeat         int32                              //当前出牌轮次座位号（未到行牌阶段为 -1）
	LastChuTile      int32                              //最近打出的牌 ID（无则为 -1）
	LastChuSeat      int32                              //最近出牌座位号（无则为 -1）
	CurHasDiscarded  bool                               //当前轮次玩家是否已经出牌
	PendingAction    *PendingActionModel                //他家出牌后的待响应碰/杠动作（郑州麻将仅自摸，同一张牌至多 1 人可碰/杠）
	Seats            [define.MahjongSeatCount]*RoundSeatModel //固定 4 座位单局手牌与副露
	InitHoldsSnap    [define.MahjongSeatCount][]int32   //开局发牌后的起手手牌快照（录像回放用）
	ActionRecords    []int32                            //紧凑三元组录像回放流 [seatIndex, ReplayActionType, tile, ...]
	CreateTime       int64                              //本小局开始时间戳（秒）
}
