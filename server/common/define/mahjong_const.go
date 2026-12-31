package define

const (
	MahjongSeatCount     = 4   //麻将每桌固定座位数
	MahjongTotalTiles    = 136 //郑州麻将总牌张数（万筒条各36张 + 东西南北中发白28张）
	MahjongTileTypeNum   = 34  //郑州麻将牌种数（0~8筒、9~17条、18~26万、27~33东西南北中发白）
	MahjongSuitTileNum   = 9   //万筒条单花色牌种数
	MahjongHonorTileNum  = 7   //风箭字牌种数（27东 28西 29南 30北 31中 32发 33白）
	MahjongHonorStart    = 27  //风箭字牌起始编码
	MahjongCopiesPerTile = 4   //每种牌在牌墙中的张数
	MahjongInitDealNum   = 13  //闲家起手牌张数（庄家多摸1张为14张）
	MahjongFirstWallNum  = 122 //常规摸牌墙总张数（含开局发牌53张 + 69张常规摸牌）
	MahjongGangWallNum   = 12  //杠后补牌专用牌墙张数
	MahjongTailWallNum   = 2   //留底翻混儿牌张数（第1张为明牌fanTile）
	MahjongTileNone      = -1  //无效或空牌占位值
	MahjongSeatNone      = -1  //无效或空座位占位值

	AreaIDCustomRoom      = 7  //第7档自定场区域 ID
	CustomRoomPageSize    = 6  //自定房列表默认每页展示间数
	EmojiMinID            = 0  //旧版聊天表情最小编号
	EmojiMaxID            = 24 //旧版聊天表情最大编号（共25张）

	RoomTimerStartDelay   int32 = 1  //全员准备后延迟 1s 开局
	RoomTimerDice1Wait    int32 = 2  //庄家第 1 次掷骰 8s 超时自动掷
	RoomTimerDice1Show    int32 = 3  //第 1 次骰子展示 3s
	RoomTimerDice2Wait    int32 = 4  //指定方位第 2 次掷骰 8s 超时自动掷
	RoomTimerDice2Show    int32 = 5  //第 2 次骰子展示 3s
	RoomTimerDealShow     int32 = 6  //翻混发牌动画展示 3s
	RoomTimerTurnTimeout  int32 = 7  //行牌出牌 15s 超时转托管代打
	RoomTimerActionWait   int32 = 8  //他家出牌碰/杠 15s 超时放弃
	RoomTimerGangDraw     int32 = 9  //杠后 1.5s 从杠补牌墙摸牌
	RoomTimerTrusteePlay  int32 = 10 //托管摸牌后 2s 自动打出刚摸的牌

	MoneyLogRelief    int32 = 1 //每日破产救济金赠送
	MoneyLogMallBuy   int32 = 2 //本地商城大洋购买金币/喇叭
	MoneyLogRoundWin  int32 = 3 //郑州麻将牌局赢钱（税后）
	MoneyLogRoundLose int32 = 4 //郑州麻将牌局输钱
	MoneyLogGmAdjust  int32 = 5 //Insight 后台手动调整资产
	MoneyLogSpeaker   int32 = 6 //发送全服世界喇叭消耗
)
