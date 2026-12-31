package model

/*
单个区域大厅（1~6 匹配场或 7 自定场）的运行时状态
*/
type AreaHallEntry struct {
	AreaID     int32                        //区域 ID（1..7）
	AreaType   int32                        //区域类型（1=匹配场 2=自定场）
	Name       string                       //场次名称
	BaseMoney  int64                        //固定底分（自定场为 0）
	Capacity   int32                        //容纳人数上限
	Members    map[int64]*MatchQueueMember  //当前位于该区域大厅内的玩家（排队中或自定场未入房）
	QueueOrder []int64                      //匹配场排队先后顺序（仅 areaType==1 使用）
}
