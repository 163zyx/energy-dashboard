<template>
  <div class="energy-analysis">
    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-label">本月总用电量</div>
        <div class="stat-value">150,000 <span class="stat-unit">kWh</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">峰段占比</div>
        <div class="stat-value highlight">40.0 <span class="stat-unit">%</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">预计电费</div>
        <div class="stat-value">125,000 <span class="stat-unit">元</span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">环比变化</div>
        <div class="stat-value positive">+5.2%</div>
      </div>
    </div>

    <div class="charts-grid">
      <div class="card chart-card sankey-card">
        <h3>能源流向桑基图</h3>
        <EnergySankeyChart />
      </div>
      <div class="card chart-card">
        <h3>峰谷分段用电量 (30天)</h3>
        <PeakValleyChart />
      </div>
    </div>

    <div class="card table-card">
      <h3>区域能耗明细</h3>
      <DataTable :columns="columns" :data="tableData">
        <template #cell-peakRatio="{ value }">
          <span class="ratio-bar">
            <span class="ratio-fill peak" :style="{ width: value + '%' }"></span>
            <span class="ratio-text">{{ value }}%</span>
          </span>
        </template>
        <template #cell-change="{ value }">
          <span :class="['change-tag', value > 0 ? 'up' : 'down']">
            {{ value > 0 ? '↑' : '↓' }} {{ Math.abs(value) }}%
          </span>
        </template>
      </DataTable>
    </div>
  </div>
</template>

<script setup>
import EnergySankeyChart from '../components/charts/energy/EnergySankeyChart.vue'
import PeakValleyChart from '../components/charts/energy/PeakValleyChart.vue'
import DataTable from '../components/common/DataTable.vue'
import { getEnergyCostData } from '../mock/data'

const tableData = getEnergyCostData()

const columns = [
  { key: 'area', title: '区域', width: '100px' },
  { key: 'totalEnergy', title: '总用电量 (kWh)', width: '130px' },
  { key: 'peakRatio', title: '峰段占比', width: '130px' },
  { key: 'flatRatio', title: '平段占比', width: '100px' },
  { key: 'valleyRatio', title: '谷段占比', width: '100px' },
  { key: 'estCost', title: '预计电费 (元)', width: '130px' },
  { key: 'change', title: '环比变化', width: '100px' }
]
</script>

<style scoped>
.energy-analysis {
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

.stat-value.positive {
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

.sankey-card {
  overflow: hidden;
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

.ratio-bar {
  position: relative;
  display: flex;
  align-items: center;
  height: 20px;
  background: #f1f5f9;
  border-radius: 10px;
  overflow: hidden;
}

.ratio-fill {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  border-radius: 10px;
  opacity: 0.8;
}

.ratio-fill.peak {
  background: linear-gradient(90deg, #f87171, #ef4444);
}

.ratio-text {
  position: relative;
  z-index: 1;
  padding-left: 8px;
  font-size: 12px;
  color: #64748b;
}

.change-tag {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.change-tag.up {
  background: #fef2f2;
  color: #ef4444;
}

.change-tag.down {
  background: #f0fdf4;
  color: #10b981;
}
</style>
