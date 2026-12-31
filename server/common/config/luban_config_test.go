package config

import "testing"

/*
功能: TestLoadLubanMahjongTables 验证全部 5 张郑州麻将 Luban 策划表加载与强校验通过
*/
func TestLoadLubanMahjongTables(t *testing.T) {
	configService := NewConfigService("")
	if err := configService.Load(); err != nil {
		t.Fatalf("load zzmj luban tables failed: %v", err)
	}
	globalCfg := Global()
	if globalCfg.InitCoins != 10000 || globalCfg.InitSpeakers != 3 || globalCfg.RoomIdLength != 6 {
		t.Fatalf("unexpected global config: coins=%d speakers=%d roomIdLen=%d", globalCfg.InitCoins, globalCfg.InitSpeakers, globalCfg.RoomIdLength)
	}
	tables := Tables()
	if len(tables.TbAreaHallConfig.GetDataList()) != 7 {
		t.Fatalf("expected 7 area halls, got %d", len(tables.TbAreaHallConfig.GetDataList()))
	}
	if len(tables.TbMallConfig.GetDataList()) < 4 {
		t.Fatalf("expected at least 4 mall goods, got %d", len(tables.TbMallConfig.GetDataList()))
	}
	if len(tables.TbQuickChatConfig.GetDataList()) != 9 {
		t.Fatalf("expected 9 quick chat entries, got %d", len(tables.TbQuickChatConfig.GetDataList()))
	}
}
