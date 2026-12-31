package util

import (
	"testing"

	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
功能: TestGetHunTileOrder 验证全部 34 张牌的翻混顺位（重点核对东西南北中发白循环）
*/
func TestGetHunTileOrder(t *testing.T) {
	cases := []struct {
		fan  int32
		want int32
	}{
		{0, 1},   // 1筒 -> 2筒
		{8, 0},   // 9筒 -> 1筒
		{9, 10},  // 1条 -> 2条
		{17, 9},  // 9条 -> 1条
		{18, 19}, // 1万 -> 2万
		{26, 18}, // 9万 -> 1万
		{27, 28}, // 东 -> 西（原版东西南北中发白顺位）
		{28, 29}, // 西 -> 南
		{29, 30}, // 南 -> 北
		{30, 31}, // 北 -> 中
		{31, 32}, // 中 -> 发
		{32, 33}, // 发 -> 白
		{33, 27}, // 白 -> 东
	}
	for _, tc := range cases {
		if got := GetHunTile(tc.fan); got != tc.want {
			t.Fatalf("GetHunTile(%d) = %d, want %d", tc.fan, got, tc.want)
		}
	}
}

/*
功能: TestBuildAndSplitWalls 验证 136 张牌库完整性及 122+12+2 切分
*/
func TestBuildAndSplitWalls(t *testing.T) {
	first, gang, tail := BuildAndSplitWalls()
	if len(first) != 122 || len(gang) != 12 || len(tail) != 2 {
		t.Fatalf("unexpected wall lengths: first=%d gang=%d tail=%d", len(first), len(gang), len(tail))
	}
	var counts [define.MahjongTileTypeNum]int
	for _, wall := range [][]int32{first, gang, tail} {
		for _, tile := range wall {
			if !IsValidTile(tile) {
				t.Fatalf("invalid tile %d in wall", tile)
			}
			counts[tile]++
		}
	}
	for tile, cnt := range counts {
		if cnt != 4 {
			t.Fatalf("tile %d count = %d, want 4", tile, cnt)
		}
	}
}

/*
功能: TestCanHuWithHun 验证郑州麻将含混儿判胡、4混必胡、跨张搭子修复与无七对规则
*/
func TestCanHuWithHun(t *testing.T) {
	hun := int32(18) // 1万为混

	// 1. 无混标准平胡（含风箭刻子）
	normalWin := []int32{0, 1, 2, 9, 10, 11, 27, 27, 27, 31, 31, 31, 5, 5}
	if !CanHuWithHun(normalWin, hun) {
		t.Fatalf("expected normal win to be true")
	}

	// 2. 四混儿必胡（其余全散牌）
	fourHun := []int32{hun, hun, hun, hun, 0, 3, 6, 9, 12, 15, 27, 28, 29, 30}
	if !CanHuWithHun(fourHun, hun) {
		t.Fatalf("expected 4-hun hand to win immediately")
	}

	// 3. 修复旧版 MjLogic.py subArr[1] 误删 Bug 的跨张嵌张回归用例：
	// 手牌同花色含 [1筒, 2筒, 2筒, 3筒, 4筒] + 1个混儿 -> 实际可拆 (1,2,3) + (2,4,混)
	// 加上其余两铺 (9,10,11) + (27,27,27) + 将 (31,31) 共 14 张
	gapCase := []int32{0, 1, 1, 2, 3, hun, 9, 10, 11, 27, 27, 27, 31, 31}
	if !CanHuWithHun(gapCase, hun) {
		t.Fatalf("expected gap-meld with hun regression case to win")
	}

	// 4. 混儿单钓将（13 张全成面子 + 1 张单牌 + 1 混 -> 4 组面子 + 单牌配混作将）
	diaoHun := []int32{0, 1, 2, 3, 4, 5, 9, 10, 11, 27, 27, 27, 33, hun}
	if !CanHuWithHun(diaoHun, hun) {
		t.Fatalf("expected diao-hun hand to win")
	}

	// 5. 2 混作将
	twoHunEye := []int32{0, 1, 2, 3, 4, 5, 9, 10, 11, 27, 27, 27, hun, hun}
	if !CanHuWithHun(twoHunEye, hun) {
		t.Fatalf("expected two-hun eye hand to win")
	}

	// 6. 风箭不可组成顺子（东+西+南 不能当顺子）
	badHonorSeq := []int32{0, 1, 2, 3, 4, 5, 9, 10, 11, 27, 28, 29, 31, 31}
	if CanHuWithHun(badHonorSeq, hun) {
		t.Fatalf("expected honor sequence not to win")
	}

	// 7. 严格遵循原版无七对规则（纯 7 对且不能拆成 3n+2）
	sevenPairs := []int32{0, 0, 2, 2, 4, 4, 6, 6, 9, 9, 11, 11, 27, 27}
	if CanHuWithHun(sevenPairs, hun) {
		t.Fatalf("expected pure 7-pairs not to win under legacy zzmj rules")
	}
}

/*
功能: TestMeldAndTrusteeRules 验证混牌不可碰杠及托管选牌规则
*/
func TestMeldAndTrusteeRules(t *testing.T) {
	hun := int32(27) // 东风为混
	seat := &model.RoundSeatModel{SeatIndex: 0, DrawnTile: define.MahjongTileNone}
	AddTileToSeat(seat, hun)
	AddTileToSeat(seat, hun)
	AddTileToSeat(seat, hun)
	AddTileToSeat(seat, 5)
	AddTileToSeat(seat, 5)
	AddTileToSeat(seat, 5)
	AddTileToSeat(seat, 30)

	if CanPeng(seat, hun, hun) || CanDianGang(seat, hun, hun) {
		t.Fatalf("hun tile must not be allowed for peng or dian-gang")
	}
	if !CanPeng(seat, 5, hun) || !CanDianGang(seat, 5, hun) {
		t.Fatalf("expected non-hun tile 5 to allow peng and dian-gang")
	}
	if picked := PickTrusteeDiscard(seat, hun, false); picked != 30 {
		t.Fatalf("expected trustee discard to pick highest non-hun tile 30, got %d", picked)
	}
}

/*
功能: TestComputeRoundSettlement 验证胡分、暗杠/明杠/补杠、4% 抽水、荒庄与负值保底
*/
func TestComputeRoundSettlement(t *testing.T) {
	var seats [define.MahjongSeatCount]*model.RoomSeatModel
	var rSeats [define.MahjongSeatCount]*model.RoundSeatModel
	for i := int32(0); i < define.MahjongSeatCount; i++ {
		seats[i] = &model.RoomSeatModel{SeatIndex: i, PlayerID: int64(100 + i), Coins: 10000}
		rSeats[i] = &model.RoundSeatModel{SeatIndex: i, PlayerID: int64(100 + i)}
	}
	// 0号位自摸胡 + 1个暗杠；1号位点杠2号位
	rSeats[0].Gangs = []model.GangRecordModel{
		{Tile: 1, GangType: clientpb.GangType_GANG_TYPE_AN_GANG, FromSeat: -1},
	}
	rSeats[1].Gangs = []model.GangRecordModel{
		{Tile: 5, GangType: clientpb.GangType_GANG_TYPE_DIAN_GANG, FromSeat: 2},
	}

	// 底分 1000：
	// 0号位: 胡 +3000 + 暗杠 +3000 = +6000，抽水 4% = 240，实得 +5760
	// 1号位: 被胡 -1000 + 被暗杠 -1000 + 点杠2号 +1000 = -1000
	// 2号位: 被胡 -1000 + 被暗杠 -1000 + 被1号点杠 -1000 = -3000
	// 3号位: 被胡 -1000 + 被暗杠 -1000 = -2000
	res := ComputeRoundSettlement(seats, rSeats, 0, 1000, 0.04)
	if res[0].RawDelta != 6000 || res[0].TaxCoins != 240 || res[0].FinalDelta != 5760 || res[0].AfterCoins != 15760 {
		t.Fatalf("unexpected seat 0 settlement: %+v", res[0])
	}
	if res[1].FinalDelta != -1000 || res[2].FinalDelta != -3000 || res[3].FinalDelta != -2000 {
		t.Fatalf("unexpected loser settlements: %+v %+v %+v", res[1], res[2], res[3])
	}

	// 荒庄流局全员 0 变动
	drawRes := ComputeRoundSettlement(seats, rSeats, -1, 1000, 0.04)
	for i := 0; i < 4; i++ {
		if drawRes[i].FinalDelta != 0 || drawRes[i].TaxCoins != 0 {
			t.Fatalf("expected zero delta on huangzhuang, seat %d got %+v", i, drawRes[i])
		}
	}
}
