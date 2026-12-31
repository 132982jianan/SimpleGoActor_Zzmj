package model

import (
	"simplegoactor/server/common/db"
	"simplegoactor/server/common/proto/clientpb"
)

/*
郑州麻将玩家运行期包装模型（由 PlayerActor 独占维护，零互斥锁）
*/
type PlayerModel struct {
	Doc              *db.DbPlayer //MongoDB 持久化主档文档指针
	SessionID        int64        //当前在线绑定的 WebSocket 会话 ID（0 表示离线）
	ActiveRoomNodeID int32        //当前所在活跃房间承载的 Room 节点槽位 ID（0 表示未知/未入房）
	InAreaHall       bool         //当前是否停留在某个区域大厅（匹配排队中或自定场浏览中）
	Dirty            bool         //是否存在尚未落盘的脏字段
}

/*
功能: BuildPlayerBrief 构造面向客户端展示的 PlayerBrief Protobuf 视图
*/
func (playerModel *PlayerModel) BuildPlayerBrief() *clientpb.PlayerBrief {
	if playerModel == nil || playerModel.Doc == nil {
		return nil
	}
	doc := playerModel.Doc
	return &clientpb.PlayerBrief{
		PlayerId:   doc.PlayerID,
		LoginType:  clientpb.LoginType(doc.LoginType),
		LoginName:  doc.LoginName,
		Nickname:   doc.Nickname,
		Sex:        doc.Sex,
		HeadImgUrl: doc.HeadImgURL,
		Coins:      doc.Coins,
		Beans:      doc.Beans,
		Speakers:   doc.Speakers,
		ClientIp:   doc.ClientIP,
	}
}
