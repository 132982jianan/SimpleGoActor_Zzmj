package model

/*
Insight 运维后台郑州麻将玩家档案摘要视图
*/
type PlayerSummaryItem struct {
	PlayerID         int64  `json:"playerId"`         //玩家数字 ID
	AccountKey       string `json:"accountKey"`       //全局账号主键（"{loginType}:{loginName}"）
	LoginType        int32  `json:"loginType"`        //登录类型（1=Debug 2=Wx）
	LoginName        string `json:"loginName"`        //账号名/OpenID
	Nickname         string `json:"nickname"`         //玩家昵称
	Sex              int32  `json:"sex"`              //性别
	Coins            int64  `json:"coins"`            //铜钱/金币数
	Beans            int64  `json:"beans"`            //大洋/欢乐币数
	Speakers         int32  `json:"speakers"`         //全服世界喇叭数
	DailyReliefCount int32  `json:"dailyReliefCount"` //当日已领破产救济次数
	ActiveAreaID     int32  `json:"activeAreaId"`     //当前所处区域大厅 ID
	CurrentRoomID    string `json:"currentRoomId"`    //当前所在活跃房间号
	Online           bool   `json:"online"`           //当前是否在线
	GameNodeID       int32  `json:"gameNodeId"`       //在线所在 Game 节点槽位 ID
	ClientIP         string `json:"clientIp"`         //最近登录 IP
	UpdatedAt        int64  `json:"updatedAt"`        //最近更新时间戳（毫秒）
}
