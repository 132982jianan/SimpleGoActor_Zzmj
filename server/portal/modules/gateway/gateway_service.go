package gateway

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"time"

	"simplegoactor/server/common/config"
	"simplegoactor/server/common/di"
	authcontroller "simplegoactor/server/portal/modules/auth/controller"
	bulletincontroller "simplegoactor/server/portal/modules/bulletin/controller"
	healthcontroller "simplegoactor/server/portal/modules/health/controller"
)

/*
Portal 极简 HTTP 网关服务（仅暴露健康探针、登录分配 Game WS 与公开公告 3 类接口）
*/
type GatewayService struct {
	appConfig          *config.AppConfig                      `inject:""` //读取 Portal HTTP 监听端口配置
	healthController   *healthcontroller.HealthController     `inject:""` //注册健康探针 /health 路由
	authController     *authcontroller.AuthController         `inject:""` //注册统一登录与 WS 路由分配 /api/login 路由
	bulletinController *bulletincontroller.BulletinController `inject:""` //注册公开公告查询 /api/bulletins 路由

	httpServer *http.Server //Go 标准库 HTTP 监听服务器实例
}

/*
功能: Name 返回服务名称
*/
func (gatewayService *GatewayService) Name() string {
	return "PortalGatewayService"
}

/*
功能: Order 返回网关层启动优先级（最后启动、最先停止）
*/
func (gatewayService *GatewayService) Order() int {
	return di.OrderGateway
}

/*
功能: Init 初始化极简 Portal HTTP 路由与监听实例
*/
func (gatewayService *GatewayService) Init() error {
	serveMux := http.NewServeMux()
	gatewayService.healthController.RegisterRoutes(serveMux)
	gatewayService.authController.RegisterRoutes(serveMux)
	gatewayService.bulletinController.RegisterRoutes(serveMux)

	gatewayService.httpServer = &http.Server{
		Addr:              fmt.Sprintf("0.0.0.0:%d", gatewayService.appConfig.Node.ListenHTTPPort()),
		Handler:           serveMux,
		ReadHeaderTimeout: 10 * time.Second,
	}
	return nil
}

/*
功能: Start 启动 Portal HTTP 监听
*/
func (gatewayService *GatewayService) Start() error {
	slog.Info("portal http server listening", "addr", gatewayService.httpServer.Addr)
	go func() {
		if err := gatewayService.httpServer.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			slog.Error("portal http server exited unexpectedly", "error", err)
		}
	}()
	return nil
}

/*
功能: Stop 优雅关闭 Portal HTTP 服务
*/
func (gatewayService *GatewayService) Stop() error {
	if gatewayService.httpServer == nil {
		return nil
	}
	shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	return gatewayService.httpServer.Shutdown(shutdownCtx)
}
