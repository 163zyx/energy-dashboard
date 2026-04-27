<template>
  <div class="dashboard-layout">
    <!-- 顶部导航 -->
    <header class="header">
      <div class="header-left">
        <span class="logo">⚡</span>
        <h1 class="title">电力监控数据大屏</h1>
        <span class="subtitle">Energy Monitoring Dashboard</span>
      </div>
      <div class="header-right">
        <span class="datetime">{{ currentTime }}</span>
        <span class="status-dot"></span>
        <span class="status-text">系统运行中</span>
      </div>
    </header>

    <!-- Tab导航 -->
    <nav class="tab-nav">
      <button
        v-for="tab in tabs"
        :key="tab.path"
        :class="['tab-nav-item', { active: isActive(tab.path) }]"
        @click="$router.push(tab.path)"
      >
        {{ tab.icon }} {{ tab.title }}
      </button>
    </nav>

    <!-- 路由视图 -->
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const currentTime = ref('')
let timer = null

const tabs = [
  { path: '/power', title: '基础电参数日报表', icon: '⚡' },
  { path: '/energy', title: '能耗分析月报表', icon: '📊' },
  { path: '/alarm', title: '异常告警统计表', icon: '🚨' },
  { path: '/meter', title: '电表设备状态月报', icon: '📡' }
]

const isActive = (path) => route.path === path

function updateTime() {
  const now = new Date()
  currentTime.value = now.toLocaleString('zh-CN', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  })
}

onMounted(() => {
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
.dashboard-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 56px;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  color: #fff;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  font-size: 24px;
}

.title {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 1px;
}

.subtitle {
  font-size: 12px;
  color: #64748b;
  border-left: 1px solid #475569;
  padding-left: 12px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.datetime {
  font-size: 13px;
  color: #94a3b8;
  font-variant-numeric: tabular-nums;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  animation: blink 2s infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.status-text {
  font-size: 12px;
  color: #10b981;
}

.main-content {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

/* 路由过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
