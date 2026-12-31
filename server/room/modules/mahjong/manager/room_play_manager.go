package manager

import (
	"math/rand/v2"
	"time"

	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
	"simplegoactor/server/room/modules/mahjong/model"
	"simplegoactor/server/room/modules/mahjong/util"
)

/*
郑州麻将完整单局行牌状态机管理器（准备、两次掷骰、翻混发牌、摸打、碰/暗杠/点杠/补杠、自摸胡、15s 超时与手动托管）
*/
type RoomPlayManager struct {
	roomPushManager       *RoomPushManager       `inject:""` //向玩家推送牌桌事件与上报 Center
	roomProtoManager      *RoomProtoManager      `inject:""` //构造待处理操作提示与持久化镜像
	roomTimerManager      *RoomTimerManager      `inject:""` //驱动各阶段定时回调
	roomSettlementManager *RoomSettlementManager `inject:""` //自摸胡或荒庄流局进入结算
}

/*
功能: HandleReady 处理玩家准备/取消准备切换；满 4 人且全员就绪时延迟 1 秒自动开局
*/
func (roomPlayManager *RoomPlayManager) HandleReady(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomReadyAsk,
) (*rpcpb.RoomReadyAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomReadyAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	if room.Round != nil {
		return &rpcpb.RoomReadyAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_GAME_ALREADY_BEGAN)}, nil
	}
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomReadyAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}

	room.Seats[seatIdx].Ready = ask.GetReady()
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_SEAT_READY_PUSH, &clientpb.RoomSeatReadyPush{
		PlayerId:  ask.GetPlayerId(),
		SeatIndex: seatIdx,
		Ready:     ask.GetReady(),
	}, define.MahjongSeatNone)

	if roomPlayManager.areAllFourReady(room) {
		roomPlayManager.roomTimerManager.ScheduleTimer(room, time.Second, define.RoomTimerStartDelay)
	} else {
		roomPlayManager.roomTimerManager.CancelTimer(room)
	}
	return &rpcpb.RoomReadyAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleRollDice1 处理庄家第 1 次掷骰子请求
*/
func (roomPlayManager *RoomPlayManager) HandleRollDice1(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomRollDice1Ask,
) (*rpcpb.RoomRollDice1Answer, error) {
	room := roomActor.State.Room
	if room == nil || room.Round == nil || room.Round.Phase != clientpb.RoomPhase_ROOM_PHASE_DICE_1 {
		return &rpcpb.RoomRollDice1Answer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx != room.Round.BankerSeat {
		return &rpcpb.RoomRollDice1Answer{ErrorCode: int32(clientpb.ErrorCode_ROOM_DICE_NOT_YOUR_TURN)}, nil
	}
	roomPlayManager.executeRollDice1(room)
	return &rpcpb.RoomRollDice1Answer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleRollDice2 处理指定方位玩家第 2 次掷骰子请求
*/
func (roomPlayManager *RoomPlayManager) HandleRollDice2(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomRollDice2Ask,
) (*rpcpb.RoomRollDice2Answer, error) {
	room := roomActor.State.Room
	if room == nil || room.Round == nil || room.Round.Phase != clientpb.RoomPhase_ROOM_PHASE_DICE_2 {
		return &rpcpb.RoomRollDice2Answer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx != room.Round.SecondDiceSeat {
		return &rpcpb.RoomRollDice2Answer{ErrorCode: int32(clientpb.ErrorCode_ROOM_DICE_NOT_YOUR_TURN)}, nil
	}
	roomPlayManager.executeRollDice2(room)
	return &rpcpb.RoomRollDice2Answer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleChuPai 处理玩家出牌请求
*/
func (roomPlayManager *RoomPlayManager) HandleChuPai(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomChuPaiAsk,
) (*rpcpb.RoomChuPaiAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Round == nil || room.Round.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return &rpcpb.RoomChuPaiAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	round := room.Round
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 || seatIdx != round.TurnSeat || round.CurHasDiscarded || round.PendingAction != nil {
		return &rpcpb.RoomChuPaiAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_NOT_YOUR_TURN)}, nil
	}
	tile := ask.GetTile()
	rs := round.Seats[seatIdx]
	if !util.IsValidTile(tile) || rs == nil || rs.CountMap[tile] <= 0 {
		return &rpcpb.RoomChuPaiAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_INVALID_TILE)}, nil
	}
	roomPlayManager.executeDiscard(roomActor, seatIdx, tile, false)
	return &rpcpb.RoomChuPaiAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandlePeng 处理玩家对他家出牌的碰牌请求
*/
func (roomPlayManager *RoomPlayManager) HandlePeng(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomPengAsk,
) (*rpcpb.RoomPengAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Round == nil || room.Round.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return &rpcpb.RoomPengAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	round := room.Round
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if round.PendingAction == nil || round.PendingAction.SeatIndex != seatIdx || !round.PendingAction.CanPeng {
		return &rpcpb.RoomPengAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE)}, nil
	}

	tile := round.PendingAction.Tile
	fromSeat := round.LastChuSeat
	rs := round.Seats[seatIdx]
	if !util.RemoveTilesFromSeat(rs, tile, 2) {
		return &rpcpb.RoomPengAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE)}, nil
	}
	roomPlayManager.popLastFold(round.Seats[fromSeat], tile)
	rs.Pengs = append(rs.Pengs, model.PengRecordModel{Tile: tile, FromSeat: fromSeat})
	rs.DrawnTile = define.MahjongTileNone

	round.PendingAction = nil
	round.TurnSeat = seatIdx
	round.CurHasDiscarded = false
	round.ActionRecords = append(round.ActionRecords, seatIdx, int32(clientpb.ReplayActionType_REPLAY_ACTION_PENG), tile)

	roomPlayManager.roomTimerManager.CancelTimer(room)
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_PENG_NOTIFY_PUSH, &clientpb.RoomPengNotifyPush{
		PlayerId:  ask.GetPlayerId(),
		SeatIndex: seatIdx,
		FromSeat:  fromSeat,
		Tile:      tile,
	}, define.MahjongSeatNone)

	roomPlayManager.enterTurnWaitingDiscard(room, seatIdx, false)
	return &rpcpb.RoomPengAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleGang 处理杠牌请求（支持他家出牌点杠、自己回合补杠与暗杠）
*/
func (roomPlayManager *RoomPlayManager) HandleGang(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomGangAsk,
) (*rpcpb.RoomGangAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Round == nil || room.Round.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	round := room.Round
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}

	// 场景 A：他家出牌后的点杠（明杠）
	if round.PendingAction != nil {
		if round.PendingAction.SeatIndex != seatIdx || !round.PendingAction.CanGang {
			return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE)}, nil
		}
		tile := round.PendingAction.Tile
		fromSeat := round.LastChuSeat
		rs := round.Seats[seatIdx]
		if !util.RemoveTilesFromSeat(rs, tile, 3) {
			return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE)}, nil
		}
		// 修复旧版遗漏：点杠同样移除出牌者弃牌河末尾的被杠牌
		roomPlayManager.popLastFold(round.Seats[fromSeat], tile)
		rs.Gangs = append(rs.Gangs, model.GangRecordModel{
			Tile:     tile,
			GangType: clientpb.GangType_GANG_TYPE_DIAN_GANG,
			FromSeat: fromSeat,
		})
		rs.DrawnTile = define.MahjongTileNone

		round.PendingAction = nil
		round.TurnSeat = seatIdx
		round.CurHasDiscarded = true
		round.ActionRecords = append(round.ActionRecords, seatIdx, int32(clientpb.ReplayActionType_REPLAY_ACTION_DIAN_GANG), tile)

		roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_GANG_NOTIFY_PUSH, &clientpb.RoomGangNotifyPush{
			PlayerId:  ask.GetPlayerId(),
			SeatIndex: seatIdx,
			FromSeat:  fromSeat,
			Tile:      tile,
			GangType:  clientpb.GangType_GANG_TYPE_DIAN_GANG,
		}, define.MahjongSeatNone)

		roomPlayManager.scheduleGangDraw(room)
		return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
	}

	// 场景 B：自己回合内的补杠（巴杠）或暗杠
	if round.TurnSeat != seatIdx || round.CurHasDiscarded {
		return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_NOT_YOUR_TURN)}, nil
	}
	rs := round.Seats[seatIdx]
	tile := ask.GetTile()
	if !util.IsValidTile(tile) {
		candidates := util.FindSelfGangTiles(rs)
		if len(candidates) == 0 {
			return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE)}, nil
		}
		tile = candidates[0]
	}

	// B1. 优先检查补杠（沿用原被碰人的 fromSeat 算分语义）
	if pengIdx := util.FindPengIndex(rs, tile); pengIdx >= 0 && rs.CountMap[tile] >= 1 {
		origFrom := rs.Pengs[pengIdx].FromSeat
		if !util.RemoveTileFromSeat(rs, tile) {
			return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE)}, nil
		}
		rs.Pengs = append(rs.Pengs[:pengIdx], rs.Pengs[pengIdx+1:]...)
		rs.Gangs = append(rs.Gangs, model.GangRecordModel{
			Tile:     tile,
			GangType: clientpb.GangType_GANG_TYPE_BU_GANG,
			FromSeat: origFrom,
		})
		rs.DrawnTile = define.MahjongTileNone
		round.CurHasDiscarded = true
		round.ActionRecords = append(round.ActionRecords, seatIdx, int32(clientpb.ReplayActionType_REPLAY_ACTION_BU_GANG), tile)

		roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_GANG_NOTIFY_PUSH, &clientpb.RoomGangNotifyPush{
			PlayerId:  ask.GetPlayerId(),
			SeatIndex: seatIdx,
			FromSeat:  origFrom,
			Tile:      tile,
			GangType:  clientpb.GangType_GANG_TYPE_BU_GANG,
		}, define.MahjongSeatNone)

		roomPlayManager.scheduleGangDraw(room)
		return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
	}

	// B2. 检查 4 张暗杠
	if rs.CountMap[tile] == 4 {
		if !util.RemoveTilesFromSeat(rs, tile, 4) {
			return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE)}, nil
		}
		rs.Gangs = append(rs.Gangs, model.GangRecordModel{
			Tile:     tile,
			GangType: clientpb.GangType_GANG_TYPE_AN_GANG,
			FromSeat: define.MahjongSeatNone,
		})
		rs.DrawnTile = define.MahjongTileNone
		round.CurHasDiscarded = true
		round.ActionRecords = append(round.ActionRecords, seatIdx, int32(clientpb.ReplayActionType_REPLAY_ACTION_AN_GANG), tile)

		roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_GANG_NOTIFY_PUSH, &clientpb.RoomGangNotifyPush{
			PlayerId:  ask.GetPlayerId(),
			SeatIndex: seatIdx,
			FromSeat:  define.MahjongSeatNone,
			Tile:      tile,
			GangType:  clientpb.GangType_GANG_TYPE_AN_GANG,
		}, define.MahjongSeatNone)

		roomPlayManager.scheduleGangDraw(room)
		return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
	}

	return &rpcpb.RoomGangAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE)}, nil
}

/*
功能: HandleHu 处理自摸胡牌请求（郑州麻将仅支持自摸胡）
*/
func (roomPlayManager *RoomPlayManager) HandleHu(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomHuAsk,
) (*rpcpb.RoomHuAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Round == nil || room.Round.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return &rpcpb.RoomHuAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	round := room.Round
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 || seatIdx != round.TurnSeat || round.CurHasDiscarded || round.PendingAction != nil {
		return &rpcpb.RoomHuAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE)}, nil
	}
	rs := round.Seats[seatIdx]
	if rs == nil || !util.CanHuWithHun(rs.Holds, round.HunTile) {
		return &rpcpb.RoomHuAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE)}, nil
	}

	round.ActionRecords = append(round.ActionRecords, seatIdx, int32(clientpb.ReplayActionType_REPLAY_ACTION_ZI_MO), rs.DrawnTile)
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_HU_PUSH, &clientpb.RoomHuPush{
		SeatIndex: seatIdx,
		HuTile:    rs.DrawnTile,
	}, define.MahjongSeatNone)

	roomPlayManager.roomSettlementManager.FinishRound(roomActor, seatIdx, false)
	return &rpcpb.RoomHuAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleGuo 处理过牌请求（他家出牌待碰杠时放弃并给下家发牌；自己回合仅关闭提示栏继续等待出牌）
*/
func (roomPlayManager *RoomPlayManager) HandleGuo(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomGuoAsk,
) (*rpcpb.RoomGuoAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Round == nil || room.Round.Phase != clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		return &rpcpb.RoomGuoAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_STATE_INVALID)}, nil
	}
	round := room.Round
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomGuoAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}

	// 1. 放弃他家出牌的碰/杠操作权 -> 立即轮到下家摸牌
	if round.PendingAction != nil && round.PendingAction.SeatIndex == seatIdx {
		round.PendingAction = nil
		roomPlayManager.roomTimerManager.CancelTimer(room)
		roomPlayManager.roomPushManager.SendToSeat(room, seatIdx, clientpb.MsgId_ROOM_GUO_RESULT_PUSH, &clientpb.RoomGuoResultPush{})
		roomPlayManager.drawForNextSeat(roomActor)
		return &rpcpb.RoomGuoAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
	}

	// 2. 自己摸牌回合点击过 -> 关闭操作栏，不停止出牌倒计时（原版行为）
	if round.TurnSeat == seatIdx && !round.CurHasDiscarded {
		roomPlayManager.roomPushManager.SendToSeat(room, seatIdx, clientpb.MsgId_ROOM_GUO_RESULT_PUSH, &clientpb.RoomGuoResultPush{})
		return &rpcpb.RoomGuoAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
	}

	return &rpcpb.RoomGuoAnswer{ErrorCode: int32(clientpb.ErrorCode_ROOM_ACTION_NOT_AVAILABLE)}, nil
}

/*
功能: HandleToggleTrustee 处理玩家手动开启/取消托管请求
*/
func (roomPlayManager *RoomPlayManager) HandleToggleTrustee(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomToggleTrusteeAsk,
) (*rpcpb.RoomToggleTrusteeAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed {
		return &rpcpb.RoomToggleTrusteeAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND)}, nil
	}
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomToggleTrusteeAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	seat := room.Seats[seatIdx]
	seat.Trustee = ask.GetEnable()

	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_TRUSTEE_PUSH, &clientpb.RoomTrusteePush{
		PlayerId:  seat.PlayerID,
		SeatIndex: seatIdx,
		Trustee:   seat.Trustee,
	}, define.MahjongSeatNone)

	// 若开启托管且正处于本人待响应碰/杠，立即自动过牌
	if seat.Trustee && room.Round != nil && room.Round.Phase == clientpb.RoomPhase_ROOM_PHASE_PLAYING {
		round := room.Round
		if round.PendingAction != nil && round.PendingAction.SeatIndex == seatIdx {
			round.PendingAction = nil
			roomPlayManager.roomTimerManager.CancelTimer(room)
			roomPlayManager.drawForNextSeat(roomActor)
		} else if round.TurnSeat == seatIdx && !round.CurHasDiscarded && round.PendingAction == nil {
			delayMs := config.Global().TrusteeDrawDelayMs
			if delayMs <= 0 {
				delayMs = 1000
			}
			roomPlayManager.roomTimerManager.ScheduleTimer(room, time.Duration(delayMs)*time.Millisecond, define.RoomTimerTrusteePlay)
		}
	}
	return &rpcpb.RoomToggleTrusteeAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleTimerFire 串行消费阶段定时器到期回调（先校验 ActiveTimerSeq 防止过期事件误触）
*/
func (roomPlayManager *RoomPlayManager) HandleTimerFire(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomTimerFireAsk,
) (*rpcpb.RoomTimerFireAnswer, error) {
	room := roomActor.State.Room
	if room == nil || room.Destroyed || ask.GetTimerSeq() != room.ActiveTimerSeq {
		return &rpcpb.RoomTimerFireAnswer{Ok: true}, nil
	}

	switch ask.GetTimerKind() {
	case define.RoomTimerStartDelay:
		if room.Round == nil && roomPlayManager.areAllFourReady(room) {
			roomPlayManager.startNewRound(room)
		}

	case define.RoomTimerDice1Wait:
		if room.Round != nil && room.Round.Phase == clientpb.RoomPhase_ROOM_PHASE_DICE_1 {
			roomPlayManager.executeRollDice1(room)
		}

	case define.RoomTimerDice1Show:
		if room.Round != nil && room.Round.Phase == clientpb.RoomPhase_ROOM_PHASE_DICE_1_SHOW {
			roomPlayManager.enterDice2Wait(room)
		}

	case define.RoomTimerDice2Wait:
		if room.Round != nil && room.Round.Phase == clientpb.RoomPhase_ROOM_PHASE_DICE_2 {
			roomPlayManager.executeRollDice2(room)
		}

	case define.RoomTimerDice2Show:
		if room.Round != nil && room.Round.Phase == clientpb.RoomPhase_ROOM_PHASE_DICE_2_SHOW {
			roomPlayManager.dealInitialTiles(room)
		}

	case define.RoomTimerDealShow:
		if room.Round != nil && room.Round.Phase == clientpb.RoomPhase_ROOM_PHASE_DEALING {
			roomPlayManager.beginPlayingPhase(room)
		}

	case define.RoomTimerTurnTimeout:
		if room.Round != nil && room.Round.Phase == clientpb.RoomPhase_ROOM_PHASE_PLAYING && !room.Round.CurHasDiscarded && room.Round.PendingAction == nil {
			turnSeat := room.Round.TurnSeat
			if seat := room.Seats[turnSeat]; seat != nil && !seat.Trustee {
				seat.Trustee = true
				roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_TRUSTEE_PUSH, &clientpb.RoomTrusteePush{
					PlayerId:  seat.PlayerID,
					SeatIndex: turnSeat,
					Trustee:   true,
				}, define.MahjongSeatNone)
			}
			rs := room.Round.Seats[turnSeat]
			tile := util.PickTrusteeDiscard(rs, room.Round.HunTile, true)
			if util.IsValidTile(tile) {
				roomPlayManager.executeDiscard(roomActor, turnSeat, tile, true)
			}
		}

	case define.RoomTimerTrusteePlay:
		if room.Round != nil && room.Round.Phase == clientpb.RoomPhase_ROOM_PHASE_PLAYING && !room.Round.CurHasDiscarded && room.Round.PendingAction == nil {
			turnSeat := room.Round.TurnSeat
			if seat := room.Seats[turnSeat]; seat != nil && seat.Trustee {
				rs := room.Round.Seats[turnSeat]
				tile := util.PickTrusteeDiscard(rs, room.Round.HunTile, true)
				if util.IsValidTile(tile) {
					roomPlayManager.executeDiscard(roomActor, turnSeat, tile, true)
				}
			}
		}

	case define.RoomTimerActionWait:
		if room.Round != nil && room.Round.Phase == clientpb.RoomPhase_ROOM_PHASE_PLAYING && room.Round.PendingAction != nil {
			actSeat := room.Round.PendingAction.SeatIndex
			room.Round.PendingAction = nil
			roomPlayManager.roomPushManager.SendToSeat(room, actSeat, clientpb.MsgId_ROOM_GUO_RESULT_PUSH, &clientpb.RoomGuoResultPush{})
			roomPlayManager.drawForNextSeat(roomActor)
		}

	case define.RoomTimerGangDraw:
		if room.Round != nil && room.Round.Phase == clientpb.RoomPhase_ROOM_PHASE_PLAYING {
			roomPlayManager.drawAfterGang(roomActor, room.Round.TurnSeat)
		}
	}

	return &rpcpb.RoomTimerFireAnswer{Ok: true}, nil
}

// ==================== 内部状态机推进流程 ====================

func (roomPlayManager *RoomPlayManager) areAllFourReady(room *model.RoomModel) bool {
	if room == nil {
		return false
	}
	for i := int32(0); i < define.MahjongSeatCount; i++ {
		if room.Seats[i] == nil || room.Seats[i].PlayerID <= 0 || !room.Seats[i].Ready {
			return false
		}
	}
	return true
}

func (roomPlayManager *RoomPlayManager) startNewRound(room *model.RoomModel) {
	room.NumOfGames++
	firstWall, gangWall, tailWall := util.BuildAndSplitWalls()

	bankerSeat := room.BankerSeat
	if bankerSeat < 0 || bankerSeat >= define.MahjongSeatCount || room.Seats[bankerSeat] == nil {
		bankerSeat = 0
		room.BankerSeat = 0
	}

	round := &model.RoundGameModel{
		GameIndex:      room.NumOfGames,
		Phase:          clientpb.RoomPhase_ROOM_PHASE_DICE_1,
		BankerSeat:     bankerSeat,
		SecondDiceSeat: define.MahjongSeatNone,
		FirstWall:      firstWall,
		GangWall:       gangWall,
		TailWall:       tailWall,
		FanTile:        define.MahjongTileNone,
		HunTile:        define.MahjongTileNone,
		TurnSeat:       define.MahjongSeatNone,
		LastChuTile:    define.MahjongTileNone,
		LastChuSeat:    define.MahjongSeatNone,
		CreateTime:     clock.NowMillis() / 1000,
	}
	for s := int32(0); s < define.MahjongSeatCount; s++ {
		round.Seats[s] = &model.RoundSeatModel{
			SeatIndex: s,
			PlayerID:  room.Seats[s].PlayerID,
			DrawnTile: define.MahjongTileNone,
		}
	}
	room.Round = round
	roomPlayManager.roomProtoManager.PersistRoomMirror(room)
	roomPlayManager.roomPushManager.PostCenterUpdateMeta(room)

	diceWaitSec := config.Global().DiceWaitSec
	if diceWaitSec <= 0 {
		diceWaitSec = 8
	}
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_GAME_BEGIN_PUSH, &clientpb.RoomGameBeginPush{
		NumOfGames:   round.GameIndex,
		BankerSeat:   bankerSeat,
		CountdownSec: diceWaitSec,
	}, define.MahjongSeatNone)

	roomPlayManager.roomTimerManager.ScheduleTimer(room, time.Duration(diceWaitSec)*time.Second, define.RoomTimerDice1Wait)
}

func (roomPlayManager *RoomPlayManager) executeRollDice1(room *model.RoomModel) {
	round := room.Round
	round.Dice1[0] = int32(rand.IntN(6) + 1)
	round.Dice1[1] = int32(rand.IntN(6) + 1)
	round.Dice1Rolled = true
	round.Phase = clientpb.RoomPhase_ROOM_PHASE_DICE_1_SHOW

	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_DICE_1_PUSH, &clientpb.RoomDice1Push{
		BankerSeat: round.BankerSeat,
		Dice1:      round.Dice1[0],
		Dice2:      round.Dice1[1],
	}, define.MahjongSeatNone)

	showSec := config.Global().DiceShowSec
	if showSec <= 0 {
		showSec = 3
	}
	roomPlayManager.roomTimerManager.ScheduleTimer(room, time.Duration(showSec)*time.Second, define.RoomTimerDice1Show)
}

func (roomPlayManager *RoomPlayManager) enterDice2Wait(room *model.RoomModel) {
	round := room.Round
	round.SecondDiceSeat = util.CalcSecondDiceSeat(round.BankerSeat, round.Dice1[0], round.Dice1[1])
	round.Phase = clientpb.RoomPhase_ROOM_PHASE_DICE_2

	diceWaitSec := config.Global().DiceWaitSec
	if diceWaitSec <= 0 {
		diceWaitSec = 8
	}
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_DICE_2_WAIT_PUSH, &clientpb.RoomDice2WaitPush{
		RollSeat:     round.SecondDiceSeat,
		CountdownSec: diceWaitSec,
	}, define.MahjongSeatNone)

	roomPlayManager.roomTimerManager.ScheduleTimer(room, time.Duration(diceWaitSec)*time.Second, define.RoomTimerDice2Wait)
}

func (roomPlayManager *RoomPlayManager) executeRollDice2(room *model.RoomModel) {
	round := room.Round
	round.Dice2[0] = int32(rand.IntN(6) + 1)
	round.Dice2[1] = int32(rand.IntN(6) + 1)
	round.Dice2Rolled = true
	round.Phase = clientpb.RoomPhase_ROOM_PHASE_DICE_2_SHOW

	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_DICE_2_PUSH, &clientpb.RoomDice2Push{
		RollSeat: round.SecondDiceSeat,
		Dice1:    round.Dice2[0],
		Dice2:    round.Dice2[1],
	}, define.MahjongSeatNone)

	showSec := config.Global().DiceShowSec
	if showSec <= 0 {
		showSec = 3
	}
	roomPlayManager.roomTimerManager.ScheduleTimer(room, time.Duration(showSec)*time.Second, define.RoomTimerDice2Show)
}

func (roomPlayManager *RoomPlayManager) dealInitialTiles(room *model.RoomModel) {
	round := room.Round
	round.FanTile = round.TailWall[0]
	round.HunTile = util.GetHunTile(round.FanTile)
	round.Phase = clientpb.RoomPhase_ROOM_PHASE_DEALING

	for s := int32(0); s < define.MahjongSeatCount; s++ {
		dealCount := define.MahjongInitDealNum
		if s == round.BankerSeat {
			dealCount = define.MahjongInitDealNum + 1
		}
		rs := round.Seats[s]
		for k := 0; k < dealCount; k++ {
			tile := round.FirstWall[0]
			round.FirstWall = round.FirstWall[1:]
			util.AddTileToSeat(rs, tile)
		}
		round.InitHoldsSnap[s] = util.CopySortedTiles(rs.Holds, round.HunTile)
	}

	remainNormal := int32(len(round.FirstWall))
	remainGang := int32(len(round.GangWall))
	for s := int32(0); s < define.MahjongSeatCount; s++ {
		roomPlayManager.roomPushManager.SendToSeat(room, s, clientpb.MsgId_ROOM_DEAL_PUSH, &clientpb.RoomDealPush{
			Holds:        util.CopySortedTiles(round.Seats[s].Holds, round.HunTile),
			FanTile:      round.FanTile,
			HunTile:      round.HunTile,
			RemainNormal: remainNormal,
			RemainGang:   remainGang,
		})
	}

	dealShowSec := config.Global().DealShowSec
	if dealShowSec <= 0 {
		dealShowSec = 3
	}
	roomPlayManager.roomTimerManager.ScheduleTimer(room, time.Duration(dealShowSec)*time.Second, define.RoomTimerDealShow)
}

func (roomPlayManager *RoomPlayManager) beginPlayingPhase(room *model.RoomModel) {
	round := room.Round
	round.Phase = clientpb.RoomPhase_ROOM_PHASE_PLAYING
	round.TurnSeat = round.BankerSeat
	round.CurHasDiscarded = false
	roomPlayManager.enterTurnWaitingDiscard(room, round.BankerSeat, true)
}

func (roomPlayManager *RoomPlayManager) enterTurnWaitingDiscard(room *model.RoomModel, seatIdx int32, checkSelfActions bool) {
	round := room.Round
	turnSec := config.Global().TurnCountdownSec
	if turnSec <= 0 {
		turnSec = 15
	}
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_TURN_PUSH, &clientpb.RoomTurnPush{
		TurnPlayerId: room.Seats[seatIdx].PlayerID,
		TurnSeat:     seatIdx,
		CountdownSec: turnSec,
		RemainNormal: int32(len(round.FirstWall)),
		RemainGang:   int32(len(round.GangWall)),
	}, define.MahjongSeatNone)

	if checkSelfActions && !room.Seats[seatIdx].Trustee {
		if actPush := roomPlayManager.roomProtoManager.BuildPendingActionForSeat(room, seatIdx, turnSec); actPush != nil {
			roomPlayManager.roomPushManager.SendToSeat(room, seatIdx, clientpb.MsgId_ROOM_ACTION_PUSH, actPush)
		}
	}

	if room.Seats[seatIdx].Trustee {
		delayMs := config.Global().TrusteeDrawDelayMs
		if delayMs <= 0 {
			delayMs = 2000
		}
		roomPlayManager.roomTimerManager.ScheduleTimer(room, time.Duration(delayMs)*time.Millisecond, define.RoomTimerTrusteePlay)
	} else {
		roomPlayManager.roomTimerManager.ScheduleTimer(room, time.Duration(turnSec)*time.Second, define.RoomTimerTurnTimeout)
	}
}

func (roomPlayManager *RoomPlayManager) executeDiscard(
	roomActor *roomactor.RoomActor,
	seatIdx int32,
	tile int32,
	autoByTrustee bool,
) {
	room := roomActor.State.Room
	round := room.Round
	rs := round.Seats[seatIdx]
	if !util.RemoveTileFromSeat(rs, tile) {
		return
	}
	rs.DrawnTile = define.MahjongTileNone
	rs.Folds = append(rs.Folds, tile)
	round.LastChuTile = tile
	round.LastChuSeat = seatIdx
	round.CurHasDiscarded = true
	round.ActionRecords = append(round.ActionRecords, seatIdx, int32(clientpb.ReplayActionType_REPLAY_ACTION_CHU_PAI), tile)

	roomPlayManager.roomTimerManager.CancelTimer(room)
	roomPlayManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_CHU_PAI_NOTIFY_PUSH, &clientpb.RoomChuPaiNotifyPush{
		PlayerId:      room.Seats[seatIdx].PlayerID,
		SeatIndex:     seatIdx,
		Tile:          tile,
		AutoByTrustee: autoByTrustee,
	}, define.MahjongSeatNone)

	// 检查其余 3 家（跳过托管玩家）是否可点杠或碰（郑州麻将仅自摸，不检查点炮胡；同牌至多 1 人可碰/杠）
	for offset := int32(1); offset < define.MahjongSeatCount; offset++ {
		otherSeat := (seatIdx + offset) % define.MahjongSeatCount
		if room.Seats[otherSeat] == nil || room.Seats[otherSeat].Trustee {
			continue
		}
		otherRs := round.Seats[otherSeat]
		canGang := util.CanDianGang(otherRs, tile, round.HunTile)
		canPeng := util.CanPeng(otherRs, tile, round.HunTile)
		if canGang || canPeng {
			round.PendingAction = &model.PendingActionModel{
				SeatIndex: otherSeat,
				Tile:      tile,
				CanPeng:   canPeng,
				CanGang:   canGang,
			}
			turnSec := config.Global().TurnCountdownSec
			if turnSec <= 0 {
				turnSec = 15
			}
			actPush := roomPlayManager.roomProtoManager.BuildPendingActionForSeat(room, otherSeat, turnSec)
			roomPlayManager.roomPushManager.SendToSeat(room, otherSeat, clientpb.MsgId_ROOM_ACTION_PUSH, actPush)
			roomPlayManager.roomTimerManager.ScheduleTimer(room, time.Duration(turnSec)*time.Second, define.RoomTimerActionWait)
			return
		}
	}

	// 无人可碰/杠，立即给下家摸牌
	roomPlayManager.drawForNextSeat(roomActor)
}

func (roomPlayManager *RoomPlayManager) drawForNextSeat(roomActor *roomactor.RoomActor) {
	room := roomActor.State.Room
	round := room.Round
	if len(round.FirstWall) == 0 {
		// 牌墙摸空 -> 荒庄流局
		roomPlayManager.roomSettlementManager.FinishRound(roomActor, define.MahjongSeatNone, false)
		return
	}
	nextSeat := util.NextSeat(round.TurnSeat)
	tile := round.FirstWall[0]
	round.FirstWall = round.FirstWall[1:]

	rs := round.Seats[nextSeat]
	util.AddTileToSeat(rs, tile)
	rs.DrawnTile = tile
	round.TurnSeat = nextSeat
	round.CurHasDiscarded = false
	round.ActionRecords = append(round.ActionRecords, nextSeat, int32(clientpb.ReplayActionType_REPLAY_ACTION_MO_PAI), tile)

	roomPlayManager.roomPushManager.SendToSeat(room, nextSeat, clientpb.MsgId_ROOM_MO_PAI_PUSH, &clientpb.RoomMoPaiPush{
		Tile:       tile,
		IsGangDraw: false,
	})
	roomPlayManager.enterTurnWaitingDiscard(room, nextSeat, true)
}

func (roomPlayManager *RoomPlayManager) scheduleGangDraw(room *model.RoomModel) {
	delayMs := config.Global().GangDrawDelayMs
	if delayMs <= 0 {
		delayMs = 1500
	}
	roomPlayManager.roomTimerManager.ScheduleTimer(room, time.Duration(delayMs)*time.Millisecond, define.RoomTimerGangDraw)
}

func (roomPlayManager *RoomPlayManager) drawAfterGang(roomActor *roomactor.RoomActor, seatIdx int32) {
	room := roomActor.State.Room
	round := room.Round

	// 优先从杠补牌墙尾部摸牌；若极端超过 12 杠耗尽则安全顺延从常规牌墙尾部补牌，全空则荒庄
	var tile int32
	if len(round.GangWall) > 0 {
		lastIdx := len(round.GangWall) - 1
		tile = round.GangWall[lastIdx]
		round.GangWall = round.GangWall[:lastIdx]
	} else if len(round.FirstWall) > 0 {
		lastIdx := len(round.FirstWall) - 1
		tile = round.FirstWall[lastIdx]
		round.FirstWall = round.FirstWall[:lastIdx]
	} else {
		roomPlayManager.roomSettlementManager.FinishRound(roomActor, define.MahjongSeatNone, false)
		return
	}

	rs := round.Seats[seatIdx]
	util.AddTileToSeat(rs, tile)
	rs.DrawnTile = tile
	round.TurnSeat = seatIdx
	round.CurHasDiscarded = false
	round.ActionRecords = append(round.ActionRecords, seatIdx, int32(clientpb.ReplayActionType_REPLAY_ACTION_GANG_MO_PAI), tile)

	roomPlayManager.roomPushManager.SendToSeat(room, seatIdx, clientpb.MsgId_ROOM_MO_PAI_PUSH, &clientpb.RoomMoPaiPush{
		Tile:       tile,
		IsGangDraw: true,
	})
	roomPlayManager.enterTurnWaitingDiscard(room, seatIdx, true)
}

func (roomPlayManager *RoomPlayManager) popLastFold(rs *model.RoundSeatModel, tile int32) {
	if rs == nil || len(rs.Folds) == 0 {
		return
	}
	for i := len(rs.Folds) - 1; i >= 0; i-- {
		if rs.Folds[i] == tile {
			rs.Folds = append(rs.Folds[:i], rs.Folds[i+1:]...)
			return
		}
	}
}
