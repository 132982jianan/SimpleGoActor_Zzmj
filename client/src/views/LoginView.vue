<template>
  <div class="login-view">
    <div class="login-backdrop" />
    <div class="login-vignette" />

    <div class="login-content">
      <div class="brand-header">
        <img src="/assets/textures/zzmj/er_qi.png" alt="郑州麻将·二七塔" class="erqi-emblem" />
        <p class="brand-sub">原汁原味中原带混儿麻将 · 136 张风箭牌 · 仅自摸 · 4 混必胡</p>
      </div>

      <div class="login-card">
        <div v-if="authStore.kickedMessage" class="alert-box">
          {{ authStore.kickedMessage }}
        </div>

        <div class="input-group">
          <label class="field-label">账号登录</label>
          <input
            v-model="accountInput"
            class="account-input"
            type="text"
            maxlength="32"
            placeholder="请输入账号名（如 alice、jn1）"
            @keyup.enter="onDebugLogin"
          />
        </div>

        <label class="agree-row">
          <input v-model="agreed" type="checkbox" />
          <span>我已阅读并同意《郑州麻将用户协议与文明对局规范》</span>
        </label>

        <button class="btn-login-account" :disabled="authStore.loading" @click="onDebugLogin">
          {{ authStore.loading ? '正在登录...' : '账号登录' }}
        </button>

        <p class="login-note">
          输入任意账号名即可登录（首次登录自动引导创建角色并赠送 10,000 铜钱、10 大洋与 3 个喇叭）
        </p>
      </div>

      <div v-if="authStore.loginBulletins.length > 0" class="bulletin-box">
        <div class="b-title">📢 {{ authStore.loginBulletins[0].title || '系统公告' }}</div>
        <div class="b-content">{{ authStore.loginBulletins[0].content }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { audioManager } from '../net/audioManager';
import { useAuthStore } from '../stores/authStore';

const authStore = useAuthStore();

const accountInput = ref(authStore.lastAccount || '');
const agreed = ref(true);

async function onDebugLogin() {
  audioManager.playClick();
  if (!agreed.value) {
    authStore.showToast('请先勾选同意用户协议');
    return;
  }
  try {
    await authStore.loginWithDebug(accountInput.value);
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}

onMounted(() => {
  void authStore.loadBulletins();
});
</script>

<style scoped>
.login-view {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.login-backdrop {
  position: absolute;
  inset: 0;
  background: url('/assets/textures/zzmj/login_bg.jpg') center / cover no-repeat;
}

.login-vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, rgba(4, 24, 18, 0.25) 0%, rgba(4, 18, 14, 0.62) 100%);
}

.login-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.brand-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.erqi-emblem {
  height: 156px;
  object-fit: contain;
  filter: drop-shadow(0 6px 16px rgba(0, 0, 0, 0.55));
}

.brand-sub {
  margin: 4px 0 0;
  font-size: 14px;
  font-weight: 600;
  color: #fef3c7;
  letter-spacing: 2px;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.8);
}

.login-card {
  width: 430px;
  background: rgba(8, 28, 22, 0.9);
  border: 2px solid rgba(251, 191, 36, 0.58);
  border-radius: 16px;
  padding: 24px 28px;
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(8px);
}

.alert-box {
  background: rgba(220, 38, 38, 0.25);
  border: 1px solid #f87171;
  color: #fecaca;
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 13px;
  margin-bottom: 14px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}

.field-label {
  font-size: 13px;
  font-weight: 700;
  color: #fde68a;
}

.account-input {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  border-radius: 10px;
  border: 1px solid rgba(251, 191, 36, 0.45);
  background: rgba(15, 23, 42, 0.84);
  color: #fff;
  font-size: 15px;
  outline: none;
}

.account-input:focus {
  border-color: #fbbf24;
  box-shadow: 0 0 0 3px rgba(251, 191, 36, 0.22);
}

.agree-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #cbd5e1;
  margin-bottom: 16px;
  cursor: pointer;
}

.btn-login-account {
  width: 100%;
  height: 48px;
  border-radius: 10px;
  border: 1px solid #fcd34d;
  background: linear-gradient(180deg, #f59e0b, #b45309);
  color: #fff;
  font-size: 17px;
  font-weight: 800;
  letter-spacing: 2px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(180, 83, 9, 0.48);
}

.btn-login-account:hover {
  filter: brightness(1.08);
}

.btn-login-account:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.login-note {
  margin: 12px 0 0;
  font-size: 11px;
  color: #94a3b8;
  text-align: center;
  line-height: 1.45;
}

.bulletin-box {
  width: 430px;
  background: rgba(10, 28, 22, 0.85);
  border: 1px solid rgba(251, 191, 36, 0.4);
  border-radius: 12px;
  padding: 10px 16px;
  font-size: 12px;
}

.b-title {
  color: #fde047;
  font-weight: 700;
  margin-bottom: 4px;
}

.b-content {
  color: #e2e8f0;
  line-height: 1.45;
}
</style>
