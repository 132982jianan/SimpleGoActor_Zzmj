package portal

import (
	"simplegoactor/server/common/di"
	"simplegoactor/server/portal/modules/auth"
	authcontroller "simplegoactor/server/portal/modules/auth/controller"
	authmanager "simplegoactor/server/portal/modules/auth/manager"
	"simplegoactor/server/portal/modules/bulletin"
	bulletincontroller "simplegoactor/server/portal/modules/bulletin/controller"
	bulletinmanager "simplegoactor/server/portal/modules/bulletin/manager"
	"simplegoactor/server/portal/modules/gateway"
	"simplegoactor/server/portal/modules/health"
	healthcontroller "simplegoactor/server/portal/modules/health/controller"
	healthmanager "simplegoactor/server/portal/modules/health/manager"
)

/*
功能: Init 统一注册极简 Portal 入口服全部单例到 DI 容器（仅提供健康探针、登录分配 Game WS 与公开公告）
*/
func Init(container *di.Container) {
	container.Provide(
		////////// 健康探针领域（3）//////////
		&healthmanager.HealthManager{},       //聚合集群 Game/Room/Center 节点健康状态与逻辑时间
		&health.HealthService{},              //Portal 健康检查领域对外唯一服务入口
		&healthcontroller.HealthController{}, //提供 /health 健康探针声明式 HTTP 路由

		////////// 统一鉴权与 Game WS 路由分配领域（3）//////////
		&authmanager.AuthManager{},       //执行 LoginType+LoginName 鉴权、签发登录票据与分配低负载 Game WS
		&auth.AuthService{},              //Portal 登录认证领域对外唯一服务入口
		&authcontroller.AuthController{}, //提供 POST /api/login 声明式 HTTP 路由

		////////// 公开公告查询领域（3）//////////
		&bulletinmanager.BulletinManager{},       //读取全局当前生效中的跑马灯、房卡提示与登录公告列表
		&bulletin.BulletinService{},              //Portal 公告查询领域对外唯一服务入口
		&bulletincontroller.BulletinController{}, //提供 GET /api/bulletins 声明式 HTTP 路由

		////////// Portal 极简 HTTP 网关（1）//////////
		&gateway.GatewayService{}, //托管 Portal HTTP 服务监听、路由挂载与优雅停服
	)
}
