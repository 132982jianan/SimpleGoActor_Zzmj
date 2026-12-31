package model

/*
全服活跃房间路由与第 7 档自定房展示元数据条目
*/
type RoomRouteEntry struct {
	RoomID      string //全局唯一 6 位房间号
	RoomUUID    string //全局唯一房间 UUID
	RoomNodeID  int32  //承载 RoomActor 的独立 Room 节点槽位 ID
	AreaID      int32  //所属场次 ID（1..6=匹配场, 7=自定场）
	BaseMoney   int64  //本桌底分
	Locked      bool   //是否设置了密码
	OwnerID     int64  //当前房主 ID
	OwnerName   string //当前房主昵称
	OwnerSex    int32  //当前房主性别
	OwnerAvatar string //当前房主头像
	PlayerCount int32  //当前已入座人数（1..4）
	Playing     bool   //是否牌局进行中
	CreatedAt   int64  //创建时间戳（毫秒）
}
