package mahjong

import (
	commonactor "simplegoactor/server/common/actor"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/proto/rpcpb"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
	"simplegoactor/server/room/modules/mahjong/manager"
)

/*
独立郑州麻将房间领域对外唯一服务入口（托管 RoomActor 生命周期与全部牌桌调用路由）
*/
type RoomService struct {
	roomLifecycleManager *manager.RoomLifecycleManager `inject:""` //处理建房、入座、重连、离线、退房与管理员强解
	roomPlayManager      *manager.RoomPlayManager      `inject:""` //处理郑州麻将双骰、翻混、摸打碰杠自摸胡与超时托管
	roomChatManager      *manager.RoomChatManager      `inject:""` //处理牌桌文字/方言快捷语/25表情/语音广播
}

/*
功能: Name 返回服务名称
*/
func (roomService *RoomService) Name() string {
	return "RoomService"
}

/*
功能: Order 返回业务服务启动优先级
*/
func (roomService *RoomService) Order() int {
	return di.OrderBusiness
}

/*
功能: Init 无额外初始化动作
*/
func (roomService *RoomService) Init() error {
	return nil
}

/*
功能: Start 无额外动作
*/
func (roomService *RoomService) Start() error {
	return nil
}

/*
功能: Stop 优雅停服持久化所有活跃房间镜像并关闭全部 RoomActor
*/
func (roomService *RoomService) Stop() error {
	return commonactor.FinalizeProto[roomactor.RoomActorID](&rpcpb.RoomShutdownAsk{})
}

// ==================== 对外 CallRoomActor* 强类型封装 ====================

func (roomService *RoomService) CallRoomActorCreateMatched(ask *rpcpb.RoomCreateMatchedAsk) (*rpcpb.RoomCreateMatchedAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomCreateMatchedAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorCreateCustom(ask *rpcpb.RoomCreateCustomAsk) (*rpcpb.RoomCreateCustomAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomCreateCustomAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorJoinCustom(ask *rpcpb.RoomJoinCustomAsk) (*rpcpb.RoomJoinCustomAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomJoinCustomAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorReconnect(ask *rpcpb.RoomReconnectAsk) (*rpcpb.RoomReconnectAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomReconnectAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorLeave(ask *rpcpb.RoomLeaveAsk) (*rpcpb.RoomLeaveAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomLeaveAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorSetOffline(ask *rpcpb.RoomSetPlayerOfflineAsk) (*rpcpb.RoomSetPlayerOfflineAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomSetPlayerOfflineAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorReady(ask *rpcpb.RoomReadyAsk) (*rpcpb.RoomReadyAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomReadyAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorRollDice1(ask *rpcpb.RoomRollDice1Ask) (*rpcpb.RoomRollDice1Answer, error) {
	return commonactor.CallProto[*rpcpb.RoomRollDice1Answer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorRollDice2(ask *rpcpb.RoomRollDice2Ask) (*rpcpb.RoomRollDice2Answer, error) {
	return commonactor.CallProto[*rpcpb.RoomRollDice2Answer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorChuPai(ask *rpcpb.RoomChuPaiAsk) (*rpcpb.RoomChuPaiAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomChuPaiAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorPeng(ask *rpcpb.RoomPengAsk) (*rpcpb.RoomPengAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomPengAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorGang(ask *rpcpb.RoomGangAsk) (*rpcpb.RoomGangAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomGangAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorHu(ask *rpcpb.RoomHuAsk) (*rpcpb.RoomHuAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomHuAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorGuo(ask *rpcpb.RoomGuoAsk) (*rpcpb.RoomGuoAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomGuoAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorToggleTrustee(ask *rpcpb.RoomToggleTrusteeAsk) (*rpcpb.RoomToggleTrusteeAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomToggleTrusteeAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorSendChat(ask *rpcpb.RoomSendChatAsk) (*rpcpb.RoomSendChatAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomSendChatAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorSendQuickChat(ask *rpcpb.RoomSendQuickChatAsk) (*rpcpb.RoomSendQuickChatAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomSendQuickChatAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorSendEmoji(ask *rpcpb.RoomSendEmojiAsk) (*rpcpb.RoomSendEmojiAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomSendEmojiAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorSendVoice(ask *rpcpb.RoomSendVoiceAsk) (*rpcpb.RoomSendVoiceAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomSendVoiceAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorForceDissolve(ask *rpcpb.RoomForceDissolveAsk) (*rpcpb.RoomForceDissolveAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomForceDissolveAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

func (roomService *RoomService) CallRoomActorGetSnapshot(ask *rpcpb.RoomGetSnapshotAsk) (*rpcpb.RoomGetSnapshotAnswer, error) {
	return commonactor.CallProto[*rpcpb.RoomGetSnapshotAnswer](roomactor.RoomActorID{RoomID: ask.GetRoomId()}, ask)
}

// ==================== ActorHandler 邮箱回调入口 ====================

func (roomService *RoomService) HandleCreateMatchedRoom(a *roomactor.RoomActor, ask *rpcpb.RoomCreateMatchedAsk) (*rpcpb.RoomCreateMatchedAnswer, error) {
	return roomService.roomLifecycleManager.HandleCreateMatchedRoom(a, ask)
}

func (roomService *RoomService) HandleCreateCustomRoom(a *roomactor.RoomActor, ask *rpcpb.RoomCreateCustomAsk) (*rpcpb.RoomCreateCustomAnswer, error) {
	return roomService.roomLifecycleManager.HandleCreateCustomRoom(a, ask)
}

func (roomService *RoomService) HandleJoinCustomRoom(a *roomactor.RoomActor, ask *rpcpb.RoomJoinCustomAsk) (*rpcpb.RoomJoinCustomAnswer, error) {
	return roomService.roomLifecycleManager.HandleJoinCustomRoom(a, ask)
}

func (roomService *RoomService) HandleReconnectPlayer(a *roomactor.RoomActor, ask *rpcpb.RoomReconnectAsk) (*rpcpb.RoomReconnectAnswer, error) {
	return roomService.roomLifecycleManager.HandleReconnectPlayer(a, ask)
}

func (roomService *RoomService) HandleLeaveRoom(a *roomactor.RoomActor, ask *rpcpb.RoomLeaveAsk) (*rpcpb.RoomLeaveAnswer, error) {
	return roomService.roomLifecycleManager.HandleLeaveRoom(a, ask)
}

func (roomService *RoomService) HandleSetPlayerOffline(a *roomactor.RoomActor, ask *rpcpb.RoomSetPlayerOfflineAsk) (*rpcpb.RoomSetPlayerOfflineAnswer, error) {
	return roomService.roomLifecycleManager.HandleSetPlayerOffline(a, ask)
}

func (roomService *RoomService) HandleReady(a *roomactor.RoomActor, ask *rpcpb.RoomReadyAsk) (*rpcpb.RoomReadyAnswer, error) {
	return roomService.roomPlayManager.HandleReady(a, ask)
}

func (roomService *RoomService) HandleRollDice1(a *roomactor.RoomActor, ask *rpcpb.RoomRollDice1Ask) (*rpcpb.RoomRollDice1Answer, error) {
	return roomService.roomPlayManager.HandleRollDice1(a, ask)
}

func (roomService *RoomService) HandleRollDice2(a *roomactor.RoomActor, ask *rpcpb.RoomRollDice2Ask) (*rpcpb.RoomRollDice2Answer, error) {
	return roomService.roomPlayManager.HandleRollDice2(a, ask)
}

func (roomService *RoomService) HandleChuPai(a *roomactor.RoomActor, ask *rpcpb.RoomChuPaiAsk) (*rpcpb.RoomChuPaiAnswer, error) {
	return roomService.roomPlayManager.HandleChuPai(a, ask)
}

func (roomService *RoomService) HandlePeng(a *roomactor.RoomActor, ask *rpcpb.RoomPengAsk) (*rpcpb.RoomPengAnswer, error) {
	return roomService.roomPlayManager.HandlePeng(a, ask)
}

func (roomService *RoomService) HandleGang(a *roomactor.RoomActor, ask *rpcpb.RoomGangAsk) (*rpcpb.RoomGangAnswer, error) {
	return roomService.roomPlayManager.HandleGang(a, ask)
}

func (roomService *RoomService) HandleHu(a *roomactor.RoomActor, ask *rpcpb.RoomHuAsk) (*rpcpb.RoomHuAnswer, error) {
	return roomService.roomPlayManager.HandleHu(a, ask)
}

func (roomService *RoomService) HandleGuo(a *roomactor.RoomActor, ask *rpcpb.RoomGuoAsk) (*rpcpb.RoomGuoAnswer, error) {
	return roomService.roomPlayManager.HandleGuo(a, ask)
}

func (roomService *RoomService) HandleToggleTrustee(a *roomactor.RoomActor, ask *rpcpb.RoomToggleTrusteeAsk) (*rpcpb.RoomToggleTrusteeAnswer, error) {
	return roomService.roomPlayManager.HandleToggleTrustee(a, ask)
}

func (roomService *RoomService) HandleTimerFire(a *roomactor.RoomActor, ask *rpcpb.RoomTimerFireAsk) (*rpcpb.RoomTimerFireAnswer, error) {
	return roomService.roomPlayManager.HandleTimerFire(a, ask)
}

func (roomService *RoomService) HandleSendChat(a *roomactor.RoomActor, ask *rpcpb.RoomSendChatAsk) (*rpcpb.RoomSendChatAnswer, error) {
	return roomService.roomChatManager.HandleSendChat(a, ask)
}

func (roomService *RoomService) HandleSendQuickChat(a *roomactor.RoomActor, ask *rpcpb.RoomSendQuickChatAsk) (*rpcpb.RoomSendQuickChatAnswer, error) {
	return roomService.roomChatManager.HandleSendQuickChat(a, ask)
}

func (roomService *RoomService) HandleSendEmoji(a *roomactor.RoomActor, ask *rpcpb.RoomSendEmojiAsk) (*rpcpb.RoomSendEmojiAnswer, error) {
	return roomService.roomChatManager.HandleSendEmoji(a, ask)
}

func (roomService *RoomService) HandleSendVoice(a *roomactor.RoomActor, ask *rpcpb.RoomSendVoiceAsk) (*rpcpb.RoomSendVoiceAnswer, error) {
	return roomService.roomChatManager.HandleSendVoice(a, ask)
}

func (roomService *RoomService) HandleForceDissolveRoom(a *roomactor.RoomActor, ask *rpcpb.RoomForceDissolveAsk) (*rpcpb.RoomForceDissolveAnswer, error) {
	return roomService.roomLifecycleManager.HandleForceDissolveRoom(a, ask)
}

func (roomService *RoomService) HandleGetRoomSnapshot(a *roomactor.RoomActor, _ *rpcpb.RoomGetSnapshotAsk) (*rpcpb.RoomGetSnapshotAnswer, error) {
	return roomService.roomLifecycleManager.HandleGetRoomSnapshot(a)
}

func (roomService *RoomService) HandleShutdown(a *roomactor.RoomActor, _ *rpcpb.RoomShutdownAsk) (*rpcpb.RoomShutdownAnswer, error) {
	return roomService.roomLifecycleManager.HandleShutdown(a)
}
