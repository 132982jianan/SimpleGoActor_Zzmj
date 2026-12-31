<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box create-modal">
      <div class="modal-header">
        <h3>创建自定场房间</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="create-body">
        <div class="form-row">
          <label class="f-label">选择每局底分（入场与开局需 ≥ 5 倍底分铜钱）</label>
          <div class="stake-grid">
            <button
              v-for="s in stakeOptions"
              :key="s"
              class="stake-btn"
              :class="{ active: baseMoney === s, disabled: myCoins < s * 5 }"
              @click="selectStake(s)"
            >
              <span class="s-val">{{ s.toLocaleString() }}</span>
              <small>需 {{ (s * 5).toLocaleString() }} 铜钱</small>
            </button>
          </div>
        </div>

        <div class="form-row">
          <label class="f-label">房间密码（可选，留空则为公开房间）</label>
          <input
            v-model="password"
            class="pwd-input"
            type="text"
            maxlength="12"
            placeholder="最多 12 位字母或数字，可不填"
            @keyup.enter="onCreate"
          />
        </div>

        <div class="rule-note">
          当前拥有铜钱：<strong>{{ myCoins.toLocaleString() }}</strong> · 所选底分准入：<strong>{{ (baseMoney * 5).toLocaleString() }}</strong>
        </div>
      </div>

      <div class="create-footer">
        <button class="btn-secondary" @click="emit('close')">取消</button>
        <button class="btn-gold" :disabled="submitting || myCoins < baseMoney * 5" @click="onCreate">
          {{ submitting ? '创建中...' : '创建并入座' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { useHallStore } from '../../stores/hallStore';

const emit = defineEmits<{ (e: 'close'): void }>();

const authStore = useAuthStore();
const hallStore = useHallStore();

const stakeOptions = [200, 1000, 5000, 20000, 50000, 100000, 200000, 500000];
const baseMoney = ref(200);
const password = ref('');
const submitting = ref(false);

const myCoins = computed(() => authStore.brief?.coins ?? 0);

function selectStake(val: number) {
  audioManager.playClick();
  baseMoney.value = val;
}

async function onCreate() {
  audioManager.playClick();
  if (myCoins.value < baseMoney.value * 5) {
    authStore.showToast(`铜钱不足，该底分需要至少 ${(baseMoney.value * 5).toLocaleString()} 铜钱`);
    return;
  }
  submitting.value = true;
  try {
    await hallStore.createCustomRoom(baseMoney.value, password.value.trim());
    emit('close');
  } catch (err) {
    authStore.showToast((err as Error).message);
  } finally {
    submitting.value = false;
  }
}
</script>

<style scoped>
.create-modal {
  width: 560px;
}

.create-body {
  padding: 18px 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.f-label {
  font-size: 13px;
  font-weight: 700;
  color: #fde68a;
}

.stake-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.stake-btn {
  padding: 10px 6px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(15, 23, 42, 0.65);
  color: #f8fafc;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  cursor: pointer;
}

.stake-btn .s-val {
  font-size: 15px;
  font-weight: 800;
}

.stake-btn small {
  font-size: 10px;
  color: #94a3b8;
}

.stake-btn.active {
  border-color: #facc15;
  background: rgba(245, 158, 11, 0.28);
  color: #fef08a;
}

.stake-btn.disabled {
  opacity: 0.45;
}

.pwd-input {
  width: 100%;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid rgba(251, 191, 36, 0.4);
  background: rgba(15, 23, 42, 0.8);
  color: #fff;
  font-size: 14px;
  outline: none;
}

.rule-note {
  font-size: 12px;
  color: #cbd5e1;
  background: rgba(15, 23, 42, 0.5);
  padding: 8px 12px;
  border-radius: 8px;
}

.rule-note strong {
  color: #fde047;
}

.create-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 14px 22px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
