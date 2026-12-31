package model

/*
全服玩家在线路由占位条目（由 Center OnlineRouteActor 独占维护）
*/
type OnlineSessionEntry struct {
	AccountKey string //全局唯一账号键
	PlayerID   int64  //玩家数字 ID（未创角时可为 0）
	GameNodeID int32  //当前所连接的 Game 节点槽位 ID
	SessionID  int64  //当前 Game 节点内的会话 ID
	UpdatedAt  int64  //最近更新时间戳（毫秒）
}
