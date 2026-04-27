/**
 * Mock数据 - 模拟电力监控系统数据
 * 包含四大模块的完整演示数据
 */

// ========================
// 模块一：基础电参数日报表
// ========================

export function getPowerTrendData() {
  const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`)
  const power = [18.2, 15.6, 14.1, 13.5, 12.8, 14.5, 22.3, 32.1, 38.5, 41.2, 39.8, 37.5, 35.2, 42.8, 45.3, 43.1, 40.5, 38.2, 35.8, 33.2, 30.5, 28.1, 24.3, 20.5]
  const cumulative = []
  let sum = 0
  power.forEach(p => { sum += p; cumulative.push(Number(sum.toFixed(1))) })
  return { hours, power, cumulative, threshold: 40 }
}

export function getPhaseBalanceData() {
  return {
    phases: ['A相', 'B相', 'C相'],
    values: [152.3, 148.7, 155.1],
    voltages: [221.5, 219.8, 222.3],
    currents: [152.3, 148.7, 155.1]
  }
}

export function getDailyReportData() {
  return [
    { date: '2026-04-27', avgVoltage: 220.8, avgCurrent: 151.5, totalPower: 33.4, totalEnergy: 801.6, peakTime: '14:30', alarm: true },
    { date: '2026-04-26', avgVoltage: 221.2, avgCurrent: 149.8, totalPower: 33.1, totalEnergy: 794.4, peakTime: '10:15', alarm: false },
    { date: '2026-04-25', avgVoltage: 220.1, avgCurrent: 153.2, totalPower: 33.7, totalEnergy: 808.8, peakTime: '15:45', alarm: true },
    { date: '2026-04-24', avgVoltage: 219.5, avgCurrent: 147.6, totalPower: 32.4, totalEnergy: 777.6, peakTime: '09:30', alarm: false },
    { date: '2026-04-23', avgVoltage: 221.8, avgCurrent: 155.8, totalPower: 34.5, totalEnergy: 828.0, peakTime: '13:20', alarm: true },
    { date: '2026-04-22', avgVoltage: 220.3, avgCurrent: 150.1, totalPower: 33.1, totalEnergy: 794.4, peakTime: '11:45', alarm: false },
    { date: '2026-04-21', avgVoltage: 222.1, avgCurrent: 148.9, totalPower: 33.0, totalEnergy: 792.0, peakTime: '16:00', alarm: false }
  ]
}

// ========================
// 模块二：能耗分析月报表
// ========================

export function getSankeyData() {
  return {
    nodes: [
      { name: '总进线' },
      { name: 'A栋' }, { name: 'B栋' }, { name: 'C栋' },
      { name: 'A-1楼' }, { name: 'A-2楼' }, { name: 'A-3楼' },
      { name: 'B-1楼' }, { name: 'B-2楼' },
      { name: 'C-1楼' }, { name: 'C-2楼' }, { name: 'C-3楼' },
      { name: 'A车间' }, { name: 'A办公区' }, { name: 'A机房' },
      { name: 'B车间' }, { name: 'B仓储区' },
      { name: 'C实验室' }, { name: 'C办公区' }, { name: 'C餐厅' }
    ],
    links: [
      { source: '总进线', target: 'A栋', value: 62000 },
      { source: '总进线', target: 'B栋', value: 50000 },
      { source: '总进线', target: 'C栋', value: 38000 },
      { source: 'A栋', target: 'A-1楼', value: 25000 },
      { source: 'A栋', target: 'A-2楼', value: 22000 },
      { source: 'A栋', target: 'A-3楼', value: 15000 },
      { source: 'B栋', target: 'B-1楼', value: 30000 },
      { source: 'B栋', target: 'B-2楼', value: 20000 },
      { source: 'C栋', target: 'C-1楼', value: 16000 },
      { source: 'C栋', target: 'C-2楼', value: 12000 },
      { source: 'C栋', target: 'C-3楼', value: 10000 },
      { source: 'A-1楼', target: 'A车间', value: 20000 },
      { source: 'A-1楼', target: 'A办公区', value: 5000 },
      { source: 'A-2楼', target: 'A机房', value: 15000 },
      { source: 'A-2楼', target: 'A办公区', value: 7000 },
      { source: 'B-1楼', target: 'B车间', value: 25000 },
      { source: 'B-1楼', target: 'B仓储区', value: 5000 },
      { source: 'B-2楼', target: 'B车间', value: 12000 },
      { source: 'B-2楼', target: 'B仓储区', value: 8000 },
      { source: 'C-1楼', target: 'C实验室', value: 10000 },
      { source: 'C-1楼', target: 'C办公区', value: 6000 },
      { source: 'C-2楼', target: 'C实验室', value: 7000 },
      { source: 'C-2楼', target: 'C办公区', value: 5000 },
      { source: 'C-3楼', target: 'C餐厅', value: 10000 }
    ]
  }
}

export function getPeakValleyData() {
  const days = Array.from({ length: 30 }, (_, i) => `${i + 1}`)
  const peak = [4200, 3800, 4500, 4100, 3600, 3200, 2800, 4600, 4300, 4000, 3900, 3500, 3100, 2700, 4800, 4400, 4100, 3700, 3400, 3000, 2600, 4700, 4200, 3900, 3600, 3300, 2900, 2500, 4500, 4100]
  const flat = [3200, 3000, 3400, 3100, 2800, 2600, 2200, 3500, 3300, 3000, 2900, 2700, 2400, 2100, 3600, 3400, 3100, 2800, 2600, 2300, 2000, 3500, 3200, 2900, 2700, 2500, 2200, 1900, 3400, 3100]
  const valley = [2100, 2000, 2200, 1900, 1800, 1600, 1400, 2300, 2100, 1900, 1800, 1700, 1500, 1300, 2400, 2200, 2000, 1800, 1700, 1500, 1300, 2300, 2100, 1900, 1800, 1600, 1400, 1200, 2200, 2000]
  return { days, peak, flat, valley }
}

export function getEnergyCostData() {
  return [
    { area: '总进线', totalEnergy: 150000, peakRatio: 40, flatRatio: 35, valleyRatio: 25, estCost: 125000, change: 5.2 },
    { area: 'A车间', totalEnergy: 60000, peakRatio: 50, flatRatio: 30, valleyRatio: 20, estCost: 52000, change: 8.1 },
    { area: 'B车间', totalEnergy: 45000, peakRatio: 25, flatRatio: 40, valleyRatio: 35, estCost: 35500, change: -2.5 },
    { area: 'C实验室', totalEnergy: 25000, peakRatio: 45, flatRatio: 35, valleyRatio: 20, estCost: 21500, change: 3.8 },
    { area: 'A机房', totalEnergy: 15000, peakRatio: 60, flatRatio: 30, valleyRatio: 10, estCost: 14000, change: 1.2 }
  ]
}

// ========================
// 模块三：异常告警统计表
// ========================

export function getParetoData() {
  return {
    types: ['功率突增', '电压超限', '通信中断', '电流不平衡', '功率因数低', '谐波超标'],
    counts: [28, 22, 15, 10, 6, 3],
    cumulative: [34.4, 61.7, 80.2, 92.6, 100, 100]
  }
}

export function getAlarmHeatmapData() {
  const data = []
  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
  const weights = [
    [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 2, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0],
    [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 2, 1, 0, 1, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2, 3, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0],
    [0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 1, 2, 2, 1, 1, 0, 0, 0, 1, 0, 0, 0],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  ]
  weights.forEach((row, i) => {
    row.forEach((val, j) => {
      if (val > 0) data.push([j, i, val])
    })
  })
  return { days, data }
}

export function getAlarmEventData() {
  return [
    { time: '2026-04-27 14:30', meter: 'Meter-A01', type: '功率突增', value: '55.2 kW', status: '处理中', note: '已通知车间排查' },
    { time: '2026-04-27 02:15', meter: 'Meter-B03', type: '通信中断', value: '-', status: '未处理', note: '-' },
    { time: '2026-04-26 23:50', meter: 'Meter-A02', type: '电压超限', value: '245 V', status: '已解决', note: '外部电网波动' },
    { time: '2026-04-26 15:20', meter: 'Meter-C01', type: '电流不平衡', value: '偏差32%', status: '已解决', note: 'A相负载调整' },
    { time: '2026-04-25 10:05', meter: 'Meter-A01', type: '功率突增', value: '52.1 kW', status: '已解决', note: '设备启动正常' },
    { time: '2026-04-25 03:30', meter: 'Meter-B03', type: '通信中断', value: '-', status: '已解决', note: '重启采集器' },
    { time: '2026-04-24 14:15', meter: 'Meter-B01', type: '功率因数低', value: '0.72', status: '处理中', note: '检查补偿电容' },
    { time: '2026-04-24 08:45', meter: 'Meter-C02', type: '谐波超标', value: 'THD 12.5%', status: '未处理', note: '-' },
    { time: '2026-04-23 16:30', meter: 'Meter-A03', type: '电压超限', value: '248 V', status: '已解决', note: '变压器调档' },
    { time: '2026-04-23 11:10', meter: 'Meter-B02', type: '通信中断', value: '-', status: '已解决', note: '更换网线' }
  ]
}

// ========================
// 模块四：电表设备状态月报
// ========================

export function getCommunicationData() {
  return {
    rate: 97.8,
    total: 48,
    online: 47,
    offline: 1
  }
}

export function getHealthScatterData() {
  return [
    { name: 'Meter-A01', missing: 5, alarmFreq: 1, score: 95 },
    { name: 'Meter-A02', missing: 3, alarmFreq: 0, score: 98 },
    { name: 'Meter-A03', missing: 12, alarmFreq: 3, score: 82 },
    { name: 'Meter-B01', missing: 8, alarmFreq: 2, score: 88 },
    { name: 'Meter-B02', missing: 15, alarmFreq: 1, score: 85 },
    { name: 'Meter-B03', missing: 210, alarmFreq: 8, score: 35 },
    { name: 'Meter-C01', missing: 2, alarmFreq: 0, score: 99 },
    { name: 'Meter-C02', missing: 18, alarmFreq: 4, score: 75 },
    { name: 'Meter-C03', missing: 45, alarmFreq: 5, score: 60 },
    { name: 'Meter-D01', missing: 6, alarmFreq: 1, score: 92 },
    { name: 'Meter-D02', missing: 1, alarmFreq: 0, score: 100 },
    { name: 'Meter-D03', missing: 30, alarmFreq: 6, score: 55 }
  ].map(d => ({
    ...d,
    commRate: Math.max(0, 100 - d.missing * 0.5).toFixed(1)
  }))
}

export function getMeterListData() {
  return [
    { id: 'Meter-B03', commRate: 92.5, missing: 210, faults: 8, score: 35, lastCalibration: '2025-06-15' },
    { id: 'Meter-D03', commRate: 85.0, missing: 30, faults: 6, score: 55, lastCalibration: '2025-09-20' },
    { id: 'Meter-C03', commRate: 77.5, missing: 45, faults: 5, score: 60, lastCalibration: '2025-08-01' },
    { id: 'Meter-C02', commRate: 91.0, missing: 18, faults: 4, score: 75, lastCalibration: '2025-11-10' },
    { id: 'Meter-A03', commRate: 94.0, missing: 12, faults: 3, score: 82, lastCalibration: '2025-12-05' },
    { id: 'Meter-B02', commRate: 92.5, missing: 15, faults: 1, score: 85, lastCalibration: '2025-10-18' },
    { id: 'Meter-B01', commRate: 96.0, missing: 8, faults: 2, score: 88, lastCalibration: '2026-01-15' },
    { id: 'Meter-D01', commRate: 97.0, missing: 6, faults: 1, score: 92, lastCalibration: '2026-02-01' },
    { id: 'Meter-A01', commRate: 97.5, missing: 5, faults: 1, score: 95, lastCalibration: '2025-12-01' },
    { id: 'Meter-C01', commRate: 99.0, missing: 2, faults: 0, score: 99, lastCalibration: '2026-03-01' },
    { id: 'Meter-A02', commRate: 98.5, missing: 3, faults: 0, score: 98, lastCalibration: '2026-01-20' },
    { id: 'Meter-D02', commRate: 99.5, missing: 1, faults: 0, score: 100, lastCalibration: '2026-03-15' }
  ]
}
