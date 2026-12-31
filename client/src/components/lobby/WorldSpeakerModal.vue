<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box spk-modal">
      <div class="modal-header">
        <h3>📣 全服世界喇叭（剩余 {{ authStore.brief?.speakers ?? 0 }} 个）</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="spk-body">
        <div class="spk-history">
          <div v-if="hallStore.worldSpeakers.length === 0" class="spk-empty">
            暂无全服广播记录，发一条喇叭向全服牌友打招呼吧！
          </div>
          <div v-for="(item, idx) in hallStore.worldSpeakers" :key="idx" class="spk-item">
            <span class="spk-sender">【{{ item.senderName }}】</span>
            <span class="spk-text">{{ item.content }}</span>
          </div>
        </div>

        <div class="spk-input-row">
          <input
            v-model="content"
            class="spk-input"
            type="text"
            maxlength="60"
            placeholder="每次发送消耗 1 个喇叭，全服广播（限 60 字）..."
            @keyup.enter="onSend"
          />
          <button
            class="btn-gold"
            :disabled="sending || (authStore.brief?.speakers ?? 0) <= 0"
            @click="onSend"
          >
            {{ sending ? '发送中...' : '发送 (-1📣)' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { useHallStore } from '../../stores/hallStore';

const emit = defineEmits<{ (e: 'close'): void }>();

const authStore = useAuthStore();
const hallStore = useHallStore();
const content = ref('');
const sending = ref(false);

async function onSend() {
  const txt = content.value.trim();
  if (!txt) {
    authStore.showToast('请输入广播内容');
    return;
  }
  audioManager.playClick();
  sending.value = true;
  try {
    await hallStore.sendWorldSpeaker(txt);
    content.value = '';
    authStore.showToast('全服喇叭发送成功！');
  } catch (err) {
    authStore.showToast((err as Error).message);
  } finally {
    sending.value = false;
  }
}
</script>

<style scoped>
.spk-modal {
  width: 560px;
}

.spk-body {
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.spk-history {
  height: 210px;
  overflow-y: auto;
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(251, 191, 36, 0.25);
  border-radius: 10px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.spk-empty {
  text-align: center;
  color: #94a3b8;
  font-size: 13px;
  padding: 60px 0;
}

.spk-item {
  font-size: 13px;
  line-height: 1.45;
}

.spk-sender {
  color: #fde047;
  font-weight: 700;
}

.spk-text {
  color: #f1f5f9;
}

.spk-input-row {
  display: flex;
  gap: 10px;
}

.spk-input {
  flex: 1;
  padding: 9px 12px;
  border-radius: 8px;
  border: 1px solid rgba(251, 191, 36, 0.4);
  background: rgba(15, 23, 42, 0.8);
  color: #fff;
  font-size: 13px;
  outline: none;
}
</style>
