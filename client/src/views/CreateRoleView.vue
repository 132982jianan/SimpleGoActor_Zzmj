<template>
  <div class="create-role-view">
    <div class="role-backdrop" />

    <div class="role-card">
      <h2>创建您的郑州麻将角色</h2>
      <p class="role-sub">账号：<strong>{{ authStore.loginName }}</strong>（首次登录赠送 10,000 铜钱、10 大洋、3 喇叭）</p>

      <div class="form-item">
        <label>角色昵称</label>
        <div class="nick-row">
          <input
            v-model="nickname"
            class="nick-input"
            type="text"
            maxlength="16"
            placeholder="请输入 1~16 位昵称"
            @keyup.enter="onCreateRole"
          />
          <button class="dice-btn" title="随机昵称" @click="rollNickname">🎲 随机</button>
        </div>
      </div>

      <div class="form-item">
        <label>角色性别（影响牌桌语音）</label>
        <div class="sex-row">
          <button class="sex-btn" :class="{ active: sex === 1 }" @click="sex = 1">👨 男</button>
          <button class="sex-btn" :class="{ active: sex === 2 }" @click="sex = 2">👩 女</button>
        </div>
      </div>

      <div class="role-actions">
        <button class="btn-secondary" @click="authStore.logout()">返回登录</button>
        <button class="btn-gold btn-enter" :disabled="authStore.loading" @click="onCreateRole">
          {{ authStore.loading ? '创建中...' : '进入麻将大厅' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { generateRandomNickname } from '../config/lubanLoader';
import { audioManager } from '../net/audioManager';
import { useAuthStore } from '../stores/authStore';

const authStore = useAuthStore();
const nickname = ref(generateRandomNickname());
const sex = ref<1 | 2>(1);

function rollNickname() {
  audioManager.playClick();
  nickname.value = generateRandomNickname();
}

async function onCreateRole() {
  audioManager.playClick();
  try {
    await authStore.createRole(nickname.value, sex.value);
  } catch (err) {
    authStore.showToast((err as Error).message);
  }
}
</script>

<style scoped>
.create-role-view {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.role-backdrop {
  position: absolute;
  inset: 0;
  background: url('/assets/textures/zzmj/login_bg.jpg') center / cover no-repeat;
  filter: brightness(0.62);
}

.role-card {
  position: relative;
  z-index: 2;
  width: 460px;
  background: rgba(10, 32, 26, 0.92);
  border: 2px solid #fbbf24;
  border-radius: 16px;
  padding: 28px 30px;
  box-shadow: 0 20px 44px rgba(0, 0, 0, 0.55);
}

.role-card h2 {
  margin: 0 0 6px;
  color: #fde047;
  text-align: center;
}

.role-sub {
  margin: 0 0 20px;
  text-align: center;
  font-size: 13px;
  color: #cbd5e1;
}

.form-item {
  margin-bottom: 18px;
}

.form-item label {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #fde68a;
}

.nick-row {
  display: flex;
  gap: 8px;
}

.nick-input {
  flex: 1;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid rgba(251, 191, 36, 0.45);
  background: rgba(15, 23, 42, 0.8);
  color: #fff;
  font-size: 15px;
  outline: none;
}

.dice-btn {
  padding: 0 14px;
  border-radius: 10px;
  border: 1px solid #fbbf24;
  background: rgba(245, 158, 11, 0.25);
  color: #fef3c7;
  font-weight: 700;
  cursor: pointer;
}

.sex-row {
  display: flex;
  gap: 12px;
}

.sex-btn {
  flex: 1;
  height: 42px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(255, 255, 255, 0.06);
  color: #e2e8f0;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

.sex-btn.active {
  border-color: #fbbf24;
  background: rgba(245, 158, 11, 0.3);
  color: #fef08a;
}

.role-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 22px;
}

.btn-enter {
  padding: 10px 26px !important;
}
</style>
