package config

import "fmt"

/*
节点角色、实例槽位 ID 与端口基准配置（全服唯一逻辑服，game/room 均按槽位 ID 水平扩展）
*/
type NodeConfig struct {
	Kind                string `yaml:"kind"`                   //节点类型（portal | game | room | center | insight）
	ID                  int32  `yaml:"id"`                     //节点实例槽位唯一 ID（1, 2, ...）
	ServerID            int32  `yaml:"server_id"`              //逻辑服号（全服唯一为 1）
	ServerMode          string `yaml:"server_mode"`            //运行模式（默认 normal）
	PrivateIP           string `yaml:"private_ip"`             //集群内网 RPC 通信 IP 或容器主机名
	PublicIP            string `yaml:"public_ip"`              //面向客户端展示的公网或宿主机访问 IP
	PortOffset          int32  `yaml:"port_offset"`            //宿主机统一端口偏移量（默认 10000）
	PortalBaseHTTPPort  int32  `yaml:"portal_base_http_port"`  //Portal 入口服基础 HTTP 监听端口
	PortalBaseRPCPort   int32  `yaml:"portal_base_rpc_port"`   //Portal 入口服基础 RPC 监听端口
	GameBaseWSPort      int32  `yaml:"game_base_ws_port"`      //Game 节点基础 WebSocket 对外端口
	GameBaseRPCPort     int32  `yaml:"game_base_rpc_port"`     //Game 节点基础 RPC 监听端口
	CenterBaseRPCPort   int32  `yaml:"center_base_rpc_port"`   //Center 全局中心服基础 RPC 监听端口
	RoomBaseRPCPort     int32  `yaml:"room_base_rpc_port"`     //Room 独立麻将房间服基础 RPC 监听端口
	InsightBaseHTTPPort int32  `yaml:"insight_base_http_port"` //Insight 运维后台基础 HTTP 监听端口
	InsightBaseRPCPort  int32  `yaml:"insight_base_rpc_port"`  //Insight 运维后台基础 RPC 监听端口
}

/*
功能: EffectiveServerID 返回逻辑服号（麻将全服统一为 1）
*/
func (nodeConfig NodeConfig) EffectiveServerID() int32 {
	if nodeConfig.ServerID > 0 {
		return nodeConfig.ServerID
	}
	return 1
}

/*
功能: ListenRPCPort 计算当前节点内部 gRPC 监听端口：baseRpcPort + id - 1
*/
func (nodeConfig NodeConfig) ListenRPCPort() int32 {
	offset := nodeConfig.ID - 1
	switch nodeConfig.Kind {
	case "portal":
		return nodeConfig.PortalBaseRPCPort + offset
	case "game":
		return nodeConfig.GameBaseRPCPort + offset
	case "center":
		return nodeConfig.CenterBaseRPCPort + offset
	case "room":
		return nodeConfig.RoomBaseRPCPort + offset
	case "insight":
		return nodeConfig.InsightBaseRPCPort + offset
	default:
		return 0
	}
}

/*
功能: ListenHTTPPort 计算 Portal/Insight 对外 HTTP 监听端口：basePublicPort + id - 1
*/
func (nodeConfig NodeConfig) ListenHTTPPort() int32 {
	offset := nodeConfig.ID - 1
	switch nodeConfig.Kind {
	case "portal":
		return nodeConfig.PortalBaseHTTPPort + offset
	case "insight":
		return nodeConfig.InsightBaseHTTPPort + offset
	default:
		return 0
	}
}

/*
功能: PublicHTTPPort 计算 etcd 注册的 Portal/Insight 对外暴露端口：basePublicPort + portOffset + id - 1
*/
func (nodeConfig NodeConfig) PublicHTTPPort() int32 {
	listenPort := nodeConfig.ListenHTTPPort()
	if listenPort <= 0 {
		return 0
	}
	return listenPort + nodeConfig.PortOffset
}

/*
功能: ListenWSPort 计算 Game 对外 WebSocket 监听端口：basePublicPort + id - 1
*/
func (nodeConfig NodeConfig) ListenWSPort() int32 {
	if nodeConfig.Kind != "game" {
		return 0
	}
	return nodeConfig.GameBaseWSPort + (nodeConfig.ID - 1)
}

/*
功能: PublicWSPort 计算 etcd 注册的 Game 对外暴露 WS 端口：basePublicPort + portOffset + id - 1
*/
func (nodeConfig NodeConfig) PublicWSPort() int32 {
	if nodeConfig.Kind != "game" {
		return 0
	}
	return nodeConfig.GameBaseWSPort + nodeConfig.PortOffset + (nodeConfig.ID - 1)
}

/*
功能: PublicWSURL 返回对外暴露的 WebSocket 直连 URL
*/
func (nodeConfig NodeConfig) PublicWSURL() string {
	return fmt.Sprintf("ws://%s:%d/ws", nodeConfig.PublicIP, nodeConfig.PublicWSPort())
}
