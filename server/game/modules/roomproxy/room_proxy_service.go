package roomproxy

import (
	"simplegoactor/server/common/proto/clientpb"
	playeractor "simplegoactor/server/game/modules/player/actor"
	"simplegoactor/server/game/modules/roomproxy/manager"
)

/*
郑州麻将牌桌代理领域对外唯一服务入口（负责将客户端牌桌与社交指令转发至目标独立 Room 节点）
*/
type RoomProxyService struct {
	roomProxyManager *manager.RoomProxyManager `inject:""` //执行房间路由解析与 Room gRPC 指令转发
}

func (roomProxyService *RoomProxyService) HandleRoomReady(playerActor *playeractor.PlayerActor, req *clientpb.RoomReadyReq) {
	roomProxyService.roomProxyManager.HandleRoomReady(playerActor, req)
}

func (roomProxyService *RoomProxyService) HandleRoomRollDice1(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomRollDice1(playerActor)
}

func (roomProxyService *RoomProxyService) HandleRoomRollDice2(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomRollDice2(playerActor)
}

func (roomProxyService *RoomProxyService) HandleRoomChuPai(playerActor *playeractor.PlayerActor, req *clientpb.RoomChuPaiReq) {
	roomProxyService.roomProxyManager.HandleRoomChuPai(playerActor, req)
}

func (roomProxyService *RoomProxyService) HandleRoomPeng(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomPeng(playerActor)
}

func (roomProxyService *RoomProxyService) HandleRoomGang(playerActor *playeractor.PlayerActor, req *clientpb.RoomGangReq) {
	roomProxyService.roomProxyManager.HandleRoomGang(playerActor, req)
}

func (roomProxyService *RoomProxyService) HandleRoomHu(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomHu(playerActor)
}

func (roomProxyService *RoomProxyService) HandleRoomGuo(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomGuo(playerActor)
}

func (roomProxyService *RoomProxyService) HandleRoomLeave(playerActor *playeractor.PlayerActor) {
	roomProxyService.roomProxyManager.HandleRoomLeave(playerActor)
}

func (roomProxyService *RoomProxyService) HandleRoomTrustee(playerActor *playeractor.PlayerActor, req *clientpb.RoomTrusteeReq) {
	roomProxyService.roomProxyManager.HandleRoomTrustee(playerActor, req)
}

func (roomProxyService *RoomProxyService) HandleRoomChat(playerActor *playeractor.PlayerActor, req *clientpb.RoomChatReq) {
	roomProxyService.roomProxyManager.HandleRoomChat(playerActor, req)
}

func (roomProxyService *RoomProxyService) HandleRoomQuickChat(playerActor *playeractor.PlayerActor, req *clientpb.RoomQuickChatReq) {
	roomProxyService.roomProxyManager.HandleRoomQuickChat(playerActor, req)
}

func (roomProxyService *RoomProxyService) HandleRoomEmoji(playerActor *playeractor.PlayerActor, req *clientpb.RoomEmojiReq) {
	roomProxyService.roomProxyManager.HandleRoomEmoji(playerActor, req)
}

func (roomProxyService *RoomProxyService) HandleRoomVoice(playerActor *playeractor.PlayerActor, req *clientpb.RoomVoiceReq) {
	roomProxyService.roomProxyManager.HandleRoomVoice(playerActor, req)
}
