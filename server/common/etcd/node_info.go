package etcd

import (
	"fmt"
	"strings"
)

// NodeKind 分布式集群节点类型（幼麟四川麻将五类节点：portal / game / room / center / insight）
type NodeKind string

const (
	NodeKindPortal  NodeKind = "portal"  //极简入口服（登录鉴权、分配 Game WS、公开公告）
	NodeKindGame    NodeKind = "game"    //水平扩展玩家接入与大厅逻辑服（全服唯一逻辑服）
	NodeKindRoom    NodeKind = "room"    //独立水平扩展麻将房间服（每活跃 6 位房号对应 1 个 RoomActor）
	NodeKindCenter  NodeKind = "center"  //全局中心服（6 位房号目录、全服在线路由、逻辑时钟）
	NodeKindInsight NodeKind = "insight" //独立运维后台（充房卡、房间监控强解、公告、配置中心、Etcd）
)

/*
功能: ParseNodeKind 解析节点类型字符串
*/
func ParseNodeKind(raw string) (NodeKind, error) {
	switch strings.ToLower(strings.TrimSpace(raw)) {
	case string(NodeKindPortal):
		return NodeKindPortal, nil
	case string(NodeKindGame):
		return NodeKindGame, nil
	case string(NodeKindRoom):
		return NodeKindRoom, nil
	case string(NodeKindCenter):
		return NodeKindCenter, nil
	case string(NodeKindInsight):
		return NodeKindInsight, nil
	default:
		return "", fmt.Errorf("unknown node kind: %q", raw)
	}
}

/*
注册在 etcd 中的节点元数据信息
*/
type NodeInfo struct {
	Kind           NodeKind `json:"kind"`           //节点类型
	NodeID         int32    `json:"nodeId"`         //实例槽位唯一 ID（1, 2, ...）
	ServerID       int32    `json:"serverId"`       //逻辑服号（全服唯一为 1）
	ServerMode     string   `json:"serverMode"`     //运行模式（默认 normal）
	PrivateIP      string   `json:"privateIp"`      //集群内网 RPC 通信 IP 或容器主机名
	PrivateRPCPort int32    `json:"privateRpcPort"` //节点内部 gRPC 监听端口
	PublicIP       string   `json:"publicIp"`       //面向客户端展示的公网或宿主机访问 IP
	PublicWSPort   int32    `json:"publicWsPort"`   //Game 节点对外 WebSocket 监听端口
	PublicHTTPPort int32    `json:"publicHttpPort"` //Portal/Insight 节点对外 HTTP 监听端口
	PortOffset     int32    `json:"portOffset"`     //宿主机统一端口偏移量（默认 10000）
	StartInstant   int64    `json:"startInstant"`   //服务进程启动时刻
	ProcessName    string   `json:"processName"`    //当前服务进程逻辑名称（如 game-1 / room-2）
}

/*
功能: RoutingID 返回节点在服务发现与 RPC 连接池中的唯一路由 ID（全部节点按 NodeID 水平寻址）
*/
func (nodeInfo NodeInfo) RoutingID() int32 {
	return nodeInfo.NodeID
}

/*
功能: PublicWSURL 返回对外暴露的 WebSocket 地址
*/
func (nodeInfo NodeInfo) PublicWSURL() string {
	return fmt.Sprintf("ws://%s:%d/ws", nodeInfo.PublicIP, nodeInfo.PublicWSPort)
}

/*
功能: IsSameEndpoint 比较两个集群节点信息的 RPC 地址与启动时间是否一致
*/
func (nodeInfo NodeInfo) IsSameEndpoint(other NodeInfo) bool {
	return nodeInfo.PrivateIP == other.PrivateIP &&
		nodeInfo.PrivateRPCPort == other.PrivateRPCPort &&
		nodeInfo.StartInstant == other.StartInstant
}
