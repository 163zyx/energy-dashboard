<template>
  <div ref="chartRef" class="chart-wrapper" :style="{ height: height }"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  height: { type: String, default: '350px' },
  option: { type: Object, default: () => ({}) },
  autoResize: { type: Boolean, default: true }
})

const chartRef = ref(null)
let chartInstance = null
let resizeObserver = null

const initChart = () => {
  if (!chartRef.value) return
  chartInstance = echarts.init(chartRef.value)
  if (props.option && Object.keys(props.option).length > 0) {
    chartInstance.setOption(props.option)
  }
}

const updateChart = (option) => {
  if (!chartInstance) return
  chartInstance.setOption(option, { notMerge: true })
}

watch(() => props.option, (newOption) => {
  if (newOption && Object.keys(newOption).length > 0) {
    updateChart(newOption)
  }
}, { deep: true })

onMounted(() => {
  nextTick(() => {
    initChart()
    if (props.autoResize && chartRef.value) {
      resizeObserver = new ResizeObserver(() => {
        chartInstance?.resize()
      })
      resizeObserver.observe(chartRef.value)
    }
  })
})

onUnmounted(() => {
  resizeObserver?.disconnect()
  chartInstance?.dispose()
})

defineExpose({ getInstance: () => chartInstance, update: updateChart })
</script>

<style scoped>
.chart-wrapper {
  width: 100%;
  min-height: 200px;
}
</style>
