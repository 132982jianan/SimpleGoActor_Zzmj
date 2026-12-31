<template>
  <el-tabs v-model="activeTab" type="border-card">
    <el-tab-pane label="玩家查档与资产调整" name="players">
      <div class="toolbar">
        <el-input v-model="keyword" placeholder="玩家ID / 账号名 / 昵称（留空查最近50人）" clearable style="width: 300px" @keyup.enter="loadPlayers" />
        <el-button type="primary" :loading="loading" @click="loadPlayers">查询</el-button>
      </div>

      <el-table :data="players" v-loading="loading" stripe border>
        <el-table-column prop="playerId" label="玩家ID" width="100" />
        <el-table-column prop="nickname" label="昵称" min-width="120" />
        <el-table-column label="登录方式" width="105">
          <template #default="{ row }">
            <el-tag :type="row.loginType === 2 ? 'success' : 'info'" size="small">
              {{ row.loginType === 2 ? '微信(Wx)' : '账号(Debug)' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="coins" label="金币(铜钱)" width="115" />
        <el-table-column prop="beans" label="大洋(欢乐币)" width="115" />
        <el-table-column prop="speakers" label="世界喇叭" width="90" />
        <el-table-column prop="dailyReliefCount" label="今日救济" width="90" />
        <el-table-column prop="currentRoomId" label="当前房号" width="100">
          <template #default="{ row }">{{ row.currentRoomId || '-' }}</template>
        </el-table-column>
        <el-table-column label="在线状态" width="120">
          <template #default="{ row }">
            <el-tag :type="row.online ? 'success' : 'info'" size="small">
              {{ row.online ? `在线(game${row.gameNodeId})` : '离线' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="130" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="openCurrencyDialog(row)">资产调整</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-tab-pane>

    <el-tab-pane label="金币与 4% 抽水流水" name="logs">
      <div class="toolbar">
        <el-input v-model="logPlayerId" placeholder="按玩家ID筛选" clearable style="width: 180px" @keyup.enter="loadLogs" />
        <el-select v-model="logType" clearable placeholder="全部变动类型" style="width: 160px">
          <el-option :value="1" label="每日破产救济金" />
          <el-option :value="2" label="本地商城购买" />
          <el-option :value="3" label="牌局赢钱" />
          <el-option :value="4" label="牌局输钱" />
          <el-option :value="5" label="运维后台调整" />
          <el-option :value="6" label="全服喇叭消耗" />
        </el-select>
        <el-button type="primary" :loading="loadingLogs" @click="loadLogs">查询流水</el-button>
      </div>

      <el-table :data="moneyLogs" v-loading="loadingLogs" stripe border>
        <el-table-column prop="LogID" label="流水ID" width="100" />
        <el-table-column prop="PlayerID" label="玩家ID" width="100" />
        <el-table-column prop="Nickname" label="昵称" width="120" />
        <el-table-column label="类型" width="120">
          <template #default="{ row }">{{ formatChangeType(row.ChangeType) }}</template>
        </el-table-column>
        <el-table-column prop="RoomID" label="房号" width="90" />
        <el-table-column prop="CoinsDelta" label="金币变动" width="105" />
        <el-table-column prop="TaxCoins" label="4%抽水" width="95" />
        <el-table-column prop="AfterCoins" label="结余金币" width="110" />
        <el-table-column prop="BeansDelta" label="大洋变动" width="95" />
        <el-table-column prop="SpeakersDelta" label="喇叭变动" width="90" />
        <el-table-column prop="Remark" label="备注" min-width="180" show-overflow-tooltip />
      </el-table>
    </el-tab-pane>
  </el-tabs>

  <el-dialog v-model="dialogVisible" :title="`调整玩家资产 - ${selectedPlayer?.nickname} (ID:${selectedPlayer?.playerId})`" width="460px">
    <el-form :model="form" label-width="100px">
      <el-form-item label="金币变动">
        <el-input-number v-model="form.coinsDelta" :step="10000" style="width: 220px" />
      </el-form-item>
      <el-form-item label="大洋变动">
        <el-input-number v-model="form.beansDelta" :step="10" style="width: 220px" />
      </el-form-item>
      <el-form-item label="喇叭变动">
        <el-input-number v-model="form.speakersDelta" :step="5" style="width: 220px" />
      </el-form-item>
      <el-form-item label="操作原因">
        <el-input v-model="form.reason" placeholder="例如：测试充值大洋与金币" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" :loading="submitting" @click="submitCurrency">确认发放</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { playerApi, type MoneyLogItem, type PlayerSummaryItem } from '@/api/modules'

const activeTab = ref('players')
const keyword = ref('')
const loading = ref(false)
const players = ref<PlayerSummaryItem[]>([])
const dialogVisible = ref(false)
const submitting = ref(false)
const selectedPlayer = ref<PlayerSummaryItem | null>(null)
const form = reactive({ coinsDelta: 10000, beansDelta: 10, speakersDelta: 0, reason: '后台发放测试资产' })

const logPlayerId = ref('')
const logType = ref<number | undefined>(undefined)
const loadingLogs = ref(false)
const moneyLogs = ref<MoneyLogItem[]>([])

function formatChangeType(t: number): string {
  const map: Record<number, string> = {
    1: '每日救济金',
    2: '商城购买',
    3: '牌局赢钱',
    4: '牌局输钱',
    5: '后台调整',
    6: '喇叭消耗'
  }
  return map[t] || `类型(${t})`
}

async function loadPlayers() {
  loading.value = true
  try {
    players.value = await playerApi.search({ keyword: keyword.value.trim() || undefined })
  } catch (err) {
    ElMessage.error((err as Error).message)
  } finally {
    loading.value = false
  }
}

async function loadLogs() {
  loadingLogs.value = true
  try {
    moneyLogs.value = await playerApi.listMoneyLogs({
      playerId: logPlayerId.value.trim() || undefined,
      changeType: logType.value
    })
  } catch (err) {
    ElMessage.error((err as Error).message)
  } finally {
    loadingLogs.value = false
  }
}

function openCurrencyDialog(player: PlayerSummaryItem) {
  selectedPlayer.value = player
  form.coinsDelta = 10000
  form.beansDelta = 10
  form.speakersDelta = 0
  form.reason = '后台发放测试资产'
  dialogVisible.value = true
}

async function submitCurrency() {
  if (!selectedPlayer.value) return
  submitting.value = true
  try {
    const res = await playerApi.modifyCurrency({
      playerId: selectedPlayer.value.playerId,
      coinsDelta: form.coinsDelta,
      beansDelta: form.beansDelta,
      speakersDelta: form.speakersDelta,
      reason: form.reason
    })
    ElMessage.success(`操作成功：最新金币 ${res.newCoins}，大洋 ${res.newBeans}，喇叭 ${res.newSpeakers}`)
    dialogVisible.value = false
    await loadPlayers()
    await loadLogs()
  } catch (err) {
    ElMessage.error((err as Error).message)
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  loadPlayers()
  loadLogs()
})
</script>

<style scoped>
.toolbar { display: flex; gap: 8px; margin-bottom: 12px; }
</style>
