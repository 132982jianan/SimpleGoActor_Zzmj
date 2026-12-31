<template>
  <div class="seat-panel" :class="[`pos-${position}`, { 'is-turn': isTurn, 'is-empty': seat.playerId === 0 }]">
    <div v-if="bubble" class="chat-bubble" :class="[`bubble-${position}`, { 'is-emoji': bubble.kind === 'emoji' }]">
      <img
        v-if="bubble.kind === 'emoji'"
        :src="emojiSrc(bubble.emojiId ?? 0)"
        class="bubble-emoji-img"
        alt="表情"
      />
      <span v-else-if="bubble.kind === 'voice'">
        🎤 语音 {{ Math.max(1, Math.round((bubble.durationMs || 1000) / 1000)) }}s
      </span>
      <span v-else>{{ bubble.text }}</span>
    </div>

    <template v-if="seat.playerId === 0">
      <div class="empty-avatar">空位</div>
      <div class="empty-label">等待入座</div>
    </template>

    <template v-else>
      <div class="avatar-box">
        <div class="avatar-circle" :class="{ offline: !seat.online }">
          <span class="avatar-letter">{{ seat.nickname.slice(0, 1) || '雀' }}</span>
        </div>
        <span v-if="isBanker" class="banker-badge">庄</span>
        <span v-if="isOwner" class="owner-badge">房主</span>
        <span v-if="seat.trustee" class="trustee-badge">托管</span>
        <span v-if="!seat.online" class="offline-badge">离线</span>
      </div>

      <div class="seat-meta">
        <div class="seat-name" :title="seat.nickname">
          {{ seat.nickname }}
        </div>
        <div class="seat-coins">🪙 {{ seat.coins.toLocaleString() }}</div>
        <div v-if="showReady && seat.ready" class="ready-tag">✔ 已准备</div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import type { ChatBubbleState, SeatViewState } from '../../stores/roomStore';

defineProps<{
  seat: SeatViewState;
  position: 'bottom' | 'right' | 'top' | 'left';
  isBanker: boolean;
  isOwner: boolean;
  isTurn: boolean;
  showReady: boolean;
  bubble?: ChatBubbleState;
}>();

function emojiSrc(id: number): string {
  const safe = Math.max(0, Math.min(24, id));
  return `/assets/textures/emoji/chat_face_${String(safe).padStart(2, '0')}.png`;
}
</script>

<style scoped>
.seat-panel {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(8, 28, 22, 0.86);
  border: 2px solid rgba(251, 191, 36, 0.32);
  border-radius: 12px;
  padding: 6px 10px;
  min-width: 152px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.42);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.seat-panel.is-turn {
  border-color: #fde047;
  box-shadow: 0 0 18px rgba(250, 204, 21, 0.7);
}

.seat-panel.is-empty {
  opacity: 0.65;
  border-style: dashed;
}

.empty-avatar {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #94a3b8;
}

.empty-label {
  font-size: 12px;
  color: #94a3b8;
}

.avatar-box {
  position: relative;
  width: 46px;
  height: 46px;
  flex-shrink: 0;
}

.avatar-circle {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f59e0b, #b45309);
  border: 2px solid #fef3c7;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 800;
  color: #fff;
}

.avatar-circle.offline {
  filter: grayscale(1) brightness(0.6);
}

.banker-badge {
  position: absolute;
  top: -5px;
  left: -5px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #dc2626;
  border: 1px solid #fef08a;
  color: #fef08a;
  font-size: 11px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.owner-badge {
  position: absolute;
  top: -5px;
  right: -8px;
  padding: 0 4px;
  border-radius: 6px;
  background: #d97706;
  border: 1px solid #fef08a;
  color: #fff;
  font-size: 9px;
  font-weight: 800;
}

.trustee-badge {
  position: absolute;
  bottom: -5px;
  right: -6px;
  padding: 1px 5px;
  border-radius: 6px;
  background: #0284c7;
  color: #e0f2fe;
  font-size: 10px;
  font-weight: 800;
  border: 1px solid rgba(255, 255, 255, 0.55);
}

.offline-badge {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.65);
  color: #f87171;
  border-radius: 50%;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.seat-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.seat-name {
  font-size: 13px;
  font-weight: 700;
  color: #f8fafc;
  max-width: 102px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.seat-coins {
  font-size: 13px;
  font-weight: 800;
  color: #fde047;
}

.ready-tag {
  font-size: 11px;
  color: #4ade80;
  font-weight: 700;
}

.chat-bubble {
  position: absolute;
  z-index: 30;
  background: #fef9c3;
  color: #1e293b;
  padding: 6px 10px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 600;
  max-width: 200px;
  white-space: pre-wrap;
  word-break: break-all;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
  border: 1px solid #f59e0b;
}

.chat-bubble.is-emoji {
  padding: 4px;
  background: rgba(15, 23, 42, 0.9);
}

.bubble-emoji-img {
  width: 48px;
  height: 48px;
  display: block;
  object-fit: contain;
}

.bubble-bottom {
  bottom: calc(100% + 8px);
  left: 0;
}
.bubble-top {
  top: calc(100% + 8px);
  left: 0;
}
.bubble-left {
  left: calc(100% + 8px);
  top: 0;
}
.bubble-right {
  right: calc(100% + 8px);
  top: 0;
}
</style>
