package actor

const AreaHallSingletonID = "center_area_hall" //Center 全局唯一区域大厅与房间目录 Actor 主键

/*
Center 全局区域大厅与房间目录 Actor 强类型唯一标识
*/
type AreaHallActorID struct {
	SingletonID string //固定单例标识
}

/*
功能: TypeName 返回 AreaHallActor 分组类型名
*/
func (areaHallActorID AreaHallActorID) TypeName() string {
	return "AreaHallActor"
}

/*
功能: String 返回 AreaHallActor 唯一标识字符串
*/
func (areaHallActorID AreaHallActorID) String() string {
	return areaHallActorID.SingletonID
}
