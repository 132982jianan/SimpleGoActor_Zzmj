package util

import (
	"strings"

	"simplegoactor/server/common/db"
	"simplegoactor/server/insight/modules/bulletin/model"
	"simplegoactor/server/insight/modules/gateway/httputil"
)

const (
	BulletinTypeLogin  int32 = 1 //登录公告
	BulletinTypeScroll int32 = 2 //滚屏公告

	BulletinStatusPending = "pending" //待生效
	BulletinStatusActive  = "active"  //生效中
	BulletinStatusOffline = "offline" //已下线

	BulletinPositionMarquee int32 = 1 //跑马灯
	BulletinPositionChatBox int32 = 2 //聊天框
)

/*
功能: ComputeBulletinStatus 根据手工下线标记与当前逻辑时间计算公告实时状态
*/
func ComputeBulletinStatus(bulletinDoc *db.DbGmBulletin, nowMs int64) string {
	if bulletinDoc == nil || bulletinDoc.Offline || nowMs >= bulletinDoc.EndTime {
		return BulletinStatusOffline
	}
	if nowMs < bulletinDoc.BeginTime {
		return BulletinStatusPending
	}
	return BulletinStatusActive
}

/*
功能: ValidateBulletinFields 校验发布或编辑公告时的公共与专属字段
*/
func ValidateBulletinFields(requestBody *model.SaveBulletinRequest, nowMs int64, requireFutureEnd bool) error {
	// 1. 校验公告类型、登录公告标题与正文非空
	if requestBody.Type != BulletinTypeLogin && requestBody.Type != BulletinTypeScroll {
		return httputil.BadRequest("公告类型仅支持 1 登录公告 / 2 滚屏公告")
	}
	if requestBody.Type == BulletinTypeLogin && strings.TrimSpace(requestBody.Title) == "" {
		return httputil.BadRequest("登录公告标题不能为空")
	}
	if strings.TrimSpace(requestBody.Content) == "" {
		return httputil.BadRequest("公告内容不能为空")
	}

	// 2. 校验起止时间顺序、下线未来时间要求与目标区服 ID 合法性
	if requestBody.BeginTime <= 0 || requestBody.EndTime <= 0 || requestBody.BeginTime >= requestBody.EndTime {
		return httputil.BadRequest("下线时间必须晚于上线时间")
	}
	if requireFutureEnd && requestBody.EndTime <= nowMs {
		return httputil.BadRequest("下线时间必须晚于当前服务器时间")
	}
	for _, sectorID := range requestBody.SectorIDs {
		if sectorID <= 0 {
			return httputil.BadRequest("发送范围区服 ID 必须为正整数")
		}
	}

	// 3. 滚屏公告专属校验：播报间隔与显示区域
	if requestBody.Type == BulletinTypeScroll {
		if requestBody.Duration <= 0 {
			return httputil.BadRequest("滚屏公告必须填写大于 0 的播报间隔（分钟）")
		}
		if len(requestBody.Position) == 0 {
			return httputil.BadRequest("滚屏公告至少选择一个显示区域（1 跑马灯 / 2 聊天框）")
		}
		for _, area := range requestBody.Position {
			if area != BulletinPositionMarquee && area != BulletinPositionChatBox {
				return httputil.BadRequest("滚屏公告显示区域仅支持 1 跑马灯 / 2 聊天框")
			}
		}
	}
	return nil
}
