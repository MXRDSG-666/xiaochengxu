Page({
  data: {
    hasPartner: true,
    partner: {
      avatar: '/images/default-avatar.png',
      nickname: '考研小王',
      todayRate: 80,
      mutualDays: 15,
      myRate: 85,
      partnerRate: 78
    },
    medals: [
      { name: '早起鸟', icon: '🌅' },
      { name: '全勤王', icon: '👑' },
      { name: '坚持者', icon: '💪' },
      { name: '学霸', icon: '📚' }
    ]
  },
  
  invitePartner() {
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage']
    })
    wx.showModal({
      title: '邀请搭子',
      content: '分享小程序给好友，一起打卡学习！',
      showCancel: false
    })
  },
  
  viewPartnerDetail() {
    wx.showToast({ title: '查看搭子详情', icon: 'none' })
  }
})