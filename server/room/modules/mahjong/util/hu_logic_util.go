package util

import "simplegoactor/server/common/define"

/*
功能: CanHuWithHun 判断郑州麻将含混儿手牌是否满足自摸胡牌条件
规则:
  1. 手牌总张数必须满足 3n+2（含刚摸起或起手第 14 张牌）；
  2. 4 混儿直接胡；
  3. 仅判定标准 3n+2 含混儿牌型（无七对），修复原版 MjLogic.py 误删 subArr[1] 与全局变量并发缺陷。
*/
func CanHuWithHun(holds []int32, hunTile int32) bool {
	// 1. 校验手牌张数与边界
	if len(holds)%3 != 2 {
		return false
	}

	// 2. 分离混牌并按 4 花色（筒/条/万/风箭）构建固定计数数组
	var hunCount int
	var suitCounts [4][9]int
	suitLens := [4]int{9, 9, 9, 7}
	suitIsHonor := [4]bool{false, false, false, true}

	for _, tile := range holds {
		if !IsValidTile(tile) {
			return false
		}
		if tile == hunTile {
			hunCount++
			continue
		}
		switch {
		case tile < 9:
			suitCounts[0][tile]++
		case tile < 18:
			suitCounts[1][tile-9]++
		case tile < 27:
			suitCounts[2][tile-18]++
		default:
			suitCounts[3][tile-define.MahjongHonorStart]++
		}
	}

	// 3. 四混儿必胡
	if hunCount >= 4 {
		return true
	}

	// 4. 计算每个花色纯组成面子（3n）所需最少混数
	var needMelds [4]int
	for s := 0; s < 4; s++ {
		needMelds[s] = calcMinHunForMelds(&suitCounts[s], suitLens[s], suitIsHonor[s], hunCount+1)
	}

	// 5. 枚举将牌（眼）所在花色，检查剩余混数是否足够在该花色中凑出 1 对将 + 其余面子
	totalNeed := needMelds[0] + needMelds[1] + needMelds[2] + needMelds[3]
	for eyeSuit := 0; eyeSuit < 4; eyeSuit++ {
		otherNeed := totalNeed - needMelds[eyeSuit]
		if otherNeed > hunCount {
			continue
		}
		remHun := hunCount - otherNeed
		if canFormEyeAndMelds(&suitCounts[eyeSuit], suitLens[eyeSuit], suitIsHonor[eyeSuit], remHun) {
			return true
		}
	}
	return false
}

/*
功能: canFormEyeAndMelds 判断单个花色在可用 remHun 个混牌下能否组成 1 对将 + 若干面子
*/
func canFormEyeAndMelds(counts *[9]int, length int, isHonor bool, remHun int) bool {
	// 1. 尝试用 2 个混直接作将（当该花色剩余全部成面子且剩余混 >= 2）
	if remHun >= 2 {
		if calcMinHunForMelds(counts, length, isHonor, remHun-1) <= remHun-2 {
			return true
		}
	}

	// 2. 枚举该花色中任意非空点数作将（2 张自然对 或 1 张 + 1 混）
	for i := 0; i < length; i++ {
		if counts[i] >= 2 {
			counts[i] -= 2
			need := calcMinHunForMelds(counts, length, isHonor, remHun+1)
			counts[i] += 2
			if need <= remHun {
				return true
			}
		}
		if counts[i] >= 1 && remHun >= 1 {
			counts[i]--
			need := calcMinHunForMelds(counts, length, isHonor, remHun)
			counts[i]++
			if need <= remHun-1 {
				return true
			}
		}
	}
	return false
}

/*
功能: calcMinHunForMelds 计算单个花色全部拆成面子（3n）所需最少混牌数（带上限剪枝）
*/
func calcMinHunForMelds(counts *[9]int, length int, isHonor bool, limit int) int {
	best := limit
	dfsMinHunForMelds(counts, length, isHonor, 0, &best)
	return best
}

/*
功能: dfsMinHunForMelds 递归搜索最小耗混面子拆分（始终消去最小非零下标，避免重复排列）
*/
func dfsMinHunForMelds(counts *[9]int, length int, isHonor bool, used int, best *int) {
	if used >= *best {
		return
	}

	// 1. 查找当前花色最小非零牌下标
	idx := -1
	for i := 0; i < length; i++ {
		if counts[i] > 0 {
			idx = i
			break
		}
	}
	if idx == -1 {
		if used < *best {
			*best = used
		}
		return
	}

	// 2. 分支 A：3 张同牌组成刻子（耗 0 混）
	if counts[idx] >= 3 {
		counts[idx] -= 3
		dfsMinHunForMelds(counts, length, isHonor, used, best)
		counts[idx] += 3
		if *best == used {
			return
		}
	}

	// 3. 分支 B：3 张连续数牌组成顺子（耗 0 混，风箭无顺）
	if !isHonor && idx+2 < length && counts[idx+1] > 0 && counts[idx+2] > 0 {
		counts[idx]--
		counts[idx+1]--
		counts[idx+2]--
		dfsMinHunForMelds(counts, length, isHonor, used, best)
		counts[idx]++
		counts[idx+1]++
		counts[idx+2]++
		if *best == used {
			return
		}
	}

	// 4. 分支 C：2 张牌 + 1 混凑刻子或顺子（耗 1 混）
	if used+1 < *best {
		if counts[idx] >= 2 {
			counts[idx] -= 2
			dfsMinHunForMelds(counts, length, isHonor, used+1, best)
			counts[idx] += 2
		}
		if !isHonor && idx+1 < length && counts[idx+1] > 0 {
			counts[idx]--
			counts[idx+1]--
			dfsMinHunForMelds(counts, length, isHonor, used+1, best)
			counts[idx]++
			counts[idx+1]++
		}
		if !isHonor && idx+2 < length && counts[idx+2] > 0 {
			counts[idx]--
			counts[idx+2]--
			dfsMinHunForMelds(counts, length, isHonor, used+1, best)
			counts[idx]++
			counts[idx+2]++
		}
	}

	// 5. 分支 D：1 张孤牌 + 2 混自成一铺（耗 2 混）
	if used+2 < *best {
		counts[idx]--
		dfsMinHunForMelds(counts, length, isHonor, used+2, best)
		counts[idx]++
	}
}
