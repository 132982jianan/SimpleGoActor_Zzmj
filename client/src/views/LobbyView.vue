<template>
  <div class="lobby-view">
    <div class="lobby-bg" />

    <!-- 顶部栏 -->
    <header class="top-bar">
      <div class="player-card">
        <div class="p-avatar">{{ (authStore.brief?.nickname || '郑').slice(0, 1) }}</div>
        <div class="p-info">
          <div class="p-name">{{ authStore.brief?.nickname }}</div>
          <div class="p-id">ID: {{ authStore.brief?.playerId }} · 节点 game-{{ authStore.gameNodeId }}</div>
        </div>
      </div>

      <div class="currency-group">
        <div class="currency-pill" title="铜钱（金币）">
          <span class="c-icon">🪙</span>
          <span class="c-val">{{ (authStore.brief?.coins ?? 0).toLocaleString() }}</span>
          <button class="c-plus" title="商城兑换铜钱" @click="openModal('mall')">+</button>
        </div>
        <div class="currency-pill" title="大洋（商城货币）" @click="openModal('mall')">
          <span class="c-icon">💰</span>
          <span class="c-val">{{ (authStore.brief?.beans ?? 0).toLocaleString() }}</span>
        </div>
        <div class="currency-pill" title="全服世界喇叭" @click="openModal('speaker')">
          <span class="c-icon">📣</span>
          <span class="c-val">{{ authStore.brief?.speakers ?? 0 }}</span>
        </div>
      </div>

      <div class="top-actions">
        <button class="icon-btn" @click="openModal('mall')">🏪 商城</button>
        <button class="icon-btn" @click="openModal('speaker')">📣 喇叭</button>
        <button class="icon-btn" @click="openModal('history')">📜 战绩</button>
        <button class="icon-btn" @click="openModal('help')">📖 玩法</button>
        <button class="icon-btn" @click="openModal('settings')">⚙ 设置</button>
      </div>
    </header>

    <!-- 跑马灯公告 / 世界喇叭 -->
    <div class="marquee-bar">
      <span class="m-icon">📢</span>
      <div class="m-track">
        <div class="m-text">{{ authStore.marqueeText }}</div>
      </div>
      <button class="m-send" @click="openModal('speaker')">发喇叭</button>
    </div>

    <!-- 大厅主舞台：左侧标题 + 返回牌桌提示，右侧 7 级场次卡片网格 -->
    <main class="lobby-stage">
      <div class="stage-head">
        <div class="title-block">
          <h1 class="hall-title">🀄 郑州麻将 · 金币场大厅</h1>
          <p class="hall-tagline">136 张风箭牌 · 翻混儿当赖子 · 仅自摸 · 4 混必胡 · 铜钱不足 800 每日赠 2 次破产救济</p>
        </div>
        <div class="head-right">
          <button
            v-if="authStore.activeRoomId"
            class="btn-return-room"
            @click="onReturnActiveRoom"
          >
            🔥 返回对局中牌桌（房号 {{ authStore.activeRoomId }}）
          </button>
          <button class="btn-secondary" @click="onRefreshHalls">🔄 刷新在线人数</button>
        </div>
      </div>

      <div class="area-grid">
        <button
          v-for="area in hallStore.areas"
          :key="area.areaId"
          class="area-card"
          :class="[`tier-${area.areaId}`, { locked: area.areaType === 1 && myCoins < area.minCoins }]"
          :disabled="hallStore.loading"
          @click="onEnterArea(area.areaId)"
        >
          <div class="card-badge">
            {{ area.areaType === 2 ? '自建房 / 密码房' : '自动配桌' }}
          </div>
          <div class="card-name">{{ area.name }}</div>
          <div v-if="area.areaType === 1" class="card-stake">
            底分 <strong>{{ area.baseMoney.toLocaleString() }}</strong> 铜钱
          </div>
          <div v-else class="card-stake">
            自由选底分 · 可设房间密码
          </div>
          <div class="card-foot">
            <span class="foot-req">
              {{ area.areaType === 1 ? `准入 ≥ ${area.minCoins.toLocaleString()}` : '支持 200 ~ 50万底分' }}
            </span>
            <span class="foot-online">👥 {{ area.onlineCount }} / {{ area.capacity }}</span>
          </div>
        </button>
      </div>
    </main>

    <!-- 弹窗组件 -->
    <MatchQueueModal v-if="hallStore.matchingAreaId > 0" />
    <MallModal v-if="activeModal === 'mall'" @close="activeModal = ''" />
    <WorldSpeakerModal v-if="activeModal === 'speaker'" @close="activeModal = ''" />
    <HistoryModal v-if="activeModal === 'history'" @close="activeModal = ''" />
    <SettingsModal v-if="activeModal === 'settings'" @close="activeModal = ''" />
    <HelpModal v-if="activeModal === 'help'" @close="activeModal = ''" />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { audioManager } from '../net/audioManager';
import { useAuthStore } from '../stores/authStore';
import { useHallStore } from '../stores/hallStore';
import { useRoomStore } from '../stores/roomStore';
import MatchQueueModal from '../components/lobby/MatchQueueModal.vue';
import MallModal from '../components/lobby/MallModal.vue';
import WorldSpeakerModal from '../components/lobby/WorldSpeakerModal.vue';
import HistoryModal from '../components/lobby/HistoryModal.vue';
import SettingsModal from '../components/lobby/SettingsModal.vue';
import HelpModal from '../components/lobby/HelpModal.vue';

const authStore = useAuthStore();
const hallStore = useHallStore();
const roomStore = useRoomStore();

const activeModal = ref<'' | 'mall' | 'speaker' | 'history' | 'settings' | 'help'>('');
const myCoins = computed(() => authStore.brief?.coins ?? 0);

function openModal(name: 'mall' | 'speaker' | 'history' | 'settings' | 'help') {
  audioManager.playClick();
  activeModal.value = name;
}

async function onEnterArea(areaId: number) {
  audioManager.playClick();
  try {
    await hallStore.enterAreaHall(areaId);
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onRefreshHalls() {
  audioManager.playClick();
  try {
    await hallStore.loadAreaHalls();
    await authStore.refreshPlayerStatus();
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

async function onReturnActiveRoom() {
  audioManager.playClick();
  if (!authStore.activeRoomId) return;
  try {
    await roomStore.reconnectRoom(authStore.activeRoomId);
  } catch (err) {
    authStore.showToast((err as Error).message);
    await authStore.refreshPlayerStatus();
  }
}

onMounted(() => {
  void authStore.refreshPlayerStatus();
  void hallStore.loadAreaHalls();
});
</script>

<style scoped>
.lobby-view {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.lobby-bg {
  position: absolute;
  inset: 0;
  background: url('/assets/textures/zzmj/login_bg.jpg') center / cover no-repeat;
  filter: brightness(0.58) saturate(0.95);
}

.top-bar {
  position: relative;
  z-index: 3;
  height: 70px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(180deg, rgba(6, 24, 19, 0.94), rgba(6, 24, 19, 0.65));
  border-bottom: 1px solid rgba(251, 191, 36, 0.35);
}

.player-card {
  display: flex;
  align-items: center;
  gap: 12px;
}

.p-avatar {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f59e0b, #b45309);
  border: 2px solid #fef08a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 800;
  color: #fff;
}

.p-name {
  font-size: 15px;
  font-weight: 800;
  color: #fef3c7;
}

.p-id {
  font-size: 11px;
  color: #cbd5e1;
}

.currency-group {
  display: flex;
  gap: 10px;
}

.currency-pill {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 12px;
  border-radius: 20px;
  background: rgba(15, 23, 42, 0.78);
  border: 1px solid rgba(251, 191, 36, 0.45);
  font-size: 14px;
  font-weight: 800;
  color: #fde047;
  cursor: pointer;
}

.c-plus {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: none;
  background: #22c55e;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 900;
  cursor: pointer;
}

.top-actions {
  display: flex;
  gap: 8px;
}

.icon-btn {
  padding: 7px 12px;
  border-radius: 10px;
  border: 1px solid rgba(251, 191, 36, 0.4);
  background: rgba(15, 35, 28, 0.85);
  color: #fef3c7;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.icon-btn:hover {
  background: rgba(245, 158, 11, 0.3);
}

.marquee-bar {
  position: relative;
  z-index: 3;
  height: 32px;
  margin: 10px 28px 0;
  padding: 0 12px;
  border-radius: 16px;
  background: rgba(0, 0, 0, 0.55);
  border: 1px solid rgba(251, 191, 36, 0.25);
  display: flex;
  align-items: center;
  gap: 10px;
  overflow: hidden;
}

.m-track {
  flex: 1;
  overflow: hidden;
  white-space: nowrap;
}

.m-text {
  display: inline-block;
  font-size: 13px;
  color: #fef08a;
  animation: marquee 26s linear infinite;
  padding-left: 100%;
}

.m-send {
  padding: 2px 10px;
  border-radius: 10px;
  border: 1px solid #f59e0b;
  background: rgba(245, 158, 11, 0.28);
  color: #fef08a;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}

@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
}

.lobby-stage {
  position: relative;
  z-index: 2;
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 18px 34px 24px;
  gap: 18px;
}

.stage-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.hall-title {
  margin: 0;
  font-size: 28px;
  font-weight: 900;
  color: #fef08a;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.65);
}

.hall-tagline {
  margin: 4px 0 0;
  font-size: 13px;
  color: #e2e8f0;
}

.head-right {
  display: flex;
  gap: 10px;
  align-items: center;
}

.btn-return-room {
  padding: 9px 18px;
  border-radius: 10px;
  border: 1px solid #fca5a5;
  background: linear-gradient(180deg, #ef4444, #991b1b);
  color: #fff;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(220, 38, 38, 0.45);
}

.area-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: 1fr;
  gap: 16px;
}

.area-card {
  position: relative;
  border-radius: 16px;
  border: 2px solid rgba(254, 240, 138, 0.5);
  padding: 18px 18px 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  text-align: left;
  color: #fff;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45);
  transition: transform 0.16s, filter 0.16s, border-color 0.16s;
}

.area-card:hover {
  transform: translateY(-4px);
  filter: brightness(1.08);
  border-color: #fde047;
}

.area-card.locked {
  opacity: 0.72;
}

.tier-1 {
  background: linear-gradient(145deg, #059669, #065f46);
}
.tier-2 {
  background: linear-gradient(145deg, #0d9488, #115e59);
}
.tier-3 {
  background: linear-gradient(145deg, #0284c7, #075985);
}
.tier-4 {
  background: linear-gradient(145deg, #2563eb, #1e3a8a);
}
.tier-5 {
  background: linear-gradient(145deg, #9333ea, #581c87);
}
.tier-6 {
  background: linear-gradient(145deg, #d97706, #92400e);
}
.tier-7 {
  grid-column: span 2;
  background: linear-gradient(145deg, #b91c1c, #7f1d1d);
  border-color: #fcd34d;
}

.card-badge {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.32);
  color: #fef3c7;
}

.card-name {
  font-size: 26px;
  font-weight: 900;
  letter-spacing: 1px;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
}

.card-stake {
  font-size: 14px;
  color: #fef9c3;
}

.card-stake strong {
  font-size: 18px;
  color: #fde047;
}

.card-foot {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 12px;
  color: rgba(255, 255, 255, 0.9);
}

.foot-online {
  font-weight: 700;
}
</style>
