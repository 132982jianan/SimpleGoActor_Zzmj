package room

import (
	"simplegoactor/server/common/di"
	"simplegoactor/server/room/modules/actorhandler"
	"simplegoactor/server/room/modules/mahjong"
	mahjongmgr "simplegoactor/server/room/modules/mahjong/manager"
	roomrpc "simplegoactor/server/room/modules/rpc"
)

/*
功能: Init 统一注册独立郑州麻将房间服 Room 节点全部单例到 DI 容器（零 init()）
*/
func Init(container *di.Container) {
	container.Provide(
		////////// 1. 郑州麻将牌桌领域管理器与服务入口（8）//////////
		&mahjongmgr.RoomPushManager{},       //跨 Game / Center 批量异步推包与状态上报管理器
		&mahjongmgr.RoomTimerManager{},      //单局阶段定时器管理（带递增版本号防过期回调）
		&mahjongmgr.RoomProtoManager{},      //房间快照、全量重连同步与 db_room 镜像转换器
		&mahjongmgr.RoomLifecycleManager{},  //匹配场/自定房建房、密码进房、重连、离线、退房与管理员强解
		&mahjongmgr.RoomSettlementManager{}, //小局金币结算、4% 抽水、录像归档与局后低金币清理
		&mahjongmgr.RoomPlayManager{},       //郑州麻将完整状态机（双骰/翻混/摸打/碰杠/自摸胡/超时与手动托管）
		&mahjongmgr.RoomChatManager{},       //房内文字/郑州方言快捷语/25表情/语音广播
		&mahjong.RoomService{},              //独立房间服对外唯一领域服务入口

		////////// 2. RoomActor 邮箱处理器注册器（1）//////////
		&actorhandler.RoomActorHandler{}, //向 ActorManager 绑定 RoomActor 全部邮箱消息处理器

		////////// 3. 对外 gRPC 服务（1）//////////
		&roomrpc.RoomRpcImpl{}, //Room 节点对外 gRPC 接口实现
	)
}
