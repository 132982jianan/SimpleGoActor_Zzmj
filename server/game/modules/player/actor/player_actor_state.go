package actor

import "simplegoactor/server/game/modules/player/model"

/*
PlayerActor 独占内存状态
*/
type PlayerActorState struct {
	Player *model.PlayerModel //当前玩家运行期模型与档案指针
}
