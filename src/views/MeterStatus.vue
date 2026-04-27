<template>
  <div class="meter-status">
    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-label">通信在线率</div>
        <div class="stat-value success">97.8%</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">电表总数</div>
        <div class="stat-value">48 <span class="stat-unit">台</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">在线</div>
        <div class="stat-value success">47 <span class="stat-unit">台</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">离线</div>
        <div class="stat-value danger">1 <span class="stat-unit">台</span></div>
      </div>
    </div>

    <div class="card chart-card">
      <h3>电表健康度散点图 (缺失次数 vs 告警频率)</h3>
      <BaseChart :option="scatterOption" height="380px" />
    </div>

    <div class="card table-card">
      <h3>电表设备明细</h3>
      <DataTable :columns="columns" :data="tableData">
        <template #cell-score="{ value }">
          <span :class="['score-tag', scoreClass(value)]">{{ value }}</span>
        </template>
      </DataTable>
    </div>
  </div>
</template>

<script setup>
import BaseChart from '../components/common/BaseChart.vue'
import DataTable from '../components/common/DataTable.vue'
import { getMeterListData, getHealthScatterData } from '../mock/data'
import { BASE_OPTION, CHART_COLORS, formatNumber } from '../utils/chart'

const tableData = getMeterListData()
const scatterData = getHealthScatterData()

const scatterOption = {
  ...BASE_OPTION,
  tooltip: {
    ...BASE_OPTION.tooltip,
    trigger: 'item',
    formatter(params) {
      const d = scatterData[params.dataIndex]
      return `<div style="font-weight:600;margin-bottom:4px">${d.name}</div>
        <div>缺失次数: <strong>${d.missing} 次</strong></div>
        <div>告警频率: <strong>${d.alarmFreq} 次</strong></div>
        <div>健康评分: <strong>${d.score} 分</strong></div>
        <div>通信率: <strong>${d.commRate}%</strong></div>`
    }
  },
  xAxis: {
    type: 'value',
    name: '数据缺失次数',
    nameTextStyle: { fontSize: 11, color: '#64748b' },
    axisLabel: { fontSize: 11 },
    splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } },
    axisLine: { lineStyle: { color: '#e2e8f0' } }
  },
  yAxis: {
    type: 'value',
    name: '告警频率 (次/月)',
    nameTextStyle: { fontSize: 11, color: '#64748b' },
    axisLabel: { fontSize: 11 },
    splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } },
    axisLine: { lineStyle: { color: '#e2e8f0' } }
  },
  series: [{
    type: 'scatter',
    symbolSize: (val, params) => Math.sqrt(params.data[2]) * 4 + 8,
    data: scatterData.map(d => [d.missing, d.alarmFreq, d.score]),
    itemStyle: {
      color: (params) => {
        const score = params.data[2]
        if (score >= 90) return CHART_COLORS.success
        if (score >= 70) return CHART_COLORS.warning
        return CHART_COLORS.danger
      },
      opacity: 0.85
    },
    emphasis: {
      itemStyle: { shadowBlur: 8, shadowColor: 'rgba(0,0,0,0.2)' }
    },
    label: {
      show: true,
      formatter: (params) => scatterData[params.dataIndex].name,
      position: 'top',
      fontSize: 10,
      color: '#64748b'
    }
  }]
}

const columns = [
  { key: 'id', title: '电表编号', width: '100px' },
  { key: 'commRate', title: '通信率 (%)', width: '110px' },
  { key: 'missing', title: '数据缺失 (次/月)', width: '130px' },
  { key: 'faults', title: '故障次数', width: '100px' },
  { key: 'score', title: '健康评分', width: '100px' },
  { key: 'lastCalibration', title: '最后校准', width: '120px' }
]

function scoreClass(score) {
  if (score >= 90) return 'good'
  if (score >= 70) return 'warn'
  return 'bad'
}
</script>

<style scoped>
.meter-status {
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

.stat-value.success {
  color: #10b981;
}

.stat-value.danger {
  color: #ef4444;
}

.stat-unit {
  font-size: 14px;
  font-weight: 400;
  color: #94a3b8;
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

.score-tag {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.score-tag.good {
  background: #f0fdf4;
  color: #10b981;
}

.score-tag.warn {
  background: #fef3c7;
  color: #d97706;
}

.score-tag.bad {
  background: #fef2f2;
  color: #ef4444;
}
</style>
