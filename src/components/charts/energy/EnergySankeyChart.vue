<template>
  <BaseChart :option="chartOption" height="500px" />
</template>

<script setup>
import { computed } from 'vue'
import BaseChart from '../../common/BaseChart.vue'
import { BASE_OPTION, CHART_COLORS, formatNumber } from '../../../utils/chart'
import { getSankeyData } from '../../../mock/data'

const { nodes, links } = getSankeyData()

const totalEnergy = links.filter(l => l.source === '总进线').reduce((s, l) => s + l.value, 0)

const chartOption = computed(() => ({
  ...BASE_OPTION,
  tooltip: {
    ...BASE_OPTION.tooltip,
    trigger: 'item',
    triggerOn: 'mousemove',
    formatter(params) {
      if (params.dataType === 'edge') {
        const pct = ((params.data.value / totalEnergy) * 100).toFixed(1)
        return `<div style="font-weight:600">${params.data.source} → ${params.data.target}</div>
          <div>电量: <strong>${formatNumber(params.data.value)} kWh</strong></div>
          <div>占比: <strong>${pct}%</strong></div>`
      }
      return `<strong>${params.name}</strong>`
    }
  },
  series: [{
    type: 'sankey',
    layout: 'none',
    emphasis: { focus: 'adjacency' },
    nodeAlign: 'left',
    nodeGap: 12,
    layoutIterations: 32,
    levels: [
      { depth: 0, label: { fontSize: 14, fontWeight: 700 } },
      { depth: 1, label: { fontSize: 13, fontWeight: 600 } },
      { depth: 2, label: { fontSize: 12 }, itemStyle: { borderWidth: 0 } },
      { depth: 3, label: { fontSize: 12 } }
    ],
    lineStyle: {
      color: 'gradient',
      curveness: 0.5,
      opacity: 0.35
    },
    itemStyle: {
      borderWidth: 0
    },
    label: {
      color: '#1e293b',
      fontSize: 12
    },
    data: nodes,
    links: links.map(l => ({
      ...l,
      lineStyle: {
        color: {
          type: 'linear',
          x: 0, y: 0, x2: 1, y2: 0,
          colorStops: [
            { offset: 0, color: getSourceColor(l.source) },
            { offset: 1, color: getTargetColor(l.target) }
          ]
        },
        opacity: 0.4
      }
    }))
  }]
}))

function getSourceColor(source) {
  if (source === '总进线') return '#2563eb'
  if (['A栋', 'B栋', 'C栋'].includes(source)) return '#6366f1'
  if (source.includes('楼')) return '#8b5cf6'
  return '#a78bfa'
}

function getTargetColor(target) {
  if (['A车间', 'B车间'].includes(target)) return '#ef4444'
  if (['C实验室'].includes(target)) return '#f59e0b'
  if (['A机房'].includes(target)) return '#2563eb'
  if (target.includes('办公')) return '#10b981'
  if (target.includes('仓储')) return '#6366f1'
  if (target.includes('餐厅')) return '#f97316'
  return '#94a3b8'
}
</script>
