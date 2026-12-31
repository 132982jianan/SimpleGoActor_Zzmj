import { defineStore } from 'pinia';
import { simplegoactor } from '../proto/clientProto';
import { gameSocket } from '../net/gameSocket';
import { getErrorText } from '../net/errorText';
import { audioManager } from '../net/audioManager';
import { lubanTables, sortHandTiles } from '../config/lubanLoader';
import { useAuthStore } from './authStore';
import { useHallStore } from './hallStore';

const C = simplegoactor.client;
const MsgId = C.MsgId;

export interface PengMeldState {
  tile: number;
  fromSeat: number;
}

export interface GangMeldState {
  tile: number;
  gangType: number; // 1=暗杠 2=点杠 3=补杠
  fromSeat: number;
}

export interface SeatViewState {
  seatIndex: number;
  playerId: number;
  nickname: string;
  sex: number;
  headImgUrl: string;
  clientIp: string;
  coins: number;
  online: boolean;
  ready: boolean;
  trustee: boolean;
  holdsCount: number;
  holds: number[];
  drawnTile: number;
  folds: number[];
  pengs: PengMeldState[];
  gangs: GangMeldState[];
}

export interface PendingActionState {
  seatIndex: number;
  targetTile: number;
  canPeng: boolean;
  canGang: boolean;
  gangTiles: number[];
  canHu: boolean;
  countdownSec: number;
}

export interface DiceState {
  rollSeat: number;
  dice1: number;
  dice2: number;
}

export interface ChatBubbleState {
  id: number;
  seatIndex: number;
  kind: 'text' | 'emoji' | 'voice';
  text?: string;
  emojiId?: number;
  durationMs?: number;
  expiresAt: number;
}

export interface ChatLogItem {
  id: number;
  nickname: string;
  content: string;
  timeText: string;
}

export interface RoundSeatResultState {
  seatIndex: number;
  playerId: number;
  nickname: string;
  headImgUrl: string;
  isWinner: boolean;
  holds: number[];
  pengs: PengMeldState[];
  gangs: GangMeldState[];
  anGangCount: number;
  mingGangCount: number;
  beiGangCount: number;
  rawDelta: number;
  taxCoins: number;
  finalDelta: number;
  afterCoins: number;
  kickedLowCoins: boolean;
}

export interface RoundOverState {
  isHuangZhuang: boolean;
  forceEnd: boolean;
  winnerSeat: number;
  nextBankerSeat: number;
  fanTile: number;
  hunTile: number;
  baseMoney: number;
  results: RoundSeatResultState[];
}

function createEmptySeat(seatIndex: number): SeatViewState {
  return {
    seatIndex,
    playerId: 0,
    nickname: '',
    sex: 1,
    headImgUrl: '',
    clientIp: '',
    coins: 0,
    online: false,
    ready: false,
    trustee: false,
    holdsCount: 0,
    holds: [],
    drawnTile: -1,
    folds: [],
    pengs: [],
    gangs: [],
  };
}

export const useRoomStore = defineStore('room', {
  state: () => ({
    roomId: '',
    roomUuid: '',
    areaId: 0,
    areaType: 1,
    baseMoney: 0,
    locked: false,
    ownerId: 0,
    numOfGames: 0,
    bankerSeat: 0,
    phase: Number(C.RoomPhase.ROOM_PHASE_IDLE),
    remainNormal: 0,
    remainGang: 0,
    fanTile: -1,
    hunTile: -1,
    dice1: null as DiceState | null,
    dice2: null as DiceState | null,
    secondDiceSeat: -1,
    diceCountdown: 0,
    turnSeat: -1,
    countdown: 0,
    countdownTimer: 0 as number,
    lastChuTile: -1,
    lastChuSeat: -1,
    seats: [createEmptySeat(0), createEmptySeat(1), createEmptySeat(2), createEmptySeat(3)] as SeatViewState[],
    pendingAction: null as PendingActionState | null,
    roundOver: null as RoundOverState | null,
    kickedLowCoinsNotice: false,
    chatBubbles: [] as ChatBubbleState[],
    chatLogs: [] as ChatLogItem[],
    chatSeq: 1,
    actionBanner: '' as string,
    actionBannerTimer: 0 as number,

    // 战绩与录像回放
    historyList: [] as simplegoactor.client.IRoomHistorySummary[],
    roomGamesMap: {} as Record<string, simplegoactor.client.IRoomGameSummary[]>,
    replayActive: false,
    replayDetail: null as simplegoactor.client.IGameReplayDetail | null,
    replaySeatNames: [] as string[],
    replayStep: 0,
    replaySpeedMs: 850,
    replayPlaying: false,
    replayTimer: 0 as number,
  }),

  getters: {
    mySeatIndex(state): number {
      const authStore = useAuthStore();
      const myId = authStore.brief?.playerId || 0;
      if (!myId) return 0;
      const idx = state.seats.findIndex((s) => s.playerId === myId);
      return idx >= 0 ? idx : 0;
    },
    mySeat(): SeatViewState {
      return this.seats[this.mySeatIndex];
    },
    isMyTurn(state): boolean {
      return (
        !state.replayActive &&
        state.phase === C.RoomPhase.ROOM_PHASE_PLAYING &&
        state.turnSeat === this.mySeatIndex &&
        !state.pendingAction
      );
    },
    canRollDice1(state): boolean {
      return !state.replayActive && state.phase === C.RoomPhase.ROOM_PHASE_DICE_1 && state.bankerSeat === this.mySeatIndex;
    },
    canRollDice2(state): boolean {
      return !state.replayActive && state.phase === C.RoomPhase.ROOM_PHASE_DICE_2 && state.secondDiceSeat === this.mySeatIndex;
    },
    areaName(state): string {
      const area = lubanTables.TbAreaHallConfig.get(state.areaId);
      return area ? area.name : state.areaId === 7 ? '自定场' : `场次#${state.areaId}`;
    },
    replayTotalSteps(state): number {
      const len = state.replayDetail?.actionRecords?.length || 0;
      return Math.floor(len / 3);
    },
    sameIpWarning(state): string {
      const ipMap = new Map<string, string[]>();
      for (const s of state.seats) {
        if (s.playerId > 0 && s.clientIp) {
          const list = ipMap.get(s.clientIp) || [];
          list.push(s.nickname || `座位${s.seatIndex + 1}`);
          ipMap.set(s.clientIp, list);
        }
      }
      const dups: string[] = [];
      for (const [ip, names] of ipMap.entries()) {
        if (names.length >= 2) {
          dups.push(`${names.join('、')}(${ip})`);
        }
      }
      return dups.length > 0 ? `检测到同IP：${dups.join('；')}` : '';
    },
  },

  actions: {
    resetRoomState(): void {
      this.stopCountdown();
      this.stopReplay();
      this.roomId = '';
      this.roomUuid = '';
      this.areaId = 0;
      this.baseMoney = 0;
      this.ownerId = 0;
      this.numOfGames = 0;
      this.bankerSeat = 0;
      this.phase = C.RoomPhase.ROOM_PHASE_IDLE;
      this.remainNormal = 0;
      this.remainGang = 0;
      this.fanTile = -1;
      this.hunTile = -1;
      this.dice1 = null;
      this.dice2 = null;
      this.secondDiceSeat = -1;
      this.turnSeat = -1;
      this.lastChuTile = -1;
      this.lastChuSeat = -1;
      this.seats = [createEmptySeat(0), createEmptySeat(1), createEmptySeat(2), createEmptySeat(3)];
      this.pendingAction = null;
      this.roundOver = null;
      this.kickedLowCoinsNotice = false;
      this.chatBubbles = [];
      this.chatLogs = [];
    },

    stopCountdown(): void {
      if (this.countdownTimer) {
        window.clearInterval(this.countdownTimer);
        this.countdownTimer = 0;
      }
      this.countdown = 0;
    },

    startCountdown(seconds: number): void {
      this.stopCountdown();
      this.countdown = Math.max(0, seconds);
      if (this.countdown <= 0) return;
      this.countdownTimer = window.setInterval(() => {
        if (this.countdown > 0) {
          this.countdown--;
          if (this.countdown === 3 && this.isMyTurn) {
            audioManager.playSfx('timeup_alarm.mp3');
          }
        } else {
          this.stopCountdown();
        }
      }, 1000);
    },

    flashBanner(text: string): void {
      this.actionBanner = text;
      if (this.actionBannerTimer) window.clearTimeout(this.actionBannerTimer);
      this.actionBannerTimer = window.setTimeout(() => {
        this.actionBanner = '';
        this.actionBannerTimer = 0;
      }, 1800);
    },

    relativeSeat(absSeat: number): 'bottom' | 'right' | 'top' | 'left' {
      const diff = (absSeat - this.mySeatIndex + 4) % 4;
      if (diff === 0) return 'bottom';
      if (diff === 1) return 'right';
      if (diff === 2) return 'top';
      return 'left';
    },

    seatAtRelative(pos: 'bottom' | 'right' | 'top' | 'left'): SeatViewState {
      const offset = pos === 'bottom' ? 0 : pos === 'right' ? 1 : pos === 'top' ? 2 : 3;
      return this.seats[(this.mySeatIndex + offset) % 4];
    },

    enterTableWithSnapshot(snap: simplegoactor.client.IRoomSnapshot): void {
      this.resetRoomState();
      this.applyRoomSnapshot(snap);
      const authStore = useAuthStore();
      authStore.activeRoomId = this.roomId;
      authStore.view = 'table';
      audioManager.playBgm('bgFight');
    },

    applyRoomSnapshot(snap: simplegoactor.client.IRoomSnapshot): void {
      this.roomId = snap.roomId || '';
      this.roomUuid = snap.roomUuid || '';
      if (snap.conf) {
        this.areaId = Number(snap.conf.areaId || 0);
        this.areaType = Number(snap.conf.areaType || 1);
        this.baseMoney = Number(snap.conf.baseMoney || 0);
        this.locked = Boolean(snap.conf.locked);
        this.ownerId = Number(snap.conf.ownerId || 0);
      }
      this.numOfGames = Number(snap.numOfGames || 0);
      this.bankerSeat = Number(snap.bankerSeat || 0);
      const rawSeats = snap.seats || [];
      for (let i = 0; i < 4; i++) {
        const rs = rawSeats[i];
        const target = this.seats[i];
        if (rs && Number(rs.playerId || 0) > 0) {
          target.playerId = Number(rs.playerId);
          target.nickname = rs.nickname || '';
          target.sex = Number(rs.sex || 1);
          target.headImgUrl = rs.headImgUrl || '';
          target.clientIp = rs.clientIp || '';
          target.coins = Number(rs.coins || 0);
          target.online = Boolean(rs.online);
          target.ready = Boolean(rs.ready);
          target.trustee = Boolean(rs.trustee);
        } else {
          this.seats[i] = createEmptySeat(i);
        }
      }
    },

    async reconnectRoom(roomId: string): Promise<void> {
      const reqBytes = C.ReconnectRoomReq.encode(C.ReconnectRoomReq.create({ roomId })).finish();
      const respBytes = await gameSocket.request(MsgId.RECONNECT_ROOM_REQ, MsgId.RECONNECT_ROOM_RESP, reqBytes);
      const resp = C.ReconnectRoomResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK || !resp.room) {
        throw new Error(getErrorText(resp.code));
      }
      this.enterTableWithSnapshot(resp.room);
    },

    async setReady(ready: boolean): Promise<void> {
      const reqBytes = C.RoomReadyReq.encode(C.RoomReadyReq.create({ ready })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_READY_REQ, MsgId.ROOM_READY_RESP, reqBytes);
      const resp = C.RoomReadyResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        useAuthStore().showToast(getErrorText(resp.code));
      }
    },

    async rollDice1(): Promise<void> {
      const reqBytes = C.RoomRollDice1Req.encode(C.RoomRollDice1Req.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_ROLL_DICE_1_REQ, MsgId.ROOM_ROLL_DICE_1_RESP, reqBytes);
      const resp = C.RoomRollDice1Resp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        useAuthStore().showToast(getErrorText(resp.code));
      }
    },

    async rollDice2(): Promise<void> {
      const reqBytes = C.RoomRollDice2Req.encode(C.RoomRollDice2Req.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_ROLL_DICE_2_REQ, MsgId.ROOM_ROLL_DICE_2_RESP, reqBytes);
      const resp = C.RoomRollDice2Resp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        useAuthStore().showToast(getErrorText(resp.code));
      }
    },

    async chuPai(tile: number): Promise<void> {
      const reqBytes = C.RoomChuPaiReq.encode(C.RoomChuPaiReq.create({ tile })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_CHU_PAI_REQ, MsgId.ROOM_CHU_PAI_RESP, reqBytes);
      const resp = C.RoomChuPaiResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        useAuthStore().showToast(getErrorText(resp.code));
      }
    },

    async doPeng(): Promise<void> {
      const reqBytes = C.RoomPengReq.encode(C.RoomPengReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_PENG_REQ, MsgId.ROOM_PENG_RESP, reqBytes);
      const resp = C.RoomPengResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        useAuthStore().showToast(getErrorText(resp.code));
      }
    },

    async doGang(tile: number): Promise<void> {
      const reqBytes = C.RoomGangReq.encode(C.RoomGangReq.create({ tile })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_GANG_REQ, MsgId.ROOM_GANG_RESP, reqBytes);
      const resp = C.RoomGangResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        useAuthStore().showToast(getErrorText(resp.code));
      }
    },

    async doHu(): Promise<void> {
      const reqBytes = C.RoomHuReq.encode(C.RoomHuReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_HU_REQ, MsgId.ROOM_HU_RESP, reqBytes);
      const resp = C.RoomHuResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        useAuthStore().showToast(getErrorText(resp.code));
      }
    },

    async doGuo(): Promise<void> {
      const reqBytes = C.RoomGuoReq.encode(C.RoomGuoReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_GUO_REQ, MsgId.ROOM_GUO_RESP, reqBytes);
      const resp = C.RoomGuoResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        useAuthStore().showToast(getErrorText(resp.code));
      } else {
        this.pendingAction = null;
      }
    },

    async toggleTrustee(enable: boolean): Promise<void> {
      const reqBytes = C.RoomTrusteeReq.encode(C.RoomTrusteeReq.create({ enable })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_TRUSTEE_REQ, MsgId.ROOM_TRUSTEE_RESP, reqBytes);
      const resp = C.RoomTrusteeResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        useAuthStore().showToast(getErrorText(resp.code));
      }
    },

    async leaveRoom(): Promise<void> {
      const reqBytes = C.RoomLeaveReq.encode(C.RoomLeaveReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_LEAVE_REQ, MsgId.ROOM_LEAVE_RESP, reqBytes);
      const resp = C.RoomLeaveResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
        useAuthStore().showToast(getErrorText(resp.code));
        return;
      }
      await this.backToLobby();
    },

    async backToLobby(): Promise<void> {
      this.resetRoomState();
      const authStore = useAuthStore();
      authStore.activeRoomId = '';
      authStore.view = 'lobby';
      audioManager.playBgm('bgMain');
      await useHallStore().loadAreaHalls().catch(() => {});
      await authStore.refreshPlayerStatus().catch(() => {});
    },

    // ==================== 房内聊天 ====================

    async sendChat(content: string): Promise<void> {
      const reqBytes = C.RoomChatReq.encode(C.RoomChatReq.create({ content })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_CHAT_REQ, MsgId.ROOM_CHAT_RESP, reqBytes);
      const resp = C.RoomChatResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) useAuthStore().showToast(getErrorText(resp.code));
    },

    async sendQuickChat(chatId: number): Promise<void> {
      const reqBytes = C.RoomQuickChatReq.encode(C.RoomQuickChatReq.create({ chatId })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_QUICK_CHAT_REQ, MsgId.ROOM_QUICK_CHAT_RESP, reqBytes);
      const resp = C.RoomQuickChatResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) useAuthStore().showToast(getErrorText(resp.code));
    },

    async sendEmoji(emojiId: number): Promise<void> {
      const reqBytes = C.RoomEmojiReq.encode(C.RoomEmojiReq.create({ emojiId })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_EMOJI_REQ, MsgId.ROOM_EMOJI_RESP, reqBytes);
      const resp = C.RoomEmojiResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) useAuthStore().showToast(getErrorText(resp.code));
    },

    async sendVoice(mimeType: string, audioData: Uint8Array, durationMs: number): Promise<void> {
      const reqBytes = C.RoomVoiceReq.encode(C.RoomVoiceReq.create({ mimeType, audioData, durationMs })).finish();
      const respBytes = await gameSocket.request(MsgId.ROOM_VOICE_REQ, MsgId.ROOM_VOICE_RESP, reqBytes);
      const resp = C.RoomVoiceResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) useAuthStore().showToast(getErrorText(resp.code));
    },

    pushBubble(bubble: Omit<ChatBubbleState, 'id' | 'expiresAt'>): void {
      const id = this.chatSeq++;
      const entry: ChatBubbleState = { ...bubble, id, expiresAt: Date.now() + 3600 };
      this.chatBubbles = this.chatBubbles.filter((b) => b.seatIndex !== bubble.seatIndex);
      this.chatBubbles.push(entry);
      const seat = this.seats[bubble.seatIndex];
      const now = new Date();
      const timeText = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      const logText =
        bubble.kind === 'emoji'
          ? `[表情#${bubble.emojiId ?? 0}]`
          : bubble.kind === 'voice'
            ? `[语音 ${Math.max(1, Math.round((bubble.durationMs || 1000) / 1000))}s]`
            : bubble.text || '';
      this.chatLogs.push({
        id,
        nickname: seat?.nickname || `座位${bubble.seatIndex + 1}`,
        content: logText,
        timeText,
      });
      if (this.chatLogs.length > 50) {
        this.chatLogs.shift();
      }
      window.setTimeout(() => {
        this.chatBubbles = this.chatBubbles.filter((b) => b.id !== id);
      }, 3600);
    },

    // ==================== 战绩与 136 张牌录像回放 ====================

    async loadHistoryList(): Promise<void> {
      const reqBytes = C.GetHistoryListReq.encode(C.GetHistoryListReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.GET_HISTORY_LIST_REQ, MsgId.GET_HISTORY_LIST_RESP, reqBytes);
      const resp = C.GetHistoryListResp.decode(respBytes);
      if (resp.code === C.ErrorCode.ERROR_CODE_OK) {
        this.historyList = resp.history || [];
      }
    },

    async loadRoomGames(roomUuid: string): Promise<simplegoactor.client.IRoomGameSummary[]> {
      const reqBytes = C.GetRoomGamesReq.encode(C.GetRoomGamesReq.create({ roomUuid })).finish();
      const respBytes = await gameSocket.request(MsgId.GET_ROOM_GAMES_REQ, MsgId.GET_ROOM_GAMES_RESP, reqBytes);
      const resp = C.GetRoomGamesResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK) throw new Error(getErrorText(resp.code));
      const games = resp.games || [];
      this.roomGamesMap[roomUuid] = games;
      return games;
    },

    initReplayBoard(): void {
      if (!this.replayDetail || !this.replayDetail.baseInfo) return;
      const bi = this.replayDetail.baseInfo;
      this.areaId = Number(bi.areaId || 1);
      this.baseMoney = Number(bi.baseMoney || 0);
      this.bankerSeat = Number(bi.bankerSeat || 0);
      this.fanTile = Number(bi.fanTile ?? -1);
      this.hunTile = Number(bi.hunTile ?? -1);
      this.phase = C.RoomPhase.ROOM_PHASE_PLAYING;
      this.remainNormal = 69;
      this.remainGang = 12;
      this.turnSeat = this.bankerSeat;
      this.lastChuTile = -1;
      this.lastChuSeat = -1;
      this.replayStep = 0;

      for (let i = 0; i < 4; i++) {
        const holds = (bi.seatHolds?.[i]?.holds || []).map(Number);
        this.seats[i] = {
          ...createEmptySeat(i),
          playerId: i + 1,
          nickname: this.replaySeatNames[i] || `座位 ${i + 1}`,
          online: true,
          holds: sortHandTiles(holds, this.hunTile),
          holdsCount: holds.length,
        };
      }
    },

    async startReplay(roomUuid: string, gameIndex: number, seatNames: string[], roomId = ''): Promise<void> {
      const reqBytes = C.GetGameReplayReq.encode(C.GetGameReplayReq.create({ roomUuid, gameIndex })).finish();
      const respBytes = await gameSocket.request(MsgId.GET_GAME_REPLAY_REQ, MsgId.GET_GAME_REPLAY_RESP, reqBytes);
      const resp = C.GetGameReplayResp.decode(respBytes);
      if (resp.code !== C.ErrorCode.ERROR_CODE_OK || !resp.detail || !resp.detail.baseInfo) {
        throw new Error(getErrorText(resp.code));
      }
      this.resetRoomState();
      this.roomId = roomId || '录像';
      this.numOfGames = gameIndex;
      this.replayActive = true;
      this.replayDetail = resp.detail;
      this.replaySeatNames = seatNames;
      this.initReplayBoard();

      useAuthStore().view = 'table';
      this.toggleReplayPlay(true);
    },

    seekReplayStep(targetStep: number): void {
      if (!this.replayDetail) return;
      const clamped = Math.max(0, Math.min(this.replayTotalSteps, targetStep));
      if (clamped < this.replayStep) {
        this.initReplayBoard();
      }
      while (this.replayStep < clamped) {
        this.stepReplayForward();
      }
    },

    stepReplayForward(): void {
      if (!this.replayDetail) return;
      const records = this.replayDetail.actionRecords || [];
      const totalSteps = Math.floor(records.length / 3);
      if (this.replayStep >= totalSteps) {
        this.toggleReplayPlay(false);
        return;
      }
      const seatIdx = Number(records[this.replayStep * 3]);
      const actType = Number(records[this.replayStep * 3 + 1]);
      const tile = Number(records[this.replayStep * 3 + 2]);
      this.replayStep++;

      const seat = this.seats[seatIdx];
      if (!seat) return;
      this.turnSeat = seatIdx;
      const R = C.ReplayActionType;
      if (actType === R.REPLAY_ACTION_MO_PAI || actType === R.REPLAY_ACTION_GANG_MO_PAI) {
        seat.holds.push(tile);
        seat.holdsCount = seat.holds.length;
        seat.drawnTile = tile;
        if (actType === R.REPLAY_ACTION_GANG_MO_PAI) this.remainGang = Math.max(0, this.remainGang - 1);
        else this.remainNormal = Math.max(0, this.remainNormal - 1);
      } else if (actType === R.REPLAY_ACTION_CHU_PAI) {
        const idx = seat.holds.indexOf(tile);
        if (idx >= 0) seat.holds.splice(idx, 1);
        seat.holds = sortHandTiles(seat.holds, this.hunTile);
        seat.holdsCount = seat.holds.length;
        seat.drawnTile = -1;
        seat.folds.push(tile);
        this.lastChuTile = tile;
        this.lastChuSeat = seatIdx;
      } else if (actType === R.REPLAY_ACTION_PENG) {
        for (let k = 0; k < 2; k++) {
          const idx = seat.holds.indexOf(tile);
          if (idx >= 0) seat.holds.splice(idx, 1);
        }
        seat.holdsCount = seat.holds.length;
        seat.pengs.push({ tile, fromSeat: this.lastChuSeat });
        if (this.lastChuSeat >= 0) {
          const f = this.seats[this.lastChuSeat].folds;
          if (f[f.length - 1] === tile) f.pop();
        }
      } else if (actType === R.REPLAY_ACTION_AN_GANG || actType === R.REPLAY_ACTION_DIAN_GANG || actType === R.REPLAY_ACTION_BU_GANG) {
        const rm = actType === R.REPLAY_ACTION_AN_GANG ? 4 : actType === R.REPLAY_ACTION_DIAN_GANG ? 3 : 1;
        for (let k = 0; k < rm; k++) {
          const idx = seat.holds.indexOf(tile);
          if (idx >= 0) seat.holds.splice(idx, 1);
        }
        seat.holdsCount = seat.holds.length;
        if (actType === R.REPLAY_ACTION_BU_GANG) {
          seat.pengs = seat.pengs.filter((p) => p.tile !== tile);
        }
        seat.gangs.push({
          tile,
          gangType:
            actType === R.REPLAY_ACTION_AN_GANG
              ? C.GangType.GANG_TYPE_AN_GANG
              : actType === R.REPLAY_ACTION_DIAN_GANG
                ? C.GangType.GANG_TYPE_DIAN_GANG
                : C.GangType.GANG_TYPE_BU_GANG,
          fromSeat: actType === R.REPLAY_ACTION_AN_GANG ? -1 : this.lastChuSeat,
        });
      } else if (actType === R.REPLAY_ACTION_ZI_MO) {
        this.flashBanner(`${seat.nickname} 自摸胡牌！`);
      }
    },

    toggleReplayPlay(play?: boolean): void {
      const next = play !== undefined ? play : !this.replayPlaying;
      this.replayPlaying = next;
      if (this.replayTimer) {
        window.clearInterval(this.replayTimer);
        this.replayTimer = 0;
      }
      if (next) {
        this.replayTimer = window.setInterval(() => this.stepReplayForward(), this.replaySpeedMs);
      }
    },

    exitReplay(): void {
      this.stopReplay();
      void this.backToLobby();
    },

    stopReplay(): void {
      this.toggleReplayPlay(false);
      this.replayActive = false;
      this.replayDetail = null;
      this.replayStep = 0;
    },

    // ==================== 服务端牌桌推送处理 ====================

    handlePush(msgId: number, body: Uint8Array): void {
      const authStore = useAuthStore();

      if (msgId === MsgId.ROOM_SEAT_JOINED_PUSH) {
        const push = C.RoomSeatJoinedPush.decode(body);
        if (push.ownerId) this.ownerId = Number(push.ownerId);
        if (push.bankerSeat !== undefined && push.bankerSeat !== null) this.bankerSeat = Number(push.bankerSeat);
        if (push.seat) {
          const idx = Number(push.seat.seatIndex || 0);
          const target = this.seats[idx];
          if (target) {
            target.playerId = Number(push.seat.playerId || 0);
            target.nickname = push.seat.nickname || '';
            target.sex = Number(push.seat.sex || 1);
            target.headImgUrl = push.seat.headImgUrl || '';
            target.clientIp = push.seat.clientIp || '';
            target.coins = Number(push.seat.coins || 0);
            target.online = Boolean(push.seat.online);
            target.ready = Boolean(push.seat.ready);
            target.trustee = Boolean(push.seat.trustee);
          }
        }
        return;
      }

      if (msgId === MsgId.ROOM_SEAT_LEFT_PUSH) {
        const push = C.RoomSeatLeftPush.decode(body);
        const idx = Number(push.seatIndex || 0);
        const leftPid = Number(push.playerId || 0);
        if (push.newOwnerId) this.ownerId = Number(push.newOwnerId);
        if (push.newBankerSeat !== undefined && push.newBankerSeat !== null) this.bankerSeat = Number(push.newBankerSeat);
        if (this.seats[idx]) this.seats[idx] = createEmptySeat(idx);

        if (leftPid === authStore.brief?.playerId) {
          if (push.reason === C.SeatLeaveReason.SEAT_LEAVE_LOW_COINS) {
            this.kickedLowCoinsNotice = true;
            authStore.showToast('铜钱不足本场 5 倍底分要求，已自动离桌');
          } else {
            this.backToLobby();
          }
        }
        return;
      }

      if (msgId === MsgId.ROOM_SEAT_STATE_PUSH) {
        const push = C.RoomSeatStatePush.decode(body);
        const idx = Number(push.seatIndex || 0);
        if (this.seats[idx]) this.seats[idx].online = Boolean(push.online);
        return;
      }

      if (msgId === MsgId.ROOM_SEAT_READY_PUSH) {
        const push = C.RoomSeatReadyPush.decode(body);
        const idx = Number(push.seatIndex || 0);
        if (this.seats[idx]) this.seats[idx].ready = Boolean(push.ready);
        return;
      }

      if (msgId === MsgId.ROOM_DISMISSED_PUSH) {
        const push = C.RoomDismissedPush.decode(body);
        authStore.showToast(push.reason || '房间已被解散');
        this.backToLobby();
        return;
      }

      if (msgId === MsgId.ROOM_GAME_BEGIN_PUSH) {
        const push = C.RoomGameBeginPush.decode(body);
        this.roundOver = null;
        this.kickedLowCoinsNotice = false;
        this.numOfGames = Number(push.numOfGames || this.numOfGames + 1);
        this.bankerSeat = Number(push.bankerSeat || 0);
        this.phase = C.RoomPhase.ROOM_PHASE_DICE_1;
        this.dice1 = null;
        this.dice2 = null;
        this.secondDiceSeat = -1;
        this.fanTile = -1;
        this.hunTile = -1;
        this.turnSeat = -1;
        this.lastChuTile = -1;
        this.lastChuSeat = -1;
        this.pendingAction = null;
        for (const s of this.seats) {
          s.holds = [];
          s.holdsCount = 0;
          s.drawnTile = -1;
          s.folds = [];
          s.pengs = [];
          s.gangs = [];
          s.ready = true;
        }
        this.startCountdown(Number(push.countdownSec || 8));
        audioManager.playSfx('shuffle.mp3');
        return;
      }

      if (msgId === MsgId.ROOM_DICE_1_PUSH) {
        const push = C.RoomDice1Push.decode(body);
        this.phase = C.RoomPhase.ROOM_PHASE_DICE_1_SHOW;
        this.dice1 = {
          rollSeat: Number(push.bankerSeat || 0),
          dice1: Number(push.dice1 || 1),
          dice2: Number(push.dice2 || 1),
        };
        this.stopCountdown();
        audioManager.playSfx('zzmj/deal.mp3');
        return;
      }

      if (msgId === MsgId.ROOM_DICE_2_WAIT_PUSH) {
        const push = C.RoomDice2WaitPush.decode(body);
        this.phase = C.RoomPhase.ROOM_PHASE_DICE_2;
        this.secondDiceSeat = Number(push.rollSeat || 0);
        this.startCountdown(Number(push.countdownSec || 8));
        return;
      }

      if (msgId === MsgId.ROOM_DICE_2_PUSH) {
        const push = C.RoomDice2Push.decode(body);
        this.phase = C.RoomPhase.ROOM_PHASE_DICE_2_SHOW;
        this.dice2 = {
          rollSeat: Number(push.rollSeat || 0),
          dice1: Number(push.dice1 || 1),
          dice2: Number(push.dice2 || 1),
        };
        this.stopCountdown();
        audioManager.playSfx('zzmj/deal.mp3');
        return;
      }

      if (msgId === MsgId.ROOM_DEAL_PUSH) {
        const push = C.RoomDealPush.decode(body);
        this.phase = C.RoomPhase.ROOM_PHASE_DEALING;
        this.fanTile = Number(push.fanTile ?? -1);
        this.hunTile = Number(push.hunTile ?? -1);
        this.remainNormal = Number(push.remainNormal || 69);
        this.remainGang = Number(push.remainGang || 12);
        const myIdx = this.mySeatIndex;
        for (let i = 0; i < 4; i++) {
          if (i === myIdx) {
            const holds = sortHandTiles((push.holds || []).map(Number), this.hunTile);
            this.seats[i].holds = holds;
            this.seats[i].holdsCount = holds.length;
          } else {
            this.seats[i].holds = [];
            this.seats[i].holdsCount = i === this.bankerSeat ? 14 : 13;
          }
        }
        audioManager.playSfx('zzmj/fapai.mp3');
        return;
      }

      if (msgId === MsgId.ROOM_MJ_COUNT_PUSH) {
        const push = C.RoomMjCountPush.decode(body);
        this.remainNormal = Number(push.remainNormal || 0);
        this.remainGang = Number(push.remainGang || 0);
        return;
      }

      if (msgId === MsgId.ROOM_TURN_PUSH) {
        const push = C.RoomTurnPush.decode(body);
        this.phase = C.RoomPhase.ROOM_PHASE_PLAYING;
        this.turnSeat = Number(push.turnSeat ?? -1);
        this.remainNormal = Number(push.remainNormal ?? this.remainNormal);
        this.remainGang = Number(push.remainGang ?? this.remainGang);
        if (this.turnSeat !== this.mySeatIndex) {
          this.pendingAction = null;
        }
        this.startCountdown(Number(push.countdownSec || 15));
        return;
      }

      if (msgId === MsgId.ROOM_MO_PAI_PUSH) {
        const push = C.RoomMoPaiPush.decode(body);
        const tile = Number(push.tile);
        const my = this.seats[this.mySeatIndex];
        my.holds = sortHandTiles([...my.holds, tile], this.hunTile);
        my.holdsCount = my.holds.length;
        my.drawnTile = tile;
        audioManager.playSfx('deal.mp3');
        return;
      }

      if (msgId === MsgId.ROOM_CHU_PAI_NOTIFY_PUSH) {
        const push = C.RoomChuPaiNotifyPush.decode(body);
        const sIdx = Number(push.seatIndex || 0);
        const tile = Number(push.tile);
        const seat = this.seats[sIdx];
        if (seat) {
          if (sIdx === this.mySeatIndex) {
            const idx = seat.holds.indexOf(tile);
            if (idx >= 0) seat.holds.splice(idx, 1);
            seat.holds = sortHandTiles(seat.holds, this.hunTile);
            seat.holdsCount = seat.holds.length;
            seat.drawnTile = -1;
            this.pendingAction = null;
          } else {
            seat.holdsCount = Math.max(0, seat.holdsCount - 1);
          }
          seat.folds.push(tile);
          audioManager.playTileVoice(tile, seat.sex);
        }
        this.lastChuTile = tile;
        this.lastChuSeat = sIdx;
        return;
      }

      if (msgId === MsgId.ROOM_ACTION_PUSH) {
        const push = C.RoomActionPush.decode(body);
        this.pendingAction = {
          seatIndex: Number(push.seatIndex || 0),
          targetTile: Number(push.targetTile ?? -1),
          canPeng: Boolean(push.canPeng),
          canGang: Boolean(push.canGang),
          gangTiles: (push.gangTiles || []).map(Number),
          canHu: Boolean(push.canHu),
          countdownSec: Number(push.countdownSec || 15),
        };
        if (push.countdownSec) {
          this.startCountdown(Number(push.countdownSec));
        }
        return;
      }

      if (msgId === MsgId.ROOM_PENG_NOTIFY_PUSH) {
        const push = C.RoomPengNotifyPush.decode(body);
        const sIdx = Number(push.seatIndex || 0);
        const fromSeat = Number(push.fromSeat ?? -1);
        const tile = Number(push.tile);
        const seat = this.seats[sIdx];
        if (seat) {
          if (sIdx === this.mySeatIndex) {
            for (let k = 0; k < 2; k++) {
              const i = seat.holds.indexOf(tile);
              if (i >= 0) seat.holds.splice(i, 1);
            }
            seat.holds = sortHandTiles(seat.holds, this.hunTile);
            seat.holdsCount = seat.holds.length;
          } else {
            seat.holdsCount = Math.max(0, seat.holdsCount - 2);
          }
          seat.pengs.push({ tile, fromSeat });
          audioManager.playActionVoice('peng', seat.sex);
          this.flashBanner(`${seat.nickname} 碰！`);
        }
        if (fromSeat >= 0 && this.seats[fromSeat]) {
          const f = this.seats[fromSeat].folds;
          const pos = f.lastIndexOf(tile);
          if (pos >= 0) f.splice(pos, 1);
        }
        this.pendingAction = null;
        return;
      }

      if (msgId === MsgId.ROOM_GANG_NOTIFY_PUSH) {
        const push = C.RoomGangNotifyPush.decode(body);
        const sIdx = Number(push.seatIndex || 0);
        const fromSeat = Number(push.fromSeat ?? -1);
        const tile = Number(push.tile);
        const gType = Number(push.gangType || C.GangType.GANG_TYPE_AN_GANG);
        const seat = this.seats[sIdx];
        if (seat) {
          const rmCount =
            gType === C.GangType.GANG_TYPE_AN_GANG ? 4 : gType === C.GangType.GANG_TYPE_DIAN_GANG ? 3 : 1;
          if (sIdx === this.mySeatIndex) {
            for (let k = 0; k < rmCount; k++) {
              const i = seat.holds.indexOf(tile);
              if (i >= 0) seat.holds.splice(i, 1);
            }
            seat.holds = sortHandTiles(seat.holds, this.hunTile);
            seat.holdsCount = seat.holds.length;
          } else {
            seat.holdsCount = Math.max(0, seat.holdsCount - rmCount);
          }
          if (gType === C.GangType.GANG_TYPE_BU_GANG) {
            seat.pengs = seat.pengs.filter((p) => p.tile !== tile);
          }
          seat.gangs.push({ tile, gangType: gType, fromSeat });
          audioManager.playActionVoice(gType === C.GangType.GANG_TYPE_AN_GANG ? 'angang' : 'gang', seat.sex);
          this.flashBanner(`${seat.nickname} ${gType === C.GangType.GANG_TYPE_AN_GANG ? '暗杠' : gType === C.GangType.GANG_TYPE_BU_GANG ? '补杠' : '明杠'}！`);
        }
        if (gType === C.GangType.GANG_TYPE_DIAN_GANG && fromSeat >= 0 && this.seats[fromSeat]) {
          const f = this.seats[fromSeat].folds;
          const pos = f.lastIndexOf(tile);
          if (pos >= 0) f.splice(pos, 1);
        }
        this.pendingAction = null;
        return;
      }

      if (msgId === MsgId.ROOM_HU_PUSH) {
        const push = C.RoomHuPush.decode(body);
        const seat = this.seats[Number(push.seatIndex || 0)];
        if (seat) {
          audioManager.playActionVoice('zimo', seat.sex);
          this.flashBanner(`${seat.nickname} 自摸胡牌！`);
        }
        this.pendingAction = null;
        return;
      }

      if (msgId === MsgId.ROOM_GUO_RESULT_PUSH) {
        this.pendingAction = null;
        return;
      }

      if (msgId === MsgId.ROOM_TRUSTEE_PUSH) {
        const push = C.RoomTrusteePush.decode(body);
        const idx = Number(push.seatIndex || 0);
        if (this.seats[idx]) {
          this.seats[idx].trustee = Boolean(push.trustee);
        }
        return;
      }

      if (msgId === MsgId.ROOM_ROUND_OVER_PUSH) {
        const push = C.RoomRoundOverPush.decode(body);
        this.stopCountdown();
        this.pendingAction = null;
        this.phase = C.RoomPhase.ROOM_PHASE_IDLE;
        this.bankerSeat = Number(push.nextBankerSeat || 0);
        const results: RoundSeatResultState[] = (push.results || []).map((r) => ({
          seatIndex: Number(r.seatIndex || 0),
          playerId: Number(r.playerId || 0),
          nickname: r.nickname || '',
          headImgUrl: r.headImgUrl || '',
          isWinner: Boolean(r.isWinner),
          holds: (r.holds || []).map(Number),
          pengs: (r.pengs || []).map((p) => ({ tile: Number(p.tile || 0), fromSeat: Number(p.fromSeat ?? -1) })),
          gangs: (r.gangs || []).map((g) => ({
            tile: Number(g.tile || 0),
            gangType: Number(g.gangType || 1),
            fromSeat: Number(g.fromSeat ?? -1),
          })),
          anGangCount: Number(r.anGangCount || 0),
          mingGangCount: Number(r.mingGangCount || 0),
          beiGangCount: Number(r.beiGangCount || 0),
          rawDelta: Number(r.rawDelta || 0),
          taxCoins: Number(r.taxCoins || 0),
          finalDelta: Number(r.finalDelta || 0),
          afterCoins: Number(r.afterCoins || 0),
          kickedLowCoins: Boolean(r.kickedLowCoins),
        }));
        for (const r of results) {
          if (this.seats[r.seatIndex]) {
            this.seats[r.seatIndex].coins = r.afterCoins;
            this.seats[r.seatIndex].ready = false;
            this.seats[r.seatIndex].trustee = false;
          }
          if (r.playerId === authStore.brief?.playerId && authStore.brief) {
            authStore.brief.coins = r.afterCoins;
            if (r.kickedLowCoins) this.kickedLowCoinsNotice = true;
          }
        }
        this.roundOver = {
          isHuangZhuang: Boolean(push.isHuangZhuang),
          forceEnd: Boolean(push.forceEnd),
          winnerSeat: Number(push.winnerSeat ?? -1),
          nextBankerSeat: Number(push.nextBankerSeat || 0),
          fanTile: Number(push.fanTile ?? -1),
          hunTile: Number(push.hunTile ?? -1),
          baseMoney: Number(push.baseMoney || this.baseMoney),
          results,
        };
        const myRes = results.find((r) => r.seatIndex === this.mySeatIndex);
        if (myRes) {
          audioManager.playSfx(myRes.finalDelta >= 0 ? 'win.mp3' : 'lose.mp3');
        }
        return;
      }

      if (msgId === MsgId.ROOM_GAME_SYNC_PUSH) {
        const push = C.RoomGameSyncPush.decode(body);
        this.phase = Number(push.phase || C.RoomPhase.ROOM_PHASE_IDLE);
        this.remainNormal = Number(push.remainNormal || 0);
        this.remainGang = Number(push.remainGang || 0);
        this.bankerSeat = Number(push.bankerSeat || 0);
        this.turnSeat = Number(push.turnSeat ?? -1);
        this.lastChuTile = Number(push.lastChuTile ?? -1);
        this.lastChuSeat = Number(push.lastChuSeat ?? -1);
        this.secondDiceSeat = Number(push.secondDiceSeat ?? -1);
        this.fanTile = Number(push.fanTile ?? -1);
        this.hunTile = Number(push.hunTile ?? -1);
        this.dice1 = push.dice1
          ? { rollSeat: Number(push.dice1.rollSeat || 0), dice1: Number(push.dice1.dice1 || 1), dice2: Number(push.dice1.dice2 || 1) }
          : null;
        this.dice2 = push.dice2
          ? { rollSeat: Number(push.dice2.rollSeat || 0), dice1: Number(push.dice2.dice1 || 1), dice2: Number(push.dice2.dice2 || 1) }
          : null;
        for (const s of push.seats || []) {
          const idx = Number(s.seatIndex || 0);
          if (!this.seats[idx]) continue;
          this.seats[idx].holdsCount = Number(s.holdsCount || 0);
          this.seats[idx].holds = sortHandTiles((s.holds || []).map(Number), this.hunTile);
          this.seats[idx].drawnTile = Number(s.drawnTile ?? -1);
          this.seats[idx].folds = (s.folds || []).map(Number);
          this.seats[idx].pengs = (s.pengs || []).map((p) => ({ tile: Number(p.tile || 0), fromSeat: Number(p.fromSeat ?? -1) }));
          this.seats[idx].gangs = (s.gangs || []).map((g) => ({
            tile: Number(g.tile || 0),
            gangType: Number(g.gangType || 1),
            fromSeat: Number(g.fromSeat ?? -1),
          }));
          this.seats[idx].trustee = Boolean(s.trustee);
          this.seats[idx].online = Boolean(s.online);
        }
        if (push.pendingAction && (push.pendingAction.canPeng || push.pendingAction.canGang || push.pendingAction.canHu)) {
          this.pendingAction = {
            seatIndex: Number(push.pendingAction.seatIndex || 0),
            targetTile: Number(push.pendingAction.targetTile ?? -1),
            canPeng: Boolean(push.pendingAction.canPeng),
            canGang: Boolean(push.pendingAction.canGang),
            gangTiles: (push.pendingAction.gangTiles || []).map(Number),
            canHu: Boolean(push.pendingAction.canHu),
            countdownSec: Number(push.pendingAction.countdownSec || 15),
          };
        } else {
          this.pendingAction = null;
        }
        if (push.phaseRemainSec) {
          this.startCountdown(Number(push.phaseRemainSec));
        }
        return;
      }

      // 房内聊天推送
      if (msgId === MsgId.ROOM_CHAT_PUSH) {
        const push = C.RoomChatPush.decode(body);
        this.pushBubble({ seatIndex: Number(push.seatIndex || 0), kind: 'text', text: push.content || '' });
        return;
      }
      if (msgId === MsgId.ROOM_QUICK_CHAT_PUSH) {
        const push = C.RoomQuickChatPush.decode(body);
        const cfg = lubanTables.TbQuickChatConfig.get(Number(push.chatId || 0));
        if (cfg) {
          this.pushBubble({ seatIndex: Number(push.seatIndex || 0), kind: 'text', text: cfg.content });
          audioManager.playQuickChat(cfg.soundFile);
        }
        return;
      }
      if (msgId === MsgId.ROOM_EMOJI_PUSH) {
        const push = C.RoomEmojiPush.decode(body);
        this.pushBubble({ seatIndex: Number(push.seatIndex || 0), kind: 'emoji', emojiId: Number(push.emojiId || 0) });
        return;
      }
      if (msgId === MsgId.ROOM_VOICE_PUSH) {
        const push = C.RoomVoicePush.decode(body);
        this.pushBubble({ seatIndex: Number(push.seatIndex || 0), kind: 'voice', durationMs: Number(push.durationMs || 1000) });
        if (push.audioData && push.audioData.length > 0) {
          const raw = new Uint8Array(push.audioData);
          const blob = new Blob([raw], { type: push.mimeType || 'audio/webm' });
          const url = URL.createObjectURL(blob);
          const audio = new Audio(url);
          audio.onended = () => URL.revokeObjectURL(url);
          audio.play().catch(() => URL.revokeObjectURL(url));
        }
      }
    },
  },
});
