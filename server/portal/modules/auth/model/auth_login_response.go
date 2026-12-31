package model

/*
Portal 统一登录 HTTP 响应载荷（返回签发票据与分配好的 Game 节点 WS 直连地址）
*/
type AuthLoginResponse struct {
	Ok               bool   `json:"ok"`               //是否认证成功
	LoginType        int32  `json:"loginType"`        //确认后的登录类型
	LoginName        string `json:"loginName"`        //确认后的登录账号名（Wx 为 OpenID）
	Token            string `json:"token"`            //HMAC-SHA256 短期登录票据
	ExpireAtMs       int64  `json:"expireAtMs"`       //票据过期时间戳（毫秒）
	GameNodeID       int32  `json:"gameNodeId"`       //分配的 Game 节点槽位 ID
	WsURL            string `json:"wsUrl"`            //分配的 Game 节点加密 WebSocket 地址
	ServerTimeMs     int64  `json:"serverTimeMs"`     //服务端当前权威逻辑时间戳（毫秒）
	MinClientVersion string `json:"minClientVersion"` //最低允许客户端版本号
	ClusterReady     bool   `json:"clusterReady"`     //集群核心节点是否全部健康在线
}
