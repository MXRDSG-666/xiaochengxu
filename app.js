App({
  onLaunch() {
    // 初始化云开发
    wx.cloud.init({
      env: 'kaoyande-mimi-2gh0yfjc1b987a18',  // ← 你的环境ID
      traceUser: true
    })
    console.log('云开发初始化成功')
  },
  
  globalData: {
    userInfo: null,
    examDate: '2026-12-21'
  }
})