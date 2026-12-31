package model

/*
单座位房间长态模型（跨小局持久存在，直至离座或房间销毁）
*/
type RoomSeatModel struct {
	SeatIndex  int32  //座位号（0 ~ 3）
	PlayerID   int64  //玩家 ID（0 表示空位）
	Nickname   string //玩家昵称
	Sex        int32  //性别（1=男 2=女）
	HeadImgURL string //头像 URL
	ClientIP   string //最近登录 IP
	Coins      int64  //桌内缓存的最新金币数
	GameNodeID int32  //玩家当前连接的 Game 节点 ID（异步回推目标）
	Online     bool   //是否在线
	Ready      bool   //是否已准备
	Trustee    bool   //是否处于托管状态（15s超时/手动/断线）
}
