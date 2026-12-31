import { defineStore } from 'pinia';
import { simplegoactor } from '../proto/clientProto';
import { gameSocket } from '../net/gameSocket';
import { getErrorText } from '../net/errorText';
import { audioManager } from '../net/audioManager';
import { useAuthStore } from './authStore';
import { useRoomStore } from './roomStore';

const C = simplegoactor.client;
const MsgId = C.MsgId;

export interface AreaHallItemState {
  areaId: number;
  areaType: number;
  name: string;
  baseMoney: number;
  minCoins: number;
  capacity: number;
  onlineCount: number;
}

export interface CustomRoomBriefState {
  roomId: string;
  ownerName: string;
  ownerSex: number;
  ownerAvatar: string;
  baseMoney: number;
  playerCount: number;
  locked: boolean;
  playing: boolean;
}

export interface MallGoodItemState {
  itemId: number;
  itemName: string;
  itemDetail: string;
  priceBeans: number;
  gainCoins: number;
  bonusSpeakers: number;
  allowBatch: boolean;
}

export interface WorldSpeakerItem {
  senderId: number;
  senderName: string;
  content: string;
  timestampMs: number;
}

export const useHallStore = defineStore('hall', {
  state: () => ({
    areas: [] as AreaHallItemState[],
    matchingAreaId: 0,
    matchingAreaName: '',
    matchingBaseMoney: 0,
    matchElapsedSec: 0,
    matchTimer: 0 as number,
    customRooms: [] as CustomRoomBriefState[],
    customCurPage: 1,
    customMaxPage: 1,
    customTotalRooms: 0,
    mallGoods: [] as MallGoodItemState[],
    worldSpeakers: [] as WorldSpeakerItem[],
    loading: false,
  }),

  actions: {
    resetHallState(): void {
      this.stopMatchTimer();
      this.matchingAreaId = 0;
      this.matchingAreaName = '';
      this.matchingBaseMoney = 0;
      this.customRooms = [];
      this.customCurPage = 1;
      this.customMaxPage = 1;
      this.customTotalRooms = 0;
    },

    stopMatchTimer(): void {
      if (this.matchTimer) {
        window.clearInterval(this.matchTimer);
        this.matchTimer = 0;
      }
      this.matchElapsedSec = 0;
    },

    applyAreaList(rawAreas: simplegoactor.client.IAreaHallInfo[] | null | undefined): void {
      if (!rawAreas) return;
      this.areas = rawAreas.map((a) => ({
        areaId: Number(a.areaId || 0),
        areaType: Number(a.areaType || 1),
        name: a.name || '',
        baseMoney: Number(a.baseMoney || 0),
        minCoins: Number(a.minCoins || 0),
        capacity: Number(a.capacity || 200),
        onlineCount: Number(a.onlineCount || 0),
      }));
    },

    applyCustomPage(page: simplegoactor.client.ICustomRoomPageData | null | undefined): void {
      if (!page) return;
      this.customCurPage = Number(page.curPage || 1);
      this.customMaxPage = Number(page.maxPage || 1);
      this.customTotalRooms = Number(page.totalRooms || 0);
      this.customRooms = (page.rooms || []).map((r) => ({
        roomId: r.roomId || '',
        ownerName: r.ownerName || '',
        ownerSex: Number(r.ownerSex || 1),
        ownerAvatar: r.ownerAvatar || '',
        baseMoney: Number(r.baseMoney || 0),
        playerCount: Number(r.playerCount || 0),
        locked: Boolean(r.locked),
        playing: Boolean(r.playing),
      }));
    },

    async loadAreaHalls(): Promise<void> {
      const reqBytes = C.GetAreaHallListReq.encode(C.GetAreaHallListReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.GET_AREA_HALL_LIST_REQ, MsgId.GET_AREA_HALL_LIST_RESP, reqBytes);
      const resp = C.GetAreaHallListResp.decode(respBytes);
      if (resp.code === C.ErrorCode.ERROR_CODE_OK) {
        this.applyAreaList(resp.areas);
      }
    },

    async enterAreaHall(areaId: number): Promise<void> {
      this.loading = true;
      try {
        const reqBytes = C.EnterAreaHallReq.encode(C.EnterAreaHallReq.create({ areaId })).finish();
        const respBytes = await gameSocket.request(MsgId.ENTER_AREA_HALL_REQ, MsgId.ENTER_AREA_HALL_RESP, reqBytes);
        const resp = C.EnterAreaHallResp.decode(respBytes);
        if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
          throw new Error(getErrorText(resp.code));
        }
        const authStore = useAuthStore();
        authStore.activeAreaId = areaId;
        if (areaId === 7) {
          this.applyCustomPage(resp.customRoomPage);
          authStore.view = 'customList';
        } else {
          const area = this.areas.find((a) => a.areaId === areaId);
          this.matchingAreaId = areaId;
          this.matchingAreaName = area?.name || `场次 #${areaId}`;
          this.matchingBaseMoney = area?.baseMoney || 0;
          this.stopMatchTimer();
          this.matchTimer = window.setInterval(() => {
            this.matchElapsedSec++;
          }, 1000);
        }
      } finally {
        this.loading = false;
      }
    },

    async leaveAreaHall(): Promise<void> {
      this.stopMatchTimer();
      this.matchingAreaId = 0;
      const reqBytes = C.LeaveAreaHallReq.encode(C.LeaveAreaHallReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.LEAVE_AREA_HALL_REQ, MsgId.LEAVE_AREA_HALL_RESP, reqBytes);
      const resp = C.LeaveAreaHallResp.decode(respBytes);
      if (resp.areas && resp.areas.length > 0) {
        this.applyAreaList(resp.areas);
      }
      const authStore = useAuthStore();
      authStore.activeAreaId = 0;
      if (authStore.view === 'customList') {
        authStore.view = 'lobby';
      }
    },

    async listCustomRooms(page = 1): Promise<void> {
      const reqBytes = C.ListCustomRoomsReq.encode(C.ListCustomRoomsReq.create({ page, pageSize: 6 })).finish();
      const respBytes = await gameSocket.request(MsgId.LIST_CUSTOM_ROOMS_REQ, MsgId.LIST_CUSTOM_ROOMS_RESP, reqBytes);
      const resp = C.ListCustomRoomsResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      this.applyCustomPage(resp.customRoomPage);
    },

    async createCustomRoom(baseMoney: number, password: string): Promise<void> {
      const reqBytes = C.CreateCustomRoomReq.encode(C.CreateCustomRoomReq.create({ baseMoney, password })).finish();
      const respBytes = await gameSocket.request(MsgId.CREATE_CUSTOM_ROOM_REQ, MsgId.CREATE_CUSTOM_ROOM_RESP, reqBytes);
      const resp = C.CreateCustomRoomResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK || !resp.room) {
        throw new Error(getErrorText(resp.code));
      }
      useRoomStore().enterTableWithSnapshot(resp.room);
    },

    async enterCustomRoom(roomId: string, password: string): Promise<void> {
      const reqBytes = C.EnterCustomRoomReq.encode(C.EnterCustomRoomReq.create({ roomId, password })).finish();
      const respBytes = await gameSocket.request(MsgId.ENTER_CUSTOM_ROOM_REQ, MsgId.ENTER_CUSTOM_ROOM_RESP, reqBytes);
      const resp = C.EnterCustomRoomResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK || !resp.room) {
        throw new Error(getErrorText(resp.code));
      }
      useRoomStore().enterTableWithSnapshot(resp.room);
    },

    async loadMallInfo(): Promise<void> {
      const reqBytes = C.GetMallInfoReq.encode(C.GetMallInfoReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.GET_MALL_INFO_REQ, MsgId.GET_MALL_INFO_RESP, reqBytes);
      const resp = C.GetMallInfoResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      const authStore = useAuthStore();
      if (authStore.brief) {
        authStore.brief.coins = Number(resp.coins || 0);
        authStore.brief.beans = Number(resp.beans || 0);
        authStore.brief.speakers = Number(resp.speakers || 0);
      }
      this.mallGoods = (resp.goods || []).map((g) => ({
        itemId: Number(g.itemId || 0),
        itemName: g.itemName || '',
        itemDetail: g.itemDetail || '',
        priceBeans: Number(g.priceBeans || 0),
        gainCoins: Number(g.gainCoins || 0),
        bonusSpeakers: Number(g.bonusSpeakers || 0),
        allowBatch: Boolean(g.allowBatch),
      }));
    },

    async buyMallGood(itemId: number, count: number): Promise<{ gainCoins: number; gainSpks: number }> {
      const reqBytes = C.BuyMallGoodReq.encode(C.BuyMallGoodReq.create({ itemId, count })).finish();
      const respBytes = await gameSocket.request(MsgId.BUY_MALL_GOOD_REQ, MsgId.BUY_MALL_GOOD_RESP, reqBytes);
      const resp = C.BuyMallGoodResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      const authStore = useAuthStore();
      if (authStore.brief) {
        authStore.brief.coins = Number(resp.coins || 0);
        authStore.brief.beans = Number(resp.beans || 0);
        authStore.brief.speakers = Number(resp.speakers || 0);
      }
      audioManager.playSfx('dropCoin.mp3');
      return { gainCoins: Number(resp.gainCoins || 0), gainSpks: Number(resp.gainSpks || 0) };
    },

    async sendWorldSpeaker(content: string): Promise<void> {
      const reqBytes = C.SendWorldSpeakerReq.encode(C.SendWorldSpeakerReq.create({ content })).finish();
      const respBytes = await gameSocket.request(MsgId.SEND_WORLD_SPEAKER_REQ, MsgId.SEND_WORLD_SPEAKER_RESP, reqBytes);
      const resp = C.SendWorldSpeakerResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        throw new Error(getErrorText(resp.code));
      }
      const authStore = useAuthStore();
      if (authStore.brief) {
        authStore.brief.speakers = Number(resp.leftSpeakers || 0);
      }
    },

    handlePush(msgId: number, body: Uint8Array): void {
      if (msgId === MsgId.AREA_HALL_LIST_PUSH) {
        const push = C.AreaHallListPush.decode(body);
        this.applyAreaList(push.areas);
        return;
      }
      if (msgId === MsgId.CUSTOM_ROOM_LIST_PUSH) {
        const push = C.CustomRoomListPush.decode(body);
        if (this.customCurPage === 1) {
          this.applyCustomPage(push.customRoomPage);
        }
        return;
      }
      if (msgId === MsgId.MATCH_ROOM_ASSIGNED_PUSH) {
        const push = C.MatchRoomAssignedPush.decode(body);
        this.stopMatchTimer();
        this.matchingAreaId = 0;
        if (push.room) {
          useRoomStore().enterTableWithSnapshot(push.room);
          useAuthStore().showToast('配桌成功，牌局即将开始！');
        }
        return;
      }
      if (msgId === MsgId.WORLD_SPEAKER_PUSH) {
        const push = C.WorldSpeakerPush.decode(body);
        this.worldSpeakers.unshift({
          senderId: Number(push.senderId || 0),
          senderName: push.senderName || '',
          content: push.content || '',
          timestampMs: Number(push.timestampMs || Date.now()),
        });
        if (this.worldSpeakers.length > 20) {
          this.worldSpeakers.length = 20;
        }
      }
    },
  },
});
