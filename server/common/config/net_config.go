package config

import "fmt"

const DataIDNet = "net.yml" //集群网络端口基准配置文件名

/*
全集群 5 类节点（portal/game/room/center/insight）端口基准与偏移配置（冷加载，修改需重启生效）
*/
type NetConfig struct {
	PortOffset          int32 `yaml:"port_offset"`            //宿主机统一端口偏移量（默认 0，Docker 环境由环境变量覆盖为 10000）
	PortalBaseHTTPPort  int32 `yaml:"portal_base_http_port"`  //Portal 入口服基础 HTTP 监听端口
	PortalBaseRPCPort   int32 `yaml:"portal_base_rpc_port"`   //Portal 入口服基础 RPC 监听端口
	GameBaseWSPort      int32 `yaml:"game_base_ws_port"`      //Game 接入与大厅服基础 WebSocket 对外端口
	GameBaseRPCPort     int32 `yaml:"game_base_rpc_port"`     //Game 接入与大厅服基础 RPC 监听端口
	CenterBaseRPCPort   int32 `yaml:"center_base_rpc_port"`   //Center 全局中心服基础 RPC 监听端口
	RoomBaseRPCPort     int32 `yaml:"room_base_rpc_port"`     //Room 独立麻将房间服基础 RPC 监听端口
	InsightBaseHTTPPort int32 `yaml:"insight_base_http_port"` //Insight 运维后台基础 HTTP 监听端口
	InsightBaseRPCPort  int32 `yaml:"insight_base_rpc_port"`  //Insight 运维后台基础 RPC 监听端口
}

/*
功能: DataID 返回对应的配置中心 DataID 文件名
*/
func (netConfig NetConfig) DataID() string {
	return DataIDNet
}

/*
功能: ApplyDefaults 在反序列化前填充默认端口基准配置
*/
func (netConfig *NetConfig) ApplyDefaults() {
	netConfig.PortOffset = 0
	netConfig.PortalBaseHTTPPort = 20000
	netConfig.PortalBaseRPCPort = 21000
	netConfig.GameBaseWSPort = 20100
	netConfig.GameBaseRPCPort = 21200
	netConfig.CenterBaseRPCPort = 21300
	netConfig.RoomBaseRPCPort = 21400
	netConfig.InsightBaseHTTPPort = 20500
	netConfig.InsightBaseRPCPort = 21500
}

/*
功能: Validate 校验全集群网络端口基准与偏移合法性
*/
func (netConfig NetConfig) Validate() error {
	if netConfig.PortOffset < 0 || netConfig.PortOffset > 50000 {
		return fmt.Errorf("net.yml: port_offset 必须在 0~50000 之间，当前值=%d", netConfig.PortOffset)
	}
	if err := netConfig.validateBasePort("portal_base_http_port", netConfig.PortalBaseHTTPPort); err != nil {
		return err
	}
	if err := netConfig.validateBasePort("portal_base_rpc_port", netConfig.PortalBaseRPCPort); err != nil {
		return err
	}
	if err := netConfig.validateBasePort("game_base_ws_port", netConfig.GameBaseWSPort); err != nil {
		return err
	}
	if err := netConfig.validateBasePort("game_base_rpc_port", netConfig.GameBaseRPCPort); err != nil {
		return err
	}
	if err := netConfig.validateBasePort("center_base_rpc_port", netConfig.CenterBaseRPCPort); err != nil {
		return err
	}
	if err := netConfig.validateBasePort("room_base_rpc_port", netConfig.RoomBaseRPCPort); err != nil {
		return err
	}
	if err := netConfig.validateBasePort("insight_base_http_port", netConfig.InsightBaseHTTPPort); err != nil {
		return err
	}
	if err := netConfig.validateBasePort("insight_base_rpc_port", netConfig.InsightBaseRPCPort); err != nil {
		return err
	}
	return nil
}

/*
功能: validateBasePort 校验单个监听基础端口处于 1~65535 合法区间
*/
func (netConfig NetConfig) validateBasePort(fieldName string, port int32) error {
	if port <= 0 || port > 65535 {
		return fmt.Errorf("net.yml: %s 必须在 1~65535 之间，当前值=%d", fieldName, port)
	}
	return nil
}
