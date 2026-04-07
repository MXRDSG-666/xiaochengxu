Page({
  data: {
    userInfo: null
  },
  
  onLoad() {
    // 检查本地是否有用户信息
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.setData({ userInfo })
    }
  },
  
  login() {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        this.setData({ userInfo: res.userInfo })
        wx.setStorageSync('userInfo', res.userInfo)
      }
    })
  },
  
  goToPage(e) {
    const page = e.currentTarget.dataset.page
    wx.showToast({ title: `跳转${page}`, icon: 'none' })
  }
})