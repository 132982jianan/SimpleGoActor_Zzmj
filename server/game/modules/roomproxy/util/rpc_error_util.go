package util

import "simplegoactor/server/common/proto/clientpb"

/*
带错误码的 RPC 响应提取接口
*/
type ErrorCodeCarrier interface {
	GetErrorCode() int32
}

/*
功能: ResolveRpcErrorCode 统一转换 Room gRPC 调用结果与错误码
*/
func ResolveRpcErrorCode(rpcErr error, answer ErrorCodeCarrier) clientpb.ErrorCode {
	if rpcErr != nil || answer == nil {
		return clientpb.ErrorCode_ERROR_CODE_SERVICE_UNAVAILABLE
	}
	return clientpb.ErrorCode(answer.GetErrorCode())
}
