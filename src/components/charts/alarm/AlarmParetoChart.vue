<template>
  <BaseChart :option="chartOption" height="380px" ref="chartRef" />
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import BaseChart from '../../common/BaseChart.vue'
import { BASE_OPTION, BASE_LEGEND, CHART_COLORS, formatNumber } from '../../../utils/chart'
import { getParetoData } from '../../../mock/data'

const props = defineProps({
  selectedType: { type: String, default: null }
})

const emit = defineEmits(['typeClick'])
const chartRef = ref(null)

const { types, counts, cumulative } = getParetoData()

const chartOption = computed(() => ({
  ...BASE_OPTION,
  legend: {
    ...BASE_LEGEND,
    data: ['告警次数', '累计占比 (%)']
  },
  tooltip: {
    ...BASE_OPTION.tooltip,
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    formatter(params) {
      const bar = params[0]
      const line = params[1]
      return `<div style="font-weight:600;margin-bottom:4px">${bar.name}</div>
        <div>告警次数: <strong>${bar.value} 次</strong></div>
        <div>累计占比: <strong>${line.value}%</strong></div>`
    }
  },
  xAxis: {
    type: 'category',
    data: types,
    axisLabel: { fontSize: 11, rotate: 15 },
    axisLine: { lineStyle: { color: '#e2e8f0' } }
  },
  yAxis: [
    {
      type: 'value',
      name: '次数',
      nameTextStyle: { fontSize: 11, color: '#64748b' },
      axisLabel: { fontSize: 11 },
      splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
    },
    {
      type: 'value',
      name: '累计占比 (%)',
      nameTextStyle: { fontSize: 11, color: '#64748b' },
      axisLabel: { fontSize: 11, formatter: '{value}%' },
      splitLine: { show: false },
      max: 100
    }
  ],
  series: [
    {
      name: '告警次数',
      type: 'bar',
      yAxisIndex: 0,
      data: counts.map((val, idx) => ({
        value: val,
        itemStyle: {
          color: props.selectedType === types[idx]
            ? CHART_COLORS.danger
            : new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#60a5fa' },
                { offset: 1, color: '#2563eb' }
              ]),
          borderRadius: [4, 4, 0, 0]
        }
      })),
      barWidth: '45%'
    },
    {
      name: '累计占比 (%)',
      type: 'line',
      yAxisIndex: 1,
      data: cumulative,
      symbol: 'circle',
      symbolSize: 8,
      smooth: true,
      lineStyle: { width: 2, color: CHART_COLORS.warning },
      itemStyle: { color: CHART_COLORS.warning },
      markLine: {
        silent: true,
        symbol: 'none',
        lineStyle: { type: 'dashed', color: '#ef4444', width: 1.5 },
        data: [{ yAxis: 80, label: { formatter: '80% 二八线', fontSize: 11, color: '#ef4444' } }]
      }
    }
  ]
}))

// 点击柱子筛选告警类型
onMounted(() => {
  const chart = chartRef.value?.getInstance()
  if (chart) {
    chart.on('click', (params) => {
      if (params.componentType === 'series' && params.seriesType === 'bar') {
        emit('typeClick', types[params.dataIndex])
      }
    })
  }
})
</script>

<script>
import * as echarts from 'echarts'
</script>
