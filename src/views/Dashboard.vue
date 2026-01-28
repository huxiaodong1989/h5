<template>
  <div class="dashboard">
    <van-nav-bar title="数据看板" fixed placeholder />

    <div class="content">
      <van-row gutter="16">
        <van-col span="12">
          <StatCard label="总用户数" :value="stats.totalUsers" unit="人" />
        </van-col>
        <van-col span="12">
          <StatCard label="今日活跃" :value="stats.todayActive" unit="人" />
        </van-col>
      </van-row>

      <van-row gutter="16" style="margin-top: 16px;">
        <van-col span="12">
          <StatCard label="总营收" :value="stats.totalRevenue" unit="元" />
        </van-col>
        <van-col span="12">
          <StatCard label="新增订单" :value="stats.newOrders" unit="单" />
        </van-col>
      </van-row>

      <div class="chart-section">
        <div class="section-title">活跃趋势</div>
        <EChart :options="trendOptions" />
      </div>

      <div class="chart-section">
        <div class="section-title">分类分布</div>
        <EChart :options="pieOptions" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useDataStore } from '../store/data'
import StatCard from '../components/StatCard.vue'
import EChart from '../components/EChart.vue'

const dataStore = useDataStore()
const stats = computed(() => dataStore.stats)

const trendOptions = computed(() => ({
  xAxis: {
    type: 'category',
    data: dataStore.trendData.map(item => item.date.slice(5))
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      data: dataStore.trendData.map(item => item.value),
      type: 'line',
      smooth: true,
      areaStyle: {}
    }
  ],
  tooltip: {
    trigger: 'axis'
  },
  grid: {
    left: '10%',
    right: '10%',
    bottom: '10%',
    top: '10%',
    containLabel: true
  }
}))

const pieOptions = computed(() => ({
  tooltip: {
    trigger: 'item'
  },
  legend: {
    bottom: '0',
    left: 'center'
  },
  series: [
    {
      name: '分类分布',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 10,
        borderColor: '#fff',
        borderWidth: 2
      },
      label: {
        show: false,
        position: 'center'
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 20,
          fontWeight: 'bold'
        }
      },
      labelLine: {
        show: false
      },
      data: dataStore.distribution
    }
  ]
}))
</script>

<style scoped>
.dashboard {
  background: #f7f8fa;
  min-height: 100vh;
  padding-bottom: 60px;
}
.content {
  padding: 16px;
}
.chart-section {
  background: #fff;
  margin-top: 16px;
  padding: 16px;
  border-radius: 8px;
}
.section-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #333;
}
</style>
