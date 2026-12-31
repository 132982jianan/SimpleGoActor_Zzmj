<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box relief-modal">
      <div class="modal-header">
        <h3>🎁 每日破产救济金已发放</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="relief-body">
        <div class="coin-icon">🪙</div>
        <p class="relief-title">您的铜钱不足 800，系统已为您自动发放救济金！</p>
        <div class="relief-amount">+{{ notice.grantCoins.toLocaleString() }} 铜钱</div>
        <div class="relief-meta">
          <span>今日已领取：<strong>{{ notice.todayCount }} / {{ notice.maxCount }}</strong> 次</span>
          <span>当前铜钱：<strong>{{ notice.newCoins.toLocaleString() }}</strong></span>
        </div>
      </div>

      <div class="relief-footer">
        <button class="btn-gold" @click="onConfirm">开心收下</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { audioManager } from '../../net/audioManager';
import type { DailyReliefNotice } from '../../stores/authStore';

defineProps<{ notice: DailyReliefNotice }>();
const emit = defineEmits<{ (e: 'close'): void }>();

function onConfirm() {
  audioManager.playClick();
  emit('close');
}
</script>

<style scoped>
.relief-modal {
  width: 420px;
}

.relief-body {
  padding: 22px 24px 16px;
  text-align: center;
}

.coin-icon {
  font-size: 46px;
  margin-bottom: 6px;
}

.relief-title {
  margin: 0 0 10px;
  font-size: 14px;
  color: #e2e8f0;
}

.relief-amount {
  font-size: 32px;
  font-weight: 900;
  color: #fde047;
  text-shadow: 0 2px 10px rgba(245, 158, 11, 0.45);
  margin-bottom: 14px;
}

.relief-meta {
  display: flex;
  justify-content: space-around;
  font-size: 13px;
  color: #cbd5e1;
  background: rgba(15, 23, 42, 0.55);
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid rgba(251, 191, 36, 0.25);
}

.relief-meta strong {
  color: #fef08a;
}

.relief-footer {
  display: flex;
  justify-content: center;
  padding: 14px 20px 18px;
}
</style>
