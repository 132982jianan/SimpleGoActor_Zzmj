<template>
  <el-tabs v-model="activeTab" type="border-card">
    <el-tab-pane label="7 档场次与在线房间监控" name="rooms">
      <div class="area-grid" v-if="areas.length > 0">
        <el-card v-for="a in areas" :key="a.areaId" shadow="hover" class="area-card">
          <div class="area-title">{{ a.name }} (#{{ a.areaId }})</div>
          <div class="area-meta">底分: {{ a.baseMoney || '自定义' }} | 在线: <b>{{ a.onlineCount }}</b>/{{ a.capacity }}</div>
        </el-card>
      </div>

      <div class="toolbar">
        <el-input v-model="roomFilter" placeholder="按 6 位房间号过滤" clearable style="width: 220px" @keyup.enter="loadRooms" />
        <el-button type="primary" :loading="loadingRooms" @click="loadRooms">刷新列表</el-button>
      </div>
      <el-table :data="rooms" v-loading="loadingRooms" stripe border>
        <el-table-column prop="roomId" label="房间号" width="105" />
        <el-table-column label="场次" width="110">
          <template #default="{ row }">
            <el-tag :type="row.areaId === 7 ? 'warning' : 'success'" size="small">
              {{ areaName(row.areaId) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="baseMoney" label="底分" width="100" />
        <el-table-column label="人数" width="80">
          <template #default="{ row }">{{ row.playerCount }}/4</template>
        </el-table-column>
        <el-table-column label="状态" width="90">
          <template #default="{ row }">
            <el-tag :type="row.playing ? 'danger' : 'info'" size="small">{{ row.playing ? '对局中' : '等待中' }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="承载节点" width="100">
          <template #default="{ row }">room{{ row.roomNodeId }}</template>
        </el-table-column>
        <el-table-column prop="ownerId" label="房主ID" width="100" />
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="openDetail(row.roomId)">查看牌桌</el-button>
            <el-button type="danger" link @click="confirmDissolve(row.roomId)">强制解散</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-tab-pane>

    <el-tab-pane label="历史小局战绩查询" name="records">
      <div class="toolbar">
        <el-input v-model="recRoomId" placeholder="房间号" clearable style="width: 160px" />
        <el-input v-model="recPlayerId" placeholder="玩家ID" clearable style="width: 160px" />
        <el-button type="primary" :loading="loadingRecords" @click="loadRecords">查询战绩</el-button>
      </div>
      <el-table :data="records" v-loading="loadingRecords" stripe border>
        <el-table-column prop="RoomID" label="房号" width="95" />
        <el-table-column prop="GameIndex" label="局次" width="75" />
        <el-table-column prop="BaseMoney" label="底分" width="95" />
        <el-table-column label="结果" width="95">
          <template #default="{ row }">
            <el-tag :type="row.IsHuangZhuang ? 'info' : 'success'" size="small">
              {{ row.IsHuangZhuang ? '荒庄流局' : '自摸胡牌' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="四家税后金币变动" min-width="280">
          <template #default="{ row }">
            <span v-for="(s, idx) in (row.Result || [])" :key="idx" style="margin-right: 12px">
              {{ s.Nickname }}: <b>{{ s.FinalDelta >= 0 ? '+' + s.FinalDelta : s.FinalDelta }}</b>
              <small v-if="s.TaxCoins > 0">(税{{ s.TaxCoins }})</small>
            </span>
          </template>
        </el-table-column>
        <el-table-column label="动作步数" width="95">
          <template #default="{ row }">{{ Math.floor((row.ActionRecords?.length || 0) / 3) }} 步</template>
        </el-table-column>
      </el-table>
    </el-tab-pane>
  </el-tabs>

  <el-dialog v-model="detailVisible" :title="`牌桌实时详情 - 房间 ${detail?.roomId}`" width="680px">
    <el-descriptions v-if="detail" :column="3" border size="small" style="margin-bottom: 14px">
      <el-descriptions-item label="承载节点">room{{ detail.roomNodeId }}</el-descriptions-item>
      <el-descriptions-item label="场次/底分">{{ areaName(detail.areaId) }} / {{ detail.baseMoney }}</el-descriptions-item>
      <el-descriptions-item label="剩余牌墙">常规 {{ detail.remainNormal }} / 杠补 {{ detail.remainGang }}</el-descriptions-item>
      <el-descriptions-item label="已开局数">{{ detail.numOfGames }}</el-descriptions-item>
      <el-descriptions-item label="明牌ID">{{ detail.fanTile >= 0 ? detail.fanTile : '-' }}</el-descriptions-item>
      <el-descriptions-item label="混牌ID">{{ detail.hunTile >= 0 ? detail.hunTile : '-' }}</el-descriptions-item>
    </el-descriptions>
    <el-table v-if="detail" :data="detail.seats" border size="small">
      <el-table-column prop="seatIndex" label="座位" width="65" />
      <el-table-column prop="playerId" label="玩家ID" width="100" />
      <el-table-column prop="nickname" label="昵称" />
      <el-table-column prop="coins" label="当前金币" width="110" />
      <el-table-column label="状态" width="140">
        <template #default="{ row }">
          <el-tag v-if="row.playerId > 0" :type="row.online ? 'success' : 'danger'" size="small">
            {{ row.online ? '在线' : '离线' }}
          </el-tag>
          <el-tag v-if="row.trustee" type="warning" size="small" style="margin-left: 4px">托管中</el-tag>
          <span v-if="row.playerId <= 0">空位</span>
        </template>
      </el-table-column>
    </el-table>
  </el-dialog>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { roomOpsApi, type ActiveRoomItem, type AreaHallStatusItem, type RoomDetailSnapshot } from '@/api/modules'

const activeTab = ref('rooms')
const areas = ref<AreaHallStatusItem[]>([])
const roomFilter = ref('')
const loadingRooms = ref(false)
const rooms = ref<ActiveRoomItem[]>([])
const detailVisible = ref(false)
const detail = ref<RoomDetailSnapshot | null>(null)

const recRoomId = ref('')
const recPlayerId = ref('')
const loadingRecords = ref(false)
const records = ref<any[]>([])

function areaName(areaId: number): string {
  const found = areas.value.find((a) => a.areaId === areaId)
  if (found) return found.name
  return areaId === 7 ? '自定场' : `场次#${areaId}`
}

async function loadRooms() {
  loadingRooms.value = true
  try {
    const [areaRes, roomRes] = await Promise.all([
      roomOpsApi.listAreas().catch(() => [] as AreaHallStatusItem[]),
      roomOpsApi.listRooms({ page: 1, pageSize: 50, roomId: roomFilter.value.trim() || undefined })
    ])
    areas.value = areaRes || []
    rooms.value = roomRes.items || []
  } catch (err) {
    ElMessage.error((err as Error).message)
  } finally {
    loadingRooms.value = false
  }
}

async function openDetail(roomId: string) {
  try {
    detail.value = await roomOpsApi.getRoomDetail(roomId)
    detailVisible.value = true
  } catch (err) {
    ElMessage.error((err as Error).message)
  }
}

async function confirmDissolve(roomId: string) {
  try {
    const { value } = await ElMessageBox.prompt(`确认强制解散房间 ${roomId}？请输入原因：`, '管理员强解房间', {
      inputValue: '运维后台人工干预强解'
    })
    await roomOpsApi.forceDissolve(roomId, value || '管理员强制解散')
    ElMessage.success(`房间 ${roomId} 已强制解散`)
    await loadRooms()
  } catch (err) {
    if (err !== 'cancel' && err !== 'close') {
      ElMessage.error((err as Error).message || '强解房间失败')
    }
  }
}

async function loadRecords() {
  loadingRecords.value = true
  try {
    records.value = await roomOpsApi.listRecords({
      roomId: recRoomId.value.trim() || undefined,
      playerId: recPlayerId.value.trim() || undefined
    })
  } catch (err) {
    ElMessage.error((err as Error).message)
  } finally {
    loadingRecords.value = false
  }
}

onMounted(() => {
  loadRooms()
  loadRecords()
})
</script>

<style scoped>
.toolbar { display: flex; gap: 8px; margin-bottom: 12px; }
.area-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 10px; margin-bottom: 14px; }
.area-card :deep(.el-card__body) { padding: 10px 12px; }
.area-title { font-weight: 600; font-size: 14px; margin-bottom: 4px; }
.area-meta { font-size: 12px; color: #666; }
</style>
