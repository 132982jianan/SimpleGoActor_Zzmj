package mahjong

/*
活跃房间持久化文档中的单个座位子文档
*/
type DbRoomSeat struct {
	SeatIndex  int32  //座位号（0 ~ 3）
	PlayerID   int64  //玩家 ID（0 为空位）
	Nickname   string //玩家昵称
	Sex        int32  //性别
	HeadImgURL string //头像 URL
	Coins      int64  //玩家当前金币数
}
