package db

import "simplegoactor/server/common/db/player"

/*
郑州麻将玩家主档文档（位于 simplegoactor_mj.db_player，全服唯一逻辑服）
*/
type DbPlayer struct {
	PlayerID         int64                       `bson:"_id"` //玩家全局唯一数字 ID（100001 起）
	AccountKey       string                      //所属全局账号主键（"{loginType}:{loginName}"）
	LoginType        int32                       //登录类型（1=LoginDebug，2=LoginWx）
	LoginName        string                      //登录账号名
	Nickname         string                      //玩家昵称（UTF-8 原文）
	Sex              int32                       //性别（0=未知 1=男 2=女）
	HeadImgURL       string                      //头像 URL
	Coins            int64                       //铜钱/金币数（创角初始 10000）
	Beans            int64                       //大洋/欢乐币数（用于商城兑换金币与喇叭）
	Speakers         int32                       //全服世界喇叭数量
	DailyReliefCount int32                       //当日已领取破产救济金次数（每日最多 2 次）
	DailyReliefDate  string                      //最近领取救济金的自然日 "YYYYMMDD"
	ActiveAreaID     int32                       //当前所处区域大厅 ID（0 表示在主大厅）
	CurrentRoomID    string                      //当前所在未结束的 6 位房间号（空闲为空串）
	ClientIP         string                      //最近登录 IP
	History          []player.RoomHistorySummary //最近 20 场战绩摘要（最新在前）
	CreatedAt        int64                       //创角时间戳（毫秒）
	UpdatedAt        int64                       //最近更新时间戳（毫秒）
}
