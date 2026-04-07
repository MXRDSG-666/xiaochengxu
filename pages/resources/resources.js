Page({
  data: {
    currentCategory: 'all',
    resources: [
      { 
        id: 1, 
        cover: '📗', 
        title: '2025王道数据结构', 
        desc: '课后习题详解+知识点总结',
        type: '百度网盘',
        time: '2026-04-01'
      },
      { 
        id: 2, 
        cover: '📘', 
        title: '408历年真题合集', 
        desc: '2009-2025年真题+详细解析',
        type: '夸克网盘',
        time: '2026-03-28'
      },
      { 
        id: 3, 
        cover: '📙', 
        title: '操作系统思维导图', 
        desc: '全章知识点梳理，便于记忆',
        type: '百度网盘',
        time: '2026-03-25'
      }
    ]
  },
  
  switchCategory(e) {
    this.setData({ currentCategory: e.currentTarget.dataset.cat })
  },
  
  onSearch(e) {
    console.log('搜索:', e.detail.value)
  },
  
  openResource() {
    wx.showToast({ title: '跳转网盘链接', icon: 'none' })
  }
})