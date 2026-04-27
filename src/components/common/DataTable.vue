<template>
  <div class="data-table-wrapper card">
    <div class="card-header" v-if="title">
      <h3>{{ title }}</h3>
      <slot name="header-actions" />
    </div>
    <div class="card-body" style="padding: 0;">
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th v-for="col in columns" :key="col.key" :style="col.width ? { width: col.width } : {}">
                {{ col.title }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, idx) in data" :key="idx" @click="$emit('rowClick', row)">
              <td v-for="col in columns" :key="col.key">
                <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                  <template v-if="col.render">
                    <component :is="col.render(row[col.key], row)" />
                  </template>
                  <template v-else>{{ row[col.key] }}</template>
                </slot>
              </td>
            </tr>
            <tr v-if="data.length === 0">
              <td :colspan="columns.length" class="empty-text">暂无数据</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: '' },
  columns: { type: Array, required: true },
  data: { type: Array, default: () => [] }
})

defineEmits(['rowClick'])
</script>

<style scoped>
.table-scroll {
  overflow-x: auto;
}

.empty-text {
  text-align: center;
  padding: 32px 0;
  color: #94a3b8;
}
</style>
