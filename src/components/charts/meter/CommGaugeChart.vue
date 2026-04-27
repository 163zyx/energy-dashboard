<template>
  <BaseChart :option="chartOption" height="320px" />
</template>

<script setup>
import { computed } from 'vue'
import BaseChart from '../../common/BaseChart.vue'
import { BASE_OPTION, CHART_COLORS, formatNumber } from '../../../utils/chart'
import { getCommunicationData } from '../../../mock/data'

const { rate, total, online, offline } = getCommunicationData()

const getColor = (val) => {
  if (val >= 99) return '#10b981'
  if (val >= 95) return '#f59e0b'
  return '#ef4444'
}

const getLabel = (val) => {
  if (val >= 99) return '健康'
  if (val >= 95) return '需关注'
  return '严重'
}

const chartOption = computed(() => ({
  ...BASE_OPTION,
  series: [
    // 外层背景环
    {
      type: 'gauge',
      center: ['50%', '55%'],
      radius: '85%',
      startAngle: 220,
      endAngle: -40,
      min: 0,
      max: 100,
      splitNumber: 10,
      axisLine: {
        lineStyle: {
          width: 18,
          color: [
            [0.95, '#fee2e2'],
            [0.99, '#fef3c7'],
            [1, '#dcfce7']
          ]
        }
      },
      pointer: { show: false },
      axisTick: { show: false },
      splitLine: { show: false },
      axisLabel: {
        distance: 20,
        fontSize: 11,
        color: '#94a3b8',
        formatter: (v) => v % 10 === 0 ? v + '%' : ''
      },
      detail: { show: false }
    },
    // 主仪表盘
    {
      type: 'gauge',
      center: ['50%', '55%'],
      radius: '85%',
      startAngle: 220,
      endAngle: -40,
      min: 0,
      max: 100,
      pointer: {
        length: '60%',
        width: 6,
        itemStyle: {
          color: 'auto',
          borderColor: '#fff',
          borderWidth: 1
        }
      },
      axisTick: {
        distance: -18,
        length: 6,
        lineStyle: { color: '#fff', width: 1.5 }
      },
      splitLine: {
        distance: -18,
        length: 18,
        lineStyle: { color: '#fff', width: 2 }
      },
      axisLabel: {
        color: 'transparent'
      },
      detail: {
        valueAnimation: true,
        fontSize: 32,
        fontWeight: 700,
        fontFamily: 'DIN Alternate, -apple-system, sans-serif',
        offsetCenter: [0, '30%'],
        formatter: (val) => `${val}%`,
        color: getColor(rate)
      },
      title: {
        show: true,
        offsetCenter: [0, '55%'],
        fontSize: 14,
        color: '#64748b',
        formatter: () => `通信成功率 · ${getLabel(rate)}`
      },
      data: [{ value: rate, name: '' }],
      anchor: {
        show: true,
        showAbove: true,
        size: 14,
        itemStyle: { borderWidth: 6, borderColor: getColor(rate), color: '#fff' }
      }
    }
  ]
}))
</script>
