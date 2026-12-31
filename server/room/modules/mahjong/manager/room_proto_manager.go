package manager

import (
	"log/slog"

	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/db"
	dbmj "simplegoactor/server/common/db/mahjong"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/room/modules/mahjong/model"
	"simplegoactor/server/room/modules/mahjong/util"
)

/*
郑州麻将房间快照、重连全量同步与 db_room 持久化视图转换管理器
*/
type RoomProtoManager struct {
	appConfig *config.AppConfig `inject:"optional"` //读取本 Room 节点槽位 ID
}

/*
功能: CurrentNodeID 返回本 Room 节点槽位 ID
*/
func (roomProtoManager *RoomProtoManager) CurrentNodeID() int32 {
	if roomProtoManager.appConfig != nil {
		return roomProtoManager.appConfig.Node.ID
	}
	return 1
}

/*
功能: BuildRoomSeatInfo 构造单座位客户端基础信息
*/
func (roomProtoManager *RoomProtoManager) BuildRoomSeatInfo(seat *model.RoomSeatModel, seatIndex int32) *clientpb.RoomSeatInfo {
	if seat == nil {
		return &clientpb.RoomSeatInfo{SeatIndex: seatIndex}
	}
	return &clientpb.RoomSeatInfo{
		SeatIndex:  seat.SeatIndex,
		PlayerId:   seat.PlayerID,
		Nickname:   seat.Nickname,
		Sex:        seat.Sex,
		HeadImgUrl: seat.HeadImgURL,
		ClientIp:   seat.ClientIP,
		Coins:      seat.Coins,
		Online:     seat.Online,
		Ready:      seat.Ready,
		Trustee:    seat.Trustee,
	}
}

/*
功能: BuildRoomSnapshot 构造房间基础快照（配桌、建房、进房、重连统一使用）
*/
func (roomProtoManager *RoomProtoManager) BuildRoomSnapshot(room *model.RoomModel) *clientpb.RoomSnapshot {
	if room == nil {
		return nil
	}
	seats := make([]*clientpb.RoomSeatInfo, define.MahjongSeatCount)
	for i := int32(0); i < define.MahjongSeatCount; i++ {
		seats[i] = roomProtoManager.BuildRoomSeatInfo(room.Seats[i], i)
	}
	return &clientpb.RoomSnapshot{
		RoomId:   room.RoomID,
		RoomUuid: room.RoomUUID,
		Conf: &clientpb.RoomConf{
			AreaId:    room.AreaID,
			AreaType:  room.AreaType,
			BaseMoney: room.BaseMoney,
			Locked:    room.Password != "",
			OwnerId:   room.OwnerID,
		},
		NumOfGames: room.NumOfGames,
		BankerSeat: room.BankerSeat,
		Seats:      seats,
	}
}

/*
功能: BuildGameSyncPush 构造断线重连全量牌局同步推送（任意阶段均可无缝恢复）
*/
func (roomProtoManager *RoomProtoManager) BuildGameSyncPush(room *model.RoomModel, viewerSeat int32) *clientpb.RoomGameSyncPush {
	if room == nil || room.Round == nil {
		return nil
	}
	round := room.Round
	remainSec := int32(0)
	if round.PhaseDeadlineMs > 0 {
		diff := (round.PhaseDeadlineMs - clock.NowMillis() + 999) / 1000
		if diff > 0 {
			remainSec = int32(diff)
		}
	}

	syncPush := &clientpb.RoomGameSyncPush{
		Phase:          round.Phase,
		PhaseRemainSec: remainSec,
		RemainNormal:   int32(len(round.FirstWall)),
		RemainGang:     int32(len(round.GangWall)),
		BankerSeat:     round.BankerSeat,
		TurnSeat:       round.TurnSeat,
		LastChuTile:    round.LastChuTile,
		LastChuSeat:    round.LastChuSeat,
		SecondDiceSeat: round.SecondDiceSeat,
		FanTile:        round.FanTile,
		HunTile:        round.HunTile,
		Seats:          make([]*clientpb.SyncSeatState, define.MahjongSeatCount),
	}
	if round.Dice1Rolled {
		syncPush.Dice1 = &clientpb.DiceInfo{
			RollSeat: round.BankerSeat,
			Dice1:    round.Dice1[0],
			Dice2:    round.Dice1[1],
		}
	}
	if round.Dice2Rolled {
		syncPush.Dice2 = &clientpb.DiceInfo{
			RollSeat: round.SecondDiceSeat,
			Dice1:    round.Dice2[0],
			Dice2:    round.Dice2[1],
		}
	}

	for s := int32(0); s < define.MahjongSeatCount; s++ {
		rs := round.Seats[s]
		seatMeta := room.Seats[s]
		st := &clientpb.SyncSeatState{
			SeatIndex: s,
			DrawnTile: define.MahjongTileNone,
		}
		if seatMeta != nil {
			st.Trustee = seatMeta.Trustee
			st.Online = seatMeta.Online
		}
		if rs != nil {
			st.HoldsCount = int32(len(rs.Holds))
			if s == viewerSeat {
				st.Holds = util.CopySortedTiles(rs.Holds, round.HunTile)
				st.DrawnTile = rs.DrawnTile
			}
			st.Folds = append([]int32(nil), rs.Folds...)
			for _, p := range rs.Pengs {
				st.Pengs = append(st.Pengs, &clientpb.PengMeldInfo{
					Tile:     p.Tile,
					FromSeat: p.FromSeat,
				})
			}
			for _, g := range rs.Gangs {
				st.Gangs = append(st.Gangs, &clientpb.GangMeldInfo{
					Tile:     g.Tile,
					GangType: g.GangType,
					FromSeat: g.FromSeat,
				})
			}
		}
		syncPush.Seats[s] = st
	}

	// 附带当前本人待处理的碰/杠/自摸胡提示
	syncPush.PendingAction = roomProtoManager.BuildPendingActionForSeat(room, viewerSeat, remainSec)
	return syncPush
}

/*
功能: BuildPendingActionForSeat 计算指定座位当前可执行的碰/杠/自摸胡提示（用于重连恢复与行牌下发）
*/
func (roomProtoManager *RoomProtoManager) BuildPendingActionForSeat(
	room *model.RoomModel,
	seatIndex int32,
	countdownSec int32,
) *clientpb.RoomActionPush {
	if room == nil || room.Round == nil || room.Round.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return nil
	}
	round := room.Round
	if seatIndex < 0 || seatIndex >= define.MahjongSeatCount {
		return nil
	}
	if countdownSec <= 0 {
		countdownSec = config.Global().TurnCountdownSec
	}

	// 1. 他家出牌触发的待响应碰/点杠
	if round.PendingAction != nil && round.PendingAction.SeatIndex == seatIndex {
		act := &clientpb.RoomActionPush{
			SeatIndex:    seatIndex,
			TargetTile:   round.PendingAction.Tile,
			CanPeng:      round.PendingAction.CanPeng,
			CanGang:      round.PendingAction.CanGang,
			CountdownSec: countdownSec,
		}
		if round.PendingAction.CanGang {
			act.GangTiles = []int32{round.PendingAction.Tile}
		}
		return act
	}

	// 2. 自己摸牌/开局回合内的自摸胡与暗杠/补杠
	if round.TurnSeat == seatIndex && !round.CurHasDiscarded && round.PendingAction == nil {
		rs := round.Seats[seatIndex]
		if rs == nil {
			return nil
		}
		canHu := util.CanHuWithHun(rs.Holds, round.HunTile)
		gangTiles := util.FindSelfGangTiles(rs)
		if canHu || len(gangTiles) > 0 {
			return &clientpb.RoomActionPush{
				SeatIndex:    seatIndex,
				TargetTile:   rs.DrawnTile,
				CanGang:      len(gangTiles) > 0,
				GangTiles:    gangTiles,
				CanHu:        canHu,
				CountdownSec: countdownSec,
			}
		}
	}
	return nil
}

/*
功能: PersistRoomMirror 将活跃房间最新状态镜像持久化至 MongoDB db_room
*/
func (roomProtoManager *RoomProtoManager) PersistRoomMirror(room *model.RoomModel) {
	if room == nil || mongo.Db.DbRoom == nil {
		return
	}
	dbSeats := make([]dbmj.DbRoomSeat, define.MahjongSeatCount)
	for i := int32(0); i < define.MahjongSeatCount; i++ {
		if s := room.Seats[i]; s != nil {
			dbSeats[i] = dbmj.DbRoomSeat{
				SeatIndex:  s.SeatIndex,
				PlayerID:   s.PlayerID,
				Nickname:   s.Nickname,
				Sex:        s.Sex,
				HeadImgURL: s.HeadImgURL,
				Coins:      s.Coins,
			}
		} else {
			dbSeats[i] = dbmj.DbRoomSeat{SeatIndex: i}
		}
	}
	doc := &db.DbRoom{
		RoomUUID:   room.RoomUUID,
		RoomID:     room.RoomID,
		RoomNodeID: roomProtoManager.CurrentNodeID(),
		Conf: dbmj.RoomConf{
			AreaID:    room.AreaID,
			AreaType:  int32(room.AreaType),
			BaseMoney: room.BaseMoney,
			Locked:    room.Password != "",
			OwnerID:   room.OwnerID,
		},
		NumOfGames: room.NumOfGames,
		BankerSeat: room.BankerSeat,
		Seats:      dbSeats,
		CreateTime: room.CreateTime,
		UpdatedAt:  clock.NowMillis(),
	}
	if err := mongo.Db.DbRoom.Replace(room.RoomUUID, doc); err != nil {
		slog.Error("persist zzmj db_room failed", "roomId", room.RoomID, "error", err)
	}
}

/*
功能: DeleteRoomMirror 房间销毁后删除 MongoDB db_room 活跃镜像
*/
func (roomProtoManager *RoomProtoManager) DeleteRoomMirror(roomUUID string) {
	if roomUUID == "" || mongo.Db.DbRoom == nil {
		return
	}
	if _, err := mongo.Db.DbRoom.DeleteOne(roomUUID); err != nil {
		slog.Error("delete zzmj db_room failed", "roomUuid", roomUUID, "error", err)
	}
}
