# 04. Vue 客户端与旧版素材迁移设计

> 客户端继续基于现有 `client/`（Vue 3 + Vite + TypeScript + Pinia + protobufjs + node-forge，`1280×720` 16:9 响应式牌桌，独立运行于 `http://127.0.0.1:5190`），保留现代牌桌架构与自带 34 牌面的 `tileAtlas.json`，按旧版郑州麻将完整页面流转重构大厅/自定房/商城/牌桌交互，并迁移旧版核心音频、表情与骰子素材。

---

## 1. 客户端页面流转与视图架构

```mermaid
flowchart TD
    Login["LoginView.vue\n账号登录 / 微信登录 / 公告"] --> CreateRole["CreateRoleView.vue\n首次登录选性别与昵称"]
    Login -->|"已有角色"| Lobby
    CreateRole --> Lobby["LobbyView.vue\n顶部: 金币/大洋/喇叭 + 全服喇叭跑马灯\n中部: 6档金币匹配场卡片 + 第7档自定场入口\n底栏: 商城 / 战绩 / 规则 / 设置"]
    Login -->|"activeRoomId 非空\n自动断线重连"| Table

    Lobby -->|"点击 1~6 档金币场\n(校验 >= 5x底分)"| Queue["MatchQueueModal.vue\n排队配桌等待中 / 取消匹配"]
    Queue -->|"MATCH_ROOM_ASSIGNED_PUSH"| Table

    Lobby -->|"点击第 7 档自定场"| CustomList["CustomRoomListView.vue\n分页房间卡片(每页6间) / 刷新\n创建自定房 / 密码加入"]
    CustomList -->|"建房或进房成功"| Table

    Lobby -->|"点击商城"| Mall["MallModal.vue\n大洋兑换金币+送喇叭"]
    Lobby -->|"点击战绩"| History["HistoryModal.vue\n对局记录与136张牌回放"]

    Table["TableView.vue (1280x720)\n准备 / 两次掷骰子 / 翻混标识 / 15s倒计时\n碰杠胡过 / 手动与自动托管 / 结算与救济金"] -->|"返回大厅或低金币踢出"| Lobby
```

---

## 2. 视图与组件改造清单（`client/src/`）

### 2.1 删除的四川麻将专属组件
- 移除 `CreateRoomModal.vue`（旧血战/血流房卡建房）
- 移除 `JoinRoomModal.vue`（旧 6 位房号纯输入弹窗，替换为自定房列表内的 `CustomCreateRoomModal.vue` + `CustomJoinPasswordModal.vue`）
- 移除 `DissolveModal.vue`（旧中途投票解散弹窗）
- 移除 `FinalResultModal.vue`（旧 4/8 局大局总结算弹窗，改为每小局金币实时结算 `RoundResultModal.vue`）

### 2.2 新增与重构的核心视图/组件

| 文件路径 | 类型 | 核心功能与交互细节 |
| --- | :---: | --- |
| `views/LobbyView.vue` | **重构** | 1) 顶部个人栏：头像、昵称、金币（铜钱）、大洋（+号直达商城）、喇叭数（点击弹出发喇叭输入框）；<br>2) 顶部横幅：全服世界喇叭滚动跑马灯条（展示发送者昵称与内容）；<br>3) 中部 7 场次网格：6 张金币场卡片（试手场 200 ~ 土豪场 50 万，显示实时人数、底分、准入 `5×底分`，金币不足灰显提示去商城）+ 1 张醒目的「自定场」入口卡片；<br>4) 底栏：商城、战绩回放、郑州麻将规则帮助、设置、发喇叭按钮 |
| `components/lobby/MatchQueueModal.vue` | **新增** | 对应旧版 `PeiZhuoLayer`：展示当前场次名称、底分、动态“正在为您配桌…”进度动画、已等待秒数、「取消匹配」按钮 |
| `views/CustomRoomListView.vue` | **新增** | 对应旧版 `CustomRoom`：6 格分页房间卡片（房号、房主昵称/性别图标、人数 `x/4`、底分、密码锁图标、游戏中标记）、上一页/下一页、刷新列表、「创建房间」按钮、「返回大厅」按钮 |
| `components/lobby/CustomCreateRoomModal.vue` | **新增** | 对应旧版 `SetRoomLayer`：选择自定义底分（读 Luban `AreaHallConfig.customBaseOptions` 并校验 `coins >= 5×底分`）+ 可选房间密码输入框 |
| `components/lobby/CustomJoinPasswordModal.vue` | **新增** | 点击带锁自定房时弹出密码校验框 |
| `components/lobby/MallModal.vue` | **新增** | 对应旧版 `ShopeLayer`：展示当前金币/大洋/喇叭、商品列表（读 Luban `MallConfig`）、数量选择（支持批量档）、二次确认弹窗与购买成功反馈 |
| `components/lobby/WorldSpeakerModal.vue` | **新增** | 全服喇叭输入框（上限 50 字符），显示剩余喇叭数，发送扣 1 个喇叭 |
| `components/lobby/DailyReliefModal.vue` | **新增** | 收到 `DAILY_RELIEF_PUSH` 时自动弹出：“您的金币不足 800，系统赠送破产救济金 +2000 铜钱（今日第 x/2 次）” |
| `views/TableView.vue` | **重构** | 1) 移除换三张选牌、定缺弹窗、AI 机器人加减栏、投票解散按钮；<br>2) 左上角牌桌信息卡：场次/房号、底分、剩余牌张数（常规/杠补）、**明牌 `fanTile` 与混牌 `hunTile` 缩略牌面展示**；<br>3) 右上角工具栏：「托管/取消托管」按钮、未开局「离开房间」按钮、规则、设置；<br>4) 牌桌中央：东南西北方位指示盘 + 15 秒倒计时数字 + 两次掷骰子浮层；<br>5) 底部手牌区：自动排序时将**混牌统一置最左侧并加金色描边 +「混」角标**；点击出混牌时给出轻量防误触二次确认提示；自己处于托管状态时手牌区覆盖半透明遮罩与醒目「取消托管」大按钮；<br>6) 操作栏：仅保留「碰」「杠（支持多杠展开选择）」「胡（自摸）」「过」 |
| `components/table/DiceRollOverlay.vue` | **新增** | 对应旧版 `SaiZi`：支持第 1 次庄家掷骰与第 2 次指定方位掷骰；轮到自己掷骰时显示「掷骰子」按钮与 8 秒倒计时，收到点数推送后播放 3 秒 2 颗骰子滚动与停定动画 |
| `components/table/MahjongTile.vue` | **扩展** | 扩展 `tileId 27..33` 映射至现有 `tileAtlas.json` 风箭帧名（`27=wind_east, 28=wind_west, 29=wind_south, 30=wind_north, 31=red, 32=green, 33=white`），新增 `isHun: boolean` 属性渲染金色高光边框与右上角「混」徽章 |
| `components/table/RoundResultModal.vue` | **重构** | 对应旧版 `OverLayer`：区分「自摸胡牌」与「荒庄流局」；展示胡牌玩家完整摊牌（含混牌高亮）与碰/杠牌；4 家战果表（暗杠/明杠/被杠次数、税前输赢、4% 抽水、实际净变动、最新金币）；按钮为「准备下一局」（若金币不足则提示已被移出并仅显示「返回大厅」） |
| `components/table/ChatVoiceModal.vue` | **适配** | 保留自由文字与 Web 语音；快捷语列表自动读取新版 Luban `QuickChatConfig`（9 条郑州方言）；表情面板扩展为旧版 25 张经典表情 `chat_face_00.png ~ chat_face_24.png` |
| `components/lobby/HelpModal.vue` | **适配** | 重写为郑州麻将规则说明（136 张牌、两次掷骰、翻混顺位「东西南北中发白」、4 混必胡、仅自摸、杠算分、4% 抽水与每日救济金），可选附图展示旧版规则说明图 |
| `components/table/ReplayCtrlBar.vue` | **适配** | 适配 136 张牌面、展示回放初始的明牌/混牌与双骰子记录、支持 `AN_GANG / DIAN_GANG / BU_GANG / GANG_MO_PAI` 回放步骤 |

---

## 3. 旧版素材迁移映射清单

从 `E:\03_github_other\zzmj-cocos-firefly\Client\Resources` 精准迁移以下资源至 `E:\03_github\SimpleGoActor_Zzmj\client\public\assets\`：

| 资源类别 | 旧版源路径 | 目标路径 | 用途与说明 |
| --- | --- | --- | --- |
| **牌面图集** | *(无需迁移，复用现有)* | `client/public/assets/mj/Z_*.png` + `client/src/config/tileAtlas.json` | 现有 4 视角图集已完整包含 `wind_east/south/west/north`、`red/green/white` 与万筒条全部 34 种牌面 |
| **风箭与全套报牌音效（男/女声）** | `Client/Resources/audio/*.mp3` | `client/public/assets/sounds/zzmj/man/` & `woman/` | 迁移原版男声（`1~9wan/tong/tiao`、`dongfeng/nanfeng/xifeng/beifeng/zhong/fa/bai`、`peng/gang/angang/hu`）与女声（`g_*` 前缀全套），补齐当前客户端缺失的风箭牌语音与男女声切换 |
| **动作与环境音效** | `Client/Resources/audio/{fapai,deal,down,anniu,saizi*}.mp3` | `client/public/assets/sounds/zzmj/sfx/` | 补齐掷骰子、发牌、暗杠、落牌特效音 |
| **25 张聊天表情** | `Client/Resources/chat_face_00.png ~ chat_face_24.png` | `client/public/assets/textures/emoji/` | 完整保留旧版 25 个牌桌表情包 |
| **骰子素材** | `Client/Resources/image/saizi.png` + `saizi.plist` | `client/public/assets/textures/dice/` | 拆解或解析为前端 CSS/Canvas 骰子滚动精灵帧 |
| **规则帮助图（可选）** | `Client/Resources/image/js_01.jpg ~ js_06.jpg` | `client/public/assets/textures/help/` | 可直接供 `HelpModal.vue` 图文对照展示 |

---

## 4. `tileAtlas.json` 牌编码映射表（重点核对）

`client/src/components/table/MahjongTile.vue` 中 `tileId -> atlasFrameName` 必须严格与服务端 `0..33` 编码对齐：

| `tileId` 范围 | 对应牌面 | `tileAtlas.json` 帧名后缀 | 语音文件名（男 / 女） |
| :---: | --- | --- | --- |
| `0 ~ 8` | 1 筒 ~ 9 筒 | `dot_1` ~ `dot_9` | `{1..9}tong.mp3` / `g_{1..9}tong.mp3` |
| `9 ~ 17` | 1 条 ~ 9 条 | `bamboo_1` ~ `bamboo_9` | `{1..9}tiao.mp3` / `g_{1..9}tiao.mp3` |
| `18 ~ 26` | 1 万 ~ 9 万 | `character_1` ~ `character_9` | `{1..9}wan.mp3` / `g_{1..9}wan.mp3` |
| `27` | **东风** | `wind_east` | `dongfeng.mp3` / `g_dongfeng.mp3` |
| `28` | **西风** | `wind_west` | `xifeng.mp3` / `g_xifeng.mp3` |
| `29` | **南风** | `wind_south` | `nanfeng.mp3` / `g_nanfeng.mp3` |
| `30` | **北风** | `wind_north` | `beifeng.mp3` / `g_beifeng.mp3` |
| `31` | **红中** | `red` | `zhong.mp3` / `g_zhong.mp3` |
| `32` | **发财** | `green` | `fa.mp3` / `g_fa.mp3` |
| `33` | **白板** | `white` | `bai.mp3` / `g_bai.mp3` |

---

## 5. Pinia Store 重构规划（`client/src/stores/`）

1. **`authStore.ts`**：扩展玩家档案资产字段（`coins / beans / speakers`），监听 `PLAYER_CURRENCY_PUSH` 与 `DAILY_RELIEF_PUSH`（自动驱动 `DailyReliefModal` 弹出）。
2. **`hallStore.ts`（新增）**：管理 7 档区域大厅列表 `areaHalls`、当前匹配排队状态 `matchingAreaId / matchElapsedSec`、第 7 档自定房分页数据 `customRooms / curPage / maxPage`、商城商品与余额、以及全服世界喇叭消息队列 `worldSpeakers`（跑马灯消费）。
3. **`roomStore.ts`（重构）**：管理当前房间 `snapshot`、单局状态机 `phase`、双骰子信息 `dice1 / dice2 / secondDiceSeat`、明牌与混牌 `fanTile / hunTile`、剩余牌数（常规/杠补）、4 家手牌/弃牌河/碰/杠/托管状态、本人操作提示 `pendingAction`、15 秒倒计时、以及结算弹窗状态 `roundResult`。
