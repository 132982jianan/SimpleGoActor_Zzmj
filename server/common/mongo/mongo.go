package mongo

import (
	"context"
	"fmt"
	"log/slog"
	"strings"
	"time"

	mongodriver "go.mongodb.org/mongo-driver/v2/mongo"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
	"go.mongodb.org/mongo-driver/v2/mongo/readpref"

	"simplegoactor/server/common/config"
	"simplegoactor/server/common/di"
	"simplegoactor/server/common/etcd"
)

/*
MongoDB 两层逻辑分库连接管理服务（实现统一 Lifecycle 接口）：
- simplegoactor_mj：全服麻将业务库（账号/玩家/活跃房间/战绩录像/发号/公告/封禁/时钟）
- simplegoactor_insight：运维后台独占库（GM 账号/会话/审计/配置中心）
*/
type MongoService struct {
	appConfig *config.AppConfig `inject:""` //读取当前节点角色、MongoDB 连接串与分库前缀

	mongoClient *mongodriver.Client   //MongoDB 官方驱动客户端连接池
	mjDB        *mongodriver.Database //麻将业务库句柄（simplegoactor_mj）
	insightDB   *mongodriver.Database //运维后台独占库句柄（simplegoactor_insight）
}

/*
功能: Name 返回服务名称
*/
func (mongoService *MongoService) Name() string {
	return "MongoService"
}

/*
功能: Order 返回数据库层启动优先级（最先初始化、最后关闭，确保停服刷盘期间数据库可用）
*/
func (mongoService *MongoService) Order() int {
	return di.OrderDatabase
}

/*
功能: Init 连接 MongoDB 并按当前节点角色严格隔离挂载对应两层逻辑数据库与索引
*/
func (mongoService *MongoService) Init() error {
	mongoConfig := mongoService.appConfig.Mongo
	nodeKind, err := etcd.ParseNodeKind(mongoService.appConfig.Node.Kind)
	if err != nil {
		return err
	}

	timeoutSec := mongoConfig.ConnectTimeoutSec
	if timeoutSec <= 0 {
		timeoutSec = 10
	}
	connectCtx, cancel := context.WithTimeout(context.Background(), time.Duration(timeoutSec)*time.Second)
	defer cancel()

	clientOptions := options.Client().
		ApplyURI(mongoConfig.URI).
		SetRegistry(NewBSONRegistry())
	mongoClient, err := mongodriver.Connect(clientOptions)
	if err != nil {
		return fmt.Errorf("connect mongodb failed: %w", err)
	}
	if err := mongoClient.Ping(connectCtx, readpref.Primary()); err != nil {
		_ = mongoClient.Disconnect(context.Background())
		return fmt.Errorf("ping mongodb failed: %w", err)
	}

	prefix := strings.TrimSpace(mongoConfig.DatabasePrefix)
	if prefix == "" {
		prefix = "simplegoactor"
	}

	mongoService.mongoClient = mongoClient
	mjDBName := prefix + "_mj"
	mongoService.mjDB = mongoClient.Database(mjDBName)

	mountedNames := []string{mjDBName}
	if nodeKind == etcd.NodeKindInsight {
		insightDBName := prefix + "_insight"
		mongoService.insightDB = mongoClient.Database(insightDBName)
		mountedNames = append(mountedNames, insightDBName)
	}

	if err := Db.initScopedCollections(nodeKind, mongoService.mjDB, mongoService.insightDB); err != nil {
		return fmt.Errorf("init scoped mongodb collections failed: %w", err)
	}

	slog.Info("mongodb connected with 2-tier logical database isolation",
		"nodeKind", nodeKind,
		"nodeId", mongoService.appConfig.Node.ID,
		"databases", mountedNames,
	)
	return nil
}

/*
功能: Start MongoDB 连接已在 Init 阶段就绪
*/
func (mongoService *MongoService) Start() error {
	return nil
}

/*
功能: Stop 断开 MongoDB 客户端连接
*/
func (mongoService *MongoService) Stop() error {
	if mongoService.mongoClient == nil {
		return nil
	}
	disconnectCtx, cancel := context.WithTimeout(context.Background(), defaultDBTimeout)
	defer cancel()
	return mongoService.mongoClient.Disconnect(disconnectCtx)
}
