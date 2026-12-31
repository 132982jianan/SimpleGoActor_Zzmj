package actor

/*
单账号串行认证与防并发登录状态（归属 AccountActor 独占维护）
*/
type AccountActorState struct {
	AccountKey string //全局唯一账号主键（"{loginType}:{loginName}"）
	SessionID  int64  //当前绑定的在线会话 ID
	PlayerID   int64  //当前绑定的玩家数字 ID（未创角前为 0）
	LoginType  int32  //登录类型（1=LoginDebug，2=LoginWx）
	LoginName  string //登录账号名
}
