<template>
  <div class="stat-card">
    <div class="label">{{ label }}</div>
    <div class="value">{{ value }}</div>
    <div v-if="unit" class="unit">{{ unit }}</div>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  value: [String, Number],
  unit: String
})
</script>

<style scoped>
.stat-card {
  background: #fff;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  text-align: center;
}
.label {
  font-size: 14px;
  color: #666;
  margin-bottom: 8px;
}
.value {
  font-size: 20px;
  font-weight: bold;
  color: #333;
}
.unit {
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}
</style>
