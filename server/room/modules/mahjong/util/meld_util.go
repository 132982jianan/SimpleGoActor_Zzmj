package util

import (
	"simplegoactor/server/common/define"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
功能: CanPeng 判断座位是否可碰他家打出的牌（原版规则：混牌不可被碰，手牌需 >= 2 张）
*/
func CanPeng(seat *model.RoundSeatModel, tile int32, hunTile int32) bool {
	if seat == nil || !IsValidTile(tile) || tile == hunTile {
		return false
	}
	return seat.CountMap[tile] >= 2
}

/*
功能: CanDianGang 判断座位是否可点杠他家打出的牌（原版规则：混牌不可被点杠，手牌需 == 3 张）
*/
func CanDianGang(seat *model.RoundSeatModel, tile int32, hunTile int32) bool {
	if seat == nil || !IsValidTile(tile) || tile == hunTile {
		return false
	}
	return seat.CountMap[tile] == 3
}

/*
功能: FindSelfGangTiles 查找自己回合内所有可执行的补杠与暗杠候选牌列表（按牌 ID 升序）
*/
func FindSelfGangTiles(seat *model.RoundSeatModel) []int32 {
	if seat == nil {
		return nil
	}
	seen := [define.MahjongTileTypeNum]bool{}
	var result []int32

	// 1. 检查已碰列表中的补杠候选
	for _, peng := range seat.Pengs {
		if IsValidTile(peng.Tile) && seat.CountMap[peng.Tile] >= 1 && !seen[peng.Tile] {
			seen[peng.Tile] = true
			result = append(result, peng.Tile)
		}
	}

	// 2. 检查手牌中的 4 张暗杠候选
	for tile := int32(0); tile < define.MahjongTileTypeNum; tile++ {
		if seat.CountMap[tile] == 4 && !seen[tile] {
			seen[tile] = true
			result = append(result, tile)
		}
	}
	return result
}

/*
功能: FindPengIndex 查找座位已碰列表中指定牌的下标（不存在返回 -1）
*/
func FindPengIndex(seat *model.RoundSeatModel, tile int32) int {
	if seat == nil {
		return -1
	}
	for idx, peng := range seat.Pengs {
		if peng.Tile == tile {
			return idx
		}
	}
	return -1
}

/*
功能: PickTrusteeDiscard 为托管或超时玩家挑选自动打出的牌
规则:
  - 若存在刚摸起的牌（preferDrawn=true 且 DrawnTile 合法）则打出刚摸起的牌；
  - 否则（庄家首出或碰牌后超时）按原版 Room.py 策略挑选编码最大的非混牌；若满手皆混则打出最后一张。
*/
func PickTrusteeDiscard(seat *model.RoundSeatModel, hunTile int32, preferDrawn bool) int32 {
	if seat == nil || len(seat.Holds) == 0 {
		return define.MahjongTileNone
	}
	if preferDrawn && IsValidTile(seat.DrawnTile) && seat.CountMap[seat.DrawnTile] > 0 {
		return seat.DrawnTile
	}
	best := int32(define.MahjongTileNone)
	for _, tile := range seat.Holds {
		if tile != hunTile && tile > best {
			best = tile
		}
	}
	if best != define.MahjongTileNone {
		return best
	}
	return seat.Holds[len(seat.Holds)-1]
}
