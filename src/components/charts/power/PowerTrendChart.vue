<template>
  <BaseChart :option="chartOption" height="380px" ref="chartRef" />
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import BaseChart from '../../common/BaseChart.vue'
import { BASE_OPTION, BASE_LEGEND, CHART_COLORS, formatNumber } from '../../../utils/chart'
import { getPowerTrendData } from '../../../mock/data'
import { getStore, eventBus } from '../../../stores/dashboard'

const props = defineProps({
  date: { type: String, default: '' }
})

const emit = defineEmits(['dataReady'])
const chartRef = ref(null)

const { hours, power, cumulative, threshold } = getPowerTrendData()

// 标记超阈值的数据点
const markPoints = power.map((val, idx) =>
  val >= threshold ? { coord: [idx, val], name: `超限 ${val}kW` } : null
).filter(Boolean)

const chartOption = computed(() => ({
  ...BASE_OPTION,
  legend: {
    ...BASE_LEGEND,
    data: ['有功功率 (kW)', '累计用电量 (kWh)', '功率阈值']
  },
  tooltip: {
    ...BASE_OPTION.tooltip,
    trigger: 'axis',
    axisPointer: { type: 'cross' },
    formatter(params) {
      let tip = `<div style="font-weight:600;margin-bottom:4px">${params[0].axisValue}</div>`
      params.forEach(p => {
        tip += `<div style="display:flex;align-items:center;gap:6px;margin:2px 0">
          <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${p.color}"></span>
          ${p.seriesName}: <strong>${formatNumber(p.value)}</strong>
        </div>`
      })
      return tip
    }
  },
  xAxis: {
    type: 'category',
    data: hours,
    axisLabel: { fontSize: 11, interval: 1 },
    axisLine: { lineStyle: { color: '#e2e8f0' } },
    splitLine: { show: false }
  },
  yAxis: [
    {
      type: 'value',
      name: '功率 (kW)',
      nameTextStyle: { fontSize: 11, color: '#64748b' },
      axisLabel: { fontSize: 11 },
      splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
    },
    {
      type: 'value',
      name: '累计电量 (kWh)',
      nameTextStyle: { fontSize: 11, color: '#64748b' },
      axisLabel: { fontSize: 11 },
      splitLine: { show: false }
    }
  ],
  series: [
    {
      name: '有功功率 (kW)',
      type: 'line',
      yAxisIndex: 0,
      data: power,
      smooth: true,
      symbol: 'circle',
      symbolSize: 6,
      lineStyle: { width: 2.5, color: CHART_COLORS.primary },
      itemStyle: { color: CHART_COLORS.primary },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(37, 99, 235, 0.15)' },
          { offset: 1, color: 'rgba(37, 99, 235, 0.01)' }
        ])
      },
      markLine: {
        silent: true,
        symbol: 'none',
        lineStyle: { type: 'dashed', color: CHART_COLORS.danger, width: 2 },
        data: [{ yAxis: threshold, label: { formatter: `阈值 ${threshold}kW`, color: CHART_COLORS.danger } }]
      },
      // 高亮超限点
      itemStyle: {
        color: (params) => params.value >= threshold ? CHART_COLORS.danger : CHART_COLORS.primary
      }
    },
    {
      name: '累计用电量 (kWh)',
      type: 'line',
      yAxisIndex: 1,
      data: cumulative,
      smooth: true,
      symbol: 'none',
      lineStyle: { width: 1.5, color: CHART_COLORS.success, type: 'dashed' },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(16, 185, 129, 0.12)' },
          { offset: 1, color: 'rgba(16, 185, 129, 0.01)' }
        ])
      }
    },
    {
      name: '功率阈值',
      type: 'line',
      yAxisIndex: 0,
      data: Array(24).fill(threshold),
      lineStyle: { type: 'dashed', color: CHART_COLORS.danger, width: 1.5, opacity: 0.5 },
      symbol: 'none',
      tooltip: { show: false }
    }
  ]
}))

// 监听表格联动：跳转到指定时间点
onMounted(() => {
  emit('dataReady', { hours, power })
  
  eventBus.on('power:jumpToTime', (time) => {
    const chart = chartRef.value?.getInstance()
    if (!chart) return
    const idx = hours.indexOf(time)
    if (idx >= 0) {
      chart.dispatchAction({ type: 'showTip', seriesIndex: 0, dataIndex: idx })
    }
  })
})
</script>

<script>
import * as echarts from 'echarts'
</script>
