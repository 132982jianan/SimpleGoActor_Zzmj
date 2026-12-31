package model

/*
进入区域大厅（匹配排队中或自定场浏览中）的玩家条目
*/
type MatchQueueMember struct {
	PlayerID   int64  //玩家 ID
	Nickname   string //玩家昵称
	Sex        int32  //性别
	HeadImgURL string //头像 URL
	ClientIP   string //客户端 IP
	Coins      int64  //入场时的金币快照
	GameNodeID int32  //玩家当前连接的 Game 节点 ID
	AreaID     int32  //所属区域 ID
	EnqueuedAt int64  //进入时间（毫秒）
}
