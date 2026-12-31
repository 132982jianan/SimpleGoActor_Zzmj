import { Tables } from './gen/schema';
import tbGlobalConfig from './json/tbglobalconfig.json';
import tbAreaHallConfig from './json/tbareahallconfig.json';
import tbMallConfig from './json/tbmallconfig.json';
import tbQuickChatConfig from './json/tbquickchatconfig.json';
import tbRandomNameConfig from './json/tbrandomnameconfig.json';
import tileAtlasRaw from './tileAtlas.json';

const JSON_MAP: Record<string, unknown> = {
  tbglobalconfig: tbGlobalConfig,
  tbareahallconfig: tbAreaHallConfig,
  tbmallconfig: tbMallConfig,
  tbquickchatconfig: tbQuickChatConfig,
  tbrandomnameconfig: tbRandomNameConfig,
};

export const lubanTables = new Tables((file: string) => {
  const data = JSON_MAP[file];
  if (!data) {
    throw new Error(`Missing Luban JSON table: ${file}`);
  }
  return data;
});

export interface SpriteFrame {
  x: number;
  y: number;
  w: number;
  h: number;
  rotated: boolean;
}

export interface SpriteSheetMeta {
  sheet: string;
  sheetW: number;
  sheetH: number;
  frames: Record<string, SpriteFrame>;
}

export type TileAtlasKey = 'my' | 'bottom' | 'left' | 'right' | 'empty';

export const tileAtlas = tileAtlasRaw as Record<TileAtlasKey, SpriteSheetMeta>;

const HONOR_SPRITE_BASES = [
  'wind_east',  // 27 东
  'wind_west',  // 28 西（严格按原版东西南北中发白翻混顺位）
  'wind_south', // 29 南
  'wind_north', // 30 北
  'red',        // 31 中
  'green',      // 32 发
  'white',      // 33 白
];

const HONOR_LABELS = ['东风', '西风', '南风', '北风', '红中', '发财', '白板'];

/**
 * 将服务端郑州麻将牌 ID (0~33) 转换为原版图集纹理名：
 * 0~8: 1~9筒, 9~17: 1~9条, 18~26: 1~9万, 27~33: 东/西/南/北/中/发/白
 */
export function tileIdToSpriteBase(tileId: number): string {
  if (tileId >= 0 && tileId <= 8) return `dot_${tileId + 1}`;
  if (tileId >= 9 && tileId <= 17) return `bamboo_${tileId - 8}`;
  if (tileId >= 18 && tileId <= 26) return `character_${tileId - 17}`;
  if (tileId >= 27 && tileId <= 33) return HONOR_SPRITE_BASES[tileId - 27];
  return 'dot_1';
}

export function tileIdToLabel(tileId: number): string {
  const numCN = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
  if (tileId >= 0 && tileId <= 8) return `${numCN[tileId]}筒`;
  if (tileId >= 9 && tileId <= 17) return `${numCN[tileId - 9]}条`;
  if (tileId >= 18 && tileId <= 26) return `${numCN[tileId - 18]}万`;
  if (tileId >= 27 && tileId <= 33) return HONOR_LABELS[tileId - 27];
  return '?';
}

export function sortHandTiles(tiles: number[], hunTile: number): number[] {
  return [...tiles].sort((a, b) => {
    if (hunTile >= 0) {
      const ah = a === hunTile ? 0 : 1;
      const bh = b === hunTile ? 0 : 1;
      if (ah !== bh) return ah - bh;
    }
    return a - b;
  });
}

export function generateRandomNickname(): string {
  const list = lubanTables.TbRandomNameConfig.getDataList();
  const prefixes = list.filter((it) => it.partType === 1);
  const suffixes = list.filter((it) => it.partType === 2);
  if (prefixes.length === 0 || suffixes.length === 0) {
    return `雀友${Math.floor(1000 + Math.random() * 9000)}`;
  }
  const p = prefixes[Math.floor(Math.random() * prefixes.length)].text;
  const s = suffixes[Math.floor(Math.random() * suffixes.length)].text;
  return `${p}${s}`;
}
