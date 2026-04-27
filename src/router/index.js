import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/power' },
  {
    path: '/power',
    name: 'PowerReport',
    component: () => import('../views/PowerReport.vue'),
    meta: { title: '基础电参数日报表', icon: '⚡' }
  },
  {
    path: '/energy',
    name: 'EnergyAnalysis',
    component: () => import('../views/EnergyAnalysis.vue'),
    meta: { title: '能耗分析月报表', icon: '📊' }
  },
  {
    path: '/alarm',
    name: 'AlarmStatistics',
    component: () => import('../views/AlarmStatistics.vue'),
    meta: { title: '异常告警统计表', icon: '🚨' }
  },
  {
    path: '/meter',
    name: 'MeterStatus',
    component: () => import('../views/MeterStatus.vue'),
    meta: { title: '电表设备状态月报', icon: '📡' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  document.title = `${to.meta.title || '能源监控'} - 电力监控数据大屏`
})

export default router
