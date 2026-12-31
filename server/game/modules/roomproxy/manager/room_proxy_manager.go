package manager

import (
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/game/modules/player"
	playeractor "simplegoactor/server/game/modules/player/actor"
	roomproxyutil "simplegoactor/server/game/modules/roomproxy/util"
)

/*
Game -> 独立 Room 节点郑州麻将牌桌指令代理管理器（在 PlayerActor 内校验在房路由并转发 gRPC）
*/
type RoomProxyManager struct {
	playerService *player.PlayerService `inject:""` //向在线玩家回发指令响应与同步落盘离房状态
}

func (roomProxyManager *RoomProxyManager) resolveRoomRoute(playerActor *playeractor.PlayerActor) (string, int32, clientpb.ErrorCode) {
	playerModel := playerActor.State.Player
	roomID := playerModel.Doc.CurrentRoomID
	if roomID == "" {
		return "", 0, clientpb.ErrorCode_LOBBY_NOT_IN_ROOM
	}
	if playerModel.ActiveRoomNodeID > 0 {
		return roomID, playerModel.ActiveRoomNodeID, clientpb.ErrorCode_ERROR_CODE_OK
	}
	routeAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryRoomRoute, &rpcpb.CenterQueryRoomRouteAsk{RoomId: roomID})
	if err != nil || routeAns == nil {
		return "", 0, clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE
	}
	if !routeAns.GetFound() {
		playerModel.Doc.CurrentRoomID = ""
		playerModel.ActiveRoomNodeID = 0
		playerModel.Dirty = true
		roomProxyManager.playerService.SavePlayerNow(playerActor)
		return "", 0, clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND
	}
	playerModel.ActiveRoomNodeID = routeAns.GetRoomNodeId()
	return roomID, routeAns.GetRoomNodeId(), clientpb.ErrorCode_ERROR_CODE_OK
}

func (roomProxyManager *RoomProxyManager) HandleRoomReady(playerActor *playeractor.PlayerActor, req *clientpb.RoomReadyReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_READY_RESP, &clientpb.RoomReadyResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.Ready, &rpcpb.RoomReadyAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		Ready:    req.GetReady(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_READY_RESP, &clientpb.RoomReadyResp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomRollDice1(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_ROLL_DICE_1_RESP, &clientpb.RoomRollDice1Resp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.RollDice1, &rpcpb.RoomRollDice1Ask{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_ROLL_DICE_1_RESP, &clientpb.RoomRollDice1Resp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomRollDice2(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_ROLL_DICE_2_RESP, &clientpb.RoomRollDice2Resp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.RollDice2, &rpcpb.RoomRollDice2Ask{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_ROLL_DICE_2_RESP, &clientpb.RoomRollDice2Resp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomChuPai(playerActor *playeractor.PlayerActor, req *clientpb.RoomChuPaiReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_CHU_PAI_RESP, &clientpb.RoomChuPaiResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.ChuPai, &rpcpb.RoomChuPaiAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		Tile:     req.GetTile(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_CHU_PAI_RESP, &clientpb.RoomChuPaiResp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomPeng(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_PENG_RESP, &clientpb.RoomPengResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.Peng, &rpcpb.RoomPengAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_PENG_RESP, &clientpb.RoomPengResp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomGang(playerActor *playeractor.PlayerActor, req *clientpb.RoomGangReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_GANG_RESP, &clientpb.RoomGangResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.Gang, &rpcpb.RoomGangAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		Tile:     req.GetTile(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_GANG_RESP, &clientpb.RoomGangResp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomHu(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_HU_RESP, &clientpb.RoomHuResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.Hu, &rpcpb.RoomHuAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_HU_RESP, &clientpb.RoomHuResp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomGuo(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_GUO_RESP, &clientpb.RoomGuoResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.Guo, &rpcpb.RoomGuoAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_GUO_RESP, &clientpb.RoomGuoResp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomLeave(playerActor *playeractor.PlayerActor) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_LEAVE_RESP, &clientpb.RoomLeaveResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.LeaveRoom, &rpcpb.RoomLeaveAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
	})
	code := roomproxyutil.ResolveRpcErrorCode(err, ans)
	if code == clientpb.ErrorCode_ERROR_CODE_OK {
		playerActor.State.Player.Doc.CurrentRoomID = ""
		playerActor.State.Player.Doc.ActiveAreaID = 0
		playerActor.State.Player.ActiveRoomNodeID = 0
		playerActor.State.Player.Dirty = true
		roomProxyManager.playerService.SavePlayerNow(playerActor)
	}
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_LEAVE_RESP, &clientpb.RoomLeaveResp{Code: code})
}

func (roomProxyManager *RoomProxyManager) HandleRoomTrustee(playerActor *playeractor.PlayerActor, req *clientpb.RoomTrusteeReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_TRUSTEE_RESP, &clientpb.RoomTrusteeResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.ToggleTrustee, &rpcpb.RoomToggleTrusteeAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		Enable:   req.GetEnable(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_TRUSTEE_RESP, &clientpb.RoomTrusteeResp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomChat(playerActor *playeractor.PlayerActor, req *clientpb.RoomChatReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_CHAT_RESP, &clientpb.RoomChatResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.SendChat, &rpcpb.RoomSendChatAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		Content:  req.GetContent(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_CHAT_RESP, &clientpb.RoomChatResp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomQuickChat(playerActor *playeractor.PlayerActor, req *clientpb.RoomQuickChatReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_QUICK_CHAT_RESP, &clientpb.RoomQuickChatResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.SendQuickChat, &rpcpb.RoomSendQuickChatAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		ChatId:   req.GetChatId(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_QUICK_CHAT_RESP, &clientpb.RoomQuickChatResp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomEmoji(playerActor *playeractor.PlayerActor, req *clientpb.RoomEmojiReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_EMOJI_RESP, &clientpb.RoomEmojiResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.SendEmoji, &rpcpb.RoomSendEmojiAsk{
		RoomId:   roomID,
		PlayerId: playerActor.ID.PlayerID,
		EmojiId:  req.GetEmojiId(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_EMOJI_RESP, &clientpb.RoomEmojiResp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}

func (roomProxyManager *RoomProxyManager) HandleRoomVoice(playerActor *playeractor.PlayerActor, req *clientpb.RoomVoiceReq) {
	roomID, roomNodeID, errCode := roomProxyManager.resolveRoomRoute(playerActor)
	if errCode != clientpb.ErrorCode_ERROR_CODE_OK {
		roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_VOICE_RESP, &clientpb.RoomVoiceResp{Code: errCode})
		return
	}
	ans, err := rpc.CallRoom(roomNodeID, rpcpb.RoomRpcServiceClient.SendVoice, &rpcpb.RoomSendVoiceAsk{
		RoomId:     roomID,
		PlayerId:   playerActor.ID.PlayerID,
		MimeType:   req.GetMimeType(),
		AudioData:  req.GetAudioData(),
		DurationMs: req.GetDurationMs(),
	})
	roomProxyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_VOICE_RESP, &clientpb.RoomVoiceResp{
		Code: roomproxyutil.ResolveRpcErrorCode(err, ans),
	})
}
