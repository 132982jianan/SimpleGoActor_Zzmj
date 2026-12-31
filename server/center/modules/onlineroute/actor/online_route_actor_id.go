package actor

import "fmt"

const OnlineRouteSingletonID int32 = 1 //全服在线路由 Actor 唯一单例 ID

/*
全服在线路由 ActorID
*/
type OnlineRouteActorID struct {
	SingletonID int32 //全局单例 ID（固定为 1）
}

/*
功能: String 返回 ActorID 文本表示
*/
func (onlineRouteActorID OnlineRouteActorID) String() string {
	return fmt.Sprintf("OnlineRouteActor(%d)", onlineRouteActorID.SingletonID)
}
