package main

import (
	"testing"

	"simplegoactor/server/common/config"
	"simplegoactor/server/common/etcd"
)

/*
功能: TestAllNodeKindsDIWiring 强制验收全部 5 类麻将节点（portal/game/room/center/insight）的 DI 装配与全量奇数 MsgId 绑定
*/
func TestAllNodeKindsDIWiring(t *testing.T) {
	cases := []struct {
		name   string
		kind   etcd.NodeKind
		nodeID int32
	}{
		{name: "portal", kind: etcd.NodeKindPortal, nodeID: 1},
		{name: "game1", kind: etcd.NodeKindGame, nodeID: 1},
		{name: "game2", kind: etcd.NodeKindGame, nodeID: 2},
		{name: "room1", kind: etcd.NodeKindRoom, nodeID: 1},
		{name: "room2", kind: etcd.NodeKindRoom, nodeID: 2},
		{name: "center", kind: etcd.NodeKindCenter, nodeID: 1},
		{name: "insight", kind: etcd.NodeKindInsight, nodeID: 1},
	}

	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			appConfig := config.DefaultConfig()
			appConfig.Node.Kind = string(tc.kind)
			appConfig.Node.ID = tc.nodeID

			container, resolvedKind, err := buildNodeContainer(appConfig)
			if err != nil {
				t.Fatalf("buildNodeContainer(%s) failed: %v", tc.name, err)
			}
			if resolvedKind != tc.kind {
				t.Fatalf("unexpected node kind: want %s, got %s", tc.kind, resolvedKind)
			}
			if err := container.ValidateWiring(); err != nil {
				t.Fatalf("DI wiring validation failed for %s: %v", tc.name, err)
			}
		})
	}
}
