<template>
  <BaseChart :option="chartOption" height="400px" />
</template>

<script setup>
import { computed } from 'vue'
import BaseChart from '../../common/BaseChart.vue'
import { BASE_OPTION, BASE_LEGEND, CHART_COLORS, formatNumber } from '../../../utils/chart'
import { getPeakValleyData } from '../../../mock/data'

const { days, peak, flat, valley } = getPeakValleyData()

const chartOption = computed(() => ({
  ...BASE_OPTION,
  legend: {
    ...BASE_LEGEND,
    data: ['峰段', '平段', '谷段']
  },
  tooltip: {
    ...BASE_OPTION.tooltip,
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    formatter(params) {
      const day = params[0].axisValue
      let tip = `<div style="font-weight:600;margin-bottom:4px">${day}日</div>`
      let total = 0
      params.forEach(p => {
        total += p.value
        tip += `<div style="display:flex;align-items:center;gap:6px;margin:2px 0">
          <span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${p.color}"></span>
          ${p.seriesName}: <strong>${formatNumber(p.value)} kWh</strong>
        </div>`
      })
      tip += `<div style="border-top:1px solid #e2e8f0;padding-top:4px;margin-top:4px">
        合计: <strong>${formatNumber(total)} kWh</strong></div>`
      return tip
    }
  },
  xAxis: {
    type: 'category',
    data: days,
    axisLabel: { fontSize: 11, formatter: '{value}日' },
    axisLine: { lineStyle: { color: '#e2e8f0' } }
  },
  yAxis: {
    type: 'value',
    name: '用电量 (kWh)',
    nameTextStyle: { fontSize: 11, color: '#64748b' },
    axisLabel: { fontSize: 11, formatter: v => v >= 1000 ? `${(v/1000).toFixed(0)}k` : v },
    splitLine: { lineStyle: { color: '#f1f5f9', type: 'dashed' } }
  },
  series: [
    {
      name: '峰段',
      type: 'bar',
      stack: 'total',
      data: peak,
      barWidth: '60%',
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#f87171' },
          { offset: 1, color: '#ef4444' }
        ]),
        borderRadius: [0, 0, 0, 0]
      }
    },
    {
      name: '平段',
      type: 'bar',
      stack: 'total',
      data: flat,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#fbbf24' },
          { offset: 1, color: '#f59e0b' }
        ])
      }
    },
    {
      name: '谷段',
      type: 'bar',
      stack: 'total',
      data: valley,
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#34d399' },
          { offset: 1, color: '#10b981' }
        ]),
        borderRadius: [2, 2, 0, 0]
      }
    }
  ]
}))
</script>

<script>
import * as echarts from 'echarts'
</script>
