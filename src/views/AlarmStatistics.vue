<template>
  <div class="alarm-statistics">
    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-label">本月告警总数</div>
        <div class="stat-value">84 <span class="stat-unit">次</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">处理中</div>
        <div class="stat-value warning">3 <span class="stat-unit">次</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">未处理</div>
        <div class="stat-value danger">2 <span class="stat-unit">次</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">解决率</div>
        <div class="stat-value success">94.0%</div>
      </div>
    </div>

    <div class="charts-grid">
      <div class="card chart-card">
        <h3>告警类型帕累托分布</h3>
        <AlarmParetoChart @typeClick="onTypeClick" />
      </div>
      <div class="card chart-card">
        <h3>告警时间分布热力图</h3>
        <AlarmHeatmapChart />
      </div>
    </div>

    <div class="card table-card">
      <h3>告警事件明细</h3>
      <DataTable :columns="columns" :data="tableData">
        <template #cell-status="{ value }">
          <span :class="['status-badge', value]">
            {{ statusMap[value] || value }}
          </span>
        </template>
      </DataTable>
    </div>
  </div>
</template>

<script setup>
import AlarmParetoChart from '../components/charts/alarm/AlarmParetoChart.vue'
import AlarmHeatmapChart from '../components/charts/alarm/AlarmHeatmapChart.vue'
import DataTable from '../components/common/DataTable.vue'
import { getAlarmEventData } from '../mock/data'

const tableData = getAlarmEventData()

const statusMap = {
  '处理中': '🔄 处理中',
  '未处理': '❌ 未处理',
  '已解决': '✅ 已解决'
}

const columns = [
  { key: 'time', title: '发生时间', width: '160px' },
  { key: 'meter', title: '电表编号', width: '100px' },
  { key: 'type', title: '告警类型', width: '100px' },
  { key: 'value', title: '告警值', width: '110px' },
  { key: 'status', title: '处理状态', width: '100px' },
  { key: 'note', title: '处理备注', width: '150px' }
]

function onTypeClick(type) {
  console.log('Selected alarm type:', type)
}
</script>

<style scoped>
.alarm-statistics {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.stat-card {
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  border-radius: 12px;
  padding: 20px 24px;
  color: #fff;
}

.stat-label {
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
}

.stat-value.warning {
  color: #fbbf24;
}

.stat-value.danger {
  color: #ef4444;
}

.stat-value.success {
  color: #10b981;
}

.stat-unit {
  font-size: 14px;
  font-weight: 400;
  color: #94a3b8;
}

.charts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.chart-card h3,
.table-card h3 {
  margin: 0 0 16px 0;
  font-size: 15px;
  font-weight: 600;
  color: #1e293b;
}

.card {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
}

.status-badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.处理中 {
  background: #fef3c7;
  color: #d97706;
}

.status-badge.未处理 {
  background: #fef2f2;
  color: #ef4444;
}

.status-badge.已解决 {
  background: #f0fdf4;
  color: #10b981;
}
</style>
