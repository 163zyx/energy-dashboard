<template>
  <div class="power-report">
    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-label">日累计用电量</div>
        <div class="stat-value">801.6 <span class="stat-unit">kWh</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">平均功率</div>
        <div class="stat-value">33.4 <span class="stat-unit">kW</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">峰值功率</div>
        <div class="stat-value highlight">45.3 <span class="stat-unit">kW</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">功率因数</div>
        <div class="stat-value">0.95</div>
      </div>
    </div>

    <div class="charts-grid">
      <div class="card chart-card">
        <h3>24小时功率趋势</h3>
        <PowerTrendChart />
      </div>
      <div class="card chart-card">
        <h3>三相电流均衡性</h3>
        <PhaseRadarChart />
      </div>
    </div>

    <div class="card table-card">
      <h3>日报表记录</h3>
      <DataTable :columns="columns" :data="tableData">
        <template #cell-alarm="{ value }">
          <span :class="['alarm-badge', value ? 'alarm-on' : 'alarm-off']">
            {{ value ? '⚠️ 告警' : '✓ 正常' }}
          </span>
        </template>
      </DataTable>
    </div>
  </div>
</template>

<script setup>
import PowerTrendChart from '../components/charts/power/PowerTrendChart.vue'
import PhaseRadarChart from '../components/charts/power/PhaseRadarChart.vue'
import DataTable from '../components/common/DataTable.vue'
import { getDailyReportData } from '../mock/data'

const tableData = getDailyReportData()

const columns = [
  { key: 'date', title: '日期', width: '120px' },
  { key: 'avgVoltage', title: '平均电压 (V)', width: '130px' },
  { key: 'avgCurrent', title: '平均电流 (A)', width: '130px' },
  { key: 'totalPower', title: '总有功功率 (kW)', width: '150px' },
  { key: 'totalEnergy', title: '累计用电量 (kWh)', width: '150px' },
  { key: 'peakTime', title: '峰值时间', width: '100px' },
  { key: 'alarm', title: '告警状态', width: '100px' }
]
</script>

<style scoped>
.power-report {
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

.stat-value.highlight {
  color: #f87171;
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

.alarm-badge {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 500;
}

.alarm-on {
  background: #fef2f2;
  color: #ef4444;
}

.alarm-off {
  background: #f0fdf4;
  color: #10b981;
}
</style>
