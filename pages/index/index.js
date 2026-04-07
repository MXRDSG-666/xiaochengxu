const app = getApp()

Page({
  data: {
    countdownDays: 0
  },
  
  onLoad() {
    this.calculateCountdown()
  },
  
  // 计算倒计时
  calculateCountdown() {
    const examDate = new Date(app.globalData.examDate)
    const today = new Date()
    const diff = examDate - today
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24))
    this.setData({ countdownDays: days })
  },
  
  // 跳转页面
  goToCheckin() {
    wx.switchTab({ url: '/pages/checkin/checkin' })
  },
  goToResources() {
    wx.switchTab({ url: '/pages/resources/resources' })
  },
  goToNews() {
    wx.showToast({ title: '功能开发中', icon: 'none' })
  },
  goToPartner() {
    wx.switchTab({ url: '/pages/partner/partner' })
  }
})