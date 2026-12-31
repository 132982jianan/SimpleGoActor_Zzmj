package main

import (
	"fmt"
	"log/slog"
	"os"
	"strings"
	"time"

	"simplegoactor/server/common/config"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/etcd"
	"simplegoactor/server/common/rpc"
)

/*
节点启动信息快照，供格式化多行可读看板与单测验证使用
*/
type StartupSummaryInput struct {
	AppConfig       *config.AppConfig                 //当前节点运行配置
	NodeKind        etcd.NodeKind                     //当前节点角色类型
	ProcessID       int                               //操作系统进程号 PID
	ContainerStats  di.ContainerSummary               //DI 容器装配统计
	DiscoveredNodes map[etcd.NodeKind][]etcd.NodeInfo //etcd 服务发现已识别的健康节点列表
	StartupCostMs   int64                             //进程冷启动耗时（毫秒）
}

/*
功能: logNodeStarted 采集节点启动摘要并输出结构化就绪日志与多行可读看板
*/
func logNodeStarted(appConfig *config.AppConfig, nodeKind etcd.NodeKind, container *di.Container, startupStart time.Time) {
	containerStats := container.Summary()
	discoveredNodes := map[etcd.NodeKind][]etcd.NodeInfo{
		etcd.NodeKindGame:    rpc.ListHealthyNodes(etcd.NodeKindGame),
		etcd.NodeKindRoom:    rpc.ListHealthyNodes(etcd.NodeKindRoom),
		etcd.NodeKindCenter:  rpc.ListHealthyNodes(etcd.NodeKindCenter),
		etcd.NodeKindPortal:  rpc.ListHealthyNodes(etcd.NodeKindPortal),
		etcd.NodeKindInsight: rpc.ListHealthyNodes(etcd.NodeKindInsight),
	}
	startupCostMs := time.Since(startupStart).Milliseconds()
	if startupCostMs < 0 {
		startupCostMs = 0
	}

	input := StartupSummaryInput{
		AppConfig:       appConfig,
		NodeKind:        nodeKind,
		ProcessID:       os.Getpid(),
		ContainerStats:  containerStats,
		DiscoveredNodes: discoveredNodes,
		StartupCostMs:   startupCostMs,
	}
	processName := resolveProcessName(appConfig, nodeKind)

	slog.Info("gameserver node started successfully",
		"process", processName,
		"kind", nodeKind,
		"nodeId", appConfig.Node.ID,
		"pid", input.ProcessID,
		"rpcPort", appConfig.Node.ListenRPCPort(),
		"wsPort", appConfig.Node.ListenWSPort(),
		"httpPort", appConfig.Node.ListenHTTPPort(),
		"beans", containerStats.Beans,
		"services", containerStats.Services,
		"actorHandlers", containerStats.ActorHandlers,
		"grpcServices", containerStats.GRPCServices,
		"httpControllers", containerStats.HTTPControllers,
		"startupCostMs", startupCostMs,
	)

	fmt.Println(formatStartupInfo(input))
}

/*
功能: formatStartupInfo 格式化单进程启动摘要看板文本
*/
func formatStartupInfo(input StartupSummaryInput) string {
	appConfig := input.AppConfig
	nodeKind := input.NodeKind
	processName := resolveProcessName(appConfig, nodeKind)

	rpcListenPort := appConfig.Node.ListenRPCPort()
	rpcLine := "- (port=0)"
	if rpcListenPort > 0 {
		exposedRPCPort := rpcListenPort + appConfig.Node.PortOffset
		rpcLine = fmt.Sprintf("%s:%d (listenPort=%d, exposedPort=%d, offset=%d)",
			appConfig.Node.PrivateIP, rpcListenPort, rpcListenPort, exposedRPCPort, appConfig.Node.PortOffset)
	}

	wsListenPort := appConfig.Node.ListenWSPort()
	wsLine := "- (port=0)"
	if wsListenPort > 0 {
		wsLine = fmt.Sprintf("%s (listenPort=%d, exposedPort=%d, offset=%d)",
			appConfig.Node.PublicWSURL(), wsListenPort, appConfig.Node.PublicWSPort(), appConfig.Node.PortOffset)
	}

	httpListenPort := appConfig.Node.ListenHTTPPort()
	httpLine := "- (port=0)"
	if httpListenPort > 0 {
		httpLine = fmt.Sprintf("http://%s:%d (listenPort=%d, exposedPort=%d, offset=%d)",
			appConfig.Node.PublicIP, appConfig.Node.PublicHTTPPort(), httpListenPort, appConfig.Node.PublicHTTPPort(), appConfig.Node.PortOffset)
	}

	discoveryKinds := []etcd.NodeKind{etcd.NodeKindGame, etcd.NodeKindRoom, etcd.NodeKindCenter}
	discoveryLines := make([]string, 0, len(discoveryKinds))
	for _, watchKind := range discoveryKinds {
		healthyNodes := input.DiscoveredNodes[watchKind]
		if len(healthyNodes) == 0 {
			discoveryLines = append(discoveryLines, fmt.Sprintf("  %-13s : [0] (等待其他节点上线...)", "cluster."+string(watchKind)))
			continue
		}
		nodeEntries := make([]string, 0, len(healthyNodes))
		for _, nodeInfo := range healthyNodes {
			nodeEntries = append(nodeEntries, fmt.Sprintf("%s(%s:%d)", nodeInfo.ProcessName, nodeInfo.PrivateIP, nodeInfo.PrivateRPCPort))
		}
		discoveryLines = append(discoveryLines, fmt.Sprintf("  %-13s : [%d] %s", "cluster."+string(watchKind), len(healthyNodes), strings.Join(nodeEntries, ", ")))
	}

	costMs := input.StartupCostMs
	if costMs < 0 {
		costMs = 0
	}

	var builder strings.Builder
	builder.WriteString(fmt.Sprintf("==================== 节点启动完成 (%s) ====================\n", processName))
	builder.WriteString(fmt.Sprintf("  process       : %s (kind=%s, nodeId=%d, pid=%d)\n",
		processName, nodeKind, appConfig.Node.ID, input.ProcessID))
	builder.WriteString(fmt.Sprintf("  privateRpc    : %s\n", rpcLine))
	builder.WriteString(fmt.Sprintf("  publicWs      : %s\n", wsLine))
	builder.WriteString(fmt.Sprintf("  publicHttp    : %s\n", httpLine))
	builder.WriteString(fmt.Sprintf("  infra         : etcd=%s | mongo=%s (prefix=%s)\n",
		strings.Join(appConfig.Etcd.Endpoints, ","), appConfig.Mongo.URI, appConfig.Mongo.DatabasePrefix))
	builder.WriteString(fmt.Sprintf("  diSummary     : beans=%d, services=%d, actorHandlers=%d, grpcServices=%d, httpControllers=%d\n",
		input.ContainerStats.Beans,
		input.ContainerStats.Services,
		input.ContainerStats.ActorHandlers,
		input.ContainerStats.GRPCServices,
		input.ContainerStats.HTTPControllers,
	))
	for _, line := range discoveryLines {
		builder.WriteString(line + "\n")
	}
	builder.WriteString(fmt.Sprintf("  startupCost   : %d ms\n", costMs))
	builder.WriteString("==================================================================")
	return builder.String()
}

/*
功能: resolveProcessName 根据节点角色与槽位 ID 拼装可读进程名
*/
func resolveProcessName(appConfig *config.AppConfig, nodeKind etcd.NodeKind) string {
	return fmt.Sprintf("%s%d", nodeKind, appConfig.Node.ID)
}
