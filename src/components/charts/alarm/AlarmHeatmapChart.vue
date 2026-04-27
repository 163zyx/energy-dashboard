<template>
  <BaseChart :option="chartOption" height="350px" />
</template>

<script setup>
import { computed } from 'vue'
import BaseChart from '../../common/BaseChart.vue'
import { BASE_OPTION, CHART_COLORS, formatNumber } from '../../../utils/chart'
import { getAlarmHeatmapData } from '../../../mock/data'

const { days, data } = getAlarmHeatmapData()

const chartOption = computed(() => ({
  ...BASE_OPTION,
  tooltip: {
    ...BASE_OPTION.tooltip,
    formatter(params) {
      const [hour, day] = params.data
      return `<div style="font-weight:600">${days[day]} ${String(hour).padStart(2, '0')}:00-${String(hour + 1).padStart(2, '0')}:00</div>
        <div>告警次数: <strong>${params.data[2]} 次</strong></div>`
    }
  },
  grid: {
    left: '8%',
    right: '12%',
    bottom: '10%',
    top: '5%'
  },
  xAxis: {
    type: 'category',
    data: Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}时`),
    splitArea: { show: true, areaStyle: { color: ['rgba(241,245,249,0.3)', 'rgba(255,255,255,0.3)'] } },
    axisLabel: { fontSize: 10, interval: 1 },
    axisLine: { lineStyle: { color: '#e2e8f0' } }
  },
  yAxis: {
    type: 'category',
    data: days,
    axisLabel: { fontSize: 12 },
    axisLine: { lineStyle: { color: '#e2e8f0' } }
  },
  visualMap: {
    min: 0,
    max: 3,
    calculable: true,
    orient: 'vertical',
    right: '2%',
    top: 'center',
    itemHeight: 120,
    itemWidth: 12,
    borderRadius: 4,
    textStyle: { fontSize: 11, color: '#64748b' },
    inRange: {
      color: ['#f0fdf4', '#bbf7d0', '#4ade80', '#f59e0b', '#ef4444']
    },
    text: ['多', '少']
  },
  series: [{
    type: 'heatmap',
    data: data,
    label: {
      show: true,
      fontSize: 11,
      fontWeight: 600,
      color: '#1e293b',
      formatter: (p) => p.data[2] > 0 ? p.data[2] : ''
    },
    emphasis: {
      itemStyle: {
        shadowBlur: 10,
        shadowColor: 'rgba(0, 0, 0, 0.2)'
      }
    },
    itemStyle: {
      borderColor: '#fff',
      borderWidth: 2,
      borderRadius: 3
    }
  }]
}))
</script>
