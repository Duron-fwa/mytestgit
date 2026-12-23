export const baby = {
  name: 'A宝',
  daysSinceBirth: 46,
  ageLabel: '一月龄',
  ageDetail: '1个月零15天',
  feeding: '配方奶',
  totalRecords: 3,
  profileCount: 1,
}

export const vaccineInfo = {
  dateHeader: '12月23日 周三 农历十一月十五',
  last: {
    name: '卡介苗',
    dose: '第1/1针',
    date: '12月15日',
  },
  next: {
    name: '脊灰灭活',
    dose: '第1/4针',
    date: '1月8日',
    daysLeft: 16,
  },
}

export const recentLogs = [
  { date: '12/15 09:00', type: '疫苗', detail: '卡介苗' },
  { date: '12/12 09:00', type: '疫苗', detail: '乙肝疫苗' },
]

export const quickActions = [
  { id: 'feed', label: '喂奶', emoji: '🍼' },
  { id: 'open-can', label: '开罐', emoji: '🥫' },
  { id: 'spit', label: '吐奶', emoji: '💧' },
  { id: 'water', label: '喂水', emoji: '🥤' },
  { id: 'pump', label: '吸奶', emoji: '🤱' },
  { id: 'sleep', label: '睡眠', emoji: '😴' },
  { id: 'diaper', label: '尿布', emoji: '🧷' },
  { id: 'bath', label: '洗澡', emoji: '🛁' },
  { id: 'exercise', label: '运动', emoji: '🏃' },
  { id: 'solid', label: '辅食', emoji: '🥣' },
  { id: 'vaccine', label: '疫苗', emoji: '💉' },
  { id: 'temp', label: '体温', emoji: '🌡️' },
  { id: 'jaundice', label: '黄疸', emoji: '💛' },
  { id: 'growth', label: '成长', emoji: '📏' },
  { id: 'supplement', label: '补剂', emoji: '💊' },
  { id: 'medicine', label: '用药', emoji: '🩹' },
]

export const pillActions = [
  { id: 'white-noise', label: '白噪音哄睡', active: true },
  { id: 'growth', label: '成长中心', active: false },
  { id: 'butler', label: '育儿管家', active: false },
  { id: 'more', label: '更多', active: false },
]

export const recordCategories = [
  '全部',
  '喂奶',
  '开罐',
  '吐奶',
  '喂水',
  '吸奶',
  '睡眠',
  '尿布',
  '洗澡',
  '运动',
  '辅食',
  '疫苗',
  '体温',
  '黄疸',
  '成长',
  '补剂',
  '用药',
]

export const calendarWeek = [
  { day: '一', date: 21, selected: false },
  { day: '二', date: 22, selected: false },
  { day: '三', date: 23, selected: true },
  { day: '四', date: 24, selected: false },
  { day: '五', date: 25, selected: false },
  { day: '六', date: 26, selected: false },
  { day: '日', date: 27, selected: false },
]

export const analysisCategories = recordCategories.filter((c) => c !== '全部')

export const chartDates = ['12/16', '12/17', '12/18', '12/19', '12/20', '12/21', '12/22', '今天']

export const profileMenu = {
  group1: [
    {
      title: '宝宝档案',
      desc: '查看、添加，最多同时添加8个宝宝记录',
    },
    {
      title: '家人',
      desc: '邀请一起记 · 看谁来过',
    },
  ],
  group2: [
    {
      title: '会员',
      desc: '付费 / 看视频 / 邀请好友',
    },
    {
      title: '设置',
      desc: '白天模式 · 标准字号',
    },
  ],
  group3: [
    {
      title: '问题/建议反馈',
      desc: '添加微信反馈问题或建议',
    },
    {
      title: '推荐给朋友',
      desc: '发给家人或朋友',
    },
    {
      title: '更新记录',
      desc: '查看功能更新说明',
    },
  ],
}