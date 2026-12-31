# SimpleGoActor · 郑州麻将（带混儿 / 136 张 / 金币场与自定场）

<p align="center">
  <strong>基于 Go 1.27.5 无锁 MPSC 组合式 Actor 框架 &amp; Vue 3 + TypeScript + Pinia 构建的分布式郑州麻将全栈项目</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Go-1.27.5-00ADD8?logo=go&logoColor=white" alt="Go 1.27.5" />
  <img src="https://img.shields.io/badge/Vue-3%20%2B%20Vite%20%2B%20TS-4FC08D?logo=vuedotjs&logoColor=white" alt="Vue 3" />
  <img src="https://img.shields.io/badge/RPC-gRPC%20%2B%20Protobuf-244C5A?logo=grpc&logoColor=white" alt="gRPC" />
  <img src="https://img.shields.io/badge/Discovery-etcd%20v3.5-419EDA?logo=etcd&logoColor=white" alt="etcd" />
  <img src="https://img.shields.io/badge/Database-MongoDB%205.0%20(Zero%20Redis)-47A248?logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Config-Luban%204.11-F59E0B" alt="Luban 4.11" />
  <img src="https://img.shields.io/badge/Deploy-9--Container%20Docker%20Compose-2496ED?logo=docker&logoColor=white" alt="Docker Compose" />
</p>

`SimpleGoActor_Zzmj` 是面向**分布式棋牌/麻将服务端工程实践**的完整全栈项目：基于经典郑州麻将（136 张风箭牌、两步掷骰翻混儿、带混儿仅自摸、4 混必胡、7 级金币场/自定场、大洋商城、全服喇叭与每日破产救济）进行 1:1 规则重构，服务端全面采用 **Go 1.27.5 无锁 MPSC 邮箱组合式 Actor 模型 + 5 类微服务节点（Portal / Game / Room / Center / Insight）+ 显式 Protobuf/gRPC + RSA/AES 加密 WebSocket + etcd 服务发现与 Nacos 风格热更配置中心 + 二层逻辑分库 MongoDB（零 Redis）+ Luban 4.11.0 数值管线**；客户端采用 **Vue 3 + TypeScript + Pinia** 16:9 响应式牌桌，完整迁移原版郑州麻将二七塔背景、89 个男女声与方言音效、25 个经典表情与 6 页规则图，通过 **9 容器 Docker Compose** 一键拉起开箱即玩。

> [!IMPORTANT]
> ### 🔥 欢迎加入技术交流 QQ 群
>
> [![点击一键加入 QQ 交流群](https://img.shields.io/badge/%E7%82%B9%E5%87%BB%E4%B8%80%E9%94%AE%E5%8A%A0%E5%85%A5%20QQ%20%E4%BA%A4%E6%B5%81%E7%BE%A4-1134247984-FF5722?style=for-the-badge&logo=qq&logoColor=white&labelColor=12B7F5)](https://qm.qq.com/q/JaZyZ28ywW)
> &nbsp;
> ![作者 QQ](https://img.shields.io/badge/%E4%BD%9C%E8%80%85%20QQ-1072772483-24292F?style=for-the-badge&logo=qq&logoColor=white&labelColor=EB1923)
>
> - **官方 QQ 交流群**：**[👉 点击这里一键加入「SimpleKtActor分布式游戏服务器」（群号：`1134247984`）](https://qm.qq.com/q/JaZyZ28ywW)**
> - **作者 QQ**：**`1072772483`**（欢迎交流游戏服务端架构、Actor 模型设计与本地部署问题）

---

## 系统架构与节点拓扑

```mermaid
flowchart LR
    Client["Vue 3 郑州麻将客户端 (:5190)"] -->|1. HTTP POST /api/login| Portal["portal (:30000)"]
    Client -->|2. 加密 WS RSA+AES| Game1["game1 (:30100)"]
    Client -->|2. 加密 WS RSA+AES| Game2["game2 (:30101)"]

    Game1 -->|同步 gRPC 场次配桌/自定房/喇叭/在线路由| Center["center (:31300)"]
    Game2 -->|同步 gRPC 场次配桌/自定房/喇叭/在线路由| Center
    Game1 -->|同步 gRPC 入座/掷骰/打牌/托管| Room1["room1 (:31400)"]
    Game2 -->|同步 gRPC 入座/掷骰/打牌/托管| Room1
    Game1 -->|同步 gRPC 入座/掷骰/打牌/托管| Room2["room2 (:31401)"]
    Game2 -->|同步 gRPC 入座/掷骰/打牌/托管| Room2

    Room1 -.->|异步 PostGame 推牌桌帧/结算入账| Game1
    Room1 -.->|异步 PostGame 推牌桌帧/结算入账| Game2
    Room2 -.->|异步 PostGame 推牌桌帧/结算入账| Game1
    Room2 -.->|异步 PostGame 推牌桌帧/结算入账| Game2

    Admin["Insight 运维后台 (:30500)"] -->|JWT + gRPC 充扣/强解/场次监控| Center
    Admin -->|铜钱/大洋/喇叭实时推送| Game1
    Admin -->|强解房间/查看牌桌| Room1

    Center --- DB[("MongoDB 二层分库<br/>simplegoactor_mj<br/>simplegoactor_insight")]
    Game1 --- DB
    Room1 --- DB
    Admin --- Etcd[("etcd v3.5<br/>服务发现 & 配置中心")]
```

### 9 容器集群端口与职责一览

默认宿主机端口采用 `+10000` 偏移（`RPC_CONFIG_PORT_OFFSET=10000`）：

| 容器服务 | 启动参数 | 宿主机对外端口 | 宿主机 RPC 端口 | 授权 MongoDB 分库 | 核心职责与承载 Actor |
| --- | --- | :---: | :---: | --- | --- |
| `portal` | `--kind=portal --id=1` | HTTP `30000` | `31000` | `insight` | 极简登录与公告入口：`/health`、`POST /api/login`（账号直接登录签发短期 HMAC 票据并按负载分配 Game WS 地址）、`GET /api/bulletins` |
| `game1` ~ `game2` | `--kind=game --id=1..2` | WS `30100`~`30101` | `31200`~`31201` | `mj` + `insight` | 水平可扩展接入与大厅服：`SessionActor`（RSA+AES 加密长连接）、`AccountActor`（鉴权/创角/跨 Game 顶号互踢）、`PlayerActor`（铜钱/大洋/喇叭单写者账本、大洋商城、每日破产救济、资金流水 `db_money_log`、战绩与断线重连代理） |
| `room1` ~ `room2` | `--kind=room --id=1..2` | — | `31400`~`31401` | `mj` | 独立麻将房间服：每间 6 位房号独占 1 个无锁 `RoomActor`，承载郑州麻将完整状态机（两步掷骰/翻混发牌/碰杠自摸/15s 超时托管/4% 抽水结算/局后清理/136 张录像归档）；向玩家推帧与金币入账统一走非阻塞异步 `rpc.PostGame` 严防死锁 |
| `center` | `--kind=center --id=1` | — | `31300` | `mj` | 全局协调服：`AreaHallActor`（1~6 号金币场 5 秒自动 4 真人配桌、7 号自定场房间分页目录与密码校验、全局唯一 6 位房号分配与低负载 Room 调度）、`OnlineRouteActor`（全服在线路由、跨 Game 顶号仲裁与全服世界喇叭广播）、分布式逻辑时钟 |
| `insight` | `--kind=insight --id=1` | HTTP `30500` | `31500` | `insight` + `mj` | 运维后台 SPA：玩家查档与铜钱/大洋/喇叭实时充扣、资金流水审计（`db_money_log`）、7 场次在线与活跃房间监控/一键强解、历史战绩查询、公告/封禁/白名单、Nacos 风格配置中心、Etcd 浏览、节点与 Actor 监控 |
| `etcd` | v3.5.17 | `42379` | — | — | 服务发现、健康租约与动态配置中心（支持 `log/debug/deploy.yml` Watch 秒级热更） |
| `mongodb` | 5.0.14 | `47017` | — | 二层分库 | `simplegoactor_mj`（业务库：`db_account / db_player / db_room / db_game_record / db_money_log / db_id_seq / db_global_clock`）+ `simplegoactor_insight`（运维库），零 Redis |

---

## 核心玩法与工程亮点

- **1:1 还原郑州麻将核心规则**：
  - **136 张全副牌与三段牌墙**：筒(1~9)、条(1~9)、万(1~9) + 风箭牌（严格按原版**东→西→南→北→中→发→白**顺延循环）；发牌切分为普通牌墙 122 张 + 杠尾牌 12 张 + 翻混尾牌 2 张。
  - **两步掷骰子与翻混儿（赖子）**：庄家掷第一次双骰定二次掷骰方位 `(banker + d1 + d2 - 1) % 4`，该方位玩家掷第二次双骰后翻出尾牌并按顺延确定本局「混儿」牌；混儿在手牌中金边高亮并带「混」徽标，打出混儿前弹出防误触二次确认。
  - **纯正郑州胡牌与行牌规则**：支持万能混儿凑 `3n+2`、**4 混必胡**、**仅支持自摸胡**（不点炮、无七对、无下跑）；混儿不可用于碰牌或点杠；支持碰、暗杠、明杠（点杠）、补杠（加杠）与多杠选牌。
  - **金币结算、4% 抽水与局后清理**：赢家胡牌 `+3×B`（其余三家 `-1×B`）、暗杠 `+3×B`（其余三家 `-1×B`）、明/补杠 `+1×B`（被杠/原碰家 `-1×B`）；仅对单局净盈利玩家收取 `floor(rawDelta × 4%)` 系统服务费并写入 `db_money_log` 流水；荒庄 0 变动；每局结束后自动踢出铜钱不足 `5×B` 或已离线玩家。
  - **15 秒超时自动托管 & 任意阶段断线重连**：出牌或碰/杠/胡响应超时 15 秒自动进入托管，也可随时手动开启/取消托管；局中断线自动托管，重连立即通过 `RoomGameSyncPush` 完整恢复当前阶段与盘面。
- **7 级金币场与自定场双模式**：
  - **1~6 号自动配桌场**：试手场（200）、热身场（20,000）、新手场（50,000）、贫民场（100,000）、专业场（200,000）、土豪场（500,000），准入需 `≥ 5×底分`，Center 每 5 秒自动撮合 4 位真人开桌（无假人机器人）。
  - **7 号自定场**：分页浏览开放房间（每页 6 间），自由选择底分（200~500,000）与可选房间密码，手动准备/取消准备/离开房间。
- **大洋商城、每日破产救济与全服世界喇叭**：
  - 首次创角赠送 `10,000` 铜钱、`10` 大洋与 `3` 个喇叭；内置本地大洋商城（5 档商品，支持大洋兑换铜钱并附赠喇叭）。
  - 铜钱低于 `800` 时每日自动发放最多 `2` 次破产救济金（每次 `+2,000` 铜钱，`DailyReliefPush` 弹窗提示）。
  - 消耗 1 个喇叭可在全服广播走马灯消息；房内支持自由聊天、9 条河南方言快捷语、25 张经典表情包与 Web 语音消息。
- **136 张牌战绩录像回放 & 无锁并发运维闭环**：
  - 每局自动归档至 `db_game_record`，客户端战绩页支持按小局逐手播放、暂停、步进与倍速回放。
  - 业务层零 `sync.Mutex`、零分布式锁，全协议 `camelCase` 字段与独立 `Ask`/`Answer` 消息对；内置 `Insight` 运维后台实时管理玩家资产、资金流水、7 场次人数与在线房间。

---

## 快速启动（纯 Docker，宿主机无需安装 Go）

### 1. 一键编译、单测并启动 9 容器集群

```bat
deploy\start.bat
```

启动完成后可访问：
- **Portal 健康检查**：`http://127.0.0.1:30000/health`
- **Insight 运维后台**：`http://127.0.0.1:30500`（默认超级管理员账号 `admin` / 密码 `admin123`）

> 如需同时强制重新构建 Insight 运维前端，可传入：`deploy\start.bat --rebuild-admin`

### 2. 启动 Vue 3 郑州麻将客户端

```bat
cd client
npm install
npm run dev
```

浏览器打开 `http://127.0.0.1:5190`：
1. 输入任意账号名（如 `jn1`、`jn2`、`jn3`、`jn4`）点击 **账号登录**；
2. 首次登录进入创角页输入或随机生成昵称，自动获赠 `10,000` 铜钱、`10` 大洋与 `3` 个喇叭；
3. 开启 4 个浏览器标签页分别登录 4 个账号，点击进入同一金币场（如 **试手场 200**，5 秒自动配桌）或在 **自定场** 创建/加入同一房间，即可完整体验两步掷骰、翻混儿、碰杠自摸、15s 托管、结算抽水与录像回放！

### 3. 优雅停止全部容器

```bat
deploy\stop.bat
```

---

## 协议与策划表导出

- **导出 Go 与 Vue 前端 Protobuf 协议**：
  ```bat
  protobuf\导出协议.bat
  ```
- **导出 Luban 4.11.0 郑州麻将数值表**（`GlobalConfig`、`AreaHallConfig`、`MallConfig`、`QuickChatConfig`、`RandomNameConfig`）：
  ```bat
  excel\导出配置.bat
  ```

---

## 目录结构

```text
SimpleGoActor_Zzmj/
├── protobuf/           # 客户端与跨节点 RPC Protobuf 协议定义与一键导出脚本
├── excel/              # Luban 4.11.0 郑州麻将策划数值表与一键导出脚本
├── server/             # Go 1.27.5 单模块多包服务端（portal / game / room / center / insight）
│   ├── common/         # Actor 框架、DI、配置中心、MongoDB 强类型查询、etcd、gRPC、加密、Luban
│   ├── portal/         # 极简登录与公告 HTTP 入口服
│   ├── game/           # 接入与大厅服（SessionActor / AccountActor / PlayerActor / 商城 / 救济金）
│   ├── room/           # 独立麻将房间服（RoomActor + 136张郑州麻将带混核心引擎 + 录像归档）
│   ├── center/         # 7 级场次配桌、自定房分页目录、全服喇叭与在线路由协调服
│   ├── insight/        # 运维管理后台 Go 服务（含三币种充扣、资金流水与场次监控）
│   └── insight_admin/  # 运维管理后台 Vue 3 + Element Plus SPA
├── client/             # Vue 3 + TypeScript + Pinia 16:9 郑州麻将客户端（含二七塔素材、图集与音频）
├── deploy/             # 9 容器 Docker Compose 编排与一键启停脚本
└── newbiz/             # 郑州麻将重构架构与协议设计文档
```
