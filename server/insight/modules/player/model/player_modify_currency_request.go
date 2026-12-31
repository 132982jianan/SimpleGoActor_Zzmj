package model

/*
Insight 运维后台金币、大洋与世界喇叭调整请求
*/
type PlayerModifyCurrencyRequest struct {
	PlayerID      int64  `json:"playerId"`      //目标玩家 ID
	CoinsDelta    int64  `json:"coinsDelta"`    //金币增减数量（正增负扣）
	BeansDelta    int64  `json:"beansDelta"`    //大洋增减数量（正增负扣）
	SpeakersDelta int32  `json:"speakersDelta"` //喇叭增减数量（正增负扣）
	Reason        string `json:"reason"`        //发放或调整备注原因
}
