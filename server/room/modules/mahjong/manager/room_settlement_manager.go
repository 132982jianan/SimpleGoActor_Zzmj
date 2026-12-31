package manager

import (
	"fmt"
	"log/slog"

	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/db"
	dbmj "simplegoactor/server/common/db/mahjong"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
	"simplegoactor/server/room/modules/mahjong/model"
	"simplegoactor/server/room/modules/mahjong/util"
)

/*
郑州麻将小局实时金币结算、4% 抽水、录像归档、局后低金币/离线清理管理器
*/
type RoomSettlementManager struct {
	roomPushManager  *RoomPushManager  `inject:""` //向玩家推送结算结果、回调 PlayerActor 入账并上报 Center
	roomProtoManager *RoomProtoManager `inject:""` //持久化或删除 db_room 镜像
	roomTimerManager *RoomTimerManager `inject:""` //取消当前阶段定时器
}

/*
功能: FinishRound 执行小局结束结算（winnerSeat >= 0 为自摸胡；winnerSeat < 0 为荒庄流局或强解）
*/
func (roomSettlementManager *RoomSettlementManager) FinishRound(
	roomActor *roomactor.RoomActor,
	winnerSeat int32,
	forceEnd bool,
) {
	room := roomActor.State.Room
	if room == nil || room.Round == nil {
		return
	}
	round := room.Round
	roomSettlementManager.roomTimerManager.CancelTimer(room)
	round.Phase = clientpb.RoomPhase_ROOM_PHASE_ROUND_END

	// 1. 计算 4 家胡分/杠分与 4% 赢家台费抽水
	globalCfg := config.Global()
	minMult := int64(globalCfg.MinCoinsMultiplier)
	if minMult <= 0 {
		minMult = 5
	}
	minRequiredCoins := room.BaseMoney * minMult
	isHuangZhuang := winnerSeat < 0 && !forceEnd

	settled := util.ComputeRoundSettlement(room.Seats, round.Seats, winnerSeat, room.BaseMoney, float64(globalCfg.TaxRate))

	// 2. 更新桌内缓存金币并确定下一局庄家（谁胡谁坐庄，流局不变）
	nextBanker := room.BankerSeat
	if winnerSeat >= 0 && winnerSeat < define.MahjongSeatCount {
		nextBanker = winnerSeat
	}

	protoResults := make([]*clientpb.RoundSeatResult, define.MahjongSeatCount)
	dbResults := make([]dbmj.SeatRoundResult, define.MahjongSeatCount)
	historySeats := make([]*clientpb.RoomHistorySeat, 0, define.MahjongSeatCount)
	playerIDs := make([]int64, 0, define.MahjongSeatCount)

	for s := int32(0); s < define.MahjongSeatCount; s++ {
		seat := room.Seats[s]
		rs := round.Seats[s]
		item := settled[s]

		var pid int64
		nick := ""
		avatar := ""
		if seat != nil {
			seat.Coins = item.AfterCoins
			pid = seat.PlayerID
			nick = seat.Nickname
			avatar = seat.HeadImgURL
		}
		if pid > 0 {
			playerIDs = append(playerIDs, pid)
		}

		kickedLowCoins := !forceEnd && seat != nil && seat.PlayerID > 0 && seat.Coins < minRequiredCoins
		var holds []int32
		var protoPengs []*clientpb.PengMeldInfo
		var protoGangs []*clientpb.GangMeldInfo
		var dbPengs []dbmj.PengMeldRecord
		var dbGangs []dbmj.GangMeldRecord
		if rs != nil {
			holds = util.CopySortedTiles(rs.Holds, round.HunTile)
			for _, p := range rs.Pengs {
				protoPengs = append(protoPengs, &clientpb.PengMeldInfo{Tile: p.Tile, FromSeat: p.FromSeat})
				dbPengs = append(dbPengs, dbmj.PengMeldRecord{Tile: p.Tile, FromSeat: p.FromSeat})
			}
			for _, g := range rs.Gangs {
				protoGangs = append(protoGangs, &clientpb.GangMeldInfo{Tile: g.Tile, GangType: g.GangType, FromSeat: g.FromSeat})
				dbGangs = append(dbGangs, dbmj.GangMeldRecord{Tile: g.Tile, GangType: int32(g.GangType), FromSeat: g.FromSeat})
			}
		}

		protoResults[s] = &clientpb.RoundSeatResult{
			SeatIndex:      s,
			PlayerId:       pid,
			Nickname:       nick,
			HeadImgUrl:     avatar,
			IsWinner:       s == winnerSeat,
			Holds:          holds,
			Pengs:          protoPengs,
			Gangs:          protoGangs,
			AnGangCount:    item.AnGangCount,
			MingGangCount:  item.MingGangCount,
			BeiGangCount:   item.BeiGangCount,
			RawDelta:       item.RawDelta,
			TaxCoins:       item.TaxCoins,
			FinalDelta:     item.FinalDelta,
			AfterCoins:     item.AfterCoins,
			KickedLowCoins: kickedLowCoins,
		}
		dbResults[s] = dbmj.SeatRoundResult{
			SeatIndex:      s,
			PlayerID:       pid,
			Nickname:       nick,
			HeadImgURL:     avatar,
			IsWinner:       s == winnerSeat,
			Holds:          holds,
			Pengs:          dbPengs,
			Gangs:          dbGangs,
			AnGangCount:    item.AnGangCount,
			MingGangCount:  item.MingGangCount,
			BeiGangCount:   item.BeiGangCount,
			RawDelta:       item.RawDelta,
			TaxCoins:       item.TaxCoins,
			FinalDelta:     item.FinalDelta,
			AfterCoins:     item.AfterCoins,
			KickedLowCoins: kickedLowCoins,
		}
		historySeats = append(historySeats, &clientpb.RoomHistorySeat{
			PlayerId:   pid,
			Nickname:   nick,
			DeltaCoins: item.FinalDelta,
		})
	}

	// 3. 广播本小局结算推送给桌内全员
	roomSettlementManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_ROUND_OVER_PUSH, &clientpb.RoomRoundOverPush{
		IsHuangZhuang:  isHuangZhuang,
		ForceEnd:       forceEnd,
		WinnerSeat:     winnerSeat,
		NextBankerSeat: nextBanker,
		FanTile:        round.FanTile,
		HunTile:        round.HunTile,
		BaseMoney:      room.BaseMoney,
		Results:        protoResults,
	}, define.MahjongSeatNone)

	// 4. 归档本小局完整战绩与录像回放至 MongoDB db_game_record
	if !forceEnd && mongo.Db.DbGameRecord != nil {
		seatHolds := make([][]int32, define.MahjongSeatCount)
		for s := 0; s < define.MahjongSeatCount; s++ {
			seatHolds[s] = append([]int32(nil), round.InitHoldsSnap[s]...)
		}
		recordID := fmt.Sprintf("%s_%d", room.RoomUUID, round.GameIndex)
		doc := &db.DbGameRecord{
			RecordID:      recordID,
			RoomUUID:      room.RoomUUID,
			RoomID:        room.RoomID,
			AreaID:        room.AreaID,
			BaseMoney:     room.BaseMoney,
			GameIndex:     round.GameIndex,
			IsHuangZhuang: isHuangZhuang,
			WinnerSeat:    winnerSeat,
			PlayerIDs:     playerIDs,
			BaseInfo: dbmj.GameReplayBaseInfo{
				AreaID:         room.AreaID,
				BaseMoney:      room.BaseMoney,
				BankerSeat:     round.BankerSeat,
				Dice1:          []int32{round.Dice1[0], round.Dice1[1]},
				SecondDiceSeat: round.SecondDiceSeat,
				Dice2:          []int32{round.Dice2[0], round.Dice2[1]},
				FanTile:        round.FanTile,
				HunTile:        round.HunTile,
				SeatHolds:      seatHolds,
			},
			ActionRecords: append([]int32(nil), round.ActionRecords...),
			Result:        dbResults,
			Archived:      true,
			CreateTime:    round.CreateTime,
		}
		if err := mongo.Db.DbGameRecord.Replace(recordID, doc); err != nil {
			slog.Error("save zzmj db_game_record failed", "recordId", recordID, "error", err)
		}
	}

	// 5. 异步通知 4 名玩家的 PlayerActor 串行入账金币、4% 抽水流水、战绩摘要与破产救济金检查
	historySummaryRaw, _ := proto.Marshal(&clientpb.RoomHistorySummary{
		RoomUuid:   room.RoomUUID,
		RoomId:     room.RoomID,
		AreaId:     room.AreaID,
		BaseMoney:  room.BaseMoney,
		TotalGames: round.GameIndex,
		CreateTime: room.CreateTime,
		Seats:      historySeats,
	})
	if !forceEnd {
		for s := int32(0); s < define.MahjongSeatCount; s++ {
			seat := room.Seats[s]
			if seat == nil || seat.PlayerID <= 0 {
				continue
			}
			roomSettlementManager.roomPushManager.PostGameSettleRoundCoins(
				seat,
				room,
				round.GameIndex,
				settled[s].FinalDelta,
				settled[s].TaxCoins,
				historySummaryRaw,
			)
		}
	}

	// 6. 清理本局运行态，更新下一局庄家并重置准备与托管状态
	room.BankerSeat = nextBanker
	room.Round = nil
	room.UpdatedAt = clock.NowMillis()
	if forceEnd {
		return
	}

	for s := int32(0); s < define.MahjongSeatCount; s++ {
		if seat := room.Seats[s]; seat != nil {
			seat.Ready = false
			seat.Trustee = false
		}
	}

	// 7. 局后踢出金币不足（< 5x底分）或已离线的玩家（完全还原原版 checkMoney + clearAfterOver）
	for s := int32(0); s < define.MahjongSeatCount; s++ {
		seat := room.Seats[s]
		if seat == nil || seat.PlayerID <= 0 {
			continue
		}
		var leaveReason clientpb.SeatLeaveReason
		reasonText := ""
		if !seat.Online {
			leaveReason = clientpb.SeatLeaveReason_SEAT_LEAVE_OFFLINE
			reasonText = "牌局结束离线清理离桌"
		} else if seat.Coins < minRequiredCoins {
			leaveReason = clientpb.SeatLeaveReason_SEAT_LEAVE_LOW_COINS
			reasonText = "金币不足本场 5 倍底分准入要求，已自动离桌"
		}
		if leaveReason != clientpb.SeatLeaveReason_SEAT_LEAVE_NONE {
			removedSeat := seat
			room.Seats[s] = nil
			roomSettlementManager.reassignOwnerAndBankerAfterLeave(room, removedSeat.PlayerID, s)
			roomSettlementManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_LEFT_PUSH, &clientpb.RoomSeatLeftPush{
				SeatIndex:     s,
				PlayerId:      removedSeat.PlayerID,
				Reason:        leaveReason,
				NewOwnerId:    room.OwnerID,
				NewBankerSeat: room.BankerSeat,
			}, define.MahjongSeatNone)
			// 同时给被踢玩家本人发送离座通知（即使已被清出 room.Seats）
			if removedSeat.Online && removedSeat.GameNodeID > 0 {
				bodyBytes, _ := proto.Marshal(&clientpb.RoomSeatLeftPush{
					SeatIndex:     s,
					PlayerId:      removedSeat.PlayerID,
					Reason:        leaveReason,
					NewOwnerId:    room.OwnerID,
					NewBankerSeat: room.BankerSeat,
				})
				roomSettlementManager.sendRawToSeat(removedSeat.GameNodeID, removedSeat.PlayerID, clientpb.MsgId_ROOM_SEAT_LEFT_PUSH, bodyBytes)
			}
			roomSettlementManager.roomPushManager.PostGameNotifyRoomEnded(removedSeat, room.RoomID, reasonText)
		}
	}

	// 8. 若房间已无人则销毁释放，否则更新镜像与 Center 目录
	if countSeatedPlayers(room) == 0 {
		room.Destroyed = true
		roomSettlementManager.roomProtoManager.DeleteRoomMirror(room.RoomUUID)
		roomSettlementManager.roomPushManager.PostCenterReleaseRoute(room, roomSettlementManager.roomProtoManager.CurrentNodeID())
		roomActor.Close()
		return
	}
	roomSettlementManager.roomProtoManager.PersistRoomMirror(room)
	roomSettlementManager.roomPushManager.PostCenterUpdateMeta(room)
}

func (roomSettlementManager *RoomSettlementManager) sendRawToSeat(gameNodeID int32, playerID int64, msgID clientpb.MsgId, body []byte) {
	if gameNodeID <= 0 || playerID <= 0 || len(body) == 0 {
		return
	}
	postRawToPlayer(gameNodeID, playerID, msgID, body)
}

func (roomSettlementManager *RoomSettlementManager) reassignOwnerAndBankerAfterLeave(
	room *model.RoomModel,
	leftPlayerID int64,
	leftSeat int32,
) {
	if room == nil {
		return
	}
	firstSeat := int32(define.MahjongSeatNone)
	for i := int32(0); i < define.MahjongSeatCount; i++ {
		if room.Seats[i] != nil && room.Seats[i].PlayerID > 0 {
			firstSeat = i
			break
		}
	}
	if firstSeat == define.MahjongSeatNone {
		room.OwnerID = 0
		room.BankerSeat = 0
		return
	}
	if room.OwnerID == leftPlayerID {
		room.OwnerID = room.Seats[firstSeat].PlayerID
	}
	if room.BankerSeat == leftSeat {
		ownerSeat := findSeatIndexByPlayer(room, room.OwnerID)
		if ownerSeat >= 0 {
			room.BankerSeat = ownerSeat
		} else {
			room.BankerSeat = firstSeat
		}
	}
}
