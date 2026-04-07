Page({
  data: {
    tasks: [
      { id: 1, time: '08:00-10:00', name: '数据结构-线性表', note: '王道P1-P30', done: false },
      { id: 2, time: '10:00-12:00', name: '计算机组成原理', note: '数据的表示', done: false },
      { id: 3, time: '14:00-16:00', name: '操作系统', note: '进程管理', done: true },
      { id: 4, time: '16:00-18:00', name: '计算机网络', note: '物理层', done: false },
      { id: 5, time: '19:00-21:00', name: '英语阅读', note: '真题2010年', done: false }
    ]
  },
  
  // 切换任务状态
  toggleTask(e) {
    const id = e.currentTarget.dataset.id
    const tasks = this.data.tasks.map(task => {
      if (task.id === id) {
        task.done = !task.done
      }
      return task
    })
    this.setData({ tasks })
  },
  
  switchPlan() {
    wx.showToast({ title: '切换计划功能开发中', icon: 'none' })
  },
  
  viewStats() {
    wx.showToast({ title: '统计功能开发中', icon: 'none' })
  }
})