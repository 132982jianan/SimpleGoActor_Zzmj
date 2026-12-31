<template>
  <div class="dice-overlay">
    <div class="dice-card">
      <div class="dice-header">
        <span v-if="phase === 1">🎲 第一步：庄家掷骰子定方位</span>
        <span v-else-if="phase === 2">🎲 庄家骰子结果</span>
        <span v-else-if="phase === 3">🎲 第二步：定方位玩家掷骰子定抓牌点</span>
        <span v-else-if="phase === 4">🎲 第二步骰子结果 · 即将翻混儿发牌</span>
        <span v-else>🀄 正在翻混儿发牌...</span>
        <span v-if="countdown > 0" class="dice-sec">{{ countdown }}s</span>
      </div>

      <div class="dice-stage">
        <div v-if="dice1" class="dice-row">
          <span class="dice-who">庄家（{{ seatName(dice1.rollSeat) }}）：</span>
          <span class="die-face">{{ dieFace(dice1.dice1) }}</span>
          <span class="die-face">{{ dieFace(dice1.dice2) }}</span>
          <span class="dice-sum">合计 {{ dice1.dice1 + dice1.dice2 }} 点</span>
        </div>

        <div v-if="dice2" class="dice-row">
          <span class="dice-who">二次（{{ seatName(dice2.rollSeat) }}）：</span>
          <span class="die-face">{{ dieFace(dice2.dice1) }}</span>
          <span class="die-face">{{ dieFace(dice2.dice2) }}</span>
          <span class="dice-sum">合计 {{ dice2.dice1 + dice2.dice2 }} 点</span>
        </div>

        <div v-if="phase === 1" class="dice-prompt">
          <template v-if="canRoll1">
            <p>您是本局庄家，请点击掷出第一次骰子！</p>
            <button class="btn-gold btn-roll" @click="onRoll1">🎲 掷骰子（第一步）</button>
          </template>
          <p v-else>等待庄家 <strong>{{ seatName(bankerSeat) }}</strong> 掷骰子...</p>
        </div>

        <div v-else-if="phase === 3" class="dice-prompt">
          <template v-if="canRoll2">
            <p>轮到您掷出第二次骰子，决定本局起抓点与混儿牌！</p>
            <button class="btn-gold btn-roll" @click="onRoll2">🎲 掷骰子（第二步）</button>
          </template>
          <p v-else>等待 <strong>{{ seatName(secondDiceSeat) }}</strong> 掷第二次骰子...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { audioManager } from '../../net/audioManager';
import { type DiceState, useRoomStore } from '../../stores/roomStore';

defineProps<{
  phase: number;
  countdown: number;
  bankerSeat: number;
  secondDiceSeat: number;
  dice1: DiceState | null;
  dice2: DiceState | null;
  canRoll1: boolean;
  canRoll2: boolean;
}>();

const roomStore = useRoomStore();

const DIE_FACES = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

function dieFace(n: number): string {
  return DIE_FACES[n] || String(n);
}

function seatName(seatIndex: number): string {
  return roomStore.seats[seatIndex]?.nickname || `座位${seatIndex + 1}`;
}

async function onRoll1() {
  audioManager.playClick();
  await roomStore.rollDice1();
}

async function onRoll2() {
  audioManager.playClick();
  await roomStore.rollDice2();
}
</script>

<style scoped>
.dice-overlay {
  position: absolute;
  inset: 0;
  z-index: 32;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.dice-card {
  pointer-events: auto;
  min-width: 420px;
  background: rgba(8, 28, 22, 0.94);
  border: 2px solid #facc15;
  border-radius: 16px;
  padding: 18px 24px;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.65);
  text-align: center;
}

.dice-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  color: #fde047;
  font-size: 16px;
  font-weight: 800;
  margin-bottom: 14px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(251, 191, 36, 0.25);
}

.dice-sec {
  background: #dc2626;
  color: #fff;
  font-size: 13px;
  padding: 2px 9px;
  border-radius: 10px;
}

.dice-stage {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
}

.dice-row {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(15, 23, 42, 0.6);
  padding: 8px 14px;
  border-radius: 10px;
  border: 1px solid rgba(251, 191, 36, 0.25);
}

.dice-who {
  color: #e2e8f0;
  font-size: 13px;
}

.die-face {
  font-size: 32px;
  line-height: 1;
  color: #fef08a;
}

.dice-sum {
  color: #4ade80;
  font-size: 13px;
  font-weight: 700;
}

.dice-prompt p {
  margin: 4px 0 10px;
  font-size: 14px;
  color: #e2e8f0;
}

.dice-prompt strong {
  color: #fde047;
}

.btn-roll {
  padding: 10px 26px !important;
  font-size: 16px !important;
}
</style>
