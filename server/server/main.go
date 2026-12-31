package main

import (
	"flag"
	"fmt"
	"log/slog"
	"os"
	"os/signal"
	"syscall"
	"time"
	_ "time/tzdata"

	"simplegoactor/server/center"
	"simplegoactor/server/common"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/etcd"
	"simplegoactor/server/game"
	"simplegoactor/server/insight"
	"simplegoactor/server/portal"
	"simplegoactor/server/room"
)

/*
功能: main 幼麟四川麻将服务端进程主入口，解析启动参数并按 5 类节点角色装配启动 DI 容器与生命周期
*/
func main() {
	startupStart := time.Now()

	// 1. 解析命令行启动参数（节点角色、实例槽位编号与本地引导配置文件路径）
	var (
		nodeKindFlag   string
		nodeIDFlag     int
		serverIDFlag   int
		serverModeFlag string
		bootstrapPath  string
		legacyCfgPath  string
	)
	flag.StringVar(&nodeKindFlag, "kind", "", "node kind: portal | game | room | center | insight")
	flag.IntVar(&nodeIDFlag, "id", 0, "positive integer node id (port increment index)")
	flag.IntVar(&serverIDFlag, "server-id", 1, "logical server id (unified single server = 1)")
	flag.StringVar(&serverModeFlag, "server-mode", "normal", "runtime mode")
	flag.StringVar(&bootstrapPath, "bootstrap", "config/bootstrap.yaml", "path to local bootstrap YAML file")
	flag.StringVar(&legacyCfgPath, "config", "", "deprecated alias of --bootstrap")
	flag.Parse()

	effectiveBootstrapPath := bootstrapPath
	if legacyCfgPath != "" {
		effectiveBootstrapPath = legacyCfgPath
	}

	// 2. 纯本地加载 bootstrap.yaml 并应用本机身份与环境变量/命令行参数覆盖
	appConfig, err := config.LoadBootstrap(effectiveBootstrapPath, nodeKindFlag, int32(nodeIDFlag), int32(serverIDFlag), serverModeFlag)
	if err != nil {
		fmt.Fprintf(os.Stderr, "load bootstrap config failed: %v\n", err)
		os.Exit(1)
	}

	// 3. 按当前节点角色装配公共基础组件与对应业务领域 DI 容器
	container, nodeKind, err := buildNodeContainer(appConfig)
	if err != nil {
		fmt.Fprintf(os.Stderr, "register node beans failed: %v\n", err)
		os.Exit(1)
	}

	// 4. 按 Lifecycle 优先级顺序初始化并启动全部服务组件（失败则逆序回滚停服）
	if err := container.Start(); err != nil {
		slog.Error("node startup failed", "error", err)
		container.Stop()
		os.Exit(1)
	}
	logNodeStarted(appConfig, nodeKind, container, startupStart)

	// 5. 阻塞监听系统退出信号（SIGINT/SIGTERM）并触发逆序优雅停服刷盘
	signalCh := make(chan os.Signal, 1)
	signal.Notify(signalCh, syscall.SIGINT, syscall.SIGTERM)
	receivedSignal := <-signalCh
	slog.Info("received shutdown signal, stopping gracefully...", "signal", receivedSignal.String())
	container.Stop()
	slog.Info("gameserver node stopped cleanly")
}

/*
功能: buildNodeContainer 按节点类型注册公共基础设施与对应业务领域模块至 DI 容器
*/
func buildNodeContainer(appConfig *config.AppConfig) (*di.Container, etcd.NodeKind, error) {
	// 1. 创建 DI 容器并注册公共基础设施组件
	container := di.NewContainer()
	nodeKind, err := common.Init(container, appConfig)
	if err != nil {
		return nil, "", err
	}

	// 2. 按五类麻将节点角色分发注册各自独占的业务领域模块
	switch nodeKind {
	case etcd.NodeKindPortal:
		portal.Init(container)
	case etcd.NodeKindGame:
		game.Init(container)
	case etcd.NodeKindRoom:
		room.Init(container)
	case etcd.NodeKindCenter:
		center.Init(container)
	case etcd.NodeKindInsight:
		insight.Init(container)
	default:
		return nil, "", fmt.Errorf("unsupported node kind: %s", nodeKind)
	}

	return container, nodeKind, nil
}
