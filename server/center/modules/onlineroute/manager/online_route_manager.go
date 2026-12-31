package manager

import (
	"strings"

	"simplegoactor/server/center/modules/onlineroute/actor"
	"simplegoactor/server/center/modules/onlineroute/model"
	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/proto/rpcpb"
)

/*
全服在线路由管理器，在唯一 OnlineRouteActor 内串行维护玩家 -> Game 节点路由与跨节点顶号检测
*/
type OnlineRouteManager struct {
}

/*
功能: ensureInit 懒初始化在线路由映射表
*/
func (onlineRouteManager *OnlineRouteManager) ensureInit(onlineRouteActor *actor.OnlineRouteActor) {
	if onlineRouteActor.State.Account2SessionMap == nil {
		onlineRouteActor.State.Account2SessionMap = make(map[string]*model.OnlineSessionEntry)
	}
	if onlineRouteActor.State.Player2SessionMap == nil {
		onlineRouteActor.State.Player2SessionMap = make(map[int64]*model.OnlineSessionEntry)
	}
}

/*
功能: HandleRegisterOnline 登记账号/玩家最新在线位置，若存在旧会话则返回旧节点 ID 与旧会话 ID 供互踢
*/
func (onlineRouteManager *OnlineRouteManager) HandleRegisterOnline(
	onlineRouteActor *actor.OnlineRouteActor,
	registerAsk *rpcpb.CenterRegisterOnlineAsk,
) (*rpcpb.CenterRegisterOnlineAnswer, error) {
	onlineRouteManager.ensureInit(onlineRouteActor)
	accountKey := strings.TrimSpace(registerAsk.GetAccountKey())
	if accountKey == "" {
		return &rpcpb.CenterRegisterOnlineAnswer{Ok: false}, nil
	}

	// 1. 检查是否已有其他会话或跨 Game 节点占位
	answer := &rpcpb.CenterRegisterOnlineAnswer{Ok: true}
	if existing, exists := onlineRouteActor.State.Account2SessionMap[accountKey]; exists && existing != nil {
		if existing.GameNodeID != registerAsk.GetGameNodeId() || existing.SessionID != registerAsk.GetSessionId() {
			answer.HadOldSession = true
			answer.OldGameNodeId = existing.GameNodeID
			answer.OldSessionId = existing.SessionID
			answer.OldPlayerId = existing.PlayerID
		}
		if existing.PlayerID > 0 && existing.PlayerID != registerAsk.GetPlayerId() {
			delete(onlineRouteActor.State.Player2SessionMap, existing.PlayerID)
		}
	}

	// 2. 写入最新在线路由条目
	entry := &model.OnlineSessionEntry{
		AccountKey: accountKey,
		PlayerID:   registerAsk.GetPlayerId(),
		GameNodeID: registerAsk.GetGameNodeId(),
		SessionID:  registerAsk.GetSessionId(),
		UpdatedAt:  clock.NowMillis(),
	}
	onlineRouteActor.State.Account2SessionMap[accountKey] = entry
	if entry.PlayerID > 0 {
		onlineRouteActor.State.Player2SessionMap[entry.PlayerID] = entry
	}
	return answer, nil
}

/*
功能: HandleUnregisterOnline 会话断开或玩家下线时幂等注销在线路由（仅匹配当前 sessionID 才删除）
*/
func (onlineRouteManager *OnlineRouteManager) HandleUnregisterOnline(
	onlineRouteActor *actor.OnlineRouteActor,
	unregisterAsk *rpcpb.CenterUnregisterOnlineAsk,
) (*rpcpb.CenterUnregisterOnlineAnswer, error) {
	onlineRouteManager.ensureInit(onlineRouteActor)
	accountKey := strings.TrimSpace(unregisterAsk.GetAccountKey())
	if existing, exists := onlineRouteActor.State.Account2SessionMap[accountKey]; exists && existing != nil {
		if existing.GameNodeID == unregisterAsk.GetGameNodeId() && existing.SessionID == unregisterAsk.GetSessionId() {
			delete(onlineRouteActor.State.Account2SessionMap, accountKey)
			if existing.PlayerID > 0 {
				if curByPlayer, ok := onlineRouteActor.State.Player2SessionMap[existing.PlayerID]; ok && curByPlayer == existing {
					delete(onlineRouteActor.State.Player2SessionMap, existing.PlayerID)
				}
			}
		}
	}
	if unregisterAsk.GetPlayerId() > 0 {
		if curByPlayer, exists := onlineRouteActor.State.Player2SessionMap[unregisterAsk.GetPlayerId()]; exists && curByPlayer != nil {
			if curByPlayer.GameNodeID == unregisterAsk.GetGameNodeId() && curByPlayer.SessionID == unregisterAsk.GetSessionId() {
				delete(onlineRouteActor.State.Player2SessionMap, unregisterAsk.GetPlayerId())
			}
		}
	}
	return &rpcpb.CenterUnregisterOnlineAnswer{Ok: true}, nil
}

/*
功能: HandleQueryOnline 按 playerID 或 accountKey 查询玩家当前所在 Game 节点
*/
func (onlineRouteManager *OnlineRouteManager) HandleQueryOnline(
	onlineRouteActor *actor.OnlineRouteActor,
	queryAsk *rpcpb.CenterQueryOnlineAsk,
) (*rpcpb.CenterQueryOnlineAnswer, error) {
	onlineRouteManager.ensureInit(onlineRouteActor)
	var entry *model.OnlineSessionEntry
	if queryAsk.GetPlayerId() > 0 {
		entry = onlineRouteActor.State.Player2SessionMap[queryAsk.GetPlayerId()]
	}
	if entry == nil && strings.TrimSpace(queryAsk.GetAccountKey()) != "" {
		entry = onlineRouteActor.State.Account2SessionMap[strings.TrimSpace(queryAsk.GetAccountKey())]
	}
	if entry == nil {
		return &rpcpb.CenterQueryOnlineAnswer{Online: false}, nil
	}
	return &rpcpb.CenterQueryOnlineAnswer{
		Online:     true,
		PlayerId:   entry.PlayerID,
		AccountKey: entry.AccountKey,
		GameNodeId: entry.GameNodeID,
		SessionId:  entry.SessionID,
	}, nil
}

/*
功能: HandleShutdown 优雅停服关闭 OnlineRouteActor
*/
func (onlineRouteManager *OnlineRouteManager) HandleShutdown(
	onlineRouteActor *actor.OnlineRouteActor,
) (*rpcpb.CenterActorShutdownAnswer, error) {
	onlineRouteActor.Close()
	return &rpcpb.CenterActorShutdownAnswer{Ok: true}, nil
}
