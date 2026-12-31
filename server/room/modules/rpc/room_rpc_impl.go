package rpc

import (
	"context"

	"google.golang.org/grpc"

	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/room/modules/mahjong"
)

/*
独立 Room 郑州麻将房间服对外 gRPC 接口实现（纯薄转发层，零共享状态，全部路由至对应 RoomActor 串行执行）
*/
type RoomRpcImpl struct {
	rpcpb.UnimplementedRoomRpcServiceServer                      //gRPC 生成的默认未实现服务基类
	roomService                             *mahjong.RoomService `inject:""` //路由全部房间请求至对应 6 位房号 RoomActor
}

/*
功能: RegisterGRPC 向公共 gRPC 服务器注册 RoomRpcService
*/
func (roomRpcImpl *RoomRpcImpl) RegisterGRPC(grpcServer *grpc.Server) {
	rpcpb.RegisterRoomRpcServiceServer(grpcServer, roomRpcImpl)
}

func (roomRpcImpl *RoomRpcImpl) CreateMatchedRoom(_ context.Context, ask *rpcpb.RoomCreateMatchedAsk) (*rpcpb.RoomCreateMatchedAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorCreateMatched(ask)
}

func (roomRpcImpl *RoomRpcImpl) CreateCustomRoom(_ context.Context, ask *rpcpb.RoomCreateCustomAsk) (*rpcpb.RoomCreateCustomAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorCreateCustom(ask)
}

func (roomRpcImpl *RoomRpcImpl) JoinCustomRoom(_ context.Context, ask *rpcpb.RoomJoinCustomAsk) (*rpcpb.RoomJoinCustomAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorJoinCustom(ask)
}

func (roomRpcImpl *RoomRpcImpl) ReconnectPlayer(_ context.Context, ask *rpcpb.RoomReconnectAsk) (*rpcpb.RoomReconnectAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorReconnect(ask)
}

func (roomRpcImpl *RoomRpcImpl) LeaveRoom(_ context.Context, ask *rpcpb.RoomLeaveAsk) (*rpcpb.RoomLeaveAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorLeave(ask)
}

func (roomRpcImpl *RoomRpcImpl) SetPlayerOffline(_ context.Context, ask *rpcpb.RoomSetPlayerOfflineAsk) (*rpcpb.RoomSetPlayerOfflineAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorSetOffline(ask)
}

func (roomRpcImpl *RoomRpcImpl) Ready(_ context.Context, ask *rpcpb.RoomReadyAsk) (*rpcpb.RoomReadyAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorReady(ask)
}

func (roomRpcImpl *RoomRpcImpl) RollDice1(_ context.Context, ask *rpcpb.RoomRollDice1Ask) (*rpcpb.RoomRollDice1Answer, error) {
	return roomRpcImpl.roomService.CallRoomActorRollDice1(ask)
}

func (roomRpcImpl *RoomRpcImpl) RollDice2(_ context.Context, ask *rpcpb.RoomRollDice2Ask) (*rpcpb.RoomRollDice2Answer, error) {
	return roomRpcImpl.roomService.CallRoomActorRollDice2(ask)
}

func (roomRpcImpl *RoomRpcImpl) ChuPai(_ context.Context, ask *rpcpb.RoomChuPaiAsk) (*rpcpb.RoomChuPaiAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorChuPai(ask)
}

func (roomRpcImpl *RoomRpcImpl) Peng(_ context.Context, ask *rpcpb.RoomPengAsk) (*rpcpb.RoomPengAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorPeng(ask)
}

func (roomRpcImpl *RoomRpcImpl) Gang(_ context.Context, ask *rpcpb.RoomGangAsk) (*rpcpb.RoomGangAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorGang(ask)
}

func (roomRpcImpl *RoomRpcImpl) Hu(_ context.Context, ask *rpcpb.RoomHuAsk) (*rpcpb.RoomHuAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorHu(ask)
}

func (roomRpcImpl *RoomRpcImpl) Guo(_ context.Context, ask *rpcpb.RoomGuoAsk) (*rpcpb.RoomGuoAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorGuo(ask)
}

func (roomRpcImpl *RoomRpcImpl) ToggleTrustee(_ context.Context, ask *rpcpb.RoomToggleTrusteeAsk) (*rpcpb.RoomToggleTrusteeAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorToggleTrustee(ask)
}

func (roomRpcImpl *RoomRpcImpl) SendChat(_ context.Context, ask *rpcpb.RoomSendChatAsk) (*rpcpb.RoomSendChatAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorSendChat(ask)
}

func (roomRpcImpl *RoomRpcImpl) SendQuickChat(_ context.Context, ask *rpcpb.RoomSendQuickChatAsk) (*rpcpb.RoomSendQuickChatAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorSendQuickChat(ask)
}

func (roomRpcImpl *RoomRpcImpl) SendEmoji(_ context.Context, ask *rpcpb.RoomSendEmojiAsk) (*rpcpb.RoomSendEmojiAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorSendEmoji(ask)
}

func (roomRpcImpl *RoomRpcImpl) SendVoice(_ context.Context, ask *rpcpb.RoomSendVoiceAsk) (*rpcpb.RoomSendVoiceAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorSendVoice(ask)
}

func (roomRpcImpl *RoomRpcImpl) ForceDissolveRoom(_ context.Context, ask *rpcpb.RoomForceDissolveAsk) (*rpcpb.RoomForceDissolveAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorForceDissolve(ask)
}

func (roomRpcImpl *RoomRpcImpl) GetRoomSnapshot(_ context.Context, ask *rpcpb.RoomGetSnapshotAsk) (*rpcpb.RoomGetSnapshotAnswer, error) {
	return roomRpcImpl.roomService.CallRoomActorGetSnapshot(ask)
}
