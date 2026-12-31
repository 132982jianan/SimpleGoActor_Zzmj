<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box pwd-modal">
      <div class="modal-header">
        <h3>输入房间密码</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="pwd-body">
        <p class="pwd-tip">
          房间 <strong>{{ room.roomId }}</strong>（房主：{{ room.ownerName }}，底分 {{ room.baseMoney.toLocaleString() }}）已加密，请输入密码加入：
        </p>
        <input
          v-model="pwd"
          class="pwd-input"
          type="password"
          maxlength="12"
          placeholder="请输入房间密码"
          @keyup.enter="onJoin"
        />
      </div>

      <div class="pwd-footer">
        <button class="btn-secondary" @click="emit('close')">取消</button>
        <button class="btn-gold" :disabled="joining" @click="onJoin">
          {{ joining ? '加入中...' : '确认加入' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { type CustomRoomBriefState, useHallStore } from '../../stores/hallStore';

const props = defineProps<{ room: CustomRoomBriefState }>();
const emit = defineEmits<{ (e: 'close'): void }>();

const authStore = useAuthStore();
const hallStore = useHallStore();
const pwd = ref('');
const joining = ref(false);

async function onJoin() {
  audioManager.playClick();
  joining.value = true;
  try {
    await hallStore.enterCustomRoom(props.room.roomId, pwd.value.trim());
    emit('close');
  } catch (err) {
    authStore.showToast((err as Error).message);
  } finally {
    joining.value = false;
  }
}
</script>

<style scoped>
.pwd-modal {
  width: 420px;
}

.pwd-body {
  padding: 18px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pwd-tip {
  margin: 0;
  font-size: 13px;
  color: #e2e8f0;
  line-height: 1.5;
}

.pwd-tip strong {
  color: #fde047;
}

.pwd-input {
  width: 100%;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid rgba(251, 191, 36, 0.45);
  background: rgba(15, 23, 42, 0.85);
  color: #fff;
  font-size: 15px;
  outline: none;
}

.pwd-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 14px 22px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
