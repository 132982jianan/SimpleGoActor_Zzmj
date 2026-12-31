<template>
  <div class="custom-view">
    <div class="custom-bg" />

    <header class="custom-header">
      <div class="h-left">
        <button class="btn-secondary" @click="onBackLobby">← 返回场次大厅</button>
        <h2>🏮 自定场房间列表</h2>
        <span class="total-tag">共 {{ hallStore.customTotalRooms }} 间开放房间</span>
      </div>

      <div class="h-right">
        <span class="wallet-chip">🪙 {{ (authStore.brief?.coins ?? 0).toLocaleString() }} 铜钱</span>
        <button class="btn-secondary" @click="onRefresh">🔄 刷新</button>
        <button class="btn-gold" @click="showCreate = true">+ 创建自定房</button>
      </div>
    </header>

    <main class="custom-stage">
      <div v-if="hallStore.customRooms.length === 0" class="empty-box">
        <div class="e-ico">🀄</div>
        <p>当前暂无自定场房间，点击右上角「创建自定房」当房主开桌吧！</p>
        <button class="btn-gold" @click="showCreate = true">立即创建房间</button>
      </div>

      <div v-else class="room-grid">
        <div v-for="room in hallStore.customRooms" :key="room.roomId" class="room-card">
          <div class="rc-top">
            <span class="rc-id">房号 {{ room.roomId }}</span>
            <div class="rc-badges">
              <span v-if="room.locked" class="b-lock">🔒 密码房</span>
              <span class="b-state" :class="room.playing ? 'playing' : 'waiting'">
                {{ room.playing ? '对局中' : '等待中' }}
              </span>
            </div>
          </div>

          <div class="rc-mid">
            <div class="rc-owner">房主：<strong>{{ room.ownerName }}</strong></div>
            <div class="rc-stake">底分：<strong>{{ room.baseMoney.toLocaleString() }}</strong> 铜钱</div>
            <div class="rc-req">准入需 ≥ {{ (room.baseMoney * 5).toLocaleString() }} 铜钱</div>
          </div>

          <div class="rc-foot">
            <div class="seats-dots">
              <span v-for="i in 4" :key="i" class="s-dot" :class="{ filled: i <= room.playerCount }" />
              <span class="s-txt">{{ room.playerCount }} / 4 人</span>
            </div>
            <button
              class="btn-gold btn-join"
              :disabled="room.playing || room.playerCount >= 4"
              @click="onClickJoin(room)"
            >
              {{ room.playing ? '对局中' : room.playerCount >= 4 ? '已满员' : '加入房间' }}
            </button>
          </div>
        </div>
      </div>
    </main>

    <footer class="custom-pager">
      <button
        class="btn-secondary"
        :disabled="hallStore.customCurPage <= 1"
        @click="goPage(hallStore.customCurPage - 1)"
      >
        ◀ 上一页
      </button>
      <span class="page-info">第 {{ hallStore.customCurPage }} / {{ hallStore.customMaxPage }} 页</span>
      <button
        class="btn-secondary"
        :disabled="hallStore.customCurPage >= hallStore.customMaxPage"
        @click="goPage(hallStore.customCurPage + 1)"
      >
        下一页 ▶
      </button>
    </footer>

    <CustomCreateRoomModal v-if="showCreate" @close="showCreate = false" />
    <CustomJoinPasswordModal
      v-if="passwordTarget"
      :room="passwordTarget"
      @close="passwordTarget = null"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { audioManager } from '../net/audioManager';
import { useAuthStore } from '../stores/authStore';
import { type CustomRoomBriefState, useHallStore } from '../stores/hallStore';
import CustomCreateRoomModal from '../components/lobby/CustomCreateRoomModal.vue';
import CustomJoinPasswordModal from '../components/lobby/CustomJoinPasswordModal.vue';

const authStore = useAuthStore();
const hallStore = useHallStore();

const showCreate = ref(false);
const passwordTarget = ref<CustomRoomBriefState | null>(null);

async function onBackLobby() {
  audioManager.playClick();
  try {
    await hallStore.leaveAreaHall();
  } catch (err) {
    authStore.showToast((err as Error).message);
    authStore.view = 'lobby';
  }
}

async function onRefresh() {
  audioManager.playClick();
  try {
    await hallStore.listCustomRooms(hallStore.customCurPage);
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function goPage(page: number) {
  audioManager.playClick();
  try {
    await hallStore.listCustomRooms(page);
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onClickJoin(room: CustomRoomBriefState) {
  audioManager.playClick();
  if (room.locked) {
    passwordTarget.value = room;
    return;
  }
  try {
    await hallStore.enterCustomRoom(room.roomId, '');
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

onMounted(() => {
  void hallStore.listCustomRooms(1);
});
</script>

<style scoped>
.custom-view {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.custom-bg {
  position: absolute;
  inset: 0;
  background: url('/assets/textures/zzmj/login_bg.jpg') center / cover no-repeat;
  filter: brightness(0.55) saturate(0.92);
}

.custom-header {
  position: relative;
  z-index: 3;
  height: 68px;
  padding: 0 26px;
  background: rgba(6, 24, 19, 0.92);
  border-bottom: 1px solid rgba(251, 191, 36, 0.35);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.h-left,
.h-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.h-left h2 {
  margin: 0;
  font-size: 20px;
  color: #fde047;
}

.total-tag {
  font-size: 12px;
  color: #cbd5e1;
  background: rgba(255, 255, 255, 0.08);
  padding: 3px 10px;
  border-radius: 10px;
}

.wallet-chip {
  font-size: 14px;
  font-weight: 800;
  color: #fde047;
  background: rgba(15, 23, 42, 0.78);
  border: 1px solid rgba(251, 191, 36, 0.45);
  padding: 6px 14px;
  border-radius: 16px;
}

.custom-stage {
  position: relative;
  z-index: 2;
  flex: 1;
  padding: 24px 36px;
  display: flex;
  flex-direction: column;
}

.empty-box {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: #e2e8f0;
  background: rgba(8, 28, 22, 0.75);
  border: 1px dashed rgba(251, 191, 36, 0.4);
  border-radius: 16px;
}

.e-ico {
  font-size: 56px;
}

.room-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.room-card {
  background: rgba(10, 32, 26, 0.9);
  border: 1px solid rgba(251, 191, 36, 0.45);
  border-radius: 14px;
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.4);
}

.rc-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.rc-id {
  font-size: 18px;
  font-weight: 900;
  color: #fde047;
}

.rc-badges {
  display: flex;
  gap: 6px;
}

.b-lock {
  font-size: 11px;
  background: rgba(245, 158, 11, 0.25);
  color: #fde68a;
  padding: 2px 7px;
  border-radius: 6px;
}

.b-state {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
}

.b-state.waiting {
  background: rgba(34, 197, 94, 0.25);
  color: #86efac;
}

.b-state.playing {
  background: rgba(239, 68, 68, 0.25);
  color: #fca5a5;
}

.rc-mid {
  display: flex;
  flex-direction: column;
  gap: 5px;
  font-size: 13px;
  color: #e2e8f0;
}

.rc-stake strong {
  color: #fde047;
  font-size: 16px;
}

.rc-req {
  font-size: 12px;
  color: #94a3b8;
}

.rc-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.seats-dots {
  display: flex;
  align-items: center;
  gap: 5px;
}

.s-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
}

.s-dot.filled {
  background: #4ade80;
  box-shadow: 0 0 6px rgba(74, 222, 128, 0.8);
}

.s-txt {
  margin-left: 4px;
  font-size: 12px;
  color: #cbd5e1;
}

.btn-join {
  padding: 6px 14px !important;
  font-size: 13px !important;
}

.custom-pager {
  position: relative;
  z-index: 3;
  height: 58px;
  background: rgba(6, 24, 19, 0.9);
  border-top: 1px solid rgba(251, 191, 36, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

.page-info {
  font-size: 14px;
  color: #fef08a;
  font-weight: 700;
}
</style>
