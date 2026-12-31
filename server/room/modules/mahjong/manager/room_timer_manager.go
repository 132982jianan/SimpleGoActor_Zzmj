package manager

import (
	"time"

	commonactor "simplegoactor/server/common/actor"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/proto/rpcpb"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
RoomActor 单局阶段定时器管理器（所有定时到期统一经 PostProto 投递回 RoomActor 邮箱串行消费，带递增 seq 防过期触发）
*/
type RoomTimerManager struct {
}

/*
功能: CancelTimer 取消当前生效阶段定时器并推进版本号，使已排队的旧回调安全失效
*/
func (roomTimerManager *RoomTimerManager) CancelTimer(room *model.RoomModel) {
	if room == nil {
		return
	}
	room.ActiveTimerSeq++
	if room.ActiveTimer != nil {
		room.ActiveTimer.Stop()
		room.ActiveTimer = nil
	}
	if room.Round != nil {
		room.Round.PhaseDeadlineMs = 0
	}
}

/*
功能: ScheduleTimer 在当前 RoomActor 上调度单次阶段定时器并记录阶段截止逻辑时间
*/
func (roomTimerManager *RoomTimerManager) ScheduleTimer(
	room *model.RoomModel,
	delay time.Duration,
	timerKind int32,
) {
	if room == nil || room.Destroyed {
		return
	}
	roomTimerManager.CancelTimer(room)
	if delay <= 0 {
		delay = 100 * time.Millisecond
	}
	seq := room.ActiveTimerSeq
	roomID := room.RoomID
	if room.Round != nil {
		room.Round.PhaseDeadlineMs = clock.NowMillis() + delay.Milliseconds()
	}
	room.ActiveTimer = time.AfterFunc(delay, func() {
		if !commonactor.HasDefaultActorManager() {
			return
		}
		_ = commonactor.PostProto(roomactor.RoomActorID{RoomID: roomID}, &rpcpb.RoomTimerFireAsk{
			TimerSeq:  seq,
			TimerKind: timerKind,
		})
	})
}
