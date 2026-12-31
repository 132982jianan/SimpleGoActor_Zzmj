package util

import (
	"google.golang.org/protobuf/proto"

	"simplegoactor/server/common/proto/clientpb"
)

/*
功能: UnmarshalPlayerBrief 辅助反序列化 PlayerBrief（失败或空载荷返回 nil）
*/
func UnmarshalPlayerBrief(raw []byte) *clientpb.PlayerBrief {
	if len(raw) == 0 {
		return nil
	}
	brief := &clientpb.PlayerBrief{}
	if err := proto.Unmarshal(raw, brief); err != nil {
		return nil
	}
	return brief
}
