package db

import "simplegoactor/server/common/db/mahjong"

/*
活跃郑州麻将房间持久化镜像文档（位于 simplegoactor_mj.db_room，房间销毁后删除）
*/
type DbRoom struct {
	RoomUUID   string               `bson:"_id"` //房间全局唯一 UUID（"{createSec}{roomId}"）
	RoomID     string               //6 位数字房间号（活跃期间全局唯一）
	RoomNodeID int32                //当前承载该房间 RoomActor 的 Room 节点槽位 ID
	Conf       mahjong.RoomConf     //场次与底分配置
	NumOfGames int32                //本桌已开局数
	BankerSeat int32                //当前庄家座位号（0 ~ 3）
	Seats      []mahjong.DbRoomSeat //固定长度 4 座位摘要
	CreateTime int64                //房间创建时间戳（秒）
	UpdatedAt  int64                //最近更新时间戳（毫秒）
}
