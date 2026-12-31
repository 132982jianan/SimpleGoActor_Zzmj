package manager

import (
	"fmt"
	"strings"
	"unicode/utf8"

	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/config"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/define"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	"simplegoactor/server/game/modules/player"
	playeractor "simplegoactor/server/game/modules/player/actor"
)

/*
郑州麻将大厅领域管理器（7 档选场匹配、第 7 档自定房建房/加入/分页、本地商城、世界喇叭、断线重连与战绩回放）
*/
type LobbyManager struct {
	appConfig     *config.AppConfig     `inject:""` //读取本 Game 节点槽位 ID
	playerService *player.PlayerService `inject:""` //发包、落盘与写金币变动流水
}

/*
功能: HandleGetPlayerStatus 刷新玩家金币/大洋/喇叭与当前场次/房号
*/
func (lobbyManager *LobbyManager) HandleGetPlayerStatus(playerActor *playeractor.PlayerActor) {
	doc := playerActor.State.Player.Doc
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_PLAYER_STATUS_RESP, &clientpb.GetPlayerStatusResp{
		Code:         clientpb.ErrorCode_ERROR_CODE_OK,
		Coins:        doc.Coins,
		Beans:        doc.Beans,
		Speakers:     doc.Speakers,
		ActiveAreaId: doc.ActiveAreaID,
		ActiveRoomId: doc.CurrentRoomID,
	})
}

/*
功能: HandleGetAreaHallList 拉取 7 个区域大厅实时在线人数与底分配置
*/
func (lobbyManager *LobbyManager) HandleGetAreaHallList(playerActor *playeractor.PlayerActor) {
	ans, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.GetAreaHallList, &rpcpb.CenterGetAreaHallListAsk{})
	if err != nil || ans == nil || !ans.GetOk() {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_AREA_HALL_LIST_RESP, &clientpb.GetAreaHallListResp{
			Code: clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE,
		})
		return
	}
	resp := &clientpb.GetAreaHallListResp{}
	_ = proto.Unmarshal(ans.GetAreaHallListRaw(), resp)
	resp.Code = clientpb.ErrorCode_ERROR_CODE_OK
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_AREA_HALL_LIST_RESP, resp)
}

/*
功能: HandleEnterAreaHall 进入指定区域大厅（1~6 进匹配队列；7 进自定场并返回第 1 页自定房列表）
*/
func (lobbyManager *LobbyManager) HandleEnterAreaHall(playerActor *playeractor.PlayerActor, req *clientpb.EnterAreaHallReq) {
	playerModel := playerActor.State.Player
	doc := playerModel.Doc
	if doc.CurrentRoomID != "" {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_AREA_HALL_RESP, &clientpb.EnterAreaHallResp{
			Code: clientpb.ErrorCode_LOBBY_ALREADY_IN_ROOM,
		})
		return
	}
	areaCfg := config.Tables().TbAreaHallConfig.Get(req.GetAreaId())
	if areaCfg == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_AREA_HALL_RESP, &clientpb.EnterAreaHallResp{
			Code: clientpb.ErrorCode_LOBBY_AREA_NOT_FOUND,
		})
		return
	}

	minMult := int64(config.Global().MinCoinsMultiplier)
	if minMult <= 0 {
		minMult = 5
	}
	if int32(areaCfg.AreaType) == int32(clientpb.AreaType_AREA_TYPE_MATCH) && doc.Coins < areaCfg.BaseMoney*minMult {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_AREA_HALL_RESP, &clientpb.EnterAreaHallResp{
			Code: clientpb.ErrorCode_LOBBY_COINS_NOT_ENOUGH,
		})
		return
	}

	ans, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.EnterAreaHall, &rpcpb.CenterEnterAreaHallAsk{
		AreaId:     req.GetAreaId(),
		PlayerId:   doc.PlayerID,
		Nickname:   doc.Nickname,
		Sex:        doc.Sex,
		HeadImgUrl: doc.HeadImgURL,
		ClientIp:   doc.ClientIP,
		Coins:      doc.Coins,
		GameNodeId: lobbyManager.appConfig.Node.ID,
	})
	if err != nil || ans == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_AREA_HALL_RESP, &clientpb.EnterAreaHallResp{
			Code: clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE,
		})
		return
	}
	if !ans.GetOk() {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_AREA_HALL_RESP, &clientpb.EnterAreaHallResp{
			Code: clientpb.ErrorCode(ans.GetErrorCode()),
		})
		return
	}

	doc.ActiveAreaID = req.GetAreaId()
	playerModel.InAreaHall = true
	playerModel.Dirty = true

	resp := &clientpb.EnterAreaHallResp{
		Code:   clientpb.ErrorCode_ERROR_CODE_OK,
		AreaId: req.GetAreaId(),
	}
	if len(ans.GetCustomRoomPageRaw()) > 0 {
		pageData := &clientpb.CustomRoomPageData{}
		if err := proto.Unmarshal(ans.GetCustomRoomPageRaw(), pageData); err == nil {
			resp.CustomRoomPage = pageData
		}
	}
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_AREA_HALL_RESP, resp)
}

/*
功能: HandleLeaveAreaHall 离开当前区域大厅或取消匹配排队
*/
func (lobbyManager *LobbyManager) HandleLeaveAreaHall(playerActor *playeractor.PlayerActor) {
	playerModel := playerActor.State.Player
	doc := playerModel.Doc
	oldArea := doc.ActiveAreaID
	doc.ActiveAreaID = 0
	playerModel.InAreaHall = false
	playerModel.Dirty = true

	ans, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.LeaveAreaHall, &rpcpb.CenterLeaveAreaHallAsk{
		PlayerId:   doc.PlayerID,
		AreaId:     oldArea,
		GameNodeId: lobbyManager.appConfig.Node.ID,
	})
	resp := &clientpb.LeaveAreaHallResp{Code: clientpb.ErrorCode_ERROR_CODE_OK}
	if err == nil && ans != nil && len(ans.GetAreaHallListRaw()) > 0 {
		listResp := &clientpb.GetAreaHallListResp{}
		if proto.Unmarshal(ans.GetAreaHallListRaw(), listResp) == nil {
			resp.Areas = listResp.GetAreas()
		}
	}
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_LEAVE_AREA_HALL_RESP, resp)
}

/*
功能: HandleListCustomRooms 分页刷新第 7 档自定房列表
*/
func (lobbyManager *LobbyManager) HandleListCustomRooms(playerActor *playeractor.PlayerActor, req *clientpb.ListCustomRoomsReq) {
	page := req.GetPage()
	if page <= 0 {
		page = 1
	}
	pageSize := req.GetPageSize()
	if pageSize <= 0 {
		pageSize = define.CustomRoomPageSize
	}
	ans, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.ListCustomRooms, &rpcpb.CenterListCustomRoomsAsk{
		Page:     page,
		PageSize: pageSize,
	})
	if err != nil || ans == nil || !ans.GetOk() {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_LIST_CUSTOM_ROOMS_RESP, &clientpb.ListCustomRoomsResp{
			Code: clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE,
		})
		return
	}
	pageData := &clientpb.CustomRoomPageData{}
	_ = proto.Unmarshal(ans.GetCustomRoomPageRaw(), pageData)
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_LIST_CUSTOM_ROOMS_RESP, &clientpb.ListCustomRoomsResp{
		Code:           clientpb.ErrorCode_ERROR_CODE_OK,
		CustomRoomPage: pageData,
	})
}

/*
功能: HandleCreateCustomRoom 在第 7 档自定场创建自定房（校验可选底分档位与 5 倍底分金币准入）
*/
func (lobbyManager *LobbyManager) HandleCreateCustomRoom(playerActor *playeractor.PlayerActor, req *clientpb.CreateCustomRoomReq) {
	playerModel := playerActor.State.Player
	doc := playerModel.Doc
	if doc.CurrentRoomID != "" {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_CUSTOM_ROOM_RESP, &clientpb.CreateCustomRoomResp{
			Code: clientpb.ErrorCode_LOBBY_ALREADY_IN_ROOM,
		})
		return
	}
	if !lobbyManager.isValidCustomBaseMoney(req.GetBaseMoney()) {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_CUSTOM_ROOM_RESP, &clientpb.CreateCustomRoomResp{
			Code: clientpb.ErrorCode_LOBBY_BASE_MONEY_INVALID,
		})
		return
	}
	minMult := int64(config.Global().MinCoinsMultiplier)
	if minMult <= 0 {
		minMult = 5
	}
	if doc.Coins < req.GetBaseMoney()*minMult {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_CUSTOM_ROOM_RESP, &clientpb.CreateCustomRoomResp{
			Code: clientpb.ErrorCode_LOBBY_COINS_NOT_ENOUGH,
		})
		return
	}

	password := strings.TrimSpace(req.GetPassword())
	allocAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.AllocCustomRoom, &rpcpb.CenterAllocCustomRoomAsk{
		OwnerId:     doc.PlayerID,
		OwnerName:   doc.Nickname,
		OwnerSex:    doc.Sex,
		OwnerAvatar: doc.HeadImgURL,
		BaseMoney:   req.GetBaseMoney(),
		Locked:      password != "",
	})
	if err != nil || allocAns == nil || !allocAns.GetOk() {
		errCode := clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE
		if allocAns != nil && allocAns.GetErrorCode() != 0 {
			errCode = clientpb.ErrorCode(allocAns.GetErrorCode())
		}
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_CUSTOM_ROOM_RESP, &clientpb.CreateCustomRoomResp{
			Code: errCode,
		})
		return
	}

	createAns, rpcErr := rpc.CallRoom(allocAns.GetRoomNodeId(), rpcpb.RoomRpcServiceClient.CreateCustomRoom, &rpcpb.RoomCreateCustomAsk{
		RoomId:    allocAns.GetRoomId(),
		RoomUuid:  allocAns.GetRoomUuid(),
		BaseMoney: req.GetBaseMoney(),
		Password:  password,
		Creator:   lobbyManager.buildPlayerMeta(playerActor),
	})
	if rpcErr != nil || createAns == nil || createAns.GetErrorCode() != int32(clientpb.ErrorCode_ERROR_CODE_OK) {
		rpc.PostCenter(rpcpb.CenterRpcServiceClient.ReleaseRoomRoute, &rpcpb.CenterReleaseRoomRouteAsk{
			RoomId:     allocAns.GetRoomId(),
			RoomUuid:   allocAns.GetRoomUuid(),
			RoomNodeId: allocAns.GetRoomNodeId(),
			AreaId:     define.AreaIDCustomRoom,
		})
		errCode := clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE
		if createAns != nil && createAns.GetErrorCode() != 0 {
			errCode = clientpb.ErrorCode(createAns.GetErrorCode())
		}
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_CUSTOM_ROOM_RESP, &clientpb.CreateCustomRoomResp{
			Code: errCode,
		})
		return
	}

	doc.ActiveAreaID = define.AreaIDCustomRoom
	doc.CurrentRoomID = allocAns.GetRoomId()
	playerModel.ActiveRoomNodeID = allocAns.GetRoomNodeId()
	playerModel.InAreaHall = false
	playerModel.Dirty = true
	lobbyManager.playerService.SavePlayerNow(playerActor)

	snap := &clientpb.RoomSnapshot{}
	_ = proto.Unmarshal(createAns.GetRoomSnapshotRaw(), snap)
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_CREATE_CUSTOM_ROOM_RESP, &clientpb.CreateCustomRoomResp{
		Code: clientpb.ErrorCode_ERROR_CODE_OK,
		Room: snap,
	})
}

/*
功能: HandleEnterCustomRoom 加入第 7 档指定自定房（校验密码与 5 倍底分准入）
*/
func (lobbyManager *LobbyManager) HandleEnterCustomRoom(playerActor *playeractor.PlayerActor, req *clientpb.EnterCustomRoomReq) {
	playerModel := playerActor.State.Player
	doc := playerModel.Doc
	roomID := strings.TrimSpace(req.GetRoomId())
	if roomID == "" {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_CUSTOM_ROOM_RESP, &clientpb.EnterCustomRoomResp{
			Code: clientpb.ErrorCode_ERROR_CODE_INVALID_PARAM,
		})
		return
	}
	if doc.CurrentRoomID != "" && doc.CurrentRoomID != roomID {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_CUSTOM_ROOM_RESP, &clientpb.EnterCustomRoomResp{
			Code: clientpb.ErrorCode_LOBBY_ALREADY_IN_ROOM,
		})
		return
	}

	routeAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryRoomRoute, &rpcpb.CenterQueryRoomRouteAsk{RoomId: roomID})
	if err != nil || routeAns == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_CUSTOM_ROOM_RESP, &clientpb.EnterCustomRoomResp{
			Code: clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE,
		})
		return
	}
	if !routeAns.GetFound() {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_CUSTOM_ROOM_RESP, &clientpb.EnterCustomRoomResp{
			Code: clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND,
		})
		return
	}

	joinAns, rpcErr := rpc.CallRoom(routeAns.GetRoomNodeId(), rpcpb.RoomRpcServiceClient.JoinCustomRoom, &rpcpb.RoomJoinCustomAsk{
		RoomId:   roomID,
		Password: strings.TrimSpace(req.GetPassword()),
		Player:   lobbyManager.buildPlayerMeta(playerActor),
	})
	if rpcErr != nil || joinAns == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_CUSTOM_ROOM_RESP, &clientpb.EnterCustomRoomResp{
			Code: clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE,
		})
		return
	}
	if joinAns.GetErrorCode() != int32(clientpb.ErrorCode_ERROR_CODE_OK) {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_CUSTOM_ROOM_RESP, &clientpb.EnterCustomRoomResp{
			Code: clientpb.ErrorCode(joinAns.GetErrorCode()),
		})
		return
	}

	// 成功入房后退出自定场未入房列表，防止再收到列表推送
	if playerModel.InAreaHall {
		playerModel.InAreaHall = false
		rpc.PostCenter(rpcpb.CenterRpcServiceClient.LeaveAreaHall, &rpcpb.CenterLeaveAreaHallAsk{
			PlayerId:   doc.PlayerID,
			AreaId:     define.AreaIDCustomRoom,
			GameNodeId: lobbyManager.appConfig.Node.ID,
		})
	}
	doc.ActiveAreaID = routeAns.GetAreaId()
	doc.CurrentRoomID = roomID
	playerModel.ActiveRoomNodeID = routeAns.GetRoomNodeId()
	playerModel.Dirty = true
	lobbyManager.playerService.SavePlayerNow(playerActor)

	snap := &clientpb.RoomSnapshot{}
	_ = proto.Unmarshal(joinAns.GetRoomSnapshotRaw(), snap)
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ENTER_CUSTOM_ROOM_RESP, &clientpb.EnterCustomRoomResp{
		Code: clientpb.ErrorCode_ERROR_CODE_OK,
		Room: snap,
	})
}

/*
功能: HandleReconnectRoom 断线重连恢复进行中房间（支持任意阶段与跨 Game 节点重连）
*/
func (lobbyManager *LobbyManager) HandleReconnectRoom(playerActor *playeractor.PlayerActor, req *clientpb.ReconnectRoomReq) {
	playerModel := playerActor.State.Player
	doc := playerModel.Doc
	roomID := strings.TrimSpace(req.GetRoomId())
	if roomID == "" {
		roomID = doc.CurrentRoomID
	}
	if roomID == "" {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
			Code: clientpb.ErrorCode_LOBBY_NOT_IN_ROOM,
		})
		return
	}

	routeAns, err := rpc.CallCenter(rpcpb.CenterRpcServiceClient.QueryRoomRoute, &rpcpb.CenterQueryRoomRouteAsk{RoomId: roomID})
	if err != nil || routeAns == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
			Code: clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE,
		})
		return
	}
	if !routeAns.GetFound() {
		doc.CurrentRoomID = ""
		doc.ActiveAreaID = 0
		playerModel.ActiveRoomNodeID = 0
		playerModel.Dirty = true
		lobbyManager.playerService.SavePlayerNow(playerActor)
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
			Code: clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND,
		})
		return
	}

	recAns, rpcErr := rpc.CallRoom(routeAns.GetRoomNodeId(), rpcpb.RoomRpcServiceClient.ReconnectPlayer, &rpcpb.RoomReconnectAsk{
		RoomId: roomID,
		Player: lobbyManager.buildPlayerMeta(playerActor),
	})
	if rpcErr != nil || recAns == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
			Code: clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE,
		})
		return
	}
	if recAns.GetErrorCode() != int32(clientpb.ErrorCode_ERROR_CODE_OK) {
		if recAns.GetErrorCode() == int32(clientpb.ErrorCode_LOBBY_ROOM_NOT_FOUND) || recAns.GetErrorCode() == int32(clientpb.ErrorCode_LOBBY_NOT_IN_ROOM) {
			doc.CurrentRoomID = ""
			doc.ActiveAreaID = 0
			playerModel.ActiveRoomNodeID = 0
			playerModel.Dirty = true
			lobbyManager.playerService.SavePlayerNow(playerActor)
		}
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
			Code: clientpb.ErrorCode(recAns.GetErrorCode()),
		})
		return
	}

	doc.ActiveAreaID = routeAns.GetAreaId()
	doc.CurrentRoomID = roomID
	playerModel.ActiveRoomNodeID = routeAns.GetRoomNodeId()
	playerModel.Dirty = true
	lobbyManager.playerService.SavePlayerNow(playerActor)

	snap := &clientpb.RoomSnapshot{}
	_ = proto.Unmarshal(recAns.GetRoomSnapshotRaw(), snap)
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_RECONNECT_ROOM_RESP, &clientpb.ReconnectRoomResp{
		Code: clientpb.ErrorCode_ERROR_CODE_OK,
		Room: snap,
	})
	if len(recAns.GetGameSyncRaw()) > 0 {
		syncPush := &clientpb.RoomGameSyncPush{}
		if err := proto.Unmarshal(recAns.GetGameSyncRaw(), syncPush); err == nil {
			lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_ROOM_GAME_SYNC_PUSH, syncPush)
		}
	}
}

/*
功能: HandleGetMallInfo 查询本地 Luban 商城商品列表与当前金币/大洋/喇叭余额
*/
func (lobbyManager *LobbyManager) HandleGetMallInfo(playerActor *playeractor.PlayerActor) {
	doc := playerActor.State.Player.Doc
	mallList := config.Tables().TbMallConfig.GetDataList()
	goods := make([]*clientpb.MallGoodItem, 0, len(mallList))
	for _, item := range mallList {
		goods = append(goods, &clientpb.MallGoodItem{
			ItemId:        item.ItemId,
			ItemName:      item.ItemName,
			ItemDetail:    item.ItemDetail,
			PriceBeans:    item.PriceBeans,
			GainCoins:     item.GainCoins,
			BonusSpeakers: item.BonusSpeakers,
			AllowBatch:    item.AllowBatch,
		})
	}
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_MALL_INFO_RESP, &clientpb.GetMallInfoResp{
		Code:     clientpb.ErrorCode_ERROR_CODE_OK,
		Coins:    doc.Coins,
		Beans:    doc.Beans,
		Speakers: doc.Speakers,
		Goods:    goods,
	})
}

/*
功能: HandleBuyMallGood 消耗大洋购买本地商城金币套餐与赠送喇叭（在 PlayerActor 内原子入账）
*/
func (lobbyManager *LobbyManager) HandleBuyMallGood(playerActor *playeractor.PlayerActor, req *clientpb.BuyMallGoodReq) {
	good := config.Tables().TbMallConfig.Get(req.GetItemId())
	if good == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_BUY_MALL_GOOD_RESP, &clientpb.BuyMallGoodResp{
			Code: clientpb.ErrorCode_MALL_GOOD_NOT_FOUND,
		})
		return
	}
	count := req.GetCount()
	if !good.AllowBatch {
		count = 1
	} else if count <= 0 || count > 1000 {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_BUY_MALL_GOOD_RESP, &clientpb.BuyMallGoodResp{
			Code: clientpb.ErrorCode_MALL_COUNT_INVALID,
		})
		return
	}

	doc := playerActor.State.Player.Doc
	costBeans := good.PriceBeans * int64(count)
	gainCoins := good.GainCoins * int64(count)
	gainSpks := good.BonusSpeakers * count
	if doc.Beans < costBeans {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_BUY_MALL_GOOD_RESP, &clientpb.BuyMallGoodResp{
			Code:     clientpb.ErrorCode_MALL_BEANS_NOT_ENOUGH,
			Coins:    doc.Coins,
			Beans:    doc.Beans,
			Speakers: doc.Speakers,
		})
		return
	}

	doc.Beans -= costBeans
	doc.Coins += gainCoins
	doc.Speakers += gainSpks
	playerActor.State.Player.Dirty = true
	lobbyManager.playerService.SavePlayerNow(playerActor)

	lobbyManager.playerService.WriteMoneyLog(
		doc,
		define.MoneyLogMallBuy,
		0, "", 0,
		gainCoins, 0,
		-costBeans,
		gainSpks,
		fmt.Sprintf("商城购买:%s x%d", good.ItemName, count),
	)

	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_BUY_MALL_GOOD_RESP, &clientpb.BuyMallGoodResp{
		Code:      clientpb.ErrorCode_ERROR_CODE_OK,
		Coins:     doc.Coins,
		Beans:     doc.Beans,
		Speakers:  doc.Speakers,
		GainCoins: gainCoins,
		GainSpks:  gainSpks,
	})
}

/*
功能: HandleSendWorldSpeaker 消耗 1 个世界喇叭并通过 Center 全服广播跑马灯
*/
func (lobbyManager *LobbyManager) HandleSendWorldSpeaker(playerActor *playeractor.PlayerActor, req *clientpb.SendWorldSpeakerReq) {
	doc := playerActor.State.Player.Doc
	content := strings.TrimSpace(req.GetContent())
	maxLen := int(config.Global().SpeakerMaxContentLen)
	if maxLen <= 0 {
		maxLen = 50
	}
	if content == "" || utf8.RuneCountInString(content) > maxLen {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_SEND_WORLD_SPEAKER_RESP, &clientpb.SendWorldSpeakerResp{
			Code:         clientpb.ErrorCode_CHAT_CONTENT_INVALID,
			LeftSpeakers: doc.Speakers,
		})
		return
	}
	if doc.Speakers <= 0 {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_SEND_WORLD_SPEAKER_RESP, &clientpb.SendWorldSpeakerResp{
			Code:         clientpb.ErrorCode_CHAT_SPEAKER_NOT_ENOUGH,
			LeftSpeakers: doc.Speakers,
		})
		return
	}

	doc.Speakers--
	playerActor.State.Player.Dirty = true
	lobbyManager.playerService.SavePlayerNow(playerActor)

	lobbyManager.playerService.WriteMoneyLog(doc, define.MoneyLogSpeaker, 0, "", 0, 0, 0, 0, -1, "发送全服世界喇叭")

	rpc.PostCenter(rpcpb.CenterRpcServiceClient.BroadcastWorldSpeaker, &rpcpb.CenterBroadcastWorldSpeakerAsk{
		SenderId:    doc.PlayerID,
		SenderName:  doc.Nickname,
		Content:     content,
		TimestampMs: clock.NowMillis(),
	})

	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_SEND_WORLD_SPEAKER_RESP, &clientpb.SendWorldSpeakerResp{
		Code:         clientpb.ErrorCode_ERROR_CODE_OK,
		LeftSpeakers: doc.Speakers,
	})
}

/*
功能: HandleGetHistoryList 返回玩家最近对局战绩摘要列表（最多 20 条）
*/
func (lobbyManager *LobbyManager) HandleGetHistoryList(playerActor *playeractor.PlayerActor) {
	doc := playerActor.State.Player.Doc
	pbHistory := make([]*clientpb.RoomHistorySummary, 0, len(doc.History))
	for _, summary := range doc.History {
		pbSeats := make([]*clientpb.RoomHistorySeat, 0, len(summary.Seats))
		for _, seat := range summary.Seats {
			pbSeats = append(pbSeats, &clientpb.RoomHistorySeat{
				PlayerId:   seat.PlayerID,
				Nickname:   seat.Nickname,
				DeltaCoins: seat.DeltaCoins,
			})
		}
		pbHistory = append(pbHistory, &clientpb.RoomHistorySummary{
			RoomUuid:   summary.RoomUUID,
			RoomId:     summary.RoomID,
			AreaId:     summary.AreaID,
			BaseMoney:  summary.BaseMoney,
			TotalGames: summary.TotalGames,
			CreateTime: summary.CreateTime,
			Seats:      pbSeats,
		})
	}
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_HISTORY_LIST_RESP, &clientpb.GetHistoryListResp{
		Code:    clientpb.ErrorCode_ERROR_CODE_OK,
		History: pbHistory,
	})
}

/*
功能: HandleGetRoomGames 查询指定房间 UUID 下全部已归档小局战绩概要
*/
func (lobbyManager *LobbyManager) HandleGetRoomGames(playerActor *playeractor.PlayerActor, req *clientpb.GetRoomGamesReq) {
	roomUUID := strings.TrimSpace(req.GetRoomUuid())
	if roomUUID == "" || mongo.Db.DbGameRecord == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_ROOM_GAMES_RESP, &clientpb.GetRoomGamesResp{
			Code: clientpb.ErrorCode_ERROR_CODE_INVALID_PARAM,
		})
		return
	}
	schema := mongo.Schema[db.DbGameRecord]()
	records, err := mongo.Db.DbGameRecord.FindMany(
		mongo.Eq(schema, &schema.RoomUUID, roomUUID),
		mongo.SortBy(mongo.Asc(schema, &schema.GameIndex)),
		64,
	)
	if err != nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_ROOM_GAMES_RESP, &clientpb.GetRoomGamesResp{
			Code: clientpb.ErrorCode_ERROR_CODE_UNKNOWN,
		})
		return
	}

	pbGames := make([]*clientpb.RoomGameSummary, 0, len(records))
	for _, rec := range records {
		deltas := make([]int64, 0, len(rec.Result))
		for _, seatRes := range rec.Result {
			deltas = append(deltas, seatRes.FinalDelta)
		}
		pbGames = append(pbGames, &clientpb.RoomGameSummary{
			GameIndex:     rec.GameIndex,
			CreateTime:    rec.CreateTime,
			IsHuangZhuang: rec.IsHuangZhuang,
			WinnerSeat:    rec.WinnerSeat,
			DeltaCoins:    deltas,
		})
	}
	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_ROOM_GAMES_RESP, &clientpb.GetRoomGamesResp{
		Code:  clientpb.ErrorCode_ERROR_CODE_OK,
		Games: pbGames,
	})
}

/*
功能: HandleGetGameReplay 查询指定房间小局的完整初始盘面（136 张牌+双骰+翻混）与紧凑动作流
*/
func (lobbyManager *LobbyManager) HandleGetGameReplay(playerActor *playeractor.PlayerActor, req *clientpb.GetGameReplayReq) {
	roomUUID := strings.TrimSpace(req.GetRoomUuid())
	if roomUUID == "" || req.GetGameIndex() <= 0 || mongo.Db.DbGameRecord == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_GAME_REPLAY_RESP, &clientpb.GetGameReplayResp{
			Code: clientpb.ErrorCode_ERROR_CODE_INVALID_PARAM,
		})
		return
	}
	schema := mongo.Schema[db.DbGameRecord]()
	record, err := mongo.Db.DbGameRecord.FindFirst(mongo.And(
		mongo.Eq(schema, &schema.RoomUUID, roomUUID),
		mongo.Eq(schema, &schema.GameIndex, req.GetGameIndex()),
	))
	if err != nil || record == nil {
		lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_GAME_REPLAY_RESP, &clientpb.GetGameReplayResp{
			Code: clientpb.ErrorCode_LOBBY_HISTORY_NOT_FOUND,
		})
		return
	}

	pbSeatHolds := make([]*clientpb.ReplaySeatHolds, 0, len(record.BaseInfo.SeatHolds))
	for _, holds := range record.BaseInfo.SeatHolds {
		copiedHolds := make([]int32, len(holds))
		copy(copiedHolds, holds)
		pbSeatHolds = append(pbSeatHolds, &clientpb.ReplaySeatHolds{Holds: copiedHolds})
	}

	lobbyManager.playerService.SendProtoToPlayer(playerActor, clientpb.MsgId_GET_GAME_REPLAY_RESP, &clientpb.GetGameReplayResp{
		Code: clientpb.ErrorCode_ERROR_CODE_OK,
		Detail: &clientpb.GameReplayDetail{
			RoomUuid:  record.RoomUUID,
			GameIndex: record.GameIndex,
			BaseInfo: &clientpb.ReplayBaseInfo{
				AreaId:         record.BaseInfo.AreaID,
				BaseMoney:      record.BaseInfo.BaseMoney,
				BankerSeat:     record.BaseInfo.BankerSeat,
				Dice1:          record.BaseInfo.Dice1,
				SecondDiceSeat: record.BaseInfo.SecondDiceSeat,
				Dice2:          record.BaseInfo.Dice2,
				FanTile:        record.BaseInfo.FanTile,
				HunTile:        record.BaseInfo.HunTile,
				SeatHolds:      pbSeatHolds,
			},
			ActionRecords: record.ActionRecords,
		},
	})
}

func (lobbyManager *LobbyManager) isValidCustomBaseMoney(baseMoney int64) bool {
	if baseMoney <= 0 {
		return false
	}
	customCfg := config.Tables().TbAreaHallConfig.Get(define.AreaIDCustomRoom)
	if customCfg == nil {
		return false
	}
	for _, opt := range customCfg.CustomBaseOptions {
		if opt == baseMoney {
			return true
		}
	}
	return false
}

func (lobbyManager *LobbyManager) buildPlayerMeta(playerActor *playeractor.PlayerActor) *rpcpb.RoomPlayerMeta {
	doc := playerActor.State.Player.Doc
	return &rpcpb.RoomPlayerMeta{
		PlayerId:   doc.PlayerID,
		Nickname:   doc.Nickname,
		Sex:        doc.Sex,
		HeadImgUrl: doc.HeadImgURL,
		ClientIp:   doc.ClientIP,
		Coins:      doc.Coins,
		GameNodeId: lobbyManager.appConfig.Node.ID,
	}
}
