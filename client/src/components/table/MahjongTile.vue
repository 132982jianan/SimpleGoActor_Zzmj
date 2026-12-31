<template>
  <div
    class="mj-tile-wrap"
    :class="{
      'is-selected': selected,
      'is-disabled': disabled,
      'is-highlight': highlight,
      'is-hun': isHun,
      'is-clickable': clickable && !disabled,
    }"
    :style="wrapStyle"
    :title="tileId !== undefined && tileId >= 0 ? tileIdToLabel(tileId) + (isHun ? '（混儿）' : '') : ''"
    @click="onClick"
  >
    <div class="mj-tile-scaler" :style="scalerStyle">
      <div class="mj-tile-sprite" :style="spriteStyle" />
    </div>
    <span v-if="isHun" class="mj-hun-badge">混</span>
    <span v-else-if="badge" class="mj-tile-badge">{{ badge }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { tileAtlas, tileIdToLabel, tileIdToSpriteBase, type TileAtlasKey } from '../../config/lubanLoader';

export type TilePerspective =
  | 'my'
  | 'bottom'
  | 'left'
  | 'right'
  | 'back-up'
  | 'back-left'
  | 'back-right'
  | 'back-flat-bottom'
  | 'back-flat-up'
  | 'back-flat-left'
  | 'back-flat-right';

const props = withDefaults(
  defineProps<{
    tileId?: number;
    perspective?: TilePerspective;
    scale?: number;
    selected?: boolean;
    disabled?: boolean;
    highlight?: boolean;
    isHun?: boolean;
    clickable?: boolean;
    badge?: string;
  }>(),
  {
    tileId: -1,
    perspective: 'my',
    scale: 1,
    selected: false,
    disabled: false,
    highlight: false,
    isHun: false,
    clickable: false,
    badge: '',
  },
);

const emit = defineEmits<{
  (e: 'click', tileId: number): void;
}>();

const resolved = computed(() => {
  const p = props.perspective;
  let sheetKey: TileAtlasKey = 'my';
  let frameName = 'M_dot_1.png';

  if (p === 'my' || p === 'bottom' || p === 'left' || p === 'right') {
    sheetKey = p;
    const prefix = p === 'my' ? 'M' : p === 'bottom' ? 'B' : p === 'left' ? 'L' : 'R';
    frameName = `${prefix}_${tileIdToSpriteBase(props.tileId ?? 0)}.png`;
  } else {
    sheetKey = 'empty';
    const emptyMap: Record<string, string> = {
      'back-up': 'e_mj_up.png',
      'back-left': 'e_mj_left.png',
      'back-right': 'e_mj_right.png',
      'back-flat-bottom': 'e_mj_b_bottom.png',
      'back-flat-up': 'e_mj_b_up.png',
      'back-flat-left': 'e_mj_b_left.png',
      'back-flat-right': 'e_mj_b_right.png',
    };
    frameName = emptyMap[p] || 'e_mj_up.png';
  }

  const sheet = tileAtlas[sheetKey];
  const frame = sheet?.frames[frameName] || Object.values(sheet.frames)[0];
  return { sheet, frame };
});

const wrapStyle = computed(() => {
  const { frame } = resolved.value;
  return {
    width: `${Math.round(frame.w * props.scale)}px`,
    height: `${Math.round(frame.h * props.scale)}px`,
  };
});

const scalerStyle = computed(() => {
  const { frame } = resolved.value;
  return {
    width: `${frame.w}px`,
    height: `${frame.h}px`,
    transform: `scale(${props.scale})`,
    transformOrigin: 'top left',
  };
});

const spriteStyle = computed(() => {
  const { sheet, frame } = resolved.value;
  if (!frame.rotated) {
    return {
      width: `${frame.w}px`,
      height: `${frame.h}px`,
      backgroundImage: `url(${sheet.sheet})`,
      backgroundPosition: `-${frame.x}px -${frame.y}px`,
      backgroundSize: `${sheet.sheetW}px ${sheet.sheetH}px`,
    };
  }
  return {
    width: `${frame.h}px`,
    height: `${frame.w}px`,
    backgroundImage: `url(${sheet.sheet})`,
    backgroundPosition: `-${frame.x}px -${frame.y}px`,
    backgroundSize: `${sheet.sheetW}px ${sheet.sheetH}px`,
    transformOrigin: '0 0',
    transform: `translate(0px, ${frame.h}px) rotate(-90deg)`,
  };
});

function onClick() {
  if (props.clickable && !props.disabled) {
    emit('click', props.tileId ?? -1);
  }
}
</script>

<style scoped>
.mj-tile-wrap {
  position: relative;
  display: inline-block;
  flex-shrink: 0;
  user-select: none;
  transition: transform 0.14s ease, filter 0.14s ease;
}

.mj-tile-scaler {
  position: relative;
  overflow: hidden;
  pointer-events: none;
}

.mj-tile-sprite {
  background-repeat: no-repeat;
  image-rendering: auto;
}

.mj-tile-wrap.is-clickable {
  cursor: pointer;
}

.mj-tile-wrap.is-clickable:hover {
  transform: translateY(-8px);
}

.mj-tile-wrap.is-selected {
  transform: translateY(-18px) !important;
  filter: drop-shadow(0 6px 10px rgba(250, 204, 21, 0.75));
}

.mj-tile-wrap.is-highlight {
  filter: drop-shadow(0 0 8px rgba(250, 204, 21, 0.95));
}

.mj-tile-wrap.is-hun {
  filter: drop-shadow(0 0 7px rgba(251, 191, 36, 0.95));
}

.mj-tile-wrap.is-hun::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 2px solid #facc15;
  border-radius: 5px;
  pointer-events: none;
  box-shadow: inset 0 0 6px rgba(250, 204, 21, 0.55);
}

.mj-hun-badge {
  position: absolute;
  top: -5px;
  left: -4px;
  background: linear-gradient(135deg, #f59e0b, #dc2626);
  color: #fef08a;
  font-size: 11px;
  font-weight: 900;
  padding: 1px 5px;
  border-radius: 6px;
  border: 1px solid #fef08a;
  line-height: 1.2;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.55);
  pointer-events: none;
  z-index: 2;
}

.mj-tile-wrap.is-disabled {
  filter: brightness(0.62) saturate(0.7);
  cursor: not-allowed;
}

.mj-tile-badge {
  position: absolute;
  top: -6px;
  right: -4px;
  background: #ef4444;
  color: #fff;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 4px;
  border-radius: 6px;
  line-height: 1.2;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
  pointer-events: none;
}
</style>
