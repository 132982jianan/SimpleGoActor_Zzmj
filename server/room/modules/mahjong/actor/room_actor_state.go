package actor

import "simplegoactor/server/room/modules/mahjong/model"

/*
RoomActor 独占内存状态（零互斥锁）
*/
type RoomActorState struct {
	Room *model.RoomModel //当前房间与进行中牌局的完整内存态
}
