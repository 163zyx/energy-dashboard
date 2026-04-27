/**
 * ECharts 通用工具类
 * 提供图表主题配置、通用option合并、响应式处理等
 */
import * as echarts from 'echarts'

// 统一色彩体系
export const CHART_COLORS = {
  primary: '#2563eb',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#6366f1',
  series: ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899'],
  heatLow: '#f0fdf4',
  heatHigh: '#dc2626'
}

// 图表统一默认配置
export const BASE_OPTION = {
  backgroundColor: 'transparent',
  textStyle: {
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",
    color: '#64748b'
  },
  tooltip: {
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderColor: '#e2e8f0',
    borderWidth: 1,
    textStyle: { color: '#1e293b', fontSize: 13 },
    extraCssText: 'box-shadow: 0 4px 12px rgba(0,0,0,0.1); border-radius: 8px;'
  },
  grid: {
    containLabel: true,
    left: '3%',
    right: '4%',
    bottom: '3%',
    top: '15%'
  },
  animationDuration: 800,
  animationEasing: 'cubicOut'
}

// 图例默认配置
export const BASE_LEGEND = {
  top: 5,
  right: 10,
  itemWidth: 14,
  itemHeight: 10,
  itemGap: 16,
  textStyle: { fontSize: 12, color: '#64748b' }
}

/**
 * 深度合并 ECharts option
 */
export function mergeOption(target, ...sources) {
  return echarts.util?.merge 
    ? echarts.util.merge(target, ...sources)
    : deepMerge(target, ...sources)
}

function deepMerge(target, ...sources) {
  for (const source of sources) {
    for (const key of Object.keys(source)) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        if (!target[key]) target[key] = {}
        deepMerge(target[key], source[key])
      } else {
        target[key] = source[key]
      }
    }
  }
  return target
}

/**
 * 格式化数字（千分位）
 */
export function formatNumber(num, decimals = 0) {
  if (num == null) return '-'
  return Number(num).toLocaleString('zh-CN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })
}

/**
 * 格式化百分比
 */
export function formatPercent(num, decimals = 1) {
  if (num == null) return '-'
  return `${Number(num).toFixed(decimals)}%`
}

/**
 * 数值变化颜色
 */
export function getChangeColor(val) {
  if (val > 0) return '#ef4444'
  if (val < 0) return '#10b981'
  return '#64748b'
}

/**
 * 生成指定范围的随机数据
 */
export function randomData(count, min, max, fixed = 1) {
  return Array.from({ length: count }, () =>
    Number((Math.random() * (max - min) + min).toFixed(fixed))
  )
}

/**
 * 获取24小时时间轴
 */
export function get24Hours() {
  return Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`)
}

/**
 * 获取日期范围
 */
export function getDateRange(days) {
  const dates = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    dates.push(`${d.getMonth() + 1}-${String(d.getDate()).padStart(2, '0')}`)
  }
  return dates
}
