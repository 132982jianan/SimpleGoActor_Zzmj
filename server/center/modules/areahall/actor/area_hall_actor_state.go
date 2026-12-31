package actor

import "simplegoactor/server/center/modules/areahall/model"

/*
AreaHallActor 独占内存状态（单 goroutine 串行读写，零互斥锁）
*/
type AreaHallActorState struct {
	Loaded          bool                                 //是否已完成首次配置与 db_room 路由加载
	AreaMap         map[int32]*model.AreaHallEntry       //areaId(1..7) -> 区域大厅状态
	Player2AreaMap  map[int64]int32                      //playerId -> 当前所在区域 ID（未入房或局内跟踪）
	RoomID2RouteMap map[string]*model.RoomRouteEntry     //6 位房号 -> 房间路由与自定房元数据
	Node2RoomCount  map[int32]int32                      //roomNodeID -> 当前该 Room 节点活跃房间数
}
