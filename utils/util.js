/**
 * 工具函数集合
 * 考研学习打卡微信小程序 - 通用工具
 */

/**
 * 格式化时间：yyyy-MM-dd
 */
const formatDate = (date) => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`
}

/**
 * 格式化时间：yyyy-MM-dd HH:mm:ss
 */
const formatDateTime = (date) => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()
  return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')} ${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}:${second.toString().padStart(2, '0')}`
}

/**
 * 计算两个日期相差天数
 */
const getDayDiff = (startDate, endDate) => {
  const start = new Date(startDate).getTime()
  const end = new Date(endDate).getTime()
  const diff = end - start
  return Math.ceil(diff / (1000 * 60 * 60 * 24))
}

/**
 * 计算连续打卡天数
 */
const getContinueDays = (clockList) => {
  if (!clockList || clockList.length === 0) return 0
  let days = 0
  const today = new Date()
  const todayStr = formatDate(today)

  for (let i = 0; i < clockList.length; i++) {
    const d = clockList[i].createTime
    const dateStr = formatDate(new Date(d))
    if (dateStr === todayStr) {
      days++
      today.setDate(today.getDate() - 1)
    } else {
      break
    }
  }
  return days
}

/**
 * 格式化百分比
 */
const formatRate = (finish, total) => {
  if (total === 0) return '0%'
  return ((finish / total) * 100).toFixed(0) + '%'
}

/**
 * 获取今日 0 点时间戳
 */
const getTodayTimestamp = () => {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return now.getTime()
}

/**
 * 防抖函数
 */
const debounce = (func, delay = 500) => {
  let timer = null
  return function (...args) {
    clearTimeout(timer)
    timer = setTimeout(() => {
      func.apply(this, args)
    }, delay)
  }
}

module.exports = {
  formatDate,
  formatDateTime,
  getDayDiff,
  getContinueDays,
  formatRate,
  getTodayTimestamp,
  debounce
}