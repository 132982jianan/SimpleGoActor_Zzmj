package util

import (
	"math"

	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
单座位小局金币结算结果（由纯函数计算产出）
*/
type SeatSettlementItem struct {
	SeatIndex     int32 //座位号（0 ~ 3）
	AnGangCount   int32 //暗杠次数
	MingGangCount int32 //明杠 + 补杠次数
	BeiGangCount  int32 //被杠次数（含被暗杠/被点杠/被补杠）
	RawDelta      int64 //税前净输赢金币
	TaxCoins      int64 //赢家 4% 台费抽水（输家为 0）
	FinalDelta    int64 //税后实际金币变动（已做不扣成负数的下限保护）
	AfterCoins    int64 //结算后最新金币余额
}

/*
功能: ComputeRoundSettlement 按郑州麻将原版规则计算单小局 4 家金币输赢与 4% 抽水
规则:
  - 若 winnerSeat < 0（荒庄流局或强解）：全员输赢为 0；
  - 若有人自摸胡牌：
    1. 胡牌：赢家 +3*baseMoney，其余三家各 -1*baseMoney；
    2. 暗杠：杠家 +3*baseMoney，其余三家各 -1*baseMoney；
    3. 点杠/补杠：杠家 +1*baseMoney，对应 fromSeat -1*baseMoney；
    4. 仅对税前净赢家（RawDelta > 0）按 taxRate（默认 4%）向下取整抽水；
    5. 输家扣款后金币下限保底为 0，不出现负金币。
*/
func ComputeRoundSettlement(
	seats [define.MahjongSeatCount]*model.RoomSeatModel,
	roundSeats [define.MahjongSeatCount]*model.RoundSeatModel,
	winnerSeat int32,
	baseMoney int64,
	taxRate float64,
) [define.MahjongSeatCount]SeatSettlementItem {
	var items [define.MahjongSeatCount]SeatSettlementItem
	for s := int32(0); s < define.MahjongSeatCount; s++ {
		items[s].SeatIndex = s
		if seats[s] != nil {
			items[s].AfterCoins = seats[s].Coins
		}
	}

	// 1. 统计各座位暗杠/明补杠/被杠次数（流局同样统计便于展示，但不扣金币）
	for s := int32(0); s < define.MahjongSeatCount; s++ {
		rs := roundSeats[s]
		if rs == nil {
			continue
		}
		for _, g := range rs.Gangs {
			if g.GangType == clientpb.GangType_GANG_TYPE_AN_GANG {
				items[s].AnGangCount++
				for other := int32(0); other < define.MahjongSeatCount; other++ {
					if other != s {
						items[other].BeiGangCount++
					}
				}
			} else {
				items[s].MingGangCount++
				if g.FromSeat >= 0 && g.FromSeat < define.MahjongSeatCount {
					items[g.FromSeat].BeiGangCount++
				}
			}
		}
	}

	// 2. 荒庄流局不结算金币
	if winnerSeat < 0 || winnerSeat >= define.MahjongSeatCount || baseMoney <= 0 {
		return items
	}

	// 3. 结算自摸胡牌（赢三家）
	items[winnerSeat].RawDelta += baseMoney * 3
	for other := int32(0); other < define.MahjongSeatCount; other++ {
		if other != winnerSeat {
			items[other].RawDelta -= baseMoney
		}
	}

	// 4. 结算全桌杠牌（暗杠赢三家，点杠/补杠赢目标一家）
	for s := int32(0); s < define.MahjongSeatCount; s++ {
		rs := roundSeats[s]
		if rs == nil {
			continue
		}
		for _, g := range rs.Gangs {
			if g.GangType == clientpb.GangType_GANG_TYPE_AN_GANG {
				items[s].RawDelta += baseMoney * 3
				for other := int32(0); other < define.MahjongSeatCount; other++ {
					if other != s {
						items[other].RawDelta -= baseMoney
					}
				}
			} else if g.FromSeat >= 0 && g.FromSeat < define.MahjongSeatCount && g.FromSeat != s {
				items[s].RawDelta += baseMoney
				items[g.FromSeat].RawDelta -= baseMoney
			}
		}
	}

	// 5. 仅对税前净赢家征收台费抽水，并计算税后实际变动与保底余额
	if taxRate < 0 {
		taxRate = 0
	}
	for s := int32(0); s < define.MahjongSeatCount; s++ {
		curCoins := int64(0)
		if seats[s] != nil {
			curCoins = seats[s].Coins
		}
		raw := items[s].RawDelta
		if raw > 0 {
			tax := int64(math.Floor(float64(raw) * taxRate))
			items[s].TaxCoins = tax
			items[s].FinalDelta = raw - tax
			items[s].AfterCoins = curCoins + items[s].FinalDelta
		} else if raw < 0 {
			if curCoins+raw < 0 {
				items[s].FinalDelta = -curCoins
				items[s].AfterCoins = 0
			} else {
				items[s].FinalDelta = raw
				items[s].AfterCoins = curCoins + raw
			}
		} else {
			items[s].FinalDelta = 0
			items[s].AfterCoins = curCoins
		}
	}
	return items
}
