<template>
  <div id="app">
    <router-view />

    <van-tabbar v-model="active" route>
      <van-tabbar-item replace to="/dashboard" icon="chart-trending-o">看板</van-tabbar-item>
      <van-tabbar-item replace to="/list" icon="list-switching">列表</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const active = ref(0)
</script>

<style>
body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Helvetica,
    Segoe UI, Arial, Roboto, 'PingFang SC', 'miui', 'Hiragino Sans GB', 'Microsoft Yahei',
    sans-serif;
}
#app {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>
