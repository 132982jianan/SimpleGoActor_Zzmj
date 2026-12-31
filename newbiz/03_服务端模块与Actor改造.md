# 03. 服务端模块与 Actor 改造设计

> 严格遵循 `AGENTS.md` 工程与并发规范：
> - 业务层严禁使用 `sync.Mutex` / `sync.RWMutex` 维护共享可变状态，严禁分布式锁；
> - 严禁 `init()` 隐式注册，所有 DI Bean 在各节点 `*_start.go` 中集中显式注册并通过 `TestAllNodeKindsDIWiring` 强校验；
> - 每个模块 `actor/` 目录严格仅保留 3 个文件（`*_actor.go`、`*_actor_id.go`、`*_actor_state.go`），其余数据结构放 `model/`，无状态算法放 `util/`，1 个核心结构体独立 1 个 `.go` 文件；
> - 每个客户端奇数 `MsgId` 独立 1 个 `msg_*_handler.go` 文件并在 `game_start.go` 全量绑定。

---

## 1. Center 节点改造（`server/center/`）

`Center` 原有 `roomdir`（6 位房号目录）与 `onlineroute`（在线路由/顶号），改造为承接旧版 `HallManager + AreaHall(1..7)` 的全局无锁协调中心：

### 1.1 新增 `areahall` 模块（替代并升级 `roomdir`）

按 `areaId = 1..7`（或单一全局 `AreaHallActor` 持有 7 个场次状态）管理，推荐采用 **单一 `AreaHallActor`**（原因：跨场次切换 `EnterAreaHall` 时可在一帧串行原语内原子完成「从旧场次/队列退队 + 校验容量 + 入新场次 + 汇总全 7 场在线人数」，零跨 Actor 竞态）：

- `server/center/modules/areahall/`
  - `area_hall_service.go`（DI 入口 + `Lifecycle` 启停 + 注册 5 秒配桌定时 Ticker）
  - `actor/area_hall_actor.go`、`area_hall_actor_id.go`、`area_hall_actor_state.go`
  - `manager/area_hall_match_manager.go`（处理 1~6 档排队入队、退队、每 5 秒 `Tick` 批量配桌：每凑满 4 人按 Room 节点活跃房数选低负载节点，分配全局唯一 6 位房号与 `roomUuid`，同步 `CallRoom(CreateMatchedRoom)` 建房，成功后异步 `PostGame(NotifyMatchRoomAssigned)` 通知 4 位玩家）
  - `manager/custom_room_dir_manager.go`（处理 7 档自定场房间登记、分页查询每页 6 间、房号路由查询、异步更新房间人数/开局状态/新房主、释放房号、以及向自定场内未入房玩家按 `gameNodeId` 分组批量 `PostGame(CUSTOM_ROOM_LIST_PUSH)`）
  - `model/area_hall_entry.go`、`match_queue_member.go`、`custom_room_route_entry.go`
- **区域在线人数广播**：任意玩家进出区域大厅时，向位于大厅主界面（`inLobby == true`）的在线玩家按 `gameNodeId` 聚合异步推送 `AREA_HALL_LIST_PUSH`（对应旧版 2987，增加 1 秒合并防抖防止高频广播风暴）。

### 1.2 扩展 `onlineroute` 模块（全服世界喇叭）

- `server/center/modules/onlineroute/manager/online_route_manager.go`：
  - 保留原有在线登记、跨 Game 顶号互踢、按 `playerId` 寻址；
  - 新增 `HandleBroadcastWorldSpeaker`：收集当前所有活跃 `game` 节点列表，通过 `rpc.PostGame(PushClientMsg{broadcast: true, msgId: WORLD_SPEAKER_PUSH})` 扇出广播至全服在线玩家。

---

## 2. Room 节点改造（`server/room/`）

`Room` 节点保持「每间 6 位房号独占 1 个 `RoomActor`」设计，将现有四川麻将逻辑全量替换为郑州麻将状态机：

### 2.1 目录与文件拆分清单

```text
server/room/modules/mahjong/
├── room_service.go                       # DI 入口、ActorGroup 管理、按房号路由
├── actor/
│   ├── room_actor.go                     # RoomActor 消息分发与单局阶段定时 Ticker 接收
│   ├── room_actor_id.go                  # RoomActorId (roomId)
│   └── room_actor_state.go               # RoomActorState 仅持 *model.RoomModel
├── manager/
│   ├── room_lifecycle_manager.go         # 匹配房批量建房/自定房建房、密码与金币准入、入座/离座/移交房主/断线离线/重连全量同步/管理员强解
│   ├── room_phase_timer_manager.go       # 统一管理 1s开局/8s掷骰/3s骰子展示/3s发牌/15s出牌/15s碰杠/1.5s杠补/2s托管代打定时器（基于版本号防过期回调）
│   ├── room_dice_deal_manager.go         # 两次掷骰子状态推进、122+12+2 切牌、翻牌定混儿、发牌推送与起手天胡/暗杠检测
│   ├── room_play_manager.go              # 出牌、摸牌、杠后补牌、碰、点杠、补杠、暗杠、自摸胡、过牌、超时/手动托管代打
│   ├── room_settlement_manager.go        # 胡分+暗杠/明补杠算分、4% 抽水计算、写 db_game_record、异步 PostGame 结算金币、局后低金币/离线踢出与重置准备
│   ├── room_chat_manager.go              # 牌桌文字/郑州方言快捷语/25表情/语音广播
│   ├── room_proto_manager.go             # RoomSnapshot / RoomGameSyncPush / RoundOverPush 装配
│   └── room_push_manager.go              # 按 seat.gameNodeId 聚合异步 PostGame 推送与 PostCenter 状态上报
├── model/
│   ├── room_model.go                     # 房间总状态（roomId/uuid/areaId/baseMoney/password/ownerId/bankerSeat/seats/round/timerToken）
│   ├── room_seat_model.go                # 座位长态（playerId/nickname/sex/avatar/coins/online/ready/trustee/gameNodeId）
│   ├── round_game_model.go               # 单局运行态（phase/firstMjs/midMjs/lastMjs/dice1/dice2/secondDiceSeat/fanTile/hunTile/turnSeat/lastChuTile/pendingActions/replayRecords）
│   ├── round_seat_model.go               # 单局手牌与牌堆（holds/folds/pengs/gangs）
│   ├── gang_record_model.go              # 杠记录（tile/gangType/fromSeat）
│   ├── peng_record_model.go              # 碰记录（tile/fromSeat）
│   └── pending_action_model.go           # 待响应碰/杠动作（seat/tile/canPeng/canGang）
└── util/
    ├── tile_util.go                      # 136张洗牌与122+12+2切分、0..33合法校验、GetHunTile(东西南北中发白顺位)
    ├── hu_logic_util.go                  # 无状态 CanHuWithHun（4混必胡 + 花色计数数组 DFS，修复 subArr[1] Bug）
    ├── meld_util.go                      # CanPeng / CanDianGang / CanBuGang / FindAnGangs / PickTrusteeDiscard
    ├── settlement_util.go                # ComputeRoundSettlement（胡+杠+4%抽水+负值保底）
    └── mahjong_util_test.go              # 全覆盖单元测试（含原版 Bug 回归用例）
```

### 2.2 定时器防并发与防过期设计

- `RoomActor` **严禁**在外部 goroutine 直接修改 `RoomModel`；
- `room_phase_timer_manager.go` 为每次定时调度分配递增 `timerSeq int64`，通过 `time.AfterFunc` 触发后仅向 `RoomActor` 邮箱投递 `RoomTimerFireAsk{seq, timerKind}`；
- `RoomActor` 消费时比对 `req.seq == room.activeTimerSeq`，不匹配说明该阶段已提前完成（如玩家在 8 秒内主动掷骰或 15 秒内已出牌），直接安全丢弃。

### 2.3 小局金币结算跨节点时序图（严守 DAG + 零丢账）

```mermaid
sequenceDiagram
    participant RA as RoomActor (room节点)
    participant DB as MongoDB (mj库)
    participant PA as PlayerActor (game节点)
    participant C as Vue客户端

    RA->>RA: 计算胡分/杠分 + 4%抽水(taxCoins) + finalDelta
    RA->>DB: 写入 db_game_record (战绩+录像回放)
    RA-->>C: PostGame 推送 ROOM_ROUND_OVER_PUSH (4家结算明细)
    loop 遍历 4 个座位
        RA-->>PA: 异步 PostGame(SettleRoundCoinsAsk: delta, tax, areaId, roomId, history)
        PA->>PA: 串行更新 coins = max(0, coins + delta), 追加 history
        PA->>DB: 落库 db_player + 写入 db_money_log
        PA-->>C: 推送 PLAYER_CURRENCY_PUSH (最新金币)
        alt coins < 800 且 dailyReliefCount < 2
            PA->>PA: 发放救济金 +2000, dailyReliefCount++
            PA->>DB: 落库 db_player + 写入 db_money_log(type=RELIEF)
            PA-->>C: 推送 DAILY_RELIEF_PUSH
        end
    end
    RA->>RA: 检查 4 家缓存余额 < 5x底分 或 离线 → 踢出座位并 PostGame(NotifyRoomEnded)
    RA-->>Center: 异步 PostCenter(UpdateRoomMeta 或 ReleaseRoomRoute)
```

> [!TIP]
> **离线玩家结算兜底**：若玩家中途掉线并已被 `game` 节点回收 `PlayerActor`，`GameRpcImpl#SettleRoundCoins` 发现本地无在线 `PlayerActor` 时，直接在 `PlayerService` 中按需临时加载或执行 MongoDB 原子管道落库 `db_player` 与 `db_money_log`，确保任何情况下都不丢账。

---

## 3. Game 节点改造（`server/game/`）

### 3.1 `PlayerActor`（唯一资产写者与会话状态机）

- 维护字段：`coins`、`beans`、`speakers`、`dailyReliefCount`、`dailyReliefDate`、`activeAreaId`、`inMatchQueue`、`activeRoomId`、`activeRoomNodeId`。
- **关键流程**：
  1. **登录后自动检查救济金**：玩家完成 `PLAYER_LOGIN_REQ` / `CREATE_ROLE_REQ` 后，调用 `CheckAndGrantDailyRelief`（同旧版 `enterMahjong_2500` 末尾的 `everyDaySend`），不足 800 且当日次数 `< 2` 即送 2000 并推送 `DAILY_RELIEF_PUSH`。
  2. **本地商城购买**：`BuyMallGood(itemId, count)` 读取 Luban `MallConfig`，校验 `beans >= totalPrice`，单协程内扣 `beans`、加 `coins` 与 `speakers`，写 `db_money_log(changeType=MALL_BUY)`，推送 `PLAYER_CURRENCY_PUSH`。
  3. **世界喇叭发送**：`SendWorldSpeaker(content)` 校验 `speakers >= 1`、长度 `1..50` 字符与敏感词，扣 1 喇叭、写 `db_money_log(changeType=SPEAKER)`，异步 `PostCenter(BroadcastWorldSpeaker)`。
  4. **WS 断线清理**：
     - 若处于匹配队列（`inMatchQueue == true`）或自定场大厅未入房 → 自动 `PostCenter(LeaveAreaHall)` 移出队列与人数计数；
     - 若处于房间中（`activeRoomId != ""`）→ 异步 `PostRoom(SetPlayerOffline)`（`RoomActor` 内判断：未开局直接踢出并回调清理 `activeRoomId`；已开局置离线并自动开启托管）。

### 3.2 `game` 模块客户端 Handler 改造清单

按 `AGENTS.md` 规范，1 个奇数 `MsgId` 对应 1 个 `msg_*_handler.go`，全量在 `game_start.go` 的 `network.BindHandlers` 注册：

- **`modules/lobby/handler/`**：
  - 保留并改造：`msg_get_player_status_handler.go`、`msg_reconnect_room_handler.go`、`msg_get_history_list_handler.go`、`msg_get_room_games_handler.go`、`msg_get_game_replay_handler.go`
  - 替换/新增：`msg_get_area_hall_list_handler.go`、`msg_enter_area_hall_handler.go`、`msg_leave_area_hall_handler.go`、`msg_list_custom_rooms_handler.go`、`msg_create_custom_room_handler.go`、`msg_enter_custom_room_handler.go`
- **`modules/mall/handler/`（新增模块）**：
  - `msg_get_mall_info_handler.go`、`msg_buy_mall_good_handler.go`
- **`modules/roomproxy/handler/`**：
  - 删除四川麻将专属：`msg_room_huan_pai_handler.go`、`msg_room_ding_que_handler.go`、`msg_room_dismiss_handler.go`、`msg_room_dissolve_start_handler.go`、`msg_room_dissolve_vote_handler.go`、`msg_room_add_bot_handler.go`、`msg_room_remove_bot_handler.go`
  - 新增郑州麻将专属：`msg_room_roll_dice1_handler.go`、`msg_room_roll_dice2_handler.go`、`msg_room_trustee_handler.go`、`msg_send_world_speaker_handler.go`
  - 保留并适配：`msg_room_ready_handler.go`、`msg_room_chu_pai_handler.go`、`msg_room_peng_handler.go`、`msg_room_gang_handler.go`、`msg_room_hu_handler.go`、`msg_room_guo_handler.go`、`msg_room_leave_handler.go`、`msg_room_chat_handler.go`、`msg_room_quick_chat_handler.go`、`msg_room_emoji_handler.go`、`msg_room_voice_handler.go`

---

## 4. Portal 与 Insight 节点改造

### 4.1 Portal 节点（`server/portal/`）
- **零侵入保留**：继续仅承担 `/health`、`POST /api/login`（`LoginDebug` + `LoginWx` 签发 HMAC 票据并按负载分配 `game` WS 地址）、`GET /api/bulletins`。

### 4.2 Insight 节点与后台 SPA（`server/insight/` & `server/insight_admin/`）
1. **玩家管理页（`modules/player`）**：
   - 玩家列表/详情字段从「金币+房卡」改为「**金币（coins）+ 大洋（beans）+ 喇叭（speakers）+ 当日救济次数**」；
   - 资产调整弹窗支持同时调整 `coinsDelta` / `beansDelta` / `speakersDelta`，经 `GameRpcService.ModifyPlayerCurrency` 在线入账并写 `db_money_log(changeType=GM_ADJUST)` 与管理员审计日志。
2. **新增「金币流水查询页」（`modules/moneylog`）**：
   - 分页查询 `db_money_log`（按 `playerId`、`changeType`、时间范围筛选），直观查看每局 4% 抽水、商城兑换与破产救济金记录。
3. **房间与场次运维页（`modules/roomops`）**：
   - 上半区展示 7 个区域大厅实时排队人数与在线人数（调 `Center.GetAreaHallList`）；
   - 下半区展示全服活跃房间列表（标注匹配场/自定房、底分、当前阶段、4 位玩家），支持查看实时牌面与**一键强制解散**。
4. **其余模块**：登录鉴权、公告、封禁、白名单、Nacos 风格配置中心、Etcd 浏览器、逻辑时钟、节点与 Actor 监控均完整保留。
