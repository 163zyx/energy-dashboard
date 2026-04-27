<template>
  <BaseChart :option="chartOption" height="380px" />
</template>

<script setup>
import { computed } from 'vue'
import BaseChart from '../../common/BaseChart.vue'
import { BASE_OPTION, CHART_COLORS, formatNumber } from '../../../utils/chart'
import { getPhaseBalanceData } from '../../../mock/data'

const emit = defineEmits(['phaseClick'])

const { phases, values, voltages, currents } = getPhaseBalanceData()

const maxValue = Math.max(...values) * 1.2

const chartOption = computed(() => ({
  ...BASE_OPTION,
  tooltip: {
    ...BASE_OPTION.tooltip,
    trigger: 'item',
    formatter(params) {
      const idx = params.dataIndex
      return `<div style="font-weight:600;margin-bottom:6px">${phases[idx]}</div>
        <div>电流: <strong>${formatNumber(values[idx])} A</strong></div>
        <div>电压: <strong>${formatNumber(voltages[idx])} V</strong></div>
        <div style="color:${Math.abs(values[idx] - values.reduce((a,b)=>a+b)/3) > 5 ? '#ef4444' : '#10b981'}">
          偏差: ${formatNumber(Math.abs(values[idx] - values.reduce((a,b)=>a+b)/3), 1)} A
        </div>`
    }
  },
  radar: {
    indicator: phases.map(p => ({ name: p, max: maxValue })),
    shape: 'polygon',
    radius: '65%',
    name: {
      textStyle: { color: '#1e293b', fontSize: 13, fontWeight: 600 },
      formatter: (name) => {
        const idx = phases.indexOf(name)
        return `{name|${name}}\n{value|${values[idx]} A}`
      },
      rich: {
        name: { fontSize: 13, fontWeight: 600, color: '#1e293b', lineHeight: 22 },
        value: { fontSize: 11, color: '#64748b', lineHeight: 18 }
      }
    },
    splitArea: {
      areaStyle: {
        color: ['rgba(37, 99, 235, 0.02)', 'rgba(37, 99, 235, 0.04)', 'rgba(37, 99, 235, 0.06)', 'rgba(37, 99, 235, 0.08)']
      }
    },
    splitLine: { lineStyle: { color: '#e2e8f0' } },
    axisLine: { lineStyle: { color: '#cbd5e1' } }
  },
  series: [{
    type: 'radar',
    data: [
      {
        value: values,
        name: '实际电流',
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: { width: 2.5, color: CHART_COLORS.primary },
        areaStyle: { color: 'rgba(37, 99, 235, 0.15)' },
        itemStyle: { color: CHART_COLORS.primary, borderWidth: 2 }
      },
      {
        value: [values.reduce((a, b) => a + b) / 3, values.reduce((a, b) => a + b) / 3, values.reduce((a, b) => a + b) / 3],
        name: '理想均衡',
        symbol: 'none',
        lineStyle: { type: 'dashed', color: '#94a3b8', width: 1.5 },
        areaStyle: { color: 'rgba(148, 163, 184, 0.05)' }
      }
    ]
  }],
  // 点击事件由BaseChart的getInstance处理，这里提供数据供父组件使用
}))

// 暴露点击回调所需数据
defineExpose({ phases, values, voltages, currents })
</script>
