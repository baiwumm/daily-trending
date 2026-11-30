// 平台清单：与主应用 src/config/hot-list.tsx 的 hotItemsConfig 同源维护
// （label/tip 手工同步，落地页仅展示用、不参与路由）。改主应用配置时请同步此处。
export interface PlatformItem {
  label: string
  tip: string
}

export interface PlatformCategory {
  category: string
  children: PlatformItem[]
}

export const PLATFORM_CATEGORIES: PlatformCategory[] = [
  {
    category: '资讯综合',
    children: [
      { label: '微博', tip: '热搜榜' },
      { label: '今日头条', tip: '热榜' },
      { label: '百度', tip: '热搜榜' },
      { label: '腾讯新闻', tip: '热点榜' },
      { label: '网易新闻', tip: '热榜' },
      { label: '夸克', tip: '今日热点' },
      { label: '澎湃新闻', tip: '热榜' },
      { label: '知乎日报', tip: '推荐榜' },
      { label: '新浪新闻', tip: '热点榜' },
    ],
  },
  {
    category: '社区讨论',
    children: [
      { label: '知乎', tip: '热榜' },
      { label: '百度贴吧', tip: '热议榜' },
      { label: '虎扑', tip: '步行街热帖' },
      { label: '人人都是产品经理', tip: '热榜' },
      { label: '什么值得买', tip: '热榜' },
    ],
  },
  {
    category: '财经',
    children: [
      { label: '同花顺', tip: '热榜' },
      { label: '东方财富', tip: '快讯' },
      { label: '财联社', tip: '热榜' },
      { label: '华尔街见闻', tip: '热文榜' },
      { label: '金十数据', tip: '快讯' },
    ],
  },
  {
    category: '科技数码',
    children: [
      { label: 'Github', tip: '热门仓库' },
      { label: '稀土掘金', tip: '热榜' },
      { label: 'HelloGithub', tip: '精选' },
      { label: 'CSDN', tip: '热榜' },
      { label: '36氪', tip: '24小时热榜' },
      { label: '虎嗅', tip: '最新资讯' },
      { label: '爱范儿', tip: '快讯' },
      { label: '少数派', tip: '热门文章' },
      { label: 'IT之家', tip: '热榜' },
      { label: '懂车帝', tip: '今日要闻' },
    ],
  },
  {
    category: '影音娱乐',
    children: [
      { label: '哔哩哔哩', tip: '热门榜' },
      { label: '抖音', tip: '热点榜' },
      { label: '快手', tip: '热榜' },
      { label: 'AcFun', tip: '热榜' },
      { label: '豆瓣电影', tip: '新片榜' },
      { label: '网易云音乐', tip: '热歌榜' },
      { label: 'QQ 音乐', tip: '热歌榜' },
    ],
  },
  {
    category: '阅读',
    children: [
      { label: '微信读书', tip: '飙升榜' },
      { label: '百度百科', tip: '历史上的今天' },
      { label: '豆瓣读书', tip: '热门图书' },
      { label: '晋江文学城', tip: '总分榜' },
    ],
  },
  {
    category: '游戏',
    children: [
      { label: 'Steam', tip: '热销榜' },
      { label: '英雄联盟', tip: '更新公告' },
      { label: '和平精英', tip: '官方资讯' },
      { label: '永劫无间', tip: '官方资讯' },
      { label: '原神', tip: '官方公告' },
      { label: '绝区零', tip: '官方公告' },
      { label: '明日方舟', tip: '官方公告' },
    ],
  },
]

/** 平台总数（网格与文案共用，勿写死数字） */
export const PLATFORM_COUNT = PLATFORM_CATEGORIES.reduce((sum, { children }) => sum + children.length, 0)
