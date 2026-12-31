# SimpleGoActor 幼麟四川麻将分布式游戏项目架构与开发规范（AGENTS.md）

本文档记录 `SimpleGoActor_Ylmj`（幼麟四川麻将：血战到底 / 血流成河）的完整架构规范、5 类微服务节点拓扑、组合式 Go Actor 并发模型、二层逻辑分库、通信协议、目录规范与纯 Docker 编译部署方案。**所有后续编码与迭代必须严格遵循本规范。**

---

## 1. 项目总览与技术选型

| 维度 | 选型与约定 |
| --- | --- |
| 服务端语言与运行时 | **Go 1.27.5**（静态编译 `CGO_ENABLED=0 GOOS=linux GOARCH=amd64`，内嵌 `_ "time/tzdata"`） |
| 服务端模块组织 | `server/go.mod` 单模块多包聚合，编译为单一可执行文件 `gameserver`，按 `--kind / --id` 启动 5 类节点（`portal / game / room / center / insight`） |
| 并发与 Actor 模型 | **组合式 Go Actor 框架**：`Actor[ID, State]` + `ActorGroup` + `ActorManager`，单 goroutine 串行消费 **无锁 MPSC 无界队列 + 1 缓冲 `chan struct{}` 唤醒信号**，业务层**严禁使用分布式锁与 `sync.Mutex` 维护共享可变状态** |
| 依赖注入与生命周期 | 轻量级结构体字段自动注入容器 `common/di`（小写私有字段 `` `inject:""` `` + 接口自动匹配 + 零 `init()` 注册）+ 各子模块 `*_start.go` 集中注册 + `Lifecycle` 顺序启动/逆序优雅停服 |
| 跨进程通信 | 显式 Protobuf + gRPC（`google.golang.org/grpc` + `google.golang.org/protobuf`），经 `rpc` 门面提供同步 `CallGame / CallRoom / CallCenter` 与 64 分片保序异步 `PostGame / PostRoom / PostCenter` |
| 客户端长连接网关 | `github.com/gorilla/websocket`（`/ws`），`varint32` 长度分帧 + 首帧 `RSA/ECB/PKCS1Padding` 密钥交换 + `AES-128/ECB/PKCS5Padding` 全帧加密 + `ClientMsg` Protobuf（全协议采用 `camelCase` 字段名） |
| 入口服 Portal | Go 标准库 `net/http`（极简设计：仅 `/health`、`POST /api/login`（账号输入登录 `LoginDebug` + 微信 OAuth `LoginWx`，无游客登录）与 `GET /api/bulletins`） |
| 服务注册与发现 | **etcd v3.5.17** + `go.etcd.io/etcd/client/v3`（基于 Lease/KeepAlive 临时注册与 Prefix Watch 订阅） |
| 数据库（零 Redis） | **MongoDB 5.0.14** + `go.mongodb.org/mongo-driver/v2/mongo`，严格二层逻辑分库：`simplegoactor_mj`（业务库：`db_account / db_player / db_room / db_game_record / db_id_seq / db_global_clock`）与 `simplegoactor_insight`（运维库） |
| 策划数值与配置中心 | 本地极简引导 `server/config/bootstrap.yaml` + 基于 etcd 的 Nacos 风格配置中心（独立 `mongo/net/insight/log/debug/deploy.yml`，三层回退与 `*_default.yml` 自动上报，`log/debug/deploy` 支持 Watch 无锁热更新与 `slog.LevelVar` 秒级切日志）；游戏内 5 张麻将配置表由 **Luban 4.11.0** 统一导出 Go（`server/common/xls`）、JSON 与前端 TS（`client/src/config/gen`） |
| 前端客户端 | **Vue 3 + Vite + TypeScript + Pinia + protobufjs + node-forge**，16:9 响应式牌桌（`1280×720`），复用原版麻将纹理图集（`tileAtlas.json` + 5 张牌面 PNG）与 62 个音效语音，独立运行于 `http://127.0.0.1:5190` |
| 编译、测试与部署 | **纯 Docker 编译与运行**（宿主机无需安装 Go）：华为云 SWR 镜像 + `GOTOOLCHAIN=auto` 自动启用 **Go 1.27.5** 容器执行 `go vet` / `go test` / 交叉编译，产物挂载至 `alpine:3.20` 容器，`deploy/start.bat` / `stop.bat` 一键管理 **9 容器集群** |

---

## 2. 五类节点拓扑、9 容器端口规划与二层分库

默认宿主机端口采用 `+10000` 偏移（`RPC_CONFIG_PORT_OFFSET=10000`），容器名以 `simplegoactor-*` 命名：

| 容器服务 | 启动参数 | 宿主机对外端口 | 宿主机 RPC 端口 | 授权 MongoDB 分库 | 核心职责与承载 Actor |
| --- | --- | :---: | :---: | --- | --- |
| `portal` | `--kind=portal --id=1` | HTTP `30000` | `31000` | `insight`（公告/封禁/白名单） | `/health`、`POST /api/login`（签发短期 HMAC 票据并按负载返回 `game` WS 地址）、`GET /api/bulletins` |
| `insight` | `--kind=insight --id=1` | HTTP `30500` | `31500` | `insight` + `mj` | 运维后台 `/api/admin/*`（JWT+Session 双重鉴权与审计）、玩家查档与房卡/金币充扣、活跃房间监控与一键强解、历史战绩查询、公告/封禁/白名单、Nacos 风格配置中心、Etcd 浏览、时钟与节点/Actor 监控，直挂 `insight_admin` SPA |
| `game1` ~ `game2` | `--kind=game --id=1..2` | WS `30100`~`30101` | `31200`~`31201` | `mj` + `insight`（只读封禁） | 水平可扩展接入与大厅服：`SessionActor`、`AccountActor`、`PlayerActor`；单长连接直连，断线重连自动恢复活跃房间 |
| `room1` ~ `room2` | `--kind=room --id=1..2` | — | `31400`~`31401` | `mj`（`db_room / db_game_record`） | 独立麻将房间服：每间 6 位房号独占 1 个 `RoomActor`，承载 `xzdd`/`xlch` 完整状态机、换三张、定缺、碰杠胡、刮风下雨、查大叫、投票解散、聊天语音、AI 调试机器人与录像归档 |
| `center` | `--kind=center --id=1` | — | `31300` | `mj`（`db_room / db_global_clock`） | `RoomDirectoryActor`（全局唯一 6 位房号分配与低负载 `room` 调度）、`OnlineRouteActor`（全局在线路由与跨 Game 顶号仲裁）、逻辑时钟广播 |
| `etcd` | v3.5.17 | `42379` | — | — | 服务发现、健康租约与配置中心 |
| `mongodb` | 5.0.14 | `47017` | — | 二层逻辑分库 | 持久化存储（零 Redis） |

---

## 3. Actor 并发模型与防死锁红线

1. **串行无锁保证**：每个 Actor 由单一 goroutine 串行消费无锁 MPSC 邮箱，状态独占、零互斥锁、零分布式锁。业务层 Service/Manager 严禁使用 `sync.Mutex` / `sync.RWMutex` 维护共享运行期可变状态。
2. **跨节点严格单向 DAG**：
   - 允许同步 RPC：`Game(PlayerActor) -> Center(RoomDirectoryActor / OnlineRouteActor)`、`Game(PlayerActor) -> Room(RoomActor)`。
   - **严禁 `RoomActor` 同步反向 `CallGame`**：`RoomActor` 向玩家推送牌桌帧、聊天语音、退房/结房回调必须统一走非阻塞异步 `rpc.PostGame(...)` 或 `rpc.PostCenter(...)`，彻底杜绝跨进程环路死锁。
3. **编码、拆分、命名与注释规范**：
   - 源码、YAML、Markdown 使用 UTF-8（无 BOM）+ LF；Windows `.bat` 脚本使用 UTF-8（无 BOM）+ CRLF 且仅使用 `%~dp0` 相对路径。
   - 禁止在业务包中使用 `init()` 做隐式注册；所有 DI Bean 统一在 `*_start.go` 中显式注册，且所有奇数客户端请求 `MsgId` 必须在 `game_start.go` 的 `network.BindHandlers` 中全量绑定（由 `TestAllNodeKindsDIWiring` 强制验收）。
   - **包与职责拆分**：尽量 1 个 `type ... struct` 独立 1 个 `.go` 文件；每个业务模块的 `actor/` 目录严格仅保留 3 个核心文件（`*_actor.go`、`*_actor_id.go`、`*_actor_state.go`），其余数据模型一律放至模块 `model/` 包；每个客户端协议 Handler 独立 1 个 `msg_*_handler.go` 文件；无状态麻将算法独立至 `util/` 包。
   - **协议职责单一与 `camelCase` 规范**：所有 `.proto` 字段名统一小驼峰（`playerId`、`roomId`、`seatIndex`），独立 `Push` 与 `Resp` 之间留空行且字段与 `//` 注释严格列对齐；严禁在 Actor 内部协议中使用 `OpType`/`CmdType` 聚合多操作大 `switch`，每个操作必须对应独立一对 `<Action>Ask` / `<Action>Answer`。
   - **三级注释与步骤注释风格**：类/结构体/接口使用 `/*\n描述\n*/`；方法与函数使用 `/*\n功能: MethodName 描述\n*/`；结构体成员、依赖注入字段与 `const` 常量均使用行尾 `//描述`；复杂流程按 `// 1. ...`、`// 2. ...` 分步注释。
