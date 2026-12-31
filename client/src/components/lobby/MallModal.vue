<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box mall-modal">
      <div class="modal-header">
        <h3>🏪 商城兑换（大洋 → 铜钱 &amp; 喇叭）</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="mall-wallet">
        <span>🪙 铜钱：<strong>{{ (authStore.brief?.coins ?? 0).toLocaleString() }}</strong></span>
        <span>💰 大洋：<strong>{{ (authStore.brief?.beans ?? 0).toLocaleString() }}</strong></span>
        <span>📣 喇叭：<strong>{{ authStore.brief?.speakers ?? 0 }}</strong></span>
      </div>

      <div class="mall-body">
        <div v-if="loading" class="empty-tip">正在加载商城商品...</div>
        <div v-else class="goods-grid">
          <div v-for="g in hallStore.mallGoods" :key="g.itemId" class="good-card">
            <div class="good-head">
              <span class="good-name">{{ g.itemName }}</span>
              <span class="good-price">{{ g.priceBeans }} 大洋</span>
            </div>
            <div class="good-desc">{{ g.itemDetail }}</div>
            <div class="good-reward">
              <span>🪙 +{{ g.gainCoins.toLocaleString() }} 铜钱</span>
              <span v-if="g.bonusSpeakers > 0" class="spk-tag">📣 赠 {{ g.bonusSpeakers }} 喇叭</span>
            </div>
            <div class="good-actions">
              <div v-if="g.allowBatch" class="qty-picker">
                <button class="qty-btn" @click="changeQty(g.itemId, -1)">-</button>
                <span class="qty-val">{{ getQty(g.itemId) }}</span>
                <button class="qty-btn" @click="changeQty(g.itemId, 1)">+</button>
              </div>
              <span v-else class="qty-fixed">单份兑换</span>
              <button
                class="btn-gold btn-buy"
                :disabled="buyingId === g.itemId"
                @click="onBuy(g.itemId)"
              >
                {{ buyingId === g.itemId ? '兑换中...' : '立即兑换' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="mall-footer">
        <span class="mall-tip">提示：大洋可在 Insight 运维后台（玩家管理）实时充扣</span>
        <button class="btn-secondary" @click="emit('close')">关闭</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue';
import { audioManager } from '../../net/audioManager';
import { useAuthStore } from '../../stores/authStore';
import { useHallStore } from '../../stores/hallStore';

const emit = defineEmits<{ (e: 'close'): void }>();

const authStore = useAuthStore();
const hallStore = useHallStore();
const loading = ref(false);
const buyingId = ref(0);
const qtyMap = reactive<Record<number, number>>({});

function getQty(itemId: number): number {
  return qtyMap[itemId] || 1;
}

function changeQty(itemId: number, delta: number) {
  audioManager.playClick();
  const next = Math.max(1, Math.min(99, getQty(itemId) + delta));
  qtyMap[itemId] = next;
}

async function onBuy(itemId: number) {
  audioManager.playClick();
  const count = getQty(itemId);
  buyingId.value = itemId;
  try {
    const res = await hallStore.buyMallGood(itemId, count);
    const spkText = res.gainSpks > 0 ? `，附赠 ${res.gainSpks} 个喇叭` : '';
    authStore.showToast(`兑换成功！获得 ${res.gainCoins.toLocaleString()} 铜钱${spkText}`);
  } catch (err) {
    authStore.showToast((err as Error).message);
  } finally {
    buyingId.value = 0;
  }
}

onMounted(async () => {
  loading.value = true;
  try {
    await hallStore.loadMallInfo();
  } catch (err) {
    authStore.showToast((err as Error).message);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.mall-modal {
  width: 760px;
  max-height: 84%;
  display: flex;
  flex-direction: column;
}

.mall-wallet {
  display: flex;
  justify-content: space-around;
  padding: 10px 20px;
  background: rgba(15, 23, 42, 0.7);
  border-bottom: 1px solid rgba(251, 191, 36, 0.2);
  font-size: 14px;
  color: #e2e8f0;
}

.mall-wallet strong {
  color: #fde047;
}

.mall-body {
  padding: 16px 20px;
  overflow-y: auto;
  flex: 1;
}

.empty-tip {
  text-align: center;
  color: #94a3b8;
  padding: 40px 0;
}

.goods-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.good-card {
  background: rgba(15, 23, 42, 0.6);
  border: 1px solid rgba(251, 191, 36, 0.3);
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.good-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.good-name {
  font-size: 16px;
  font-weight: 800;
  color: #fef08a;
}

.good-price {
  background: rgba(245, 158, 11, 0.25);
  border: 1px solid #f59e0b;
  color: #fde68a;
  padding: 2px 8px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
}

.good-desc {
  font-size: 12px;
  color: #94a3b8;
}

.good-reward {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 700;
  color: #4ade80;
}

.spk-tag {
  background: rgba(56, 189, 248, 0.2);
  color: #bae6fd;
  padding: 1px 6px;
  border-radius: 6px;
  font-size: 11px;
}

.good-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
}

.qty-picker {
  display: flex;
  align-items: center;
  gap: 6px;
}

.qty-btn {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
  font-weight: 800;
  cursor: pointer;
}

.qty-val {
  min-width: 24px;
  text-align: center;
  font-weight: 700;
}

.qty-fixed {
  font-size: 12px;
  color: #94a3b8;
}

.btn-buy {
  padding: 6px 14px !important;
  font-size: 13px !important;
}

.mall-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.mall-tip {
  font-size: 12px;
  color: #94a3b8;
}
</style>
