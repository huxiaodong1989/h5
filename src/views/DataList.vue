<template>
  <div class="data-list">
    <van-nav-bar title="数据列表" fixed placeholder />

    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了"
        @load="onLoad"
      >
        <van-cell v-for="item in list" :key="item.id" :title="item.name" :label="item.date">
          <template #value>
            <span :style="{ color: item.status === '正常' ? '#07c160' : '#ee0a24' }">
              {{ item.value }} ({{ item.status }})
            </span>
          </template>
        </van-cell>
      </van-list>
    </van-pull-refresh>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useDataStore } from '../store/data'

const dataStore = useDataStore()
const list = ref([])
const loading = ref(false)
const finished = ref(false)
const refreshing = ref(false)

const onLoad = () => {
  setTimeout(() => {
    if (refreshing.value) {
      list.value = []
      refreshing.value = false
    }

    // Simulate loading data from store
    const newData = dataStore.recordList
    list.value.push(...newData)
    loading.value = false

    if (list.value.length >= newData.length) {
      finished.value = true
    }
  }, 1000)
}

const onRefresh = () => {
  finished.value = false
  loading.value = true
  onLoad()
}
</script>

<style scoped>
.data-list {
  background: #f7f8fa;
  min-height: 100vh;
  padding-bottom: 60px;
}
</style>
