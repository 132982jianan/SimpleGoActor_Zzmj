package config

import (
	"encoding/json"
	"fmt"
	"log/slog"
	"os"
	"path/filepath"
	"sync"
	"sync/atomic"

	"simplegoactor/server/common/di"
	"simplegoactor/server/common/xls"
	configdata "simplegoactor/server/config"
)

var (
	globalConfigSnapshot atomic.Pointer[xls.GlobalConfig]
	tablesSnapshot       atomic.Pointer[xls.Tables]
)

/*
功能: Global 返回当前已加载的 Luban GlobalConfig 只读快照
*/
func Global() *xls.GlobalConfig {
	snapshot := globalConfigSnapshot.Load()
	if snapshot == nil {
		panic("luban global config not loaded: call ConfigService.Load() during startup")
	}
	return snapshot
}

/*
功能: Tables 返回当前已加载的全部 5 张郑州麻将 Luban 策划配置表只读快照
*/
func Tables() *xls.Tables {
	snapshot := tablesSnapshot.Load()
	if snapshot == nil {
		panic("luban tables not loaded: call ConfigService.Load() during startup")
	}
	return snapshot
}

/*
全局 Luban 策划配置表加载与热重载服务
*/
type ConfigService struct {
	appConfig *AppConfig `inject:"optional"` //读取 deploy.yml 托管的策划表外挂目录 luban_json_dir
	mu        sync.Mutex                     //保护内部并发结构读写的互斥锁
	jsonDir   string                         //Luban 导出的 JSON 数值表磁盘目录路径
	tables    *xls.Tables                    //Luban 全量策划数值表聚合访问入口
}

/*
功能: NewConfigService 创建 Luban 策划配置服务
*/
func NewConfigService(jsonDir string) *ConfigService {
	return &ConfigService{jsonDir: jsonDir}
}

/*
功能: Name 返回服务名称
*/
func (configService *ConfigService) Name() string {
	return "ConfigService"
}

/*
功能: Order 返回最高基础设施启动优先级，确保 Luban 策划配置先于其他组件就绪
*/
func (configService *ConfigService) Order() int {
	return di.OrderConfig
}

/*
功能: Init 启动期加载并校验全套郑州麻将 Luban 配置表
*/
func (configService *ConfigService) Init() error {
	return configService.Load()
}

/*
功能: Start 配置服务已在 Init 阶段就绪
*/
func (configService *ConfigService) Start() error {
	return nil
}

/*
功能: Stop 配置服务无阻塞资源需要释放
*/
func (configService *ConfigService) Stop() error {
	return nil
}

/*
功能: Load 加载并校验全套 5 张郑州麻将 Luban 配置表，成功后原子发布全局只读快照
*/
func (configService *ConfigService) Load() error {
	configService.mu.Lock()
	defer configService.mu.Unlock()

	tables, err := xls.NewTables(configService.loadTableJSON)
	if err != nil {
		return fmt.Errorf("load luban tables failed: %w", err)
	}
	if err := configService.validateTables(tables); err != nil {
		return fmt.Errorf("validate luban tables failed: %w", err)
	}

	globalCfg := tables.TbGlobalConfig.Get()
	configService.tables = tables
	tablesSnapshot.Store(tables)
	globalConfigSnapshot.Store(globalCfg)

	slog.Info("luban zzmj config loaded",
		"initCoins", globalCfg.InitCoins,
		"initBeans", globalCfg.InitBeans,
		"initSpeakers", globalCfg.InitSpeakers,
		"roomIdLength", globalCfg.RoomIdLength,
		"areaHalls", len(tables.TbAreaHallConfig.GetDataList()),
		"mallGoods", len(tables.TbMallConfig.GetDataList()),
		"quickChats", len(tables.TbQuickChatConfig.GetDataList()),
		"randomNames", len(tables.TbRandomNameConfig.GetDataList()),
	)
	return nil
}

/*
功能: Reload 热重载全套 Luban 策划表（校验失败时保留旧快照不变）
*/
func (configService *ConfigService) Reload() error {
	return configService.Load()
}

/*
功能: Tables 返回当前已加载的 Luban Tables 实例
*/
func (configService *ConfigService) Tables() *xls.Tables {
	configService.mu.Lock()
	defer configService.mu.Unlock()
	return configService.tables
}

/*
功能: loadTableJSON 从指定目录读取单个 Luban JSON 数值表文件并反序列化
*/
func (configService *ConfigService) loadTableJSON(tableName string) ([]map[string]interface{}, error) {
	fileName := tableName + ".json"
	rawBytes, source, err := configService.readTableBytes(fileName)
	if err != nil {
		return nil, err
	}

	var records []map[string]interface{}
	if err := json.Unmarshal(rawBytes, &records); err != nil {
		return nil, fmt.Errorf("unmarshal luban json %s (%s) failed: %w", fileName, source, err)
	}
	return records, nil
}

/*
功能: readTableBytes 读取 Luban 配置表原始字节流用于解析加载
*/
func (configService *ConfigService) readTableBytes(fileName string) ([]byte, string, error) {
	candidates := make([]string, 0, 4)
	if configService.jsonDir != "" {
		candidates = append(candidates, filepath.Join(configService.jsonDir, fileName))
	}
	if configService.appConfig != nil && configService.appConfig.Deploy.LubanJSONDir != "" {
		candidates = append(candidates, filepath.Join(configService.appConfig.Deploy.LubanJSONDir, fileName))
	}
	candidates = append(candidates,
		filepath.Join("config", "json", fileName),
		filepath.Join("..", "config", "json", fileName),
	)

	for _, candidate := range candidates {
		if rawBytes, err := os.ReadFile(candidate); err == nil {
			return rawBytes, candidate, nil
		}
	}

	embeddedPath := "json/" + fileName
	rawBytes, err := configdata.EmbeddedJSONFS.ReadFile(embeddedPath)
	if err != nil {
		return nil, "", fmt.Errorf("luban json file %s not found on disk or embedded fs: %w", fileName, err)
	}
	return rawBytes, "embedded:" + embeddedPath, nil
}

/*
功能: validateTables 校验已加载的全部郑州麻将 Luban 数值表核心配置完整性
*/
func (configService *ConfigService) validateTables(tables *xls.Tables) error {
	if tables == nil || tables.TbGlobalConfig == nil {
		return fmt.Errorf("tables or TbGlobalConfig is nil")
	}
	globalCfg := tables.TbGlobalConfig.Get()
	if globalCfg == nil {
		return fmt.Errorf("GlobalConfig is nil")
	}
	if globalCfg.RoomIdLength <= 0 || globalCfg.MinCoinsMultiplier <= 0 || globalCfg.HistoryLimit <= 0 {
		return fmt.Errorf("invalid zzmj global config values")
	}
	if globalCfg.DiceWaitSec <= 0 || globalCfg.TurnCountdownSec <= 0 || globalCfg.MatchIntervalSec <= 0 {
		return fmt.Errorf("invalid zzmj timer config values")
	}
	if globalCfg.PlayerSaveIntervalSec <= 0 || globalCfg.WsReadTimeoutSec <= 0 || globalCfg.WsWriteTimeoutSec <= 0 || globalCfg.RpcCallTimeoutSec <= 0 {
		return fmt.Errorf("timeout/interval configs must be positive")
	}
	if len(tables.TbAreaHallConfig.GetDataList()) < 7 ||
		len(tables.TbMallConfig.GetDataList()) == 0 ||
		len(tables.TbQuickChatConfig.GetDataList()) == 0 ||
		len(tables.TbRandomNameConfig.GetDataList()) == 0 {
		return fmt.Errorf("one or more zzmj luban tables are empty or incomplete")
	}
	for _, areaCfg := range tables.TbAreaHallConfig.GetDataList() {
		if areaCfg.AreaId <= 0 || areaCfg.Capacity <= 0 {
			return fmt.Errorf("area hall %d has invalid id or capacity", areaCfg.AreaId)
		}
		if areaCfg.AreaType == xls.EAreaType_custom && len(areaCfg.CustomBaseOptions) == 0 {
			return fmt.Errorf("custom area hall %d missing customBaseOptions", areaCfg.AreaId)
		}
	}
	return nil
}
