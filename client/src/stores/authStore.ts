import { defineStore } from 'pinia';
import { simplegoactor } from '../proto/clientProto';
import { gameSocket } from '../net/gameSocket';
import { fetchPortalBulletins, portalLogin, type BulletinEntry } from '../net/portalApi';
import { getErrorText } from '../net/errorText';
import { audioManager } from '../net/audioManager';
import { useHallStore } from './hallStore';
import { useRoomStore } from './roomStore';

const C = simplegoactor.client;
const MsgId = C.MsgId;

export type AppView = 'login' | 'createRole' | 'lobby' | 'customList' | 'table';

export interface PlayerBriefState {
  playerId: number;
  loginType: number;
  loginName: string;
  nickname: string;
  sex: number;
  headImgUrl: string;
  coins: number;
  beans: number;
  speakers: number;
  clientIp: string;
}

export interface DailyReliefNotice {
  todayCount: number;
  maxCount: number;
  grantCoins: number;
  newCoins: number;
}

const STORAGE_LAST_ACCOUNT = 'zzmj_last_account';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    view: 'login' as AppView,
    loading: false,
    lastAccount: localStorage.getItem(STORAGE_LAST_ACCOUNT) || '',
    loginType: 1 as 1 | 2,
    loginName: '',
    token: '',
    gameWsUrl: '',
    gameNodeId: 0,
    brief: null as PlayerBriefState | null,
    activeAreaId: 0,
    activeRoomId: '',
    bulletins: [] as BulletinEntry[],
    dailyRelief: null as DailyReliefNotice | null,
    serverTimeOffsetMs: 0,
    toastText: '',
    toastTimer: 0 as number,
    kickedMessage: '',
    disconnectedReason: '',
    socketListenersBound: false,
  }),

  getters: {
    marqueeText(state): string {
      const hallStore = useHallStore();
      if (hallStore.worldSpeakers.length > 0) {
        return hallStore.worldSpeakers
          .slice(0, 5)
          .map((s) => `【喇叭】${s.senderName}：${s.content}`)
          .join('　　|　　');
      }
      const scrolling = state.bulletins.filter((b) => b.type === 2);
      if (scrolling.length > 0) {
        return scrolling.map((b) => b.content).join('　　|　　');
      }
      return '欢迎来到郑州麻将 · 带混儿仅自摸 · 4混必胡 · 铜钱不足800每日赠送2次破产救济金！';
    },
    loginBulletins(state): BulletinEntry[] {
      return state.bulletins.filter((b) => b.type === 1);
    },
  },

  actions: {
    showToast(text: string, durationMs = 2600): void {
      if (!text) return;
      this.toastText = text;
      if (this.toastTimer) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastText = '';
        this.toastTimer = 0;
      }, durationMs);
    },

    dismissDailyRelief(): void {
      this.dailyRelief = null;
    },

    async loadBulletins(): Promise<void> {
      this.bulletins = await fetchPortalBulletins();
    },

    bindSocketListeners(): void {
      if (this.socketListenersBound) return;
      this.socketListenersBound = true;

      gameSocket.onServerTime((serverTimeMs) => {
        this.serverTimeOffsetMs = serverTimeMs - Date.now();
      });

      gameSocket.onDisconnect((reason) => {
        if (this.view !== 'login' && !this.kickedMessage) {
          this.disconnectedReason = reason;
          this.showToast(`网络连接断开：${reason}`);
        }
      });

      gameSocket.onPush((msgId, body) => {
        if (msgId === MsgId.PLAYER_INFO_PUSH) {
          const push = C.PlayerInfoPush.decode(body);
          if (push.brief) this.applyBrief(push.brief);
          if (push.serverTimeMs) this.serverTimeOffsetMs = Number(push.serverTimeMs) - Date.now();
          return;
        }
        if (msgId === MsgId.PLAYER_CURRENCY_PUSH) {
          const push = C.PlayerCurrencyPush.decode(body);
          if (this.brief) {
            this.brief.coins = Number(push.coins || 0);
            this.brief.beans = Number(push.beans || 0);
            this.brief.speakers = Number(push.speakers || 0);
          }
          const cDelta = Number(push.coinsDelta || 0);
          const bDelta = Number(push.beansDelta || 0);
          if (bDelta !== 0) {
            this.showToast(`${push.reason || '资产变动'}（大洋 ${bDelta > 0 ? '+' : ''}${bDelta}）`);
          } else if (cDelta !== 0 && this.view !== 'table') {
            this.showToast(`${push.reason || '铜钱变动'}（铜钱 ${cDelta > 0 ? '+' : ''}${cDelta}）`);
          }
          return;
        }
        if (msgId === MsgId.DAILY_RELIEF_PUSH) {
          const push = C.DailyReliefPush.decode(body);
          if (this.brief) {
            this.brief.coins = Number(push.newCoins || this.brief.coins);
          }
          this.dailyRelief = {
            todayCount: Number(push.todayCount || 1),
            maxCount: Number(push.maxCount || 2),
            grantCoins: Number(push.grantCoins || 2000),
            newCoins: Number(push.newCoins || 0),
          };
          audioManager.playSfx('dropCoin.mp3');
          return;
        }
        if (msgId === MsgId.CLOCK_SYNC_PUSH) {
          const push = C.ClockSyncPush.decode(body);
          if (push.serverTimeMs) this.serverTimeOffsetMs = Number(push.serverTimeMs) - Date.now();
          return;
        }
        if (msgId === MsgId.ACCOUNT_KICKED_PUSH) {
          const push = C.AccountKickedPush.decode(body);
          this.kickedMessage = push.message || '账号已被断开连接，请重新登录';
          gameSocket.disconnect('kicked');
          this.view = 'login';
          useHallStore().resetHallState();
          useRoomStore().resetRoomState();
          return;
        }

        // 大厅与全服喇叭推送
        if (
          msgId === MsgId.AREA_HALL_LIST_PUSH ||
          msgId === MsgId.CUSTOM_ROOM_LIST_PUSH ||
          msgId === MsgId.MATCH_ROOM_ASSIGNED_PUSH ||
          msgId === MsgId.WORLD_SPEAKER_PUSH
        ) {
          useHallStore().handlePush(msgId, body);
          return;
        }

        // 牌桌与房内聊天推送
        useRoomStore().handlePush(msgId, body);
      });
    },

    applyBrief(raw: simplegoactor.client.IPlayerBrief): void {
      this.brief = {
        playerId: Number(raw.playerId || 0),
        loginType: Number(raw.loginType || 1),
        loginName: raw.loginName || this.loginName,
        nickname: raw.nickname || '',
        sex: Number(raw.sex || 1),
        headImgUrl: raw.headImgUrl || '',
        coins: Number(raw.coins || 0),
        beans: Number(raw.beans || 0),
        speakers: Number(raw.speakers || 0),
        clientIp: raw.clientIp || '',
      };
    },

    async loginWithDebug(rawAccount: string): Promise<void> {
      const account = rawAccount.trim();
      if (!account) throw new Error('请输入登录账号');
      await this.executeLogin(1, { loginType: 1, loginName: account });
      localStorage.setItem(STORAGE_LAST_ACCOUNT, account);
      this.lastAccount = account;
    },

    async loginWithWx(wxCode: string): Promise<void> {
      const code = wxCode.trim();
      if (!code) throw new Error('请输入微信授权码');
      await this.executeLogin(2, { loginType: 2, wxCode: code });
    },

    async executeLogin(
      loginType: 1 | 2,
      payload: { loginType: 1 | 2; loginName?: string; wxCode?: string },
    ): Promise<void> {
      this.loading = true;
      this.kickedMessage = '';
      this.disconnectedReason = '';
      try {
        this.bindSocketListeners();
        const portalRes = await portalLogin(payload);
        this.loginType = loginType;
        this.loginName = portalRes.loginName;
        this.token = portalRes.token;
        this.gameWsUrl = portalRes.gameWsUrl;
        this.gameNodeId = portalRes.gameNodeId;

        await gameSocket.connectUrl(portalRes.gameWsUrl);

        const reqBytes = C.PlayerLoginReq.encode(
          C.PlayerLoginReq.create({
            loginType: loginType === 2 ? C.LoginType.LOGIN_TYPE_WX : C.LoginType.LOGIN_TYPE_DEBUG,
            loginName: portalRes.loginName,
            token: portalRes.token,
          }),
        ).finish();
        const respBytes = await gameSocket.request(MsgId.PLAYER_LOGIN_REQ, MsgId.PLAYER_LOGIN_RESP, reqBytes);
        const resp = C.PlayerLoginResp.decode(respBytes);
        if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
          throw new Error(getErrorText(resp.code));
        }
        if (resp.serverTimeMs) {
          this.serverTimeOffsetMs = Number(resp.serverTimeMs) - Date.now();
        }
        if (resp.needCreateRole) {
          this.brief = null;
          this.activeRoomId = '';
          this.view = 'createRole';
          return;
        }
        if (resp.brief) this.applyBrief(resp.brief);
        this.activeRoomId = resp.activeRoomId || '';
        await this.loadBulletins();

        if (this.activeRoomId) {
          const roomStore = useRoomStore();
          try {
            await roomStore.reconnectRoom(this.activeRoomId);
            return;
          } catch (err) {
            this.showToast((err as Error).message || '原房间已结束，已返回大厅');
            this.activeRoomId = '';
          }
        }
        await useHallStore().loadAreaHalls();
        this.view = 'lobby';
        audioManager.playBgm('bgMain');
      } finally {
        this.loading = false;
      }
    },

    async createRole(nickname: string, sex: number): Promise<void> {
      const cleanName = nickname.trim();
      if (!cleanName) throw new Error('请输入角色昵称');
      this.loading = true;
      try {
        const reqBytes = C.CreateRoleReq.encode(C.CreateRoleReq.create({ nickname: cleanName, sex })).finish();
        const respBytes = await gameSocket.request(MsgId.CREATE_ROLE_REQ, MsgId.CREATE_ROLE_RESP, reqBytes);
        const resp = C.CreateRoleResp.decode(respBytes);
        if (resp.code !== C.ErrorCode.ERROR_CODE_OK) {
          throw new Error(getErrorText(resp.code));
        }
        if (resp.brief) this.applyBrief(resp.brief);
        this.activeRoomId = '';
        await this.loadBulletins();
        await useHallStore().loadAreaHalls();
        this.view = 'lobby';
        audioManager.playBgm('bgMain');
        this.showToast(`欢迎 ${this.brief?.nickname || cleanName}！获赠 ${this.brief?.coins ?? 10000} 铜钱与 ${this.brief?.speakers ?? 3} 个喇叭`);
      } finally {
        this.loading = false;
      }
    },

    async refreshPlayerStatus(): Promise<void> {
      if (!gameSocket.isConnected()) return;
      const reqBytes = C.GetPlayerStatusReq.encode(C.GetPlayerStatusReq.create({})).finish();
      const respBytes = await gameSocket.request(MsgId.GET_PLAYER_STATUS_REQ, MsgId.GET_PLAYER_STATUS_RESP, reqBytes);
      const resp = C.GetPlayerStatusResp.decode(respBytes);
      if (resp.code === C.ErrorCode.ERROR_CODE_OK && this.brief) {
        this.brief.coins = Number(resp.coins || 0);
        this.brief.beans = Number(resp.beans || 0);
        this.brief.speakers = Number(resp.speakers || 0);
        this.activeAreaId = Number(resp.activeAreaId || 0);
        this.activeRoomId = resp.activeRoomId || '';
      }
    },

    async reconnectAfterDrop(): Promise<void> {
      if (this.loginType === 1 && this.loginName) {
        await this.loginWithDebug(this.loginName);
        this.showToast('重连成功');
      } else {
        this.logout();
      }
    },

    logout(): void {
      gameSocket.disconnect('logout');
      audioManager.stopBgm();
      useHallStore().resetHallState();
      useRoomStore().resetRoomState();
      this.brief = null;
      this.activeAreaId = 0;
      this.activeRoomId = '';
      this.token = '';
      this.disconnectedReason = '';
      this.view = 'login';
    },
  },
});
