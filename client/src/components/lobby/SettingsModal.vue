<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box setting-modal">
      <div class="modal-header">
        <h3>游戏设置</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="setting-body">
        <div class="setting-row">
          <span class="s-label">背景音乐</span>
          <input type="range" min="0" max="1" step="0.05" :value="bgmVol" @input="onBgmChange" />
          <span class="s-pct">{{ Math.round(bgmVol * 100) }}%</span>
        </div>

        <div class="setting-row">
          <span class="s-label">游戏音效</span>
          <input type="range" min="0" max="1" step="0.05" :value="sfxVol" @input="onSfxChange" />
          <span class="s-pct">{{ Math.round(sfxVol * 100) }}%</span>
        </div>

        <div class="setting-row">
          <span class="s-label">全部静音</span>
          <button class="btn-secondary" @click="toggleMute">
            {{ muted ? '🔇 已静音（点击恢复）' : '🔊 声音已开启（点击静音）' }}
          </button>
        </div>
      </div>

      <div class="setting-footer">
        <button v-if="inTable" class="btn-danger" @click="handleTableExit">
          {{ roomStore.replayActive ? '退出回放' : roomStore.phase === 0 ? '离开房间' : '托管 / 留桌提示' }}
        </button>
        <button v-else class="btn-danger" @click="handleLogout">退出登录</button>
        <button class="btn-gold" @click="emit('close')">完成</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { useRoomStore } from '../../stores/roomStore';

defineProps<{ inTable?: boolean }>();
const emit = defineEmits<{ (e: 'close'): void }>();

const authStore = useAuthStore();
const roomStore = useRoomStore();

const bgmVol = ref(audioManager.bgmVolume);
const sfxVol = ref(audioManager.sfxVolume);
const muted = ref(audioManager.muted);

function onBgmChange(e: Event) {
  const val = Number((e.target as HTMLInputElement).value);
  bgmVol.value = val;
  audioManager.setBgmVolume(val);
}

function onSfxChange(e: Event) {
  const val = Number((e.target as HTMLInputElement).value);
  sfxVol.value = val;
  audioManager.setSfxVolume(val);
}

function toggleMute() {
  muted.value = !muted.value;
  audioManager.setMuted(muted.value);
}

async function handleTableExit() {
  audioManager.playClick();
  try {
    if (roomStore.replayActive) {
      roomStore.exitReplay();
      emit('close');
      return;
    }
    if (roomStore.phase === 0) {
      await roomStore.leaveRoom();
      emit('close');
      return;
    }
    authStore.showToast('牌局进行中不可中途退房，可点击顶部「托管」按钮由系统代打至本局结束');
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

function handleLogout() {
  audioManager.playClick();
  emit('close');
  authStore.logout();
}
</script>

<style scoped>
.setting-modal {
  width: 440px;
}

.setting-body {
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.setting-row {
  display: flex;
  align-items: center;
  gap: 14px;
}

.s-label {
  width: 76px;
  color: #fde68a;
  font-weight: 600;
  font-size: 14px;
}

.setting-row input[type='range'] {
  flex: 1;
  accent-color: #f59e0b;
}

.s-pct {
  width: 42px;
  text-align: right;
  font-size: 13px;
  color: #cbd5e1;
}

.setting-footer {
  display: flex;
  justify-content: space-between;
  padding: 14px 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
