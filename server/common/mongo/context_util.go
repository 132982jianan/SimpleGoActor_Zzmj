package mongo

import (
	"context"
	"time"
)

const defaultDBTimeout = 10 * time.Second //数据库单次操作默认超时时间

/*
功能: newDBContext 构造带默认超时控制的 MongoDB 读写上下文
*/
func newDBContext() (context.Context, context.CancelFunc) {
	return context.WithTimeout(context.Background(), defaultDBTimeout)
}
