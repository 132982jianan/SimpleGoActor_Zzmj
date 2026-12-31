package actorhandler

import (
	"simplegoactor/server/common/actor"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/room/modules/mahjong"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
)

/*
Room 独立郑州麻将房间服 RoomActor 消息注册器（实现 di.ActorHandler）
*/
type RoomActorHandler struct {
	roomService *mahjong.RoomService `inject:""` //处理单个郑州麻将房间的全生命周期与牌局状态机
}

/*
功能: RegisterActorHandlers 注册 RoomActor 全部邮箱消息处理器
*/
func (roomActorHandler *RoomActorHandler) RegisterActorHandlers() {
	roomBuilder := actor.Serve[roomactor.RoomActorID, *roomactor.RoomActorState]()

	/***************玩家与建房请求***************/

	//功能：（Center.AreaHallActor -> Room.RoomActor）匹配场凑满 4 人批量建房落座并自动开局。
	actor.ProtoSpawn[*rpcpb.RoomCreateMatchedAsk, *rpcpb.RoomCreateMatchedAnswer](roomBuilder, roomActorHandler.roomService.HandleCreateMatchedRoom)

	//功能：（Game.PlayerActor -> Room.RoomActor）自定场创建自定房并让房主落座 0 号位。
	actor.ProtoSpawn[*rpcpb.RoomCreateCustomAsk, *rpcpb.RoomCreateCustomAnswer](roomBuilder, roomActorHandler.roomService.HandleCreateCustomRoom)

	//功能：（Game.PlayerActor -> Room.RoomActor）加入指定自定房（校验密码与 5x底分 准入）。
	actor.ProtoRequest[*rpcpb.RoomJoinCustomAsk, *rpcpb.RoomJoinCustomAnswer](roomBuilder, roomActorHandler.roomService.HandleJoinCustomRoom)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家任意阶段断线重连恢复房间与全量快照。
	actor.ProtoRequest[*rpcpb.RoomReconnectAsk, *rpcpb.RoomReconnectAnswer](roomBuilder, roomActorHandler.roomService.HandleReconnectPlayer)

	//功能：（Game.PlayerActor -> Room.RoomActor）未开局离开房间（房主自动移交，无人自动销毁）。
	actor.ProtoRequest[*rpcpb.RoomLeaveAsk, *rpcpb.RoomLeaveAnswer](roomBuilder, roomActorHandler.roomService.HandleLeaveRoom)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家准备或取消准备。
	actor.ProtoRequest[*rpcpb.RoomReadyAsk, *rpcpb.RoomReadyAnswer](roomBuilder, roomActorHandler.roomService.HandleReady)

	//功能：（Game.PlayerActor -> Room.RoomActor）庄家第 1 次掷骰子。
	actor.ProtoRequest[*rpcpb.RoomRollDice1Ask, *rpcpb.RoomRollDice1Answer](roomBuilder, roomActorHandler.roomService.HandleRollDice1)

	//功能：（Game.PlayerActor -> Room.RoomActor）指定方位玩家第 2 次掷骰子。
	actor.ProtoRequest[*rpcpb.RoomRollDice2Ask, *rpcpb.RoomRollDice2Answer](roomBuilder, roomActorHandler.roomService.HandleRollDice2)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家出牌并检测他家碰杠。
	actor.ProtoRequest[*rpcpb.RoomChuPaiAsk, *rpcpb.RoomChuPaiAnswer](roomBuilder, roomActorHandler.roomService.HandleChuPai)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家碰牌。
	actor.ProtoRequest[*rpcpb.RoomPengAsk, *rpcpb.RoomPengAnswer](roomBuilder, roomActorHandler.roomService.HandlePeng)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家杠牌（点杠/补杠/暗杠）。
	actor.ProtoRequest[*rpcpb.RoomGangAsk, *rpcpb.RoomGangAnswer](roomBuilder, roomActorHandler.roomService.HandleGang)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家自摸胡牌。
	actor.ProtoRequest[*rpcpb.RoomHuAsk, *rpcpb.RoomHuAnswer](roomBuilder, roomActorHandler.roomService.HandleHu)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家过牌。
	actor.ProtoRequest[*rpcpb.RoomGuoAsk, *rpcpb.RoomGuoAnswer](roomBuilder, roomActorHandler.roomService.HandleGuo)

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家手动开启或取消托管。
	actor.ProtoRequest[*rpcpb.RoomToggleTrusteeAsk, *rpcpb.RoomToggleTrusteeAnswer](roomBuilder, roomActorHandler.roomService.HandleToggleTrustee)

	//功能：（Game.PlayerActor -> Room.RoomActor）房内自由文字聊天广播。
	actor.ProtoRequest[*rpcpb.RoomSendChatAsk, *rpcpb.RoomSendChatAnswer](roomBuilder, roomActorHandler.roomService.HandleSendChat)

	//功能：（Game.PlayerActor -> Room.RoomActor）房内郑州方言快捷短语聊天广播。
	actor.ProtoRequest[*rpcpb.RoomSendQuickChatAsk, *rpcpb.RoomSendQuickChatAnswer](roomBuilder, roomActorHandler.roomService.HandleSendQuickChat)

	//功能：（Game.PlayerActor -> Room.RoomActor）房内 25 表情包广播。
	actor.ProtoRequest[*rpcpb.RoomSendEmojiAsk, *rpcpb.RoomSendEmojiAnswer](roomBuilder, roomActorHandler.roomService.HandleSendEmoji)

	//功能：（Game.PlayerActor -> Room.RoomActor）房内 Web 语音消息广播。
	actor.ProtoRequest[*rpcpb.RoomSendVoiceAsk, *rpcpb.RoomSendVoiceAnswer](roomBuilder, roomActorHandler.roomService.HandleSendVoice)

	/***************非玩家请求***************/

	//功能：（Game.PlayerActor -> Room.RoomActor）玩家 WS 断线（未开局离房，已开局离线转托管）。
	actor.ProtoRequest[*rpcpb.RoomSetPlayerOfflineAsk, *rpcpb.RoomSetPlayerOfflineAnswer](roomBuilder, roomActorHandler.roomService.HandleSetPlayerOffline)

	//功能：（Insight -> Room.RoomActor）管理员强制解散指定房间。
	actor.ProtoRequest[*rpcpb.RoomForceDissolveAsk, *rpcpb.RoomForceDissolveAnswer](roomBuilder, roomActorHandler.roomService.HandleForceDissolveRoom)

	//功能：（Insight -> Room.RoomActor）运维后台查询单个活跃房间实时快照。
	actor.ProtoRequest[*rpcpb.RoomGetSnapshotAsk, *rpcpb.RoomGetSnapshotAnswer](roomBuilder, roomActorHandler.roomService.HandleGetRoomSnapshot)

	//功能：（Room.Timer -> Room.RoomActor）消费阶段定时器到期回调。
	actor.ProtoRequest[*rpcpb.RoomTimerFireAsk, *rpcpb.RoomTimerFireAnswer](roomBuilder, roomActorHandler.roomService.HandleTimerFire)

	//功能：（Room.RoomService.Stop -> Room.RoomActor）优雅停服持久化房间镜像并退出 Actor。
	actor.ProtoRequest[*rpcpb.RoomShutdownAsk, *rpcpb.RoomShutdownAnswer](roomBuilder, roomActorHandler.roomService.HandleShutdown)
}
