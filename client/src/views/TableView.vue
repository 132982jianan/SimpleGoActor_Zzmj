<template>
  <div class="table-view">
    <img src="/assets/textures/zzmj/er_qi.png" alt="" class="table-watermark" />
    <!-- 顶部房间信息 HUD -->
    <header class="table-hud">
      <div class="hud-left">
        <span class="hud-room" title="点击复制房间号" @click="copyRoomId">
          房号 <strong>{{ roomStore.roomId }}</strong> 📋
        </span>
        <span class="hud-tag">{{ roomStore.areaName }}</span>
        <span class="hud-stake">底分 {{ roomStore.baseMoney.toLocaleString() }}</span>
        <span class="hud-round">第 {{ roomStore.numOfGames }} 局</span>

        <!-- 翻牌 & 混儿牌常驻展示 -->
        <div v-if="roomStore.hunTile >= 0" class="hun-hud-box">
          <span class="hun-lbl">翻牌</span>
          <MahjongTile :tile-id="roomStore.fanTile" perspective="bottom" :scale="0.46" />
          <span class="hun-arrow">→</span>
          <span class="hun-lbl gold">混儿</span>
          <MahjongTile :tile-id="roomStore.hunTile" perspective="bottom" :scale="0.48" is-hun />
        </div>
      </div>

      <div class="hud-right">
        <span v-if="roomStore.sameIpWarning" class="ip-warn" :title="roomStore.sameIpWarning">
          ⚠ 同IP提示
        </span>
        <button
          v-if="!roomStore.replayActive && roomStore.phase === 6"
          class="hud-btn"
          :class="{ active: rel.bottom.trustee }"
          @click="onToggleTrustee"
        >
          {{ rel.bottom.trustee ? '🤖 取消托管' : '🤖 托管' }}
        </button>
        <button v-if="!roomStore.replayActive" class="hud-btn" @click="showChat = true">💬 聊天</button>
        <button class="hud-btn" @click="showSettings = true">⚙ 设置</button>
      </div>
    </header>

    <!-- 对家 (Top) -->
    <div class="zone-top">
      <SeatPanel
        :seat="rel.top"
        position="top"
        :is-banker="rel.top.seatIndex === roomStore.bankerSeat"
        :is-owner="rel.top.playerId > 0 && rel.top.playerId === roomStore.ownerId"
        :is-turn="rel.top.seatIndex === roomStore.turnSeat && roomStore.phase === 6"
        :show-ready="roomStore.phase === 0"
        :bubble="bubbleFor(rel.top.seatIndex)"
      />
      <div class="top-cards">
        <div class="melds-row">
          <div v-for="(p, i) in rel.top.pengs" :key="`tp-${i}`" class="meld-pack">
            <MahjongTile v-for="k in 3" :key="k" :tile-id="p.tile" perspective="bottom" :scale="0.6" />
          </div>
          <div v-for="(g, i) in rel.top.gangs" :key="`tg-${i}`" class="meld-pack">
            <template v-if="g.gangType === 1">
              <MahjongTile perspective="back-flat-up" :scale="0.68" />
              <MahjongTile perspective="back-flat-up" :scale="0.68" />
              <MahjongTile perspective="back-flat-up" :scale="0.68" />
              <MahjongTile :tile-id="g.tile" perspective="bottom" :scale="0.6" />
            </template>
            <template v-else>
              <MahjongTile v-for="k in 4" :key="k" :tile-id="g.tile" perspective="bottom" :scale="0.6" />
            </template>
          </div>
        </div>
        <div class="top-hand">
          <template v-if="roomStore.replayActive && rel.top.holds.length > 0">
            <MahjongTile
              v-for="(t, idx) in rel.top.holds"
              :key="`th-${idx}`"
              :tile-id="t"
              perspective="bottom"
              :scale="0.64"
              :is-hun="t === roomStore.hunTile"
            />
          </template>
          <template v-else>
            <MahjongTile v-for="n in rel.top.holdsCount" :key="`tb-${n}`" perspective="back-up" :scale="0.74" />
          </template>
        </div>
      </div>
    </div>

    <!-- 上家 (Left) -->
    <div class="zone-left">
      <SeatPanel
        :seat="rel.left"
        position="left"
        :is-banker="rel.left.seatIndex === roomStore.bankerSeat"
        :is-owner="rel.left.playerId > 0 && rel.left.playerId === roomStore.ownerId"
        :is-turn="rel.left.seatIndex === roomStore.turnSeat && roomStore.phase === 6"
        :show-ready="roomStore.phase === 0"
        :bubble="bubbleFor(rel.left.seatIndex)"
      />
      <div class="side-hand-col">
        <template v-if="roomStore.replayActive && rel.left.holds.length > 0">
          <MahjongTile
            v-for="(t, idx) in rel.left.holds"
            :key="`lh-${idx}`"
            :tile-id="t"
            perspective="left"
            :scale="0.64"
            :is-hun="t === roomStore.hunTile"
          />
        </template>
        <template v-else>
          <MahjongTile
            v-for="n in Math.min(rel.left.holdsCount, 14)"
            :key="`lb-${n}`"
            perspective="back-left"
            :scale="0.66"
            class="side-overlap"
          />
        </template>
      </div>
      <div class="side-melds">
        <div v-for="(p, i) in rel.left.pengs" :key="`lp-${i}`" class="meld-chip">碰 {{ tileIdToLabel(p.tile) }}</div>
        <div v-for="(g, i) in rel.left.gangs" :key="`lg-${i}`" class="meld-chip gang">
          {{ g.gangType === 1 ? '暗杠' : '杠' }} {{ tileIdToLabel(g.tile) }}
        </div>
      </div>
    </div>

    <!-- 下家 (Right) -->
    <div class="zone-right">
      <SeatPanel
        :seat="rel.right"
        position="right"
        :is-banker="rel.right.seatIndex === roomStore.bankerSeat"
        :is-owner="rel.right.playerId > 0 && rel.right.playerId === roomStore.ownerId"
        :is-turn="rel.right.seatIndex === roomStore.turnSeat && roomStore.phase === 6"
        :show-ready="roomStore.phase === 0"
        :bubble="bubbleFor(rel.right.seatIndex)"
      />
      <div class="side-hand-col">
        <template v-if="roomStore.replayActive && rel.right.holds.length > 0">
          <MahjongTile
            v-for="(t, idx) in rel.right.holds"
            :key="`rh-${idx}`"
            :tile-id="t"
            perspective="right"
            :scale="0.64"
            :is-hun="t === roomStore.hunTile"
          />
        </template>
        <template v-else>
          <MahjongTile
            v-for="n in Math.min(rel.right.holdsCount, 14)"
            :key="`rb-${n}`"
            perspective="back-right"
            :scale="0.66"
            class="side-overlap"
          />
        </template>
      </div>
      <div class="side-melds">
        <div v-for="(p, i) in rel.right.pengs" :key="`rp-${i}`" class="meld-chip">碰 {{ tileIdToLabel(p.tile) }}</div>
        <div v-for="(g, i) in rel.right.gangs" :key="`rg-${i}`" class="meld-chip gang">
          {{ g.gangType === 1 ? '暗杠' : '杠' }} {{ tileIdToLabel(g.tile) }}
        </div>
      </div>
    </div>

    <!-- 中央弃牌河 + 罗盘 -->
    <div class="center-arena">
      <div class="river river-top">
        <MahjongTile v-for="(t, i) in rel.top.folds" :key="`ft-${i}`" :tile-id="t" perspective="bottom" :scale="0.6" />
      </div>

      <div class="arena-middle">
        <div class="river river-left">
          <MahjongTile v-for="(t, i) in rel.left.folds" :key="`fl-${i}`" :tile-id="t" perspective="left" :scale="0.62" />
        </div>

        <div class="compass-box">
          <div class="compass-arrow arr-top" :class="{ lit: isTurnRelative('top') }">▲</div>
          <div class="compass-mid">
            <span class="compass-arrow arr-left" :class="{ lit: isTurnRelative('left') }">◀</span>
            <div class="compass-core">
              <div class="remain-num">{{ roomStore.remainNormal }}</div>
              <div class="remain-lbl">剩张 (杠{{ roomStore.remainGang }})</div>
              <div v-if="roomStore.phase === 6 && roomStore.countdown > 0" class="turn-sec">
                {{ roomStore.countdown }}s
              </div>
            </div>
            <span class="compass-arrow arr-right" :class="{ lit: isTurnRelative('right') }">▶</span>
          </div>
          <div class="compass-arrow arr-bottom" :class="{ lit: isTurnRelative('bottom') }">▼</div>

          <!-- 最新打出的醒目大牌 -->
          <div v-if="roomStore.lastChuTile >= 0" class="last-discard-pop" :class="`pop-${lastDiscardSide}`">
            <MahjongTile
              :tile-id="roomStore.lastChuTile"
              perspective="my"
              :scale="0.62"
              highlight
              :is-hun="roomStore.lastChuTile === roomStore.hunTile"
            />
            <span class="last-discard-who">{{ roomStore.seats[roomStore.lastChuSeat]?.nickname }}</span>
          </div>
        </div>

        <div class="river river-right">
          <MahjongTile v-for="(t, i) in rel.right.folds" :key="`fr-${i}`" :tile-id="t" perspective="right" :scale="0.62" />
        </div>
      </div>

      <div class="river river-bottom">
        <MahjongTile v-for="(t, i) in rel.bottom.folds" :key="`fb-${i}`" :tile-id="t" perspective="bottom" :scale="0.64" />
      </div>
    </div>

    <!-- 未开局等待/准备条 -->
    <div v-if="!roomStore.replayActive && roomStore.phase === 0 && !roomStore.roundOver" class="idle-overlay">
      <div class="idle-panel">
        <div class="idle-title">
          {{ roomStore.areaId === 7 ? '自定场牌桌 · 满 4 人且全部准备后开局' : '金币场牌桌 · 准备就绪后立即开局' }}
        </div>
        <div class="idle-btns">
          <button v-if="!rel.bottom.ready" class="btn-gold btn-ready" @click="onSetReady(true)">
            ✔ 准备开局
          </button>
          <button v-else class="btn-secondary" @click="onSetReady(false)">
            取消准备
          </button>
          <button class="btn-danger" @click="onLeaveRoom">离开房间</button>
        </div>
      </div>
    </div>

    <!-- 两步掷骰子与翻混发牌浮层 -->
    <DiceRollOverlay
      v-if="!roomStore.replayActive && roomStore.phase >= 1 && roomStore.phase <= 5"
      :phase="roomStore.phase"
      :countdown="roomStore.countdown"
      :banker-seat="roomStore.bankerSeat"
      :second-dice-seat="roomStore.secondDiceSeat"
      :dice1="roomStore.dice1"
      :dice2="roomStore.dice2"
      :can-roll1="roomStore.canRollDice1"
      :can-roll2="roomStore.canRollDice2"
    />

    <!-- 碰 / 杠 / 胡(自摸) / 过 操作提示栏 -->
    <div v-if="!roomStore.replayActive && roomStore.pendingAction" class="action-bar">
      <button v-if="roomStore.pendingAction.canHu" class="op-btn op-hu" @click="onHu">
        自摸胡
      </button>
      <template v-if="roomStore.pendingAction.canGang">
        <button
          v-for="gTile in gangCandidates"
          :key="`gang-${gTile}`"
          class="op-btn op-gang"
          @click="onGang(gTile)"
        >
          杠 <small v-if="gangCandidates.length > 1">{{ tileIdToLabel(gTile) }}</small>
        </button>
      </template>
      <button v-if="roomStore.pendingAction.canPeng" class="op-btn op-peng" @click="onPeng">
        碰
      </button>
      <button class="op-btn op-guo" @click="onGuo">过</button>
    </div>

    <!-- 托管状态底部横幅 -->
    <div v-if="!roomStore.replayActive && rel.bottom.trustee && roomStore.phase === 6" class="trustee-overlay">
      <span>🤖 您当前处于自动托管状态，系统正在代为出牌</span>
      <button class="btn-gold" @click="onToggleTrustee">取消托管</button>
    </div>

    <!-- 浮动动作特效横幅 -->
    <div v-if="roomStore.actionBanner" class="efx-banner">{{ roomStore.actionBanner }}</div>

    <!-- 己方底部区：座位信息 + 副露 + 手牌 -->
    <div class="zone-bottom">
      <SeatPanel
        :seat="rel.bottom"
        position="bottom"
        :is-banker="rel.bottom.seatIndex === roomStore.bankerSeat"
        :is-owner="rel.bottom.playerId > 0 && rel.bottom.playerId === roomStore.ownerId"
        :is-turn="rel.bottom.seatIndex === roomStore.turnSeat && roomStore.phase === 6"
        :show-ready="roomStore.phase === 0"
        :bubble="bubbleFor(rel.bottom.seatIndex)"
      />

      <div class="my-area">
        <div class="my-melds">
          <div v-for="(p, i) in rel.bottom.pengs" :key="`mp-${i}`" class="meld-pack">
            <MahjongTile v-for="k in 3" :key="k" :tile-id="p.tile" perspective="bottom" :scale="0.9" />
          </div>
          <div v-for="(g, i) in rel.bottom.gangs" :key="`mg-${i}`" class="meld-pack">
            <template v-if="g.gangType === 1">
              <MahjongTile perspective="back-flat-bottom" :scale="0.9" />
              <MahjongTile perspective="back-flat-bottom" :scale="0.9" />
              <MahjongTile perspective="back-flat-bottom" :scale="0.9" />
              <MahjongTile :tile-id="g.tile" perspective="bottom" :scale="0.9" />
            </template>
            <template v-else>
              <MahjongTile v-for="k in 4" :key="k" :tile-id="g.tile" perspective="bottom" :scale="0.9" />
            </template>
          </div>
        </div>

        <div class="my-hand">
          <MahjongTile
            v-for="(tileId, idx) in rel.bottom.holds"
            :key="`mh-${idx}-${tileId}`"
            :tile-id="tileId"
            perspective="my"
            :scale="0.94"
            :selected="selectedHandIdx === idx"
            :highlight="tileId === rel.bottom.drawnTile && idx === rel.bottom.holds.length - 1"
            :is-hun="tileId === roomStore.hunTile"
            :clickable="!roomStore.replayActive && isMyTurnToDiscard && !rel.bottom.trustee"
            :class="{ 'mo-gap': isMoGapIndex(idx) }"
            @click="onMyTileClick(tileId, idx)"
          />
        </div>
      </div>

      <div v-if="isMyTurnToDiscard && !roomStore.pendingAction && !rel.bottom.trustee" class="turn-hint">
        轮到您出牌（单击选牌，再次点击打出）
      </div>
    </div>

    <!-- 打出混儿牌二次确认弹窗 -->
    <div v-if="confirmHunTile !== null" class="modal-mask" @click.self="confirmHunTile = null">
      <div class="modal-box hun-confirm-box">
        <div class="modal-header">
          <h3>⚠ 确认打出混儿牌？</h3>
        </div>
        <div class="hc-body">
          <p>
            您选择的 <strong>{{ tileIdToLabel(confirmHunTile) }}</strong> 是本局<strong>万能混儿（赖子）</strong>，确定要打出吗？
          </p>
          <div class="hc-btns">
            <button class="btn-secondary" @click="confirmHunTile = null">留着不打</button>
            <button class="btn-danger" @click="confirmDiscardHun">确认打出</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 录像回放控制条 -->
    <ReplayCtrlBar v-if="roomStore.replayActive" />

    <!-- 弹窗层 -->
    <ChatVoiceModal v-if="showChat" @close="showChat = false" />
    <SettingsModal v-if="showSettings" in-table @close="showSettings = false" />
    <RoundResultModal v-if="roomStore.roundOver" :round-over="roomStore.roundOver" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { tileIdToLabel } from '../config/lubanLoader';
import { audioManager } from '../net/audioManager';
import { useAuthStore } from '../stores/authStore';
import { type ChatBubbleState, useRoomStore } from '../stores/roomStore';
import MahjongTile from '../components/table/MahjongTile.vue';
import SeatPanel from '../components/table/SeatPanel.vue';
import DiceRollOverlay from '../components/table/DiceRollOverlay.vue';
import ChatVoiceModal from '../components/table/ChatVoiceModal.vue';
import RoundResultModal from '../components/table/RoundResultModal.vue';
import ReplayCtrlBar from '../components/table/ReplayCtrlBar.vue';
import SettingsModal from '../components/lobby/SettingsModal.vue';

const authStore = useAuthStore();
const roomStore = useRoomStore();

const showChat = ref(false);
const showSettings = ref(false);
const selectedHandIdx = ref(-1);
const confirmHunTile = ref<number | null>(null);

const rel = computed(() => ({
  bottom: roomStore.seatAtRelative('bottom'),
  right: roomStore.seatAtRelative('right'),
  top: roomStore.seatAtRelative('top'),
  left: roomStore.seatAtRelative('left'),
}));

const lastDiscardSide = computed<'bottom' | 'right' | 'top' | 'left'>(() => {
  return roomStore.relativeSeat(roomStore.lastChuSeat);
});

const isMyTurnToDiscard = computed(() => {
  if (roomStore.replayActive || roomStore.phase !== 6) return false;
  if (roomStore.turnSeat !== roomStore.mySeatIndex) return false;
  return rel.value.bottom.holds.length % 3 === 2;
});

const gangCandidates = computed(() => {
  const act = roomStore.pendingAction;
  if (!act) return [];
  if (act.gangTiles.length > 0) return act.gangTiles;
  return act.targetTile >= 0 ? [act.targetTile] : [];
});

watch(
  () => roomStore.turnSeat,
  () => {
    selectedHandIdx.value = -1;
    confirmHunTile.value = null;
  },
);

function bubbleFor(seatIndex: number): ChatBubbleState | undefined {
  return roomStore.chatBubbles.find((b) => b.seatIndex === seatIndex);
}

function isTurnRelative(pos: 'bottom' | 'right' | 'top' | 'left'): boolean {
  return roomStore.phase === 6 && rel.value[pos].seatIndex === roomStore.turnSeat;
}

function isMoGapIndex(idx: number): boolean {
  return rel.value.bottom.holds.length % 3 === 2 && idx === rel.value.bottom.holds.length - 1;
}

async function onMyTileClick(tileId: number, idx: number) {
  if (roomStore.replayActive || !isMyTurnToDiscard.value || rel.value.bottom.trustee) return;
  audioManager.playSfx('select.mp3');
  if (selectedHandIdx.value !== idx) {
    selectedHandIdx.value = idx;
    return;
  }
  selectedHandIdx.value = -1;
  if (tileId === roomStore.hunTile) {
    confirmHunTile.value = tileId;
    return;
  }
  await roomStore.chuPai(tileId);
}

async function confirmDiscardHun() {
  if (confirmHunTile.value === null) return;
  const tile = confirmHunTile.value;
  confirmHunTile.value = null;
  await roomStore.chuPai(tile);
}

async function onSetReady(ready: boolean) {
  audioManager.playClick();
  await roomStore.setReady(ready);
}

async function onLeaveRoom() {
  audioManager.playClick();
  await roomStore.leaveRoom();
}

async function onToggleTrustee() {
  audioManager.playClick();
  await roomStore.toggleTrustee(!rel.value.bottom.trustee);
}

async function onPeng() {
  audioManager.playClick();
  await roomStore.doPeng();
}

async function onGang(tile: number) {
  audioManager.playClick();
  await roomStore.doGang(tile);
}

async function onHu() {
  audioManager.playClick();
  await roomStore.doHu();
}

async function onGuo() {
  audioManager.playClick();
  await roomStore.doGuo();
}

function copyRoomId() {
  audioManager.playClick();
  if (navigator.clipboard && roomStore.roomId) {
    navigator.clipboard.writeText(roomStore.roomId).catch(() => {});
  }
  authStore.showToast(`已复制房间号：${roomStore.roomId}`);
}
</script>

<style scoped>
.table-view {
  position: relative;
  width: 100%;
  height: 100%;
  background: url('/assets/textures/zzmj/table_bg.png') center / cover no-repeat;
  overflow: hidden;
  user-select: none;
}

.table-watermark {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  height: 280px;
  opacity: 0.16;
  pointer-events: none;
  z-index: 1;
}

.table-hud {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 46px;
  padding: 0 18px;
  background: rgba(5, 22, 16, 0.86);
  border-bottom: 1px solid rgba(251, 191, 36, 0.35);
  display: flex;
  align-items: center;
  justify-content: space-between;
  z-index: 20;
  font-size: 13px;
}

.hud-left,
.hud-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.hud-room {
  color: #fde047;
  cursor: pointer;
}

.hud-tag {
  background: #b45309;
  color: #fef3c7;
  padding: 2px 8px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 12px;
}

.hud-stake {
  color: #86efac;
  font-weight: 700;
  font-size: 12px;
}

.hud-round {
  color: #fef3c7;
  font-weight: 700;
}

.hun-hud-box {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 2px 10px;
  border-radius: 10px;
  background: rgba(15, 23, 42, 0.72);
  border: 1px solid rgba(250, 204, 21, 0.55);
}

.hun-lbl {
  font-size: 11px;
  color: #cbd5e1;
  font-weight: 700;
}

.hun-lbl.gold {
  color: #facc15;
}

.hun-arrow {
  color: #fde047;
  font-size: 12px;
}

.ip-warn {
  background: rgba(220, 38, 38, 0.85);
  color: #fff;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 6px;
  font-weight: 700;
}

.hud-btn {
  padding: 5px 12px;
  border-radius: 8px;
  border: 1px solid rgba(251, 191, 36, 0.45);
  background: rgba(15, 40, 32, 0.88);
  color: #fef3c7;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.hud-btn.active {
  background: #0284c7;
  border-color: #7dd3fc;
}

/* 对家区域 */
.zone-top {
  position: absolute;
  top: 52px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 16px;
  z-index: 10;
}

.top-cards {
  display: flex;
  align-items: center;
  gap: 10px;
}

.top-hand {
  display: flex;
  gap: 1px;
}

.melds-row {
  display: flex;
  gap: 8px;
}

.meld-pack {
  display: flex;
  gap: 1px;
}

/* 上家与下家 */
.zone-left {
  position: absolute;
  left: 16px;
  top: 126px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  z-index: 10;
}

.zone-right {
  position: absolute;
  right: 16px;
  top: 126px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  z-index: 10;
}

.side-hand-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0 12px;
}

.side-overlap {
  margin-top: -22px;
}

.side-overlap:first-child {
  margin-top: 0;
}

.side-melds {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.meld-chip {
  background: rgba(15, 23, 42, 0.82);
  border: 1px solid rgba(251, 191, 36, 0.45);
  color: #fef3c7;
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 6px;
}

.meld-chip.gang {
  border-color: #38bdf8;
  color: #bae6fd;
}

/* 中央弃牌区 + 罗盘 */
.center-arena {
  position: absolute;
  top: 118px;
  bottom: 158px;
  left: 195px;
  right: 195px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.river {
  display: flex;
  gap: 2px;
}

.river-top,
.river-bottom {
  max-width: 490px;
  min-height: 44px;
  flex-wrap: wrap;
  justify-content: center;
}

.arena-middle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  width: 100%;
}

.river-left,
.river-right {
  width: 155px;
  min-height: 120px;
  flex-wrap: wrap;
  align-content: flex-start;
  justify-content: center;
}

.compass-box {
  position: relative;
  width: 136px;
  height: 136px;
  border-radius: 18px;
  background: rgba(6, 26, 20, 0.88);
  border: 2px solid rgba(251, 191, 36, 0.55);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 6px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55);
}

.compass-mid {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.compass-arrow {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.22);
}

.compass-arrow.lit {
  color: #fde047;
  text-shadow: 0 0 10px #facc15;
}

.compass-core {
  text-align: center;
}

.remain-num {
  font-size: 28px;
  font-weight: 900;
  color: #fef08a;
  line-height: 1.05;
}

.remain-lbl {
  font-size: 10px;
  color: #cbd5e1;
}

.turn-sec {
  margin-top: 2px;
  font-size: 13px;
  font-weight: 800;
  color: #4ade80;
}

.last-discard-pop {
  position: absolute;
  z-index: 15;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid #facc15;
  padding: 4px 6px;
  border-radius: 10px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55);
}

.last-discard-who {
  font-size: 10px;
  color: #fde68a;
  max-width: 64px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pop-top {
  bottom: calc(100% + 10px);
}
.pop-bottom {
  top: calc(100% + 10px);
}
.pop-left {
  right: calc(100% + 10px);
  top: 50%;
  transform: translateY(-50%);
}
.pop-right {
  left: calc(100% + 10px);
  top: 50%;
  transform: translateY(-50%);
}

/* 准备浮层 */
.idle-overlay {
  position: absolute;
  inset: 0;
  z-index: 26;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.idle-panel {
  pointer-events: auto;
  background: rgba(8, 28, 22, 0.92);
  border: 2px solid #facc15;
  border-radius: 16px;
  padding: 18px 28px;
  text-align: center;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
}

.idle-title {
  font-size: 15px;
  font-weight: 700;
  color: #fef08a;
  margin-bottom: 14px;
}

.idle-btns {
  display: flex;
  justify-content: center;
  gap: 14px;
}

.btn-ready {
  padding: 10px 26px !important;
  font-size: 15px !important;
}

/* 碰/杠/胡/过 操作栏 */
.action-bar {
  position: absolute;
  bottom: 148px;
  right: 90px;
  z-index: 35;
  display: flex;
  gap: 12px;
}

.op-btn {
  min-width: 76px;
  height: 58px;
  padding: 0 18px;
  border-radius: 14px;
  border: 2px solid #fef08a;
  color: #fff;
  font-size: 22px;
  font-weight: 900;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.55);
  transition: transform 0.14s;
}

.op-btn:hover {
  transform: translateY(-4px) scale(1.04);
}

.op-hu {
  background: linear-gradient(180deg, #ef4444, #991b1b);
}
.op-gang {
  background: linear-gradient(180deg, #0ea5e9, #0369a1);
}
.op-peng {
  background: linear-gradient(180deg, #f59e0b, #b45309);
}
.op-guo {
  background: linear-gradient(180deg, #64748b, #334155);
  border-color: #cbd5e1;
  font-size: 18px;
}

.trustee-overlay {
  position: absolute;
  bottom: 146px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 34;
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(15, 23, 42, 0.92);
  border: 2px solid #38bdf8;
  border-radius: 12px;
  padding: 10px 20px;
  font-size: 14px;
  color: #e0f2fe;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.55);
}

.efx-banner {
  position: absolute;
  top: 42%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 42;
  background: linear-gradient(90deg, rgba(180, 83, 9, 0.95), rgba(220, 38, 38, 0.95));
  border: 2px solid #fef08a;
  color: #fef08a;
  font-size: 32px;
  font-weight: 900;
  letter-spacing: 3px;
  padding: 12px 36px;
  border-radius: 16px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.6);
  pointer-events: none;
}

/* 底部己方手牌区 */
.zone-bottom {
  position: absolute;
  bottom: 14px;
  left: 18px;
  right: 18px;
  display: flex;
  align-items: flex-end;
  gap: 14px;
  z-index: 15;
}

.my-area {
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 14px;
}

.my-melds {
  display: flex;
  gap: 8px;
}

.my-hand {
  display: flex;
  align-items: flex-end;
  gap: 2px;
}

.mo-gap {
  margin-left: 14px;
}

.turn-hint {
  position: absolute;
  bottom: 112px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(15, 23, 42, 0.84);
  border: 1px solid #facc15;
  color: #fef08a;
  padding: 4px 14px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 700;
  pointer-events: none;
}

.hun-confirm-box {
  width: 400px;
}

.hc-body {
  padding: 18px 22px;
  text-align: center;
}

.hc-body p {
  margin: 0 0 18px;
  font-size: 14px;
  color: #e2e8f0;
  line-height: 1.55;
}

.hc-body strong {
  color: #fde047;
}

.hc-btns {
  display: flex;
  justify-content: center;
  gap: 12px;
}
</style>
