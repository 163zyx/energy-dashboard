<template>
  <BaseChart :option="chartOption" height="400px" ref="chartRef" />
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import BaseChart from '../../common/BaseChart.vue'
import { BASE_OPTION, CHART_COLORS, formatNumber } from '../../../utils/chart'
import { getHealthScatterData } from '../../../mock/data'
import { getStore, eventBus } from '../../../stores/dashboard'

const emit = defineEmits(['meterClick'])
const chartRef = ref(null)

const meters = getHealthScatterData()

const chartOption = computed(() => {
  // 按健康度分色
  const scatterData = meters.map(m => ({
    value: [m.missing, m.alarmFreq],
    name: m.name,
    score: m.score,
    itemStyle: {
      color: m.score >= 90 ? '#10b981' : m.score >= 70 ? '#f59e0b' : '#ef4444',
      borderColor: '#fff',
      borderWidth: 1.5,
      shadowBlur: m.score < 60 ? 8 : 0,
      shadowColor: m.score < 60 ? 'rgba(239, 68, 68, 0.4)' : 'transparent'
    },
    symbolSize: Math.max(20, 50 - m.score * 0.3)
  }))

  return {
    ...BASE_OPTION,
    tooltip: {
      ...BASE_OPTION.tooltip,
      trigger: 'item',
      formatter(params) {
        const m = meters.find(m => m.name === params.name)
        return `<div style="font-weight:600;margin-bottom:6px">${m.name}</div>
          <div>通信成功率: <strong>${m.commRate}%</strong></div>
          <div>数据缺失: <strong>${m.missing} 次</strong></div>
          <div>告警频率: <strong>${m.alarmFreq} 次</strong></div>
          <div>健康评分: <strong style="color:${m.score >= 90 ? '#10b981' : m.score >= 70 ? '#f59e0b' : '#ef4444'}">${m.score}</strong></div>`
      }
    },
    grid: {
      left: '5%',
      right: '12%',
      bottom: '12%',
      top: '8%'
    },
    xAxis: {
      name: '数据缺失次数',
      nameLocation: 'middle',
      nameGap: 30,
      nameTextStyle: { fontSize: 12, color: '#64748b' },
      axisLabel: { fontSize: 11 },
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
    },
    yAxis: {
      name: '告警频率',
      nameLocation: 'middle',
      nameGap: 35,
      nameTextStyle: { fontSize: 12, color: '#64748b' },
      axisLabel: { fontSize: 11 },
      axisLine: { lineStyle: { color: '#e2e8f0' } },
      splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
    },
    visualMap: {
      show: true,
      dimension: 2,
      orient: 'vertical',
      right: '2%',
      top: 'center',
      itemHeight: 100,
      itemWidth: 12,
      borderRadius: 4,
      textStyle: { fontSize: 11, color: '#64748b' },
      pieces: [
        { lte: 69, label: '异常', color: '#ef4444' },
        { gt: 69, lte: 89, label: '关注', color: '#f59e0b' },
        { gt: 89, label: '健康', color: '#10b981' }
      ]
    },
    series: [{
      type: 'scatter',
      data: scatterData,
      emphasis: {
        itemStyle: { shadowBlur: 12, shadowColor: 'rgba(0,0,0,0.2)' }
      },
      // 标注问题设备名称
      label: {
        show: true,
        formatter: (p) => p.name.replace('Meter-', ''),
        position: 'top',
        fontSize: 10,
        color: '#64748b'
      }
    },
    // 右上角危险区域标注
    {
      type: 'scatter',
      data: [],
      markArea: {
        silent: true,
        itemStyle: { color: 'rgba(239, 68, 68, 0.05)' },
        data: [
          [
            { xAxis: 50, yAxis: 5, name: '问题设备区' },
            { xAxis: 220, yAxis: 10 }
          ]
        ],
        label: {
          show: true,
          position: 'insideTopRight',
          fontSize: 11,
          color: '#ef4444',
          formatter: '⚠ 问题设备区'
        }
      }
    }]
  }
})

// 点击散点选中电表
onMounted(() => {
  const chart = chartRef.value?.getInstance()
  if (chart) {
    chart.on('click', (params) => {
      if (params.seriesType === 'scatter' && params.name) {
        emit('meterClick', params.name)
      }
    })
  }
})
</script>
