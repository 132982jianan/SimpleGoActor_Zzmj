package config

import "fmt"

const DataIDDebug = "debug.yml" //调试登录、AI 机器人补位与协议日志热更配置文件名

/*
调试登录、AI 机器人补位与协议详细日志热更配置（支持 Watch 秒级热更新）
*/
type DebugConfig struct {
	AllowDebugLogin         bool `yaml:"allow_debug_login"`          //是否允许 LoginDebug 账号输入登录（生产可热关闭仅留微信）
	AllowRoomBot            bool `yaml:"allow_room_bot"`             //是否允许未开局房间一键添加 AI 调试机器人补位
	ProtocolDetailLogEnable bool `yaml:"protocol_detail_log_enable"` //是否打印协议明文调试日志
	ProtocolDetailLogSize   int  `yaml:"protocol_detail_log_size"`   //协议日志截断字节上限
	RoomDebugLogEnable      bool `yaml:"room_debug_log_enable"`      //麻将牌桌详细动作调试日志开关
}

/*
功能: DataID 返回对应的配置中心 DataID 文件名
*/
func (debugConfig DebugConfig) DataID() string {
	return DataIDDebug
}

/*
功能: ApplyDefaults 在反序列化前填充调试配置默认值
*/
func (debugConfig *DebugConfig) ApplyDefaults() {
	debugConfig.AllowDebugLogin = true
	debugConfig.AllowRoomBot = true
	debugConfig.ProtocolDetailLogEnable = false
	debugConfig.ProtocolDetailLogSize = 1024
	debugConfig.RoomDebugLogEnable = false
}

/*
功能: Validate 校验调试配置合法性
*/
func (debugConfig DebugConfig) Validate() error {
	if debugConfig.ProtocolDetailLogSize < 0 || debugConfig.ProtocolDetailLogSize > 65536 {
		return fmt.Errorf("debug.yml: protocol_detail_log_size 必须在 0~65536 之间，当前值=%d", debugConfig.ProtocolDetailLogSize)
	}
	return nil
}
