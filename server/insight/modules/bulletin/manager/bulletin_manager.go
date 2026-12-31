package manager

import (
	"fmt"
	"log/slog"
	"sort"
	"strconv"
	"strings"
	"time"

	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/clock"
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/etcd"
	"simplegoactor/server/common/id"
	"simplegoactor/server/common/mongo"
	"simplegoactor/server/common/proto/clientpb"
	"simplegoactor/server/common/proto/rpcpb"
	"simplegoactor/server/common/rpc"
	commonutil "simplegoactor/server/common/util"
	"simplegoactor/server/insight/modules/auth"
	"simplegoactor/server/insight/modules/bulletin/model"
	bulletinutil "simplegoactor/server/insight/modules/bulletin/util"
	"simplegoactor/server/insight/modules/gateway/httputil"
)

const (
	BulletinTypeLogin       = bulletinutil.BulletinTypeLogin       //登录公告
	BulletinTypeScroll      = bulletinutil.BulletinTypeScroll      //滚屏公告
	BulletinStatusPending   = bulletinutil.BulletinStatusPending   //待生效
	BulletinStatusActive    = bulletinutil.BulletinStatusActive    //生效中
	BulletinStatusOffline   = bulletinutil.BulletinStatusOffline   //已下线
	BulletinPositionMarquee = bulletinutil.BulletinPositionMarquee //跑马灯
	BulletinPositionChatBox = bulletinutil.BulletinPositionChatBox //聊天框
)

/*
公告管理核心业务管理器，负责登录/滚屏公告 CRUD、字段校验、状态计算与后台周期滚屏播报
*/
type BulletinManager struct {
	idService   *id.IDService     `inject:""` //分配全局唯一公告自增 ID
	authService *auth.AuthService `inject:""` //记录公告发布、编辑、下线与删除审计日志

	stopCh chan struct{} //通知滚屏播报定时协程优雅退出的关闭信号通道
}

/*
功能: StartScheduler 启动后台滚屏公告周期播报协程（单协程独占播报时间戳映射，零锁）
*/
func (bulletinManager *BulletinManager) StartScheduler() {
	bulletinManager.stopCh = make(chan struct{})
	go bulletinManager.runScrollBroadcastLoop(bulletinManager.stopCh)
}

/*
功能: StopScheduler 优雅停止后台滚屏公告周期播报协程
*/
func (bulletinManager *BulletinManager) StopScheduler() {
	if bulletinManager.stopCh == nil {
		return
	}
	select {
	case <-bulletinManager.stopCh:
	default:
		close(bulletinManager.stopCh)
	}
}

/*
功能: runScrollBroadcastLoop 每 30 秒扫描生效中的滚屏公告并按配置分钟间隔向目标服广播
*/
func (bulletinManager *BulletinManager) runScrollBroadcastLoop(stopCh <-chan struct{}) {
	ticker := time.NewTicker(30 * time.Second)
	defer ticker.Stop()

	lastBroadcastAt := make(map[int64]int64)
	for {
		select {
		case <-stopCh:
			return
		case <-ticker.C:
			bulletinManager.tickScrollBulletins(lastBroadcastAt)
		}
	}
}

/*
功能: tickScrollBulletins 执行单轮滚屏公告扫描与到期播报
*/
func (bulletinManager *BulletinManager) tickScrollBulletins(lastBroadcastAt map[int64]int64) {
	if mongo.Db.DbGmBulletin == nil {
		return
	}
	schema := mongo.Schema[db.DbGmBulletin]()
	scrollDocs, err := mongo.Db.DbGmBulletin.FindMany(
		mongo.And(
			mongo.Eq(schema, &schema.Type, BulletinTypeScroll),
			mongo.Eq(schema, &schema.Offline, false),
		),
		mongo.SortBy(mongo.Desc(schema, &schema.Weight)),
		200,
	)
	if err != nil {
		slog.Warn("scan active scroll bulletins failed", "error", err)
		return
	}
	nowMs := clock.NowMillis()
	activeIDs := make(map[int64]struct{}, len(scrollDocs))
	for _, bulletinDoc := range scrollDocs {
		if bulletinutil.ComputeBulletinStatus(bulletinDoc, nowMs) != BulletinStatusActive {
			continue
		}
		activeIDs[bulletinDoc.BulletinID] = struct{}{}
		intervalMs := int64(bulletinDoc.Duration) * 60 * 1000
		if intervalMs <= 0 {
			intervalMs = 60 * 1000
		}
		if lastSent, ok := lastBroadcastAt[bulletinDoc.BulletinID]; ok && nowMs-lastSent < intervalMs {
			continue
		}
		if bulletinManager.broadcastScrollBulletin(bulletinDoc, nowMs) > 0 {
			lastBroadcastAt[bulletinDoc.BulletinID] = nowMs
		}
	}
	for bulletinID := range lastBroadcastAt {
		if _, stillActive := activeIDs[bulletinID]; !stillActive {
			delete(lastBroadcastAt, bulletinID)
		}
	}
}

/*
功能: HandleListBulletins 按类型、状态与关键字分页查询全部公告列表
*/
func (bulletinManager *BulletinManager) HandleListBulletins(query model.BulletinQuery) (*model.BulletinPageResponse, error) {
	// 1. 校验数据库句柄与归一化分页参数
	if mongo.Db.DbGmBulletin == nil {
		return nil, httputil.ServiceUnavailable("bulletin db unavailable")
	}
	page := query.Page
	if page <= 0 {
		page = 1
	}
	pageSize := query.PageSize
	if pageSize <= 0 {
		pageSize = 20
	}
	if pageSize > 100 {
		pageSize = 100
	}

	// 2. 按类型拉取公告文档并在内存中按实时状态与关键字筛选（公告规模通常在百条级）
	schema := mongo.Schema[db.DbGmBulletin]()
	filter := mongo.All[db.DbGmBulletin]()
	if query.Type == BulletinTypeLogin || query.Type == BulletinTypeScroll {
		filter = mongo.Eq(schema, &schema.Type, query.Type)
	}
	docs, err := mongo.Db.DbGmBulletin.FindMany(
		filter,
		mongo.SortBy(
			mongo.Desc(schema, &schema.Weight),
			mongo.Desc(schema, &schema.UpdatedAt),
		),
		1000,
	)
	if err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}

	nowMs := clock.NowMillis()
	statusFilter := strings.ToLower(strings.TrimSpace(query.Status))
	keyword := strings.ToLower(strings.TrimSpace(query.Keyword))
	matched := make([]model.BulletinItem, 0, len(docs))
	for _, doc := range docs {
		item := bulletinManager.toBulletinItem(doc, nowMs)
		if statusFilter != "" && statusFilter != "all" && item.Status != statusFilter {
			continue
		}
		if keyword != "" &&
			!strings.Contains(strings.ToLower(item.Title), keyword) &&
			!strings.Contains(strings.ToLower(item.Content), keyword) {
			continue
		}
		matched = append(matched, item)
	}

	// 3. 按权重与更新时间排序并执行切片分页
	sort.Slice(matched, func(leftIndex, rightIndex int) bool {
		if matched[leftIndex].Weight != matched[rightIndex].Weight {
			return matched[leftIndex].Weight > matched[rightIndex].Weight
		}
		return matched[leftIndex].UpdatedAt > matched[rightIndex].UpdatedAt
	})
	total := int64(len(matched))
	startIndex := (page - 1) * pageSize
	if startIndex >= len(matched) {
		return &model.BulletinPageResponse{Total: total, Page: page, PageSize: pageSize, Items: []model.BulletinItem{}}, nil
	}
	endIndex := startIndex + pageSize
	if endIndex > len(matched) {
		endIndex = len(matched)
	}
	return &model.BulletinPageResponse{
		Total:    total,
		Page:     page,
		PageSize: pageSize,
		Items:    matched[startIndex:endIndex],
	}, nil
}

/*
功能: HandleCreateBulletin 校验并创建新公告，若为已生效滚屏公告则立即触发首轮播报并记录审计日志
*/
func (bulletinManager *BulletinManager) HandleCreateBulletin(
	principal *httputil.AdminPrincipal,
	requestBody *model.SaveBulletinRequest,
	remoteIP string,
) (*model.BulletinItem, error) {
	// 1. 校验数据库句柄与公告字段
	if mongo.Db.DbGmBulletin == nil {
		return nil, httputil.ServiceUnavailable("bulletin db unavailable")
	}
	nowMs := clock.NowMillis()
	if err := bulletinutil.ValidateBulletinFields(requestBody, nowMs, true); err != nil {
		return nil, err
	}

	// 2. 分配公告 ID 并持久化至全局公告集合
	bulletinID, err := bulletinManager.idService.NextBulletinID()
	if err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}
	doc := &db.DbGmBulletin{
		BulletinID:   bulletinID,
		Type:         requestBody.Type,
		Title:        strings.TrimSpace(requestBody.Title),
		Content:      strings.TrimSpace(requestBody.Content),
		Weight:       requestBody.Weight,
		SectorIDs:    commonutil.DedupePositiveInt32(requestBody.SectorIDs),
		BeginTime:    requestBody.BeginTime,
		EndTime:      requestBody.EndTime,
		Duration:     requestBody.Duration,
		Position:     commonutil.DedupePositiveInt32(requestBody.Position),
		Offline:      false,
		LastOperator: principal.Username,
		CreatedAt:    nowMs,
		UpdatedAt:    nowMs,
	}
	if _, err := mongo.Db.DbGmBulletin.Insert(doc); err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}

	// 3. 若新发布的滚屏公告已处于生效窗口则立即广播一次，并记录审计日志
	if doc.Type == BulletinTypeScroll && bulletinutil.ComputeBulletinStatus(doc, nowMs) == BulletinStatusActive {
		bulletinManager.broadcastScrollBulletin(doc, nowMs)
	}
	bulletinManager.authService.RecordAuditLog(
		principal.Username, "bulletin", "bulletin.create",
		strconv.FormatInt(bulletinID, 10),
		fmt.Sprintf("type=%d title=%s sectors=%v", doc.Type, doc.Title, doc.SectorIDs),
		true, "ok", remoteIP,
	)
	item := bulletinManager.toBulletinItem(doc, nowMs)
	return &item, nil
}

/*
功能: HandleUpdateBulletin 校验并更新指定公告配置，支持重新上线已下线公告并记录审计日志
*/
func (bulletinManager *BulletinManager) HandleUpdateBulletin(
	principal *httputil.AdminPrincipal,
	bulletinID int64,
	requestBody *model.SaveBulletinRequest,
	remoteIP string,
) (*model.BulletinItem, error) {
	// 1. 校验数据库与目标公告存在性
	if mongo.Db.DbGmBulletin == nil {
		return nil, httputil.ServiceUnavailable("bulletin db unavailable")
	}
	existingDoc, err := mongo.Db.DbGmBulletin.FindOne(bulletinID)
	if err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}
	if existingDoc == nil {
		return nil, httputil.NotFound("公告不存在")
	}

	// 2. 校验最新字段并覆盖落库
	nowMs := clock.NowMillis()
	if err := bulletinutil.ValidateBulletinFields(requestBody, nowMs, false); err != nil {
		return nil, err
	}
	existingDoc.Type = requestBody.Type
	existingDoc.Title = strings.TrimSpace(requestBody.Title)
	existingDoc.Content = strings.TrimSpace(requestBody.Content)
	existingDoc.Weight = requestBody.Weight
	existingDoc.SectorIDs = commonutil.DedupePositiveInt32(requestBody.SectorIDs)
	existingDoc.BeginTime = requestBody.BeginTime
	existingDoc.EndTime = requestBody.EndTime
	existingDoc.Duration = requestBody.Duration
	existingDoc.Position = commonutil.DedupePositiveInt32(requestBody.Position)
	if requestBody.EndTime > nowMs {
		existingDoc.Offline = false
	}
	existingDoc.LastOperator = principal.Username
	existingDoc.UpdatedAt = nowMs

	if err := mongo.Db.DbGmBulletin.Replace(bulletinID, existingDoc); err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}
	bulletinManager.authService.RecordAuditLog(
		principal.Username, "bulletin", "bulletin.update",
		strconv.FormatInt(bulletinID, 10),
		fmt.Sprintf("type=%d title=%s sectors=%v", existingDoc.Type, existingDoc.Title, existingDoc.SectorIDs),
		true, "ok", remoteIP,
	)
	item := bulletinManager.toBulletinItem(existingDoc, nowMs)
	return &item, nil
}

/*
功能: HandleOfflineBulletin 手动将指定公告立即下线并记录审计日志
*/
func (bulletinManager *BulletinManager) HandleOfflineBulletin(
	principal *httputil.AdminPrincipal,
	bulletinID int64,
	remoteIP string,
) (*model.BulletinItem, error) {
	if mongo.Db.DbGmBulletin == nil {
		return nil, httputil.ServiceUnavailable("bulletin db unavailable")
	}
	existingDoc, err := mongo.Db.DbGmBulletin.FindOne(bulletinID)
	if err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}
	if existingDoc == nil {
		return nil, httputil.NotFound("公告不存在")
	}
	nowMs := clock.NowMillis()
	existingDoc.Offline = true
	existingDoc.LastOperator = principal.Username
	existingDoc.UpdatedAt = nowMs
	if err := mongo.Db.DbGmBulletin.Replace(bulletinID, existingDoc); err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}
	bulletinManager.authService.RecordAuditLog(
		principal.Username, "bulletin", "bulletin.offline",
		strconv.FormatInt(bulletinID, 10), existingDoc.Title, true, "ok", remoteIP,
	)
	item := bulletinManager.toBulletinItem(existingDoc, nowMs)
	return &item, nil
}

/*
功能: HandleBroadcastBulletin 手动立即向目标区服在线玩家播报一次滚屏公告
*/
func (bulletinManager *BulletinManager) HandleBroadcastBulletin(
	principal *httputil.AdminPrincipal,
	bulletinID int64,
	remoteIP string,
) (*model.BulletinBroadcastResponse, error) {
	if mongo.Db.DbGmBulletin == nil {
		return nil, httputil.ServiceUnavailable("bulletin db unavailable")
	}
	existingDoc, err := mongo.Db.DbGmBulletin.FindOne(bulletinID)
	if err != nil {
		return nil, httputil.ServiceUnavailable(err.Error())
	}
	if existingDoc == nil {
		return nil, httputil.NotFound("公告不存在")
	}
	if existingDoc.Type != BulletinTypeScroll {
		return nil, httputil.BadRequest("仅滚屏公告支持立即推送游戏内播报")
	}
	targetCount := bulletinManager.broadcastScrollBulletin(existingDoc, clock.NowMillis())
	bulletinManager.authService.RecordAuditLog(
		principal.Username, "bulletin", "bulletin.broadcast",
		strconv.FormatInt(bulletinID, 10),
		fmt.Sprintf("targetServers=%d content=%s", targetCount, existingDoc.Content),
		true, "ok", remoteIP,
	)
	return &model.BulletinBroadcastResponse{
		BulletinID:    bulletinID,
		TargetServers: targetCount,
	}, nil
}

/*
功能: HandleDeleteBulletin 删除指定公告记录并记录审计日志
*/
func (bulletinManager *BulletinManager) HandleDeleteBulletin(
	principal *httputil.AdminPrincipal,
	bulletinID int64,
	remoteIP string,
) error {
	if mongo.Db.DbGmBulletin == nil {
		return httputil.ServiceUnavailable("bulletin db unavailable")
	}
	deletedCount, err := mongo.Db.DbGmBulletin.DeleteOne(bulletinID)
	if err != nil {
		return httputil.ServiceUnavailable(err.Error())
	}
	if deletedCount == 0 {
		return httputil.NotFound("公告不存在")
	}
	bulletinManager.authService.RecordAuditLog(
		principal.Username, "bulletin", "bulletin.delete",
		strconv.FormatInt(bulletinID, 10), "deleted", true, "ok", remoteIP,
	)
	return nil
}

/*
功能: broadcastScrollBulletin 将滚屏公告内容通过 GameRpcService.PushClientMsg 推送至目标游戏服在线玩家
*/
func (bulletinManager *BulletinManager) broadcastScrollBulletin(bulletinDoc *db.DbGmBulletin, nowMs int64) int32 {
	if !rpc.HasDefaultCluster() {
		return 0
	}
	healthyGames := rpc.ListHealthyNodes(etcd.NodeKindGame)
	if len(healthyGames) == 0 {
		return 0
	}
	content := bulletinDoc.Content
	if strings.TrimSpace(bulletinDoc.Title) != "" {
		content = fmt.Sprintf("[%s] %s", strings.TrimSpace(bulletinDoc.Title), bulletinDoc.Content)
	}
	pushBytes, err := proto.Marshal(&clientpb.RoomChatPush{
		SenderId:  0,
		SeatIndex: -1,
		Content:   "【系统公告】" + content,
	})
	if err != nil {
		return 0
	}
	var targetCount int32
	for _, gameNode := range healthyGames {
		rpc.PostGame(gameNode.RoutingID(), rpcpb.GameRpcServiceClient.PushClientMsg, &rpcpb.GamePushClientMsgAsk{
			Broadcast: true,
			MsgId:     int32(clientpb.MsgId_ROOM_CHAT_PUSH),
			Body:      pushBytes,
		})
		targetCount++
	}
	return targetCount
}

/*
功能: toBulletinItem 将持久化公告文档转换为管理后台展示对象
*/
func (bulletinManager *BulletinManager) toBulletinItem(doc *db.DbGmBulletin, nowMs int64) model.BulletinItem {
	sectorIDs := doc.SectorIDs
	if sectorIDs == nil {
		sectorIDs = []int32{}
	}
	positions := doc.Position
	if positions == nil {
		positions = []int32{}
	}
	return model.BulletinItem{
		BulletinID:   doc.BulletinID,
		Type:         doc.Type,
		Title:        doc.Title,
		Content:      doc.Content,
		Weight:       doc.Weight,
		SectorIDs:    sectorIDs,
		BeginTime:    doc.BeginTime,
		EndTime:      doc.EndTime,
		Duration:     doc.Duration,
		Position:     positions,
		Offline:      doc.Offline,
		Status:       bulletinutil.ComputeBulletinStatus(doc, nowMs),
		LastOperator: doc.LastOperator,
		CreatedAt:    doc.CreatedAt,
		UpdatedAt:    doc.UpdatedAt,
	}
}
