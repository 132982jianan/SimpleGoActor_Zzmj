package util

import (
	"regexp"
	"strings"

	"simplegoactor/server/common/config"
	"simplegoactor/server/insight/modules/gateway/httputil"
)

var (
	namespaceIDPattern = regexp.MustCompile(`^[a-z0-9][a-z0-9-]{0,31}$`)
	cfgGroupPattern    = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$`)
	cfgDataIDPattern   = regexp.MustCompile(`^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$`)
)

/*
功能: IsValidNamespaceID 校验配置中心命名空间 ID 格式（仅允许小写字母、数字与短横线，长度 1~32）
*/
func IsValidNamespaceID(namespaceID string) bool {
	return namespaceIDPattern.MatchString(namespaceID)
}

/*
功能: BuildCfgItemDocID 生成 db_cfg_item 集合的组合唯一主键 "{namespace}::{group}::{dataId}"
*/
func BuildCfgItemDocID(namespace string, group string, dataID string) string {
	return namespace + "::" + group + "::" + dataID
}

/*
功能: ValidateTriplet 严格校验命名空间、分组与 DataID（要求 .yml/.yaml 后缀）合法性
*/
func ValidateTriplet(namespace string, group string, dataID string) (string, string, string, error) {
	ns := strings.TrimSpace(namespace)
	if ns == "" {
		ns = config.DefaultConfigNamespace
	}
	if !namespaceIDPattern.MatchString(ns) {
		return "", "", "", httputil.BadRequest("namespace 格式非法（仅允许小写字母、数字与短横线）")
	}
	grp := strings.TrimSpace(group)
	if grp == "" {
		grp = config.DefaultConfigGroup
	}
	if !cfgGroupPattern.MatchString(grp) {
		return "", "", "", httputil.BadRequest("group 格式非法（仅允许字母、数字、下划线与短横线，长度 1~64）")
	}
	idVal := strings.TrimSpace(dataID)
	if !cfgDataIDPattern.MatchString(idVal) {
		return "", "", "", httputil.BadRequest("dataId 格式非法（仅允许字母、数字、点、下划线与短横线）")
	}
	lowerID := strings.ToLower(idVal)
	if !strings.HasSuffix(lowerID, ".yml") && !strings.HasSuffix(lowerID, ".yaml") {
		return "", "", "", httputil.BadRequest("dataId 必须统一以 .yml 或 .yaml 结尾")
	}
	return ns, grp, idVal, nil
}
