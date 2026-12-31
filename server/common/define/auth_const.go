package define

const (
	BulletinChannelNotice = "notice" //大厅跑马灯公告渠道（原版 t_message.notice）
	BulletinChannelFkgm   = "fkgm"   //房卡购买提示文案渠道（原版 t_message.fkgm）
	BulletinChannelLogin  = "login"  //登录弹窗公告渠道

	IDSeqPlayer   = "player_id" //玩家数字 ID 发号器键（100001 起步）
	IDSeqBulletin = "bulletin"  //公告 ID 发号器键
	IDSeqBlock    = "block"     //封禁记录 ID 发号器键
	IDSeqWhitelist = "whitelist"//白名单记录 ID 发号器键
	IDSeqAuditLog = "audit_log" //Insight 审计日志 ID 发号器键
	IDSeqCfgHist  = "cfg_hist"  //配置中心发布历史 ID 发号器键

	PlayerIDStartBase int64 = 100000 //玩家数字 ID 起始偏移（首号 100001，兼容原版 6 位展示）
)
