package model

/*
他家出牌后的待响应碰/杠动作上下文
*/
type PendingActionModel struct {
	SeatIndex int32 //拥有操作权的座位号（0 ~ 3）
	Tile      int32 //触发操作的目标牌 ID（0 ~ 33）
	CanPeng   bool  //是否可碰
	CanGang   bool  //是否可点杠
}
