package db

/*
玩家金币/大洋/喇叭变动与 4% 抽水流水文档（位于 simplegoactor_mj.db_money_log）
*/
type DbMoneyLog struct {
	LogID         int64  `bson:"_id"` //自增流水 ID
	PlayerID      int64  //玩家 ID
	Nickname      string //玩家昵称快照
	ChangeType    int32  //变动类型（1=救济金 2=商城购买 3=牌局赢钱 4=牌局输钱 5=后台调整 6=喇叭消耗）
	AreaID        int32  //牌局所属场次 ID（1..7，非牌局为 0）
	RoomID        string //关联 6 位房号
	GameIndex     int32  //关联小局编号
	CoinsDelta    int64  //税后金币变动量
	TaxCoins      int64  //赢家 4% 台费抽水额
	AfterCoins    int64  //变动后最新金币余额
	BeansDelta    int64  //大洋变动量
	AfterBeans    int64  //变动后最新大洋余额
	SpeakersDelta int32  //喇叭变动量
	Remark        string //备注或管理员操作说明
	CreatedAt     int64  //记录时间戳（毫秒）
}
