import { defineStore } from 'pinia'

export const useDataStore = defineStore('data', {
  state: () => ({
    stats: {
      totalUsers: 12500,
      todayActive: 850,
      totalRevenue: 52300,
      newOrders: 120
    },
    trendData: [
      { date: '2023-10-01', value: 120 },
      { date: '2023-10-02', value: 150 },
      { date: '2023-10-03', value: 180 },
      { date: '2023-10-04', value: 140 },
      { date: '2023-10-05', value: 210 },
      { date: '2023-10-06', value: 250 },
      { date: '2023-10-07', value: 300 }
    ],
    distribution: [
      { name: '类别A', value: 40 },
      { name: '类别B', value: 30 },
      { name: '类别C', value: 20 },
      { name: '类别D', value: 10 }
    ],
    recordList: [
      { id: 1, name: '记录001', value: 100, date: '2023-10-07 10:00', status: '正常' },
      { id: 2, name: '记录002', value: 200, date: '2023-10-07 11:30', status: '异常' },
      { id: 3, name: '记录003', value: 150, date: '2023-10-07 12:15', status: '正常' },
      { id: 4, name: '记录004', value: 300, date: '2023-10-07 14:00', status: '正常' },
      { id: 5, name: '记录005', value: 50, date: '2023-10-07 15:45', status: '异常' },
      { id: 6, name: '记录006', value: 120, date: '2023-10-07 16:20', status: '正常' },
      { id: 7, name: '记录007', value: 180, date: '2023-10-07 17:00', status: '正常' },
      { id: 8, name: '记录008', value: 220, date: '2023-10-07 18:30', status: '正常' }
    ]
  }),
  getters: {
    getStats: (state) => state.stats,
    getTrendData: (state) => state.trendData,
    getDistribution: (state) => state.distribution,
    getRecordList: (state) => state.recordList
  }
})
