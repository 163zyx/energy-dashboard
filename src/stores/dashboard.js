/**
 * 全局状态管理 - Pinia Store
 * 管理四大模块的共享状态与数据联动
 */
import { reactive, ref } from 'vue'

// 全局事件总线 - 用于跨组件通信
export const eventBus = reactive({
  _handlers: {},
  on(event, handler) {
    if (!this._handlers[event]) this._handlers[event] = []
    this._handlers[event].push(handler)
  },
  off(event, handler) {
    if (!this._handlers[event]) return
    this._handlers[event] = this._handlers[event].filter(h => h !== handler)
  },
  emit(event, payload) {
    if (!this._handlers[event]) return
    this._handlers[event].forEach(handler => handler(payload))
  }
})

// 仪表盘全局状态
export const useDashboardStore = () => {
  const state = reactive({
    // 当前激活的模块Tab
    activeModule: 'power',
    
    // 当前日期
    currentDate: new Date().toISOString().split('T')[0],
    
    // 模块一：基础电参数
    power: {
      selectedDate: null, // 选中的日期（用于表格联动图表）
      alarmFilter: false  // 是否只看告警
    },
    
    // 模块二：能耗分析
    energy: {
      selectedArea: null,  // 选中的区域
      peakFilter: null     // 峰谷平筛选
    },
    
    // 模块三：异常告警
    alarm: {
      selectedType: null,  // 选中的告警类型
      statusFilter: null   // 状态筛选
    },
    
    // 模块四：设备状态
    meter: {
      selectedMeter: null, // 选中的电表
      healthFilter: null   // 健康度筛选
    }
  })

  // 联动操作：从表格跳转到图表时间点
  const jumpToTime = (time) => {
    eventBus.emit('power:jumpToTime', time)
  }

  // 联动操作：从帕累托图筛选告警类型
  const filterAlarmType = (type) => {
    state.alarm.selectedType = type
    eventBus.emit('alarm:filterType', type)
  }

  // 联动操作：从散点图选中电表
  const selectMeter = (meterId) => {
    state.meter.selectedMeter = meterId
    eventBus.emit('meter:select', meterId)
  }

  return {
    state,
    jumpToTime,
    filterAlarmType,
    selectMeter
  }
}

// 创建全局单例
let store = null
export function getStore() {
  if (!store) store = useDashboardStore()
  return store
}
