package util

import (
	"math/rand/v2"
	"sort"

	"simplegoactor/server/common/define"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
功能: IsValidTile 校验牌 ID 是否处于郑州麻将合法范围（0 ~ 33）
*/
func IsValidTile(tile int32) bool {
	return tile >= 0 && tile < define.MahjongTileTypeNum
}

/*
功能: GetHunTile 根据明牌 fanTile 按郑州麻将原版顺位计算混牌（癞子）
说明: 0~8筒、9~17条、18~26万均按 1..9->1 循环；27~33 风箭严格按原版「东西南北中发白」循环（27东->28西->29南->30北->31中->32发->33白->27东）
*/
func GetHunTile(fanTile int32) int32 {
	switch {
	case fanTile >= 0 && fanTile < 9:
		return (fanTile + 1) % 9
	case fanTile >= 9 && fanTile < 18:
		return 9 + (fanTile-9+1)%9
	case fanTile >= 18 && fanTile < 27:
		return 18 + (fanTile-18+1)%9
	case fanTile >= 27 && fanTile < 34:
		return 27 + (fanTile-27+1)%7
	default:
		return define.MahjongTileNone
	}
}

/*
功能: CalcSecondDiceSeat 根据庄家座位与第 1 次双骰点数之和计算第 2 次掷骰座位号（0 ~ 3）
*/
func CalcSecondDiceSeat(bankerSeat int32, d1 int32, d2 int32) int32 {
	return (bankerSeat + d1 + d2 - 1) % define.MahjongSeatCount
}

/*
功能: NextSeat 返回逆时针下一家座位号（0 -> 1 -> 2 -> 3 -> 0）
*/
func NextSeat(seat int32) int32 {
	return (seat + 1) % define.MahjongSeatCount
}

/*
功能: BuildAndSplitWalls 构造 136 张郑州麻将牌库并按原版切分为 122(常规) + 12(杠补) + 2(翻混留底)
*/
func BuildAndSplitWalls() (firstWall []int32, gangWall []int32, tailWall []int32) {
	deck := make([]int32, define.MahjongTotalTiles)
	idx := 0
	for tile := int32(0); tile < define.MahjongTileTypeNum; tile++ {
		for copyIdx := 0; copyIdx < define.MahjongCopiesPerTile; copyIdx++ {
			deck[idx] = tile
			idx++
		}
	}
	for i := len(deck) - 1; i > 0; i-- {
		j := rand.IntN(i + 1)
		deck[i], deck[j] = deck[j], deck[i]
	}
	firstEnd := define.MahjongFirstWallNum
	gangEnd := firstEnd + define.MahjongGangWallNum
	firstWall = append([]int32(nil), deck[:firstEnd]...)
	gangWall = append([]int32(nil), deck[firstEnd:gangEnd]...)
	tailWall = append([]int32(nil), deck[gangEnd:]...)
	return firstWall, gangWall, tailWall
}

/*
功能: AddTileToSeat 将一张牌加入座位手牌并同步递增 CountMap
*/
func AddTileToSeat(seat *model.RoundSeatModel, tile int32) {
	if seat == nil || !IsValidTile(tile) {
		return
	}
	seat.Holds = append(seat.Holds, tile)
	seat.CountMap[tile]++
}

/*
功能: RemoveTileFromSeat 从座位手牌中移除指定牌一次并同步递减 CountMap
*/
func RemoveTileFromSeat(seat *model.RoundSeatModel, tile int32) bool {
	if seat == nil || !IsValidTile(tile) || seat.CountMap[tile] <= 0 {
		return false
	}
	for idx, held := range seat.Holds {
		if held == tile {
			seat.Holds = append(seat.Holds[:idx], seat.Holds[idx+1:]...)
			seat.CountMap[tile]--
			return true
		}
	}
	return false
}

/*
功能: RemoveTilesFromSeat 从座位手牌中移除指定牌 count 次（先校验张数充足保证原子性）
*/
func RemoveTilesFromSeat(seat *model.RoundSeatModel, tile int32, count int32) bool {
	if seat == nil || !IsValidTile(tile) || count <= 0 || seat.CountMap[tile] < count {
		return false
	}
	for i := int32(0); i < count; i++ {
		if !RemoveTileFromSeat(seat, tile) {
			return false
		}
	}
	return true
}

/*
功能: CopySortedTiles 复制并升序排序牌列表（若指定 hunTile >= 0，将混牌排在最前便于展示）
*/
func CopySortedTiles(tiles []int32, hunTile int32) []int32 {
	copied := make([]int32, len(tiles))
	copy(copied, tiles)
	sort.Slice(copied, func(i, j int) bool {
		a, b := copied[i], copied[j]
		if hunTile >= 0 {
			aHun := a == hunTile
			bHun := b == hunTile
			if aHun != bHun {
				return aHun
			}
		}
		return a < b
	})
	return copied
}
