<template>
  <div class="replay-bar">
    <span class="replay-tag">136张录像回放</span>
    <span class="replay-progress">步数 {{ roomStore.replayStep }} / {{ roomStore.replayTotalSteps }}</span>
    <button class="r-btn" :disabled="roomStore.replayStep <= 0" @click="step(-1)">⏮ 上一步</button>
    <button class="r-btn r-main" @click="roomStore.toggleReplayPlay()">
      {{ roomStore.replayPlaying ? '⏸ 暂停' : '▶ 播放' }}
    </button>
    <button
      class="r-btn"
      :disabled="roomStore.replayStep >= roomStore.replayTotalSteps"
      @click="step(1)"
    >
      下一步 ⏭
    </button>
    <button class="r-btn" @click="cycleSpeed">速度 {{ speedLabel }}</button>
    <button class="r-btn r-exit" @click="roomStore.exitReplay()">退出回放</button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoomStore } from '../../stores/roomStore';

const roomStore = useRoomStore();

const speedLabel = computed(() => {
  if (roomStore.replaySpeedMs <= 450) return '2x';
  if (roomStore.replaySpeedMs <= 900) return '1x';
  return '0.5x';
});

function step(delta: number) {
  roomStore.toggleReplayPlay(false);
  roomStore.seekReplayStep(roomStore.replayStep + delta);
}

function cycleSpeed() {
  if (roomStore.replaySpeedMs === 850) roomStore.replaySpeedMs = 420;
  else if (roomStore.replaySpeedMs === 420) roomStore.replaySpeedMs = 1400;
  else roomStore.replaySpeedMs = 850;
  if (roomStore.replayPlaying) {
    roomStore.toggleReplayPlay(true);
  }
}
</script>

<style scoped>
.replay-bar {
  position: absolute;
  bottom: 120px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 40;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(15, 23, 42, 0.92);
  border: 2px solid #fbbf24;
  border-radius: 12px;
  padding: 8px 14px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.5);
}

.replay-tag {
  background: #dc2626;
  color: #fff;
  font-size: 12px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 6px;
}

.replay-progress {
  color: #fde68a;
  font-size: 13px;
  font-weight: 700;
  min-width: 96px;
  text-align: center;
}

.r-btn {
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.08);
  color: #f8fafc;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.r-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.r-main {
  background: #d97706;
  border-color: #fbbf24;
}

.r-exit {
  background: #991b1b;
  border-color: #f87171;
}
</style>
