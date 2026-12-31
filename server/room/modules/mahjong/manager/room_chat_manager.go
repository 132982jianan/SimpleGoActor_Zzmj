package manager

import (
	"strings"
	"unicode/utf8"

	"simplegoactor/server/common/config"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	roomactor "simplegoactor/server/room/modules/mahjong/actor"
	"simplegoactor/server/room/modules/mahjong/model"
)

/*
郑州麻将牌桌内聊天、郑州方言快捷语、25 表情与 Web 语音管理器
*/
type RoomChatManager struct {
	roomPushManager *RoomPushManager `inject:""` //向房内全员异步推送聊天广播
}

/*
功能: HandleSendChat 处理牌桌自由文字聊天请求并广播全桌
*/
func (roomChatManager *RoomChatManager) HandleSendChat(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomSendChatAsk,
) (*rpcpb.RoomSendChatAnswer, error) {
	room := roomActor.State.Room
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomSendChatAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	content := strings.TrimSpace(ask.GetContent())
	maxLen := int(config.Global().ChatMaxContentLen)
	if maxLen <= 0 {
		maxLen = 128
	}
	if content == "" || utf8.RuneCountInString(content) > maxLen {
		return &rpcpb.RoomSendChatAnswer{ErrorCode: int32(clientpb.ErrorCode_CHAT_CONTENT_INVALID)}, nil
	}
	roomChatManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_CHAT_PUSH, &clientpb.RoomChatPush{
		SenderId:  ask.GetPlayerId(),
		SeatIndex: seatIdx,
		Content:   content,
	}, define.MahjongSeatNone)
	return &rpcpb.RoomSendChatAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleSendQuickChat 处理郑州方言快捷短语聊天请求（校验 Luban QuickChatConfig）
*/
func (roomChatManager *RoomChatManager) HandleSendQuickChat(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomSendQuickChatAsk,
) (*rpcpb.RoomSendQuickChatAnswer, error) {
	room := roomActor.State.Room
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomSendQuickChatAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	if config.Tables().TbQuickChatConfig.Get(ask.GetChatId()) == nil {
		return &rpcpb.RoomSendQuickChatAnswer{ErrorCode: int32(clientpb.ErrorCode_CHAT_QUICK_ID_INVALID)}, nil
	}
	roomChatManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_QUICK_CHAT_PUSH, &clientpb.RoomQuickChatPush{
		SenderId:  ask.GetPlayerId(),
		SeatIndex: seatIdx,
		ChatId:    ask.GetChatId(),
	}, define.MahjongSeatNone)
	return &rpcpb.RoomSendQuickChatAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleSendEmoji 处理旧版 25 张牌桌表情包（0 ~ 24）广播请求
*/
func (roomChatManager *RoomChatManager) HandleSendEmoji(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomSendEmojiAsk,
) (*rpcpb.RoomSendEmojiAnswer, error) {
	room := roomActor.State.Room
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomSendEmojiAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	if ask.GetEmojiId() < define.EmojiMinID || ask.GetEmojiId() > define.EmojiMaxID {
		return &rpcpb.RoomSendEmojiAnswer{ErrorCode: int32(clientpb.ErrorCode_CHAT_EMOJI_ID_INVALID)}, nil
	}
	roomChatManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_EMOJI_PUSH, &clientpb.RoomEmojiPush{
		SenderId:  ask.GetPlayerId(),
		SeatIndex: seatIdx,
		EmojiId:   ask.GetEmojiId(),
	}, define.MahjongSeatNone)
	return &rpcpb.RoomSendEmojiAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: HandleSendVoice 处理牌桌 Web 语音消息广播请求
*/
func (roomChatManager *RoomChatManager) HandleSendVoice(
	roomActor *roomactor.RoomActor,
	ask *rpcpb.RoomSendVoiceAsk,
) (*rpcpb.RoomSendVoiceAnswer, error) {
	room := roomActor.State.Room
	seatIdx := findSeatIndexByPlayer(room, ask.GetPlayerId())
	if seatIdx < 0 {
		return &rpcpb.RoomSendVoiceAnswer{ErrorCode: int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM)}, nil
	}
	globalCfg := config.Global()
	if len(ask.GetAudioData()) == 0 ||
		len(ask.GetAudioData()) > int(globalCfg.VoiceMaxBytes) ||
		ask.GetDurationMs() <= 0 ||
		ask.GetDurationMs() > globalCfg.VoiceMaxDurationSec*1000 {
		return &rpcpb.RoomSendVoiceAnswer{ErrorCode: int32(clientpb.ErrorCode_CHAT_VOICE_INVALID)}, nil
	}
	roomChatManager.roomPushManager.BroadcastToRoom(room, clientpb.MsgId_ROOM_VOICE_PUSH, &clientpb.RoomVoicePush{
		SenderId:   ask.GetPlayerId(),
		SeatIndex:  seatIdx,
		MimeType:   ask.GetMimeType(),
		AudioData:  ask.GetAudioData(),
		DurationMs: ask.GetDurationMs(),
	}, define.MahjongSeatNone)
	return &rpcpb.RoomSendVoiceAnswer{ErrorCode: int32(clientpb.ErrorCode_ERROR_CODE_OK)}, nil
}

/*
功能: findSeatIndexByPlayer 查找玩家在房间的座位号（不存在返回 -1）
*/
func findSeatIndexByPlayer(room *model.RoomModel, playerID int64) int32 {
	if room == nil || playerID <= 0 {
		return define.MahjongSeatNone
	}
	for i := int32(0); i < define.MahjongSeatCount; i++ {
		if room.Seats[i] != nil && room.Seats[i].PlayerID == playerID {
			return i
		}
	}
	return define.MahjongSeatNone
}
