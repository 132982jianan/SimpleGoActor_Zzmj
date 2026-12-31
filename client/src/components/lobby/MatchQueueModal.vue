<template>
  <div class="modal-mask">
    <div class="modal-box match-modal">
      <div class="modal-header">
        <h3>正在为您自动配桌</h3>
      </div>

      <div class="match-body">
        <div class="spinner-ring" />
        <div class="match-area-name">{{ hallStore.matchingAreaName }}</div>
        <div class="match-meta">
          <span>底分：<strong>{{ hallStore.matchingBaseMoney.toLocaleString() }}</strong> 铜钱</span>
          <span>已等待：<strong>{{ hallStore.matchElapsedSec }}</strong> 秒</span>
        </div>
        <p class="match-tip">
          每 5 秒自动撮合 4 位真人同场玩家入座开局（无假人机器人），请稍候...
        </p>
      </div>

      <div class="match-footer">
        <button class="btn-danger" @click="onCancel">取消排队</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { useHallStore } from '../../stores/hallStore';

const authStore = useAuthStore();
const hallStore = useHallStore();

async function onCancel() {
  audioManager.playClick();
  try {
    await hallStore.leaveAreaHall();
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}
</script>

<style scoped>
.match-modal {
  width: 440px;
}

.match-body {
  padding: 26px 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  text-align: center;
}

.spinner-ring {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: 4px solid rgba(251, 191, 36, 0.25);
  border-top-color: #facc15;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.match-area-name {
  font-size: 22px;
  font-weight: 800;
  color: #fde047;
}

.match-meta {
  display: flex;
  gap: 20px;
  font-size: 14px;
  color: #e2e8f0;
  background: rgba(15, 23, 42, 0.55);
  padding: 8px 18px;
  border-radius: 10px;
  border: 1px solid rgba(251, 191, 36, 0.25);
}

.match-meta strong {
  color: #fef08a;
}

.match-tip {
  margin: 0;
  font-size: 12px;
  color: #94a3b8;
  line-height: 1.5;
}

.match-footer {
  display: flex;
  justify-content: center;
  padding: 14px 20px 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
