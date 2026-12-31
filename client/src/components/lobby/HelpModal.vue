<template>
  <div class="modal-mask" @click.self="emit('close')">
    <div class="modal-box help-modal">
      <div class="modal-header">
        <h3>郑州麻将玩法与规则说明</h3>
        <button class="close-btn" @click="emit('close')">✕</button>
      </div>

      <div class="help-tabs">
        <button class="tab-btn" :class="{ active: tab === 'text' }" @click="tab = 'text'">核心规则速览</button>
        <button class="tab-btn" :class="{ active: tab === 'images' }" @click="tab = 'images'">经典图文教程 (6页)</button>
      </div>

      <div class="help-body">
        <template v-if="tab === 'text'">
          <div class="help-section">
            <h4>一、牌组与翻混儿规则</h4>
            <ul>
              <li><strong>136 张全副麻将</strong>：筒(1~9)、条(1~9)、万(1~9) + 风箭牌（按<strong>东→西→南→北→中→发→白</strong>顺序循环）。</li>
              <li><strong>三段牌墙</strong>：普通牌墙 122 张 + 杠尾摸牌 12 张 + 翻混尾牌 2 张。两次掷骰子后翻出尾牌，按顺延规则确定本局「混儿」牌（如翻 9 筒则 1 筒为混儿；翻东则西为混儿；翻白板则东风为混儿）。</li>
              <li><strong>混儿（万能赖子）</strong>：胡牌时可替代任意一张牌凑成 3n+2（顺子/刻子/将对）；手牌集齐 <strong>4 张混儿</strong> 摸牌即必胡！混儿不可用于碰牌或点杠。</li>
            </ul>
          </div>

          <div class="help-section">
            <h4>二、行牌与胡牌</h4>
            <ul>
              <li><strong>仅支持自摸胡</strong>：不可点炮胡，也不支持七对。支持碰、暗杠、明杠（点杠）、补杠（加杠）。</li>
              <li><strong>超时自动托管</strong>：出牌或碰/杠/胡响应超过 <strong>15 秒</strong> 未操作，自动进入托管状态；点击「取消托管」可随时恢复手动操作。</li>
            </ul>
          </div>

          <div class="help-section">
            <h4>三、金币结算与场次准入</h4>
            <ul>
              <li><strong>胡牌</strong>：赢家 +3 倍底分，其余三家各 -1 倍底分；<strong>暗杠</strong> +3 倍底分（三家各 -1）；<strong>明杠/补杠</strong> +1 倍底分（被杠/原碰家 -1）。</li>
              <li><strong>赢家抽水 4%</strong>：仅对单局净盈利玩家收取 4% 系统服务费（向下取整）。荒庄不计分、不扣费。</li>
              <li><strong>准入与救济金</strong>：进入各金币场需持有 ≥ <strong>5 倍底分</strong> 铜钱；每局结束后若铜钱低于 800，每日自动获赠 <strong>2 次 × 2,000 铜钱</strong> 破产救济金。</li>
            </ul>
          </div>
        </template>

        <div v-else class="img-guide">
          <div class="img-pager">
            <button class="btn-secondary" :disabled="imgPage <= 1" @click="imgPage--">◀ 上一页</button>
            <span>第 {{ imgPage }} / 6 页</span>
            <button class="btn-secondary" :disabled="imgPage >= 6" @click="imgPage++">下一页 ▶</button>
          </div>
          <img
            :src="`/assets/textures/help/js_0${imgPage}.jpg`"
            :alt="`郑州麻将规则第${imgPage}页`"
            class="guide-img"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const emit = defineEmits<{ (e: 'close'): void }>();
const tab = ref<'text' | 'images'>('text');
const imgPage = ref(1);
</script>

<style scoped>
.help-modal {
  width: 760px;
  max-height: 84%;
  display: flex;
  flex-direction: column;
}

.help-tabs {
  display: flex;
  gap: 8px;
  padding: 10px 20px 0;
}

.tab-btn {
  padding: 6px 14px;
  border-radius: 8px 8px 0 0;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-bottom: none;
  background: rgba(255, 255, 255, 0.05);
  color: #cbd5e1;
  font-size: 13px;
  cursor: pointer;
}

.tab-btn.active {
  background: rgba(245, 158, 11, 0.28);
  border-color: #fbbf24;
  color: #fef08a;
  font-weight: 700;
}

.help-body {
  padding: 16px 20px;
  overflow-y: auto;
  flex: 1;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.help-section {
  margin-bottom: 16px;
}

.help-section h4 {
  margin: 0 0 8px;
  color: #fde047;
  font-size: 15px;
}

.help-section ul {
  margin: 0;
  padding-left: 18px;
  font-size: 13px;
  color: #e2e8f0;
  line-height: 1.7;
}

.img-guide {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.img-pager {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 13px;
  color: #fef08a;
  font-weight: 700;
}

.guide-img {
  max-width: 100%;
  max-height: 410px;
  border-radius: 10px;
  border: 1px solid rgba(251, 191, 36, 0.4);
  object-fit: contain;
}
</style>
