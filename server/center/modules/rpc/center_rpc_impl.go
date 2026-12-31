package rpc

import (
	"context"
	"log/slog"

	"google.golang.org/grpc"
	"google.golang.org/protobuf/proto"

	"simplegoactor/server/center/modules/areahall"
	"simplegoactor/server/center/modules/onlineroute"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	commonrpc "simplegoactor/server/common/rpc"
)

const globalClockDocID = "global_clock" //全局逻辑时钟 MongoDB 唯一主键

/*
Center 全局协调服对外 gRPC 接口实现（7 档区域大厅匹配与自定房目录、全服在线路由、世界喇叭与逻辑时钟）
*/
type CenterRpcImpl struct {
	rpcpb.UnimplementedCenterRpcServiceServer                                 //gRPC 生成的默认未实现服务基类
	areaHallService                           *areahall.AreaHallService       `inject:""` //处理 7 档区域大厅匹配队列、自定房与房号路由
	onlineRouteService                        *onlineroute.OnlineRouteService `inject:""` //处理全服在线路由与跨 Game 顶号查询
}

/*
功能: Name 返回服务名称
*/
func (centerRpcImpl *CenterRpcImpl) Name() string {
	return "CenterRpcImpl"
}

/*
功能: Order 返回业务服务启动优先级
*/
func (centerRpcImpl *CenterRpcImpl) Order() int {
	return di.OrderBusiness
}

/*
功能: Init 启动时从 MongoDB 恢复全集群逻辑时钟偏移量
*/
func (centerRpcImpl *CenterRpcImpl) Init() error {
	if mongo.Db.DbGlobalClock != nil {
		clockDoc, err := mongo.Db.DbGlobalClock.FindOne(globalClockDocID)
		if err == nil && clockDoc != nil {
			clock.SetOffsetMillis(clockDoc.OffsetMillis)
			slog.Info("restored global logical clock offset from mongodb", "offsetMs", clockDoc.OffsetMillis)
		}
	}
	return nil
}

/*
功能: Start 无额外动作
*/
func (centerRpcImpl *CenterRpcImpl) Start() error {
	return nil
}

/*
功能: Stop 无额外动作
*/
func (centerRpcImpl *CenterRpcImpl) Stop() error {
	return nil
}

/*
功能: RegisterGRPC 向公共 gRPC 服务器注册 CenterRpcService
*/
func (centerRpcImpl *CenterRpcImpl) RegisterGRPC(grpcServer *grpc.Server) {
	rpcpb.RegisterCenterRpcServiceServer(grpcServer, centerRpcImpl)
}

func (centerRpcImpl *CenterRpcImpl) GetAreaHallList(_ context.Context, ask *rpcpb.CenterGetAreaHallListAsk) (*rpcpb.CenterGetAreaHallListAnswer, error) {
	return centerRpcImpl.areaHallService.CallAreaHallActorGetList(ask)
}

func (centerRpcImpl *CenterRpcImpl) EnterAreaHall(_ context.Context, ask *rpcpb.CenterEnterAreaHallAsk) (*rpcpb.CenterEnterAreaHallAnswer, error) {
	return centerRpcImpl.areaHallService.CallAreaHallActorEnter(ask)
}

func (centerRpcImpl *CenterRpcImpl) LeaveAreaHall(_ context.Context, ask *rpcpb.CenterLeaveAreaHallAsk) (*rpcpb.CenterLeaveAreaHallAnswer, error) {
	return centerRpcImpl.areaHallService.CallAreaHallActorLeave(ask)
}

func (centerRpcImpl *CenterRpcImpl) ListCustomRooms(_ context.Context, ask *rpcpb.CenterListCustomRoomsAsk) (*rpcpb.CenterListCustomRoomsAnswer, error) {
	return centerRpcImpl.areaHallService.CallAreaHallActorListCustomRooms(ask)
}

func (centerRpcImpl *CenterRpcImpl) AllocCustomRoom(_ context.Context, ask *rpcpb.CenterAllocCustomRoomAsk) (*rpcpb.CenterAllocCustomRoomAnswer, error) {
	return centerRpcImpl.areaHallService.CallAreaHallActorAllocCustomRoom(ask)
}

func (centerRpcImpl *CenterRpcImpl) QueryRoomRoute(_ context.Context, ask *rpcpb.CenterQueryRoomRouteAsk) (*rpcpb.CenterQueryRoomRouteAnswer, error) {
	return centerRpcImpl.areaHallService.CallAreaHallActorQueryRoomRoute(ask)
}

func (centerRpcImpl *CenterRpcImpl) UpdateRoomMeta(_ context.Context, ask *rpcpb.CenterUpdateRoomMetaAsk) (*rpcpb.CenterUpdateRoomMetaAnswer, error) {
	return centerRpcImpl.areaHallService.CallAreaHallActorUpdateRoomMeta(ask)
}

func (centerRpcImpl *CenterRpcImpl) ReleaseRoomRoute(_ context.Context, ask *rpcpb.CenterReleaseRoomRouteAsk) (*rpcpb.CenterReleaseRoomRouteAnswer, error) {
	return centerRpcImpl.areaHallService.CallAreaHallActorReleaseRoomRoute(ask)
}

func (centerRpcImpl *CenterRpcImpl) ListActiveRooms(_ context.Context, ask *rpcpb.CenterListActiveRoomsAsk) (*rpcpb.CenterListActiveRoomsAnswer, error) {
	return centerRpcImpl.areaHallService.CallAreaHallActorListActiveRooms(ask)
}

func (centerRpcImpl *CenterRpcImpl) RegisterOnlinePlayer(_ context.Context, ask *rpcpb.CenterRegisterOnlineAsk) (*rpcpb.CenterRegisterOnlineAnswer, error) {
	return centerRpcImpl.onlineRouteService.CallOnlineRouteActorRegister(ask)
}

func (centerRpcImpl *CenterRpcImpl) UnregisterOnlinePlayer(_ context.Context, ask *rpcpb.CenterUnregisterOnlineAsk) (*rpcpb.CenterUnregisterOnlineAnswer, error) {
	return centerRpcImpl.onlineRouteService.CallOnlineRouteActorUnregister(ask)
}

func (centerRpcImpl *CenterRpcImpl) QueryOnlinePlayer(_ context.Context, ask *rpcpb.CenterQueryOnlineAsk) (*rpcpb.CenterQueryOnlineAnswer, error) {
	return centerRpcImpl.onlineRouteService.CallOnlineRouteActorQuery(ask)
}

/*
功能: BroadcastWorldSpeaker 全服世界喇叭广播，扇出异步推送至所有健康在线 Game 节点
*/
func (centerRpcImpl *CenterRpcImpl) BroadcastWorldSpeaker(_ context.Context, ask *rpcpb.CenterBroadcastWorldSpeakerAsk) (*rpcpb.CenterBroadcastWorldSpeakerAnswer, error) {
	body, err := proto.Marshal(&clientpb.WorldSpeakerPush{
		SenderId:    ask.GetSenderId(),
		SenderName:  ask.GetSenderName(),
		Content:     ask.GetContent(),
		TimestampMs: ask.GetTimestampMs(),
	})
	if err != nil {
		return &rpcpb.CenterBroadcastWorldSpeakerAnswer{Ok: false}, nil
	}
	commonrpc.BroadcastGames(rpcpb.GameRpcServiceClient.PushClientMsg, &rpcpb.GamePushClientMsgAsk{
		Broadcast: true,
		MsgId:     int32(clientpb.MsgId_WORLD_SPEAKER_PUSH),
		Body:      body,
	})
	return &rpcpb.CenterBroadcastWorldSpeakerAnswer{Ok: true}, nil
}

/*
功能: SyncClockAdvance 管理员调整全集群逻辑时钟偏移量、落盘并异步广播至全部在线 Game 节点
*/
func (centerRpcImpl *CenterRpcImpl) SyncClockAdvance(_ context.Context, ask *rpcpb.CenterSyncClockAdvanceAsk) (*rpcpb.CenterSyncClockAdvanceAnswer, error) {
	var newOffset int64
	if ask.GetResetZero() {
		newOffset = 0
	} else {
		newOffset = clock.OffsetMillis() + ask.GetDeltaMs()
	}
	clock.SetOffsetMillis(newOffset)

	if mongo.Db.DbGlobalClock != nil {
		_ = mongo.Db.DbGlobalClock.Replace(globalClockDocID, &db.DbGlobalClock{
			ID:           globalClockDocID,
			OffsetMillis: newOffset,
			UpdatedAt:    clock.NowMillis(),
		})
	}
	commonrpc.BroadcastGames(rpcpb.GameRpcServiceClient.SyncClockOffset, &rpcpb.GameSyncClockOffsetAsk{
		OffsetMs: newOffset,
	})
	return &rpcpb.CenterSyncClockAdvanceAnswer{
		Ok:           true,
		OffsetMs:     newOffset,
		ServerTimeMs: clock.NowMillis(),
	}, nil
}

/*
功能: GetClockOffset 返回集群当前全局逻辑时钟偏移与时间戳
*/
func (centerRpcImpl *CenterRpcImpl) GetClockOffset(_ context.Context, _ *rpcpb.CenterGetClockOffsetAsk) (*rpcpb.CenterGetClockOffsetAnswer, error) {
	return &rpcpb.CenterGetClockOffsetAnswer{
		OffsetMs:     clock.OffsetMillis(),
		ServerTimeMs: clock.NowMillis(),
	}, nil
}
