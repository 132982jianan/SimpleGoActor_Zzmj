package rpc

import (
	"context"
	"sync/atomic"

	"google.golang.org/grpc"

	"simplegoactor/server/common/etcd"
	"simplegoactor/server/common/proto/rpcpb"
)

var defaultClusterRef atomic.Pointer[Cluster]

/*
功能: setDefaultCluster 设置全局默认跨进程 RPC Cluster 单例引用
*/
func setDefaultCluster(cluster *Cluster) {
	defaultClusterRef.Store(cluster)
}

/*
功能: defaultCluster 获取全局默认跨进程 RPC Cluster 单例实例
*/
func defaultCluster() *Cluster {
	cluster := defaultClusterRef.Load()
	if cluster == nil {
		panic("rpc cluster not initialized: ensure Cluster.Init() has run via di.Container")
	}
	return cluster
}

/*
功能: HasDefaultCluster 返回全局 Cluster 门面是否已初始化（便于纯单元测试判断）
*/
func HasDefaultCluster() bool {
	return defaultClusterRef.Load() != nil
}

/*
功能: ListHealthyNodes 返回指定节点类型当前健康在线节点列表
*/
func ListHealthyNodes(nodeKind etcd.NodeKind) []etcd.NodeInfo {
	cluster := defaultClusterRef.Load()
	if cluster == nil || cluster.nodeSubscriber == nil {
		return nil
	}
	return cluster.nodeSubscriber.ListHealthyNodes(nodeKind)
}

/*
功能: GetHealthyGameNode 按节点槽位 ID 查询健康 Game 节点元数据
*/
func GetHealthyGameNode(gameNodeID int32) (etcd.NodeInfo, bool) {
	cluster := defaultClusterRef.Load()
	if cluster == nil || cluster.nodeSubscriber == nil {
		return etcd.NodeInfo{}, false
	}
	return cluster.nodeSubscriber.GetNodeInfo(etcd.NodeKindGame, gameNodeID)
}

/*
功能: GetHealthyRoomNode 按节点槽位 ID 查询健康 Room 节点元数据
*/
func GetHealthyRoomNode(roomNodeID int32) (etcd.NodeInfo, bool) {
	cluster := defaultClusterRef.Load()
	if cluster == nil || cluster.nodeSubscriber == nil {
		return etcd.NodeInfo{}, false
	}
	return cluster.nodeSubscriber.GetNodeInfo(etcd.NodeKindRoom, roomNodeID)
}

// ==================== 强类型节点快捷调用（Game / Room / Center） ====================

/*
功能: CallGame 向指定槽位 ID 的 Game 接入与大厅服发起同步 gRPC 调用
*/
func CallGame[Req any, Resp any](
	gameNodeID int32,
	method func(rpcpb.GameRpcServiceClient, context.Context, Req, ...grpc.CallOption) (Resp, error),
	rpcRequest Req,
) (Resp, error) {
	return CallNode(defaultCluster(), etcd.NodeKindGame, gameNodeID, rpcpb.NewGameRpcServiceClient,
		func(callContext context.Context, gameRpcClient rpcpb.GameRpcServiceClient) (Resp, error) {
			return method(gameRpcClient, callContext, rpcRequest)
		},
	)
}

/*
功能: PostGame 向指定槽位 ID 的 Game 节点发起保序异步 fire-and-forget gRPC 投递
*/
func PostGame[Req any, Resp any](
	gameNodeID int32,
	method func(rpcpb.GameRpcServiceClient, context.Context, Req, ...grpc.CallOption) (Resp, error),
	rpcRequest Req,
) {
	if !HasDefaultCluster() {
		return
	}
	PostNode(defaultCluster(), "PostGame", etcd.NodeKindGame, gameNodeID, rpcpb.NewGameRpcServiceClient,
		func(callContext context.Context, gameRpcClient rpcpb.GameRpcServiceClient) error {
			_, err := method(gameRpcClient, callContext, rpcRequest)
			return err
		},
	)
}

/*
功能: BroadcastGames 向全部健康在线 Game 节点异步广播 gRPC 调用
*/
func BroadcastGames[Req any, Resp any](
	method func(rpcpb.GameRpcServiceClient, context.Context, Req, ...grpc.CallOption) (Resp, error),
	rpcRequest Req,
) {
	for _, gameNode := range ListHealthyNodes(etcd.NodeKindGame) {
		PostGame(gameNode.RoutingID(), method, rpcRequest)
	}
}

/*
功能: CallRoom 向指定槽位 ID 的独立 Room 麻将房间服发起同步 gRPC 调用
*/
func CallRoom[Req any, Resp any](
	roomNodeID int32,
	method func(rpcpb.RoomRpcServiceClient, context.Context, Req, ...grpc.CallOption) (Resp, error),
	rpcRequest Req,
) (Resp, error) {
	return CallNode(defaultCluster(), etcd.NodeKindRoom, roomNodeID, rpcpb.NewRoomRpcServiceClient,
		func(callContext context.Context, roomRpcClient rpcpb.RoomRpcServiceClient) (Resp, error) {
			return method(roomRpcClient, callContext, rpcRequest)
		},
	)
}

/*
功能: PostRoom 向指定槽位 ID 的独立 Room 麻将房间服发起保序异步 fire-and-forget gRPC 投递
*/
func PostRoom[Req any, Resp any](
	roomNodeID int32,
	method func(rpcpb.RoomRpcServiceClient, context.Context, Req, ...grpc.CallOption) (Resp, error),
	rpcRequest Req,
) {
	if !HasDefaultCluster() {
		return
	}
	PostNode(defaultCluster(), "PostRoom", etcd.NodeKindRoom, roomNodeID, rpcpb.NewRoomRpcServiceClient,
		func(callContext context.Context, roomRpcClient rpcpb.RoomRpcServiceClient) error {
			_, err := method(roomRpcClient, callContext, rpcRequest)
			return err
		},
	)
}

/*
功能: BroadcastRooms 向全部健康在线 Room 节点异步广播 gRPC 调用
*/
func BroadcastRooms[Req any, Resp any](
	method func(rpcpb.RoomRpcServiceClient, context.Context, Req, ...grpc.CallOption) (Resp, error),
	rpcRequest Req,
) {
	if !HasDefaultCluster() {
		return
	}
	for _, roomNode := range ListHealthyNodes(etcd.NodeKindRoom) {
		PostRoom(roomNode.RoutingID(), method, rpcRequest)
	}
}

/*
功能: CallCenter 轮询选取健康 Center 全局协调服发起同步 gRPC 调用
*/
func CallCenter[Req any, Resp any](
	method func(rpcpb.CenterRpcServiceClient, context.Context, Req, ...grpc.CallOption) (Resp, error),
	rpcRequest Req,
) (Resp, error) {
	return CallAny(defaultCluster(), etcd.NodeKindCenter, rpcpb.NewCenterRpcServiceClient,
		func(callContext context.Context, centerRpcClient rpcpb.CenterRpcServiceClient) (Resp, error) {
			return method(centerRpcClient, callContext, rpcRequest)
		},
	)
}

/*
功能: PostCenter 轮询选取健康 Center 全局协调服发起异步 fire-and-forget gRPC 投递
*/
func PostCenter[Req any, Resp any](
	method func(rpcpb.CenterRpcServiceClient, context.Context, Req, ...grpc.CallOption) (Resp, error),
	rpcRequest Req,
) {
	if !HasDefaultCluster() {
		return
	}
	PostAny(defaultCluster(), "PostCenter", etcd.NodeKindCenter, rpcpb.NewCenterRpcServiceClient,
		func(callContext context.Context, centerRpcClient rpcpb.CenterRpcServiceClient) error {
			_, err := method(centerRpcClient, callContext, rpcRequest)
			return err
		},
	)
}

/*
功能: CallRuntimeStats 向集群任意指定节点查询 Go 运行态内存、Goroutine 与各 ActorGroup 统计
*/
func CallRuntimeStats(nodeKind etcd.NodeKind, routingID int32) (*rpcpb.NodeGetRuntimeStatsAnswer, error) {
	return CallNode(defaultCluster(), nodeKind, routingID, rpcpb.NewNodeRuntimeRpcServiceClient,
		func(callContext context.Context, runtimeClient rpcpb.NodeRuntimeRpcServiceClient) (*rpcpb.NodeGetRuntimeStatsAnswer, error) {
			return runtimeClient.GetRuntimeStats(callContext, &rpcpb.NodeGetRuntimeStatsAsk{})
		},
	)
}

/*
功能: CallConfigSnapshots 向集群任意指定节点查询已加载与监听的配置中心快照
*/
func CallConfigSnapshots(
	nodeKind etcd.NodeKind,
	routingID int32,
	ask *rpcpb.NodeGetConfigSnapshotsAsk,
) (*rpcpb.NodeGetConfigSnapshotsAnswer, error) {
	if ask == nil {
		ask = &rpcpb.NodeGetConfigSnapshotsAsk{}
	}
	return CallNode(defaultCluster(), nodeKind, routingID, rpcpb.NewNodeRuntimeRpcServiceClient,
		func(callContext context.Context, runtimeClient rpcpb.NodeRuntimeRpcServiceClient) (*rpcpb.NodeGetConfigSnapshotsAnswer, error) {
			return runtimeClient.GetConfigSnapshots(callContext, ask)
		},
	)
}

/*
功能: PostAsync 向全局 Cluster 投递异步保序任务
*/
func PostAsync(label string, task func()) {
	if !HasDefaultCluster() {
		go task()
		return
	}
	defaultCluster().PostAsync(label, task)
}
