package manager

import (
	"log/slog"

	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
Room -> Game / Center 跨节点异步推包与状态上报管理器（全走异步 PostGame / PostCenter，严格防环路死锁）
*/
type RoomPushManager struct {
}

/*
功能: SendToSeat 定向向房间内指定在线座位推送客户端 Protobuf 消息
*/
func (roomPushManager *RoomPushManager) SendToSeat(
	room *model.RoomModel,
	seatIndex int32,
	msgID clientpb.MsgId,
	protoMsg proto.Message,
) {
	if room == nil || seatIndex < 0 || seatIndex >= define.MahjongSeatCount || protoMsg == nil {
		return
	}
	seat := room.Seats[seatIndex]
	if seat == nil || seat.PlayerID <= 0 || !seat.Online || seat.GameNodeID <= 0 {
		return
	}
	bodyBytes, err := proto.Marshal(protoMsg)
	if err != nil {
		slog.Error("marshal room push proto failed", "roomId", room.RoomID, "msgId", msgID.String(), "error", err)
		return
	}
	rpc.PostGame(seat.GameNodeID, rpcpb.GameRpcServiceClient.PushClientMsg, &rpcpb.GamePushClientMsgAsk{
		PlayerIds: []int64{seat.PlayerID},
		MsgId:     int32(msgID),
		Body:      bodyBytes,
	})
}

/*
功能: BroadcastToRoom 向房间内全部在线座位广播消息（excludeSeat >= 0 时排除指定座位，按 GameNodeID 分组合并 RPC）
*/
func (roomPushManager *RoomPushManager) BroadcastToRoom(
	room *model.RoomModel,
	msgID clientpb.MsgId,
	protoMsg proto.Message,
	excludeSeat int32,
) {
	if room == nil || protoMsg == nil {
		return
	}
	bodyBytes, err := proto.Marshal(protoMsg)
	if err != nil {
		slog.Error("marshal room broadcast proto failed", "roomId", room.RoomID, "msgId", msgID.String(), "error", err)
		return
	}

	node2Players := make(map[int32][]int64, define.MahjongSeatCount)
	for i := int32(0); i < define.MahjongSeatCount; i++ {
		if i == excludeSeat {
			continue
		}
		seat := room.Seats[i]
		if seat == nil || seat.PlayerID <= 0 || !seat.Online || seat.GameNodeID <= 0 {
			continue
		}
		node2Players[seat.GameNodeID] = append(node2Players[seat.GameNodeID], seat.PlayerID)
	}
	for gameNodeID, playerIDs := range node2Players {
		rpc.PostGame(gameNodeID, rpcpb.GameRpcServiceClient.PushClientMsg, &rpcpb.GamePushClientMsgAsk{
			PlayerIds: playerIDs,
			MsgId:     int32(msgID),
			Body:      bodyBytes,
		})
	}
}

/*
功能: PostCenterUpdateMeta 异步上报 Center 刷新自定房人数、房主与开局状态
*/
func (roomPushManager *RoomPushManager) PostCenterUpdateMeta(room *model.RoomModel) {
	if room == nil {
		return
	}
	var playerCount int32
	ownerName := ""
	var ownerSex int32
	ownerAvatar := ""
	for _, seat := range room.Seats {
		if seat != nil && seat.PlayerID > 0 {
			playerCount++
			if seat.PlayerID == room.OwnerID {
				ownerName = seat.Nickname
				ownerSex = seat.Sex
				ownerAvatar = seat.HeadImgURL
			}
		}
	}
	rpc.PostCenter(rpcpb.CenterRpcServiceClient.UpdateRoomMeta, &rpcpb.CenterUpdateRoomMetaAsk{
		RoomId:      room.RoomID,
		RoomUuid:    room.RoomUUID,
		OwnerId:     room.OwnerID,
		OwnerName:   ownerName,
		OwnerSex:    ownerSex,
		OwnerAvatar: ownerAvatar,
		PlayerCount: playerCount,
		Playing:     room.Round != nil,
	})
}

/*
功能: PostCenterReleaseRoute 异步通知 Center 释放房间号路由与负载计数
*/
func (roomPushManager *RoomPushManager) PostCenterReleaseRoute(room *model.RoomModel, roomNodeID int32) {
	if room == nil {
		return
	}
	rpc.PostCenter(rpcpb.CenterRpcServiceClient.ReleaseRoomRoute, &rpcpb.CenterReleaseRoomRouteAsk{
		RoomId:     room.RoomID,
		RoomUuid:   room.RoomUUID,
		RoomNodeId: roomNodeID,
		AreaId:     room.AreaID,
	})
}

/*
功能: PostGameNotifyRoomEnded 异步通知指定玩家所在 Game 节点清理当前房号
*/
func (roomPushManager *RoomPushManager) PostGameNotifyRoomEnded(seat *model.RoomSeatModel, roomID string, reason string) {
	if seat == nil || seat.PlayerID <= 0 || seat.GameNodeID <= 0 {
		return
	}
	rpc.PostGame(seat.GameNodeID, rpcpb.GameRpcServiceClient.NotifyRoomEnded, &rpcpb.GameNotifyRoomEndedAsk{
		PlayerId: seat.PlayerID,
		RoomId:   roomID,
		Reason:   reason,
	})
}

/*
功能: PostGameSettleRoundCoins 异步通知指定玩家所在 Game 节点由 PlayerActor 串行入账小局金币、4% 抽水与战绩摘要
*/
func (roomPushManager *RoomPushManager) PostGameSettleRoundCoins(
	seat *model.RoomSeatModel,
	room *model.RoomModel,
	gameIndex int32,
	coinsDelta int64,
	taxCoins int64,
	historySummaryRaw []byte,
) {
	if seat == nil || seat.PlayerID <= 0 || seat.GameNodeID <= 0 || room == nil {
		return
	}
	rpc.PostGame(seat.GameNodeID, rpcpb.GameRpcServiceClient.SettleRoundCoins, &rpcpb.GameSettleRoundCoinsAsk{
		PlayerId:          seat.PlayerID,
		AreaId:            room.AreaID,
		RoomId:            room.RoomID,
		GameIndex:         gameIndex,
		CoinsDelta:        coinsDelta,
		TaxCoins:          taxCoins,
		HistorySummaryRaw: historySummaryRaw,
	})
}
