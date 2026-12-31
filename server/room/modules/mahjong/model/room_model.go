package model

import (
	"time"

	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
)

/*
单间郑州麻将房间的完整内存状态模型（由对应 RoomActor 单协程独占读写，零锁）
*/
type RoomModel struct {
	RoomUUID       string                                    //全局唯一房间 UUID
	RoomID         string                                    //6 位数字房间号
	AreaID         int32                                     //所属区域 ID（1..6=匹配场, 7=自定场）
	AreaType       clientpb.AreaType                         //区域类型
	BaseMoney      int64                                     //本桌底分
	Password       string                                    //自定房密码（空表示无密码）
	OwnerID        int64                                     //当前房主玩家 ID
	BankerSeat     int32                                     //当前/下一局庄家座位号（0 ~ 3）
	NumOfGames     int32                                     //已开局数
	Seats          [define.MahjongSeatCount]*RoomSeatModel   //固定 4 座位长态
	Round          *RoundGameModel                           //进行中的小局运行态（空闲期为 nil）
	ActiveTimerSeq int64                                     //当前生效阶段定时器递增版本号（防过期回调）
	ActiveTimer    *time.Timer                               //当前正在等待的 Go Timer 句柄（用于取消）
	CreateTime     int64                                     //房间创建时间戳（秒）
	UpdatedAt      int64                                     //最近更新时间戳（毫秒）
	Destroyed      bool                                      //是否已标记销毁
}
