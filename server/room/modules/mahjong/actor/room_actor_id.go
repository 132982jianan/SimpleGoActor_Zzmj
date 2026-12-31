package actor

import "fmt"

/*
独立麻将房间 ActorID（按 6 位数字房间号唯一路由）
*/
type RoomActorID struct {
	RoomID string //6 位数字房间号
}

/*
功能: String 返回 ActorID 文本表示
*/
func (roomActorID RoomActorID) String() string {
	return fmt.Sprintf("RoomActor(%s)", roomActorID.RoomID)
}
