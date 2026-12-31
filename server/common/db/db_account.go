package db

/*
账号全局主档（位于 simplegoactor_mj.db_account，采用 LoginType + LoginName 统一认证）
*/
type DbAccount struct {
	AccountKey   string `bson:"_id"` //全局唯一账号主键（"{loginType}:{loginName}"）
	LoginType    int32  //登录类型（1=LoginDebug，2=LoginWx）
	LoginName    string //登录账号名（微信登录为唯一 OpenID）
	PlayerID     int64  //绑定的唯一玩家 ID（未创角前为 0）
	WxNickname   string //最近一次微信授权获取的昵称
	WxHeadImgURL string //最近一次微信授权获取的头像地址
	WxSex        int32  //最近一次微信授权获取的性别（0=未知 1=男 2=女）
	LastLoginAt  int64  //最近登录时间戳（毫秒）
	LastLoginIP  string //最近登录客户端 IP
	CreatedAt    int64  //账号创建时间戳（毫秒）
	UpdatedAt    int64  //记录最近更新时间戳（毫秒）
}
