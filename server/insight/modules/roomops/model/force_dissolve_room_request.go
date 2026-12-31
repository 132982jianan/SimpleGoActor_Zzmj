package model

/*
管理员强制解散在线房间请求
*/
type ForceDissolveRoomRequest struct {
	RoomID string `json:"roomId"` //6 位数字房间号
	Reason string `json:"reason"` //强解原因说明
}
