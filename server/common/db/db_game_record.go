package db

import "simplegoactor/server/common/db/mahjong"

/*
单小局郑州麻将战绩与完整录像回放文档（位于 simplegoactor_mj.db_game_record）
*/
type DbGameRecord struct {
	RecordID      string                     `bson:"_id"` //"{roomUUID}_{gameIndex}"
	RoomUUID      string                     //所属房间全局唯一 UUID
	RoomID        string                     //6 位房间号
	AreaID        int32                      //场次 ID（1..7）
	BaseMoney     int64                      //本桌底分
	GameIndex     int32                      //第几小局（1 起）
	IsHuangZhuang bool                       //是否荒庄流局
	WinnerSeat    int32                      //赢家座位号（流局为 -1）
	PlayerIDs     []int64                    //参与本局的 4 位玩家 ID
	BaseInfo      mahjong.GameReplayBaseInfo //回放初始起手牌、双骰子与明/混牌快照
	ActionRecords []int32                    //紧凑三元组动作流 [seatIndex, ReplayActionType, tile, ...]
	Result        []mahjong.SeatRoundResult  //本小局 4 家结算明细与 4% 抽水
	Archived      bool                       //归档标记
	CreateTime    int64                      //本局创建时间戳（秒）
}
