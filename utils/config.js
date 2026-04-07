// 408考研科目常量
export const SUBJECT_408 = [
  { id: 1, name: '数据结构' },
  { id: 2, name: '计算机组成原理' },
  { id: 3, name: '操作系统' },
  { id: 4, name: '计算机网络' }
];
// 考研关键日程（可后续在云数据库配置，此处为默认值）
export const EXAM_SCHEDULE = {
  signUp: '2025-10-20', // 报名时间
  exam: '2026-01-10',   // 初试时间
  score: '2026-02-28'   // 成绩公布
};
// 云数据库集合名称
export const DB_COLLECTION = {
  CLOCK: 'clock_record', // 打卡记录
  PARTNER: 'partner_bind',// 搭子绑定
  RESOURCE: '408_resource',// 408资源
  INFO: 'exam_info',// 考研资讯
  USER: 'user_info'// 用户信息
};
// 搭子勋章解锁条件
export const BADGE_RULE = {
  7: '408备考搭子7天打卡达成',
  30: '408备考搭子30天打卡达成'
};