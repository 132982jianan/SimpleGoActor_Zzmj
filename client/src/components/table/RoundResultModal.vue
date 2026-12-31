<template>
  <div class="modal-mask">
    <div class="modal-box result-modal">
      <div class="modal-header">
        <div class="res-head-left">
          <h3>
            第 {{ roomStore.numOfGames }} 局结算 ·
            <span v-if="roundOver.forceEnd" class="force-tag">强制结束</span>
            <span v-else-if="roundOver.isHuangZhuang" class="hz-tag">荒庄（不计分）</span>
            <span v-else class="win-tag">自摸胡牌</span>
          </h3>
          <span class="stake-chip">底分 {{ roundOver.baseMoney.toLocaleString() }}</span>
        </div>

        <div v-if="roundOver.hunTile >= 0" class="hun-summary">
          <span>翻牌：<strong>{{ tileIdToLabel(roundOver.fanTile) }}</strong></span>
          <span class="hun-pill">本局混儿：{{ tileIdToLabel(roundOver.hunTile) }}</span>
        </div>
      </div>

      <div class="result-body">
        <div
          v-for="r in roundOver.results"
          :key="r.seatIndex"
          class="seat-res-card"
          :class="{ 'is-winner': r.isWinner }"
        >
          <div class="res-top">
            <div class="res-user">
              <span class="r-name">{{ r.nickname || `座位${r.seatIndex + 1}` }}</span>
              <span v-if="r.isWinner" class="badge-hu">🏆 自摸赢家</span>
              <span v-if="r.seatIndex === roundOver.nextBankerSeat" class="badge-zhuang">下局庄</span>
              <span v-if="r.anGangCount > 0" class="badge-gang">暗杠 ×{{ r.anGangCount }}</span>
              <span v-if="r.mingGangCount > 0" class="badge-gang">明/补杠 ×{{ r.mingGangCount }}</span>
              <span v-if="r.beiGangCount > 0" class="badge-beigang">被杠 ×{{ r.beiGangCount }}</span>
              <span v-if="r.kickedLowCoins" class="badge-kick">铜钱不足已离桌</span>
            </div>

            <div class="res-scores">
              <span v-if="r.taxCoins > 0" class="r-tax">服务费 -{{ r.taxCoins.toLocaleString() }}</span>
              <span class="r-delta" :class="r.finalDelta >= 0 ? 'pos' : 'neg'">
                {{ r.finalDelta >= 0 ? `+${r.finalDelta.toLocaleString()}` : r.finalDelta.toLocaleString() }}
              </span>
              <span class="r-total">余 🪙 {{ r.afterCoins.toLocaleString() }}</span>
            </div>
          </div>

          <div class="res-tiles">
            <div v-for="(p, i) in r.pengs" :key="`p-${i}`" class="meld-grp">
              <MahjongTile v-for="k in 3" :key="k" :tile-id="p.tile" perspective="bottom" :scale="0.7" />
            </div>
            <div v-for="(g, i) in r.gangs" :key="`g-${i}`" class="meld-grp">
              <MahjongTile v-for="k in 4" :key="k" :tile-id="g.tile" perspective="bottom" :scale="0.7" />
            </div>
            <div class="hand-grp">
              <MahjongTile
                v-for="(t, idx) in r.holds"
                :key="`h-${idx}`"
                :tile-id="t"
                perspective="bottom"
                :scale="0.74"
                :is-hun="t === roundOver.hunTile"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="result-footer">
        <template v-if="roomStore.kickedLowCoinsNotice">
          <span class="kick-tip">您的铜钱低于本场 5 倍底分准入要求，已自动离桌</span>
          <button class="btn-gold" @click="onBackLobby">返回大厅</button>
        </template>
        <template v-else>
          <button class="btn-secondary" @click="onLeaveRoom">离开房间</button>
          <button class="btn-gold" :disabled="readying" @click="onReadyNext">
            {{ readying ? '已准备，等待其余玩家...' : '准备下一局' }}
          </button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { tileIdToLabel } from '../../config/lubanLoader';
import { audioManager } from '../../net/audioManager';
import { type RoundOverState, useRoomStore } from '../../stores/roomStore';
import MahjongTile from './MahjongTile.vue';

defineProps<{ roundOver: RoundOverState }>();

const roomStore = useRoomStore();
const readying = ref(false);

async function onReadyNext() {
  audioManager.playClick();
  readying.value = true;
  await roomStore.setReady(true);
  roomStore.roundOver = null;
}

async function onLeaveRoom() {
  audioManager.playClick();
  await roomStore.leaveRoom();
}

async function onBackLobby() {
  audioManager.playClick();
  await roomStore.backToLobby();
}
</script>

<style scoped>
.result-modal {
  width: 940px;
  max-height: 88%;
  display: flex;
  flex-direction: column;
}

.res-head-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stake-chip {
  font-size: 12px;
  background: rgba(251, 191, 36, 0.2);
  color: #fde68a;
  padding: 2px 9px;
  border-radius: 8px;
}

.force-tag {
  color: #f87171;
}

.hz-tag {
  color: #94a3b8;
}

.win-tag {
  color: #4ade80;
}

.hun-summary {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #e2e8f0;
}

.hun-pill {
  background: linear-gradient(135deg, #f59e0b, #dc2626);
  color: #fef08a;
  padding: 3px 10px;
  border-radius: 8px;
  font-weight: 800;
}

.result-body {
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
}

.seat-res-card {
  background: rgba(15, 23, 42, 0.58);
  border: 1px solid rgba(251, 191, 36, 0.25);
  border-radius: 10px;
  padding: 10px 14px;
}

.seat-res-card.is-winner {
  border-color: #facc15;
  background: rgba(180, 83, 9, 0.22);
}

.res-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.res-user {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.r-name {
  font-weight: 700;
  font-size: 14px;
  color: #f8fafc;
}

.badge-zhuang {
  background: #dc2626;
  color: #fef08a;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 4px;
}

.badge-hu {
  background: #d97706;
  color: #fef3c7;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: 4px;
}

.badge-gang {
  background: rgba(56, 189, 248, 0.22);
  color: #bae6fd;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
}

.badge-beigang {
  background: rgba(248, 113, 113, 0.22);
  color: #fecaca;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
}

.badge-kick {
  background: #991b1b;
  color: #fff;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
}

.res-scores {
  display: flex;
  align-items: center;
  gap: 12px;
}

.r-tax {
  font-size: 12px;
  color: #fca5a5;
}

.r-delta {
  font-size: 18px;
  font-weight: 900;
}

.pos {
  color: #4ade80;
}

.neg {
  color: #f87171;
}

.r-total {
  font-size: 13px;
  color: #fde68a;
}

.res-tiles {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 10px;
}

.meld-grp,
.hand-grp {
  display: flex;
  gap: 1px;
}

.result-footer {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  padding: 14px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.kick-tip {
  font-size: 13px;
  color: #fca5a5;
}
</style>
