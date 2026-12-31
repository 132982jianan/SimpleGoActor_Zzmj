package config

import (
	"fmt"
	"strings"
)

const DataIDDeploy = "deploy.yml" //平台部署参数、微信登录凭证与维护公告热更配置文件名

/*
平台渠道、登录票据签名密钥、微信 OAuth 与维护提示语热更配置（支持 Watch 秒级热更新）
*/
type DeployConfig struct {
	PlatformID        int32  `yaml:"platform_id"`        //平台渠道 ID
	LubanJSONDir      string `yaml:"luban_json_dir"`     //策划表外挂目录（空则走内嵌 embed.FS）
	MaintenanceNotice string `yaml:"maintenance_notice"` //维护期统一提示语
	MinClientVersion  string `yaml:"min_client_version"` //允许登录的最低客户端版本号
	LoginTokenSecret  string `yaml:"login_token_secret"` //Portal 与 Game 共享的登录票据 HMAC 签名密钥
	WxAppID           string `yaml:"wx_app_id"`          //微信 OAuth 开放平台/公众号 AppID（空则未启用微信登录）
	WxAppSecret       string `yaml:"wx_app_secret"`      //微信 OAuth AppSecret
}

/*
功能: DataID 返回对应的配置中心 DataID 文件名
*/
func (deployConfig DeployConfig) DataID() string {
	return DataIDDeploy
}

/*
功能: ApplyDefaults 在反序列化前填充部署元数据默认值
*/
func (deployConfig *DeployConfig) ApplyDefaults() {
	deployConfig.PlatformID = 0
	deployConfig.LubanJSONDir = "config/json"
	deployConfig.MaintenanceNotice = "服务器正在例行维护中，请稍候重试"
	deployConfig.MinClientVersion = "1.0.0"
	deployConfig.LoginTokenSecret = "simplegoactor-ylmj-token-secret-2026"
	deployConfig.WxAppID = ""
	deployConfig.WxAppSecret = ""
}

/*
功能: Validate 校验部署配置项合法性
*/
func (deployConfig DeployConfig) Validate() error {
	if deployConfig.PlatformID < 0 {
		return fmt.Errorf("deploy.yml: platform_id 不能为负数，当前值=%d", deployConfig.PlatformID)
	}
	if strings.TrimSpace(deployConfig.MinClientVersion) == "" {
		return fmt.Errorf("deploy.yml: min_client_version 不能为空")
	}
	if strings.TrimSpace(deployConfig.LoginTokenSecret) == "" {
		return fmt.Errorf("deploy.yml: login_token_secret 不能为空")
	}
	return nil
}
