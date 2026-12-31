<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box history-modal">
      <div class="modal-header">
        <h3>历史战绩与 136 张牌录像回放</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="history-body">
        <div v-if="loading" class="empty-tip">正在加载战绩记录...</div>
        <div v-else-if="roomStore.historyList.length === 0" class="empty-tip">
          暂无历史对局战绩，打完一局郑州麻将后即可在此回看录像！
        </div>
        <div v-else class="history-list">
          <div v-for="item in roomStore.historyList" :key="item.roomUuid || ''" class="history-card">
            <div class="card-top" @click="toggleExpand(item.roomUuid || '')">
              <div class="card-meta">
                <span class="tag-mode">{{ areaLabel(Number(item.areaId || 1)) }}</span>
                <span class="room-no">房号 {{ item.roomId }}</span>
                <span class="stake-no">底分 {{ Number(item.baseMoney || 0).toLocaleString() }}</span>
                <span class="games-cnt">共 {{ item.totalGames }} 局</span>
                <span class="time-str">{{ formatTime(Number(item.createTime || 0)) }}</span>
              </div>
              <button class="btn-mini">
                {{ expandedUuid === item.roomUuid ? '收起小局 ▲' : '查看小局/回放 ▼' }}
              </button>
            </div>

            <div class="seat-scores">
              <div v-for="(s, i) in item.seats || []" :key="i" class="seat-score-chip">
                <span class="s-name">{{ s.nickname || `座位${i + 1}` }}</span>
                <span class="s-val" :class="Number(s.deltaCoins || 0) >= 0 ? 'pos' : 'neg'">
                  {{ Number(s.deltaCoins || 0) >= 0 ? `+${s.deltaCoins}` : s.deltaCoins }}
                </span>
              </div>
            </div>

            <div v-if="expandedUuid === item.roomUuid" class="sub-games">
              <div v-if="loadingGames" class="sub-tip">加载小局列表...</div>
              <div v-else-if="!(roomStore.roomGamesMap[item.roomUuid || ''] || []).length" class="sub-tip">
                暂无已归档小局记录
              </div>
              <div
                v-for="g in roomStore.roomGamesMap[item.roomUuid || ''] || []"
                :key="g.gameIndex || 0"
                class="game-row"
              >
                <span class="g-idx">
                  第 {{ g.gameIndex }} 局
                  <small v-if="g.isHuangZhuang" class="hz-tag">荒庄</small>
                </span>
                <div class="g-scores">
                  <span v-for="(sc, si) in g.deltaCoins || []" :key="si" :class="Number(sc) >= 0 ? 'pos' : 'neg'">
                    {{ item.seats?.[si]?.nickname || `位${si + 1}` }}: {{ Number(sc) >= 0 ? `+${sc}` : sc }}
                  </span>
                </div>
                <button
                  class="btn-gold btn-replay"
                  @click="watchReplay(item, Number(g.gameIndex || 1))"
                >
                  ▶ 回放
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { simplegoactor } from '../../proto/clientProto';
import { lubanTables } from '../../config/lubanLoader';
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { useRoomStore } from '../../stores/roomStore';

const emit = defineEmits<{ (e: 'close'): void }>();

const authStore = useAuthStore();
const roomStore = useRoomStore();

const loading = ref(false);
const loadingGames = ref(false);
const expandedUuid = ref('');

function areaLabel(areaId: number): string {
  const cfg = lubanTables.TbAreaHallConfig.get(areaId);
  return cfg ? cfg.name : areaId === 7 ? '自定场' : `场次#${areaId}`;
}

function formatTime(sec: number): string {
  if (!sec) return '-';
  return new Date(sec * 1000).toLocaleString('zh-CN', { hour12: false });
}

async function toggleExpand(roomUuid: string) {
  audioManager.playClick();
  if (expandedUuid.value === roomUuid) {
    expandedUuid.value = '';
    return;
  }
  expandedUuid.value = roomUuid;
  loadingGames.value = true;
  try {
    await roomStore.loadRoomGames(roomUuid);
  } catch (err) {
    authStore.showToast((err as Error).message);
  } finally {
    loadingGames.value = false;
  }
}

async function watchReplay(item: simplegoactor.client.IRoomHistorySummary, gameIndex: number) {
  audioManager.playClick();
  try {
    const names = (item.seats || []).map((s, i) => s.nickname || `座位${i + 1}`);
    await roomStore.startReplay(item.roomUuid || '', gameIndex, names, item.roomId || '');
    emit('close');
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

onMounted(async () => {
  loading.value = true;
  try {
    await roomStore.loadHistoryList();
  } catch (err) {
    authStore.showToast((err as Error).message);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.history-modal {
  width: 780px;
  max-height: 82%;
  display: flex;
  flex-direction: column;
}

.history-body {
  padding: 16px 20px;
  overflow-y: auto;
  flex: 1;
}

.empty-tip {
  text-align: center;
  padding: 40px 0;
  color: #94a3b8;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.history-card {
  background: rgba(15, 23, 42, 0.58);
  border: 1px solid rgba(251, 191, 36, 0.25);
  border-radius: 10px;
  padding: 12px 14px;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}

.tag-mode {
  background: #b45309;
  color: #fef3c7;
  padding: 2px 8px;
  border-radius: 6px;
  font-weight: 700;
  font-size: 12px;
}

.room-no {
  color: #fde047;
  font-weight: 700;
}

.stake-no {
  color: #86efac;
  font-size: 12px;
}

.time-str {
  color: #94a3b8;
  font-size: 12px;
}

.seat-scores {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-top: 10px;
}

.seat-score-chip {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  padding: 6px 8px;
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.pos {
  color: #4ade80;
  font-weight: 700;
}

.neg {
  color: #f87171;
  font-weight: 700;
}

.sub-games {
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px dashed rgba(255, 255, 255, 0.15);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sub-tip {
  color: #94a3b8;
  font-size: 12px;
}

.game-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.04);
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 12px;
}

.g-idx {
  color: #fde68a;
  font-weight: 700;
  width: 96px;
}

.hz-tag {
  background: #64748b;
  color: #fff;
  padding: 1px 4px;
  border-radius: 4px;
  margin-left: 4px;
  font-size: 10px;
}

.g-scores {
  flex: 1;
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.btn-replay {
  padding: 4px 12px !important;
  font-size: 12px !important;
}

.btn-mini {
  background: rgba(255, 255, 255, 0.1);
  color: #fde68a;
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 6px;
  padding: 4px 10px;
  font-size: 12px;
  cursor: pointer;
}
</style>
