package game

import (
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/game/modules/account"
	accounthandler "simplegoactor/server/game/modules/account/handler"
	accountmgr "simplegoactor/server/game/modules/account/manager"
	"simplegoactor/server/game/modules/actorhandler"
	"simplegoactor/server/game/modules/lobby"
	lobbyhandler "simplegoactor/server/game/modules/lobby/handler"
	lobbymgr "simplegoactor/server/game/modules/lobby/manager"
	"simplegoactor/server/game/modules/network"
	"simplegoactor/server/game/modules/player"
	playermgr "simplegoactor/server/game/modules/player/manager"
	"simplegoactor/server/game/modules/roomproxy"
	roomproxyhandler "simplegoactor/server/game/modules/roomproxy/handler"
	roomproxymgr "simplegoactor/server/game/modules/roomproxy/manager"
	gamerpc "simplegoactor/server/game/modules/rpc"
	"simplegoactor/server/game/modules/session"
	sessionhandler "simplegoactor/server/game/modules/session/handler"
	sessionmgr "simplegoactor/server/game/modules/session/manager"
)

/*
功能: Init 统一注册郑州麻将 Game 接入与大厅逻辑服全部单例与客户端协议路由到 DI 容器（零 init()）
*/
func Init(container *di.Container) {
	dispatcher := &network.ClientMsgDispatcher{}

	container.Provide(
		////////// 1. 网络网关与客户端协议分发器（2）//////////
		dispatcher,                 //客户端上行协议 MsgId -> Handler 路由分发器
		&network.WSServerService{}, //WebSocket 长连接监听网关（RSA 握手 + AES 加密帧编解码）

		////////// 2. 会话、账号与玩家领域（6）//////////
		&sessionmgr.SessionManager{}, //管理在线连接状态、心跳、加密收发包与强制踢下线
		&session.SessionService{},    //客户端会话 SessionActor 对外唯一服务入口
		&playermgr.PlayerManager{},   //在 PlayerActor 内处理档案加载、单写者资产、救济金与业务分发
		&player.PlayerService{},      //玩家 PlayerActor 对外唯一服务入口
		&accountmgr.AccountManager{}, //在 AccountActor 内处理票据鉴权、创角与跨 Game 顶号
		&account.AccountService{},    //账号 AccountActor 对外唯一服务入口

		////////// 3. 大厅与独立房间代理领域（4）//////////
		&lobbymgr.LobbyManager{},         //处理 7 档选场匹配、自定房、本地商城、世界喇叭、重连与战绩回放
		&lobby.LobbyService{},            //大厅对外唯一服务入口
		&roomproxymgr.RoomProxyManager{}, //解析玩家所在 Room 节点并代理转发全部郑州麻将牌桌与聊天指令
		&roomproxy.RoomProxyService{},    //独立房间代理对外唯一服务入口

		////////// 4. 本节点全部 ActorHandler 注册器（3）//////////
		&actorhandler.SessionActorHandler{}, //向 ActorManager 绑定 SessionActor 邮箱消息处理器
		&actorhandler.AccountActorHandler{}, //向 ActorManager 绑定 AccountActor 邮箱消息处理器
		&actorhandler.PlayerActorHandler{},  //向 ActorManager 绑定 PlayerActor 邮箱消息处理器

		////////// 5. 对外 gRPC 服务（1）//////////
		&gamerpc.GameRpcImpl{}, //Game 接入服对外 gRPC 接口实现
	)

	// 集中全量绑定全部 29 个奇数客户端请求协议（启动期 PostInject 强制校验零遗漏）
	network.BindHandlers(container, dispatcher, map[clientpb.MsgId]any{
		// 1. 心跳、登录与创角（Session 级）
		clientpb.MsgId_HEART_REQ:        &sessionhandler.MsgHeartHandler{},
		clientpb.MsgId_PLAYER_LOGIN_REQ: &accounthandler.MsgPlayerLoginHandler{},
		clientpb.MsgId_CREATE_ROLE_REQ:  &accounthandler.MsgCreateRoleHandler{},

		// 2. 大厅选场、自定房、商城、重连与战绩回放（Player 级）
		clientpb.MsgId_GET_PLAYER_STATUS_REQ:  &lobbyhandler.MsgGetPlayerStatusHandler{},
		clientpb.MsgId_GET_AREA_HALL_LIST_REQ: &lobbyhandler.MsgGetAreaHallListHandler{},
		clientpb.MsgId_ENTER_AREA_HALL_REQ:    &lobbyhandler.MsgEnterAreaHallHandler{},
		clientpb.MsgId_LEAVE_AREA_HALL_REQ:    &lobbyhandler.MsgLeaveAreaHallHandler{},
		clientpb.MsgId_LIST_CUSTOM_ROOMS_REQ:  &lobbyhandler.MsgListCustomRoomsHandler{},
		clientpb.MsgId_CREATE_CUSTOM_ROOM_REQ: &lobbyhandler.MsgCreateCustomRoomHandler{},
		clientpb.MsgId_ENTER_CUSTOM_ROOM_REQ:  &lobbyhandler.MsgEnterCustomRoomHandler{},
		clientpb.MsgId_RECONNECT_ROOM_REQ:     &lobbyhandler.MsgReconnectRoomHandler{},
		clientpb.MsgId_GET_MALL_INFO_REQ:      &lobbyhandler.MsgGetMallInfoHandler{},
		clientpb.MsgId_BUY_MALL_GOOD_REQ:      &lobbyhandler.MsgBuyMallGoodHandler{},
		clientpb.MsgId_GET_HISTORY_LIST_REQ:   &lobbyhandler.MsgGetHistoryListHandler{},
		clientpb.MsgId_GET_ROOM_GAMES_REQ:     &lobbyhandler.MsgGetRoomGamesHandler{},
		clientpb.MsgId_GET_GAME_REPLAY_REQ:    &lobbyhandler.MsgGetGameReplayHandler{},

		// 3. 郑州麻将牌桌操作与托管（Player -> Room 代理）
		clientpb.MsgId_ROOM_READY_REQ:       &roomproxyhandler.MsgRoomReadyHandler{},
		clientpb.MsgId_ROOM_ROLL_DICE_1_REQ: &roomproxyhandler.MsgRoomRollDice1Handler{},
		clientpb.MsgId_ROOM_ROLL_DICE_2_REQ: &roomproxyhandler.MsgRoomRollDice2Handler{},
		clientpb.MsgId_ROOM_CHU_PAI_REQ:     &roomproxyhandler.MsgRoomChuPaiHandler{},
		clientpb.MsgId_ROOM_PENG_REQ:        &roomproxyhandler.MsgRoomPengHandler{},
		clientpb.MsgId_ROOM_GANG_REQ:        &roomproxyhandler.MsgRoomGangHandler{},
		clientpb.MsgId_ROOM_HU_REQ:          &roomproxyhandler.MsgRoomHuHandler{},
		clientpb.MsgId_ROOM_GUO_REQ:         &roomproxyhandler.MsgRoomGuoHandler{},
		clientpb.MsgId_ROOM_LEAVE_REQ:       &roomproxyhandler.MsgRoomLeaveHandler{},
		clientpb.MsgId_ROOM_TRUSTEE_REQ:     &roomproxyhandler.MsgRoomTrusteeHandler{},

		// 4. 房内聊天、语音与全服世界喇叭
		clientpb.MsgId_ROOM_CHAT_REQ:          &roomproxyhandler.MsgRoomChatHandler{},
		clientpb.MsgId_ROOM_QUICK_CHAT_REQ:    &roomproxyhandler.MsgRoomQuickChatHandler{},
		clientpb.MsgId_ROOM_EMOJI_REQ:         &roomproxyhandler.MsgRoomEmojiHandler{},
		clientpb.MsgId_ROOM_VOICE_REQ:         &roomproxyhandler.MsgRoomVoiceHandler{},
		clientpb.MsgId_SEND_WORLD_SPEAKER_REQ: &lobbyhandler.MsgSendWorldSpeakerHandler{},
	})
}
