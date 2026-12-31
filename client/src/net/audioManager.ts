const STORAGE_BGM_VOL = 'zzmj_bgm_vol';
const STORAGE_SFX_VOL = 'zzmj_sfx_vol';
const STORAGE_MUTED = 'zzmj_muted';

const HONOR_AUDIO_NAMES = [
  'dongfeng', // 27 东
  'xifeng',   // 28 西
  'nanfeng',  // 29 南
  'beifeng',  // 30 北
  'zhong',    // 31 中
  'fa',       // 32 发
  'bai',      // 33 白
];

class AudioManager {
  private bgmAudio: HTMLAudioElement | null = null;
  private currentBgm = '';
  public bgmVolume = Number(localStorage.getItem(STORAGE_BGM_VOL) ?? '0.35');
  public sfxVolume = Number(localStorage.getItem(STORAGE_SFX_VOL) ?? '0.8');
  public muted = localStorage.getItem(STORAGE_MUTED) === 'true';

  public setBgmVolume(vol: number): void {
    this.bgmVolume = Math.max(0, Math.min(1, vol));
    localStorage.setItem(STORAGE_BGM_VOL, String(this.bgmVolume));
    if (this.bgmAudio) {
      this.bgmAudio.volume = this.muted ? 0 : this.bgmVolume;
    }
  }

  public setSfxVolume(vol: number): void {
    this.sfxVolume = Math.max(0, Math.min(1, vol));
    localStorage.setItem(STORAGE_SFX_VOL, String(this.sfxVolume));
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    localStorage.setItem(STORAGE_MUTED, String(muted));
    if (this.bgmAudio) {
      this.bgmAudio.volume = this.muted ? 0 : this.bgmVolume;
    }
  }

  public playBgm(name: 'bgMain' | 'bgFight'): void {
    const src = `/assets/sounds/${name}.mp3`;
    if (this.currentBgm === src && this.bgmAudio && !this.bgmAudio.paused) {
      return;
    }
    this.stopBgm();
    this.currentBgm = src;
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = this.muted ? 0 : this.bgmVolume;
    this.bgmAudio = audio;
    audio.play().catch(() => {});
  }

  public stopBgm(): void {
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.bgmAudio.currentTime = 0;
      this.bgmAudio = null;
    }
    this.currentBgm = '';
  }

  public playSfx(path: string): void {
    if (this.muted || this.sfxVolume <= 0) return;
    const audio = new Audio(`/assets/sounds/${path}`);
    audio.volume = this.sfxVolume;
    audio.play().catch(() => {});
  }

  public playClick(): void {
    this.playSfx('btnClick.mp3');
  }

  /**
   * 播放郑州麻将男女声全 34 牌报牌语音（迁移自旧版 Client/Resources/audio）
   */
  public playTileVoice(tileId: number, sex = 2): void {
    const prefix = sex === 1 ? '' : 'g_';
    let base = '1tong';
    if (tileId >= 0 && tileId <= 8) {
      base = `${tileId + 1}tong`;
    } else if (tileId >= 9 && tileId <= 17) {
      base = `${tileId - 8}tiao`;
    } else if (tileId >= 18 && tileId <= 26) {
      base = `${tileId - 17}wan`;
    } else if (tileId >= 27 && tileId <= 33) {
      base = HONOR_AUDIO_NAMES[tileId - 27];
    }
    this.playSfx(`zzmj/${prefix}${base}.mp3`);
  }

  public playActionVoice(action: 'peng' | 'gang' | 'angang' | 'hu' | 'zimo', sex = 2): void {
    const isFemale = sex !== 1;
    if (action === 'peng') {
      this.playSfx(isFemale ? 'zzmj/g_peng.mp3' : 'zzmj/peng.mp3');
    } else if (action === 'angang') {
      this.playSfx(isFemale ? 'zzmj/g_angang.mp3' : 'zzmj/angang.mp3');
    } else if (action === 'gang') {
      this.playSfx(isFemale ? 'zzmj/g_gang.mp3' : 'zzmj/gang.mp3');
    } else {
      this.playSfx(isFemale ? 'zzmj/g_hu.mp3' : 'zzmj/hu.mp3');
    }
  }

  public playQuickChat(soundFile: string): void {
    if (!soundFile) return;
    this.playSfx(soundFile);
  }
}

export const audioManager = new AudioManager();
