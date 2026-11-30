// 功能亮点：六格网格，文案自根 README 提炼（纯聚合前端 / 平台覆盖 / 暗色
// 模式 / 三层缓存 / 自部署 / 开源）。

import type { ReactNode } from 'react'

import { ChartLineArrowUp, Database, Globe, Moon, Rocket, Star } from '@gravity-ui/icons'
import { Typography } from '@heroui/react'

import { SectionHeader } from './section-header'
import { PLATFORM_COUNT } from '@/config/platforms'

interface Feature {
  icon: ReactNode
  title: string
  desc: string
}

const FEATURES: Feature[] = [
  {
    icon: <Globe className="size-5" />,
    title: `${PLATFORM_COUNT} 个平台全覆盖`,
    desc: '资讯、社区、财经、科技、影音、阅读、游戏七大分类，微博、知乎、B 站、抖音、GitHub 等主流平台热门内容一页聚合。',
  },
  {
    icon: <Database className="size-5" />,
    title: '纯聚合前端',
    desc: '无数据库、无自建后端：数据由 Next.js Route Handlers 在服务端抓取各平台上游接口，统一格式后返回客户端渲染。',
  },
  {
    icon: <Moon className="size-5" />,
    title: '暗色模式',
    desc: '深浅主题跟随系统，精心调校的暗色配色，夜间刷榜不刺眼。',
  },
  {
    icon: <ChartLineArrowUp className="size-5" />,
    title: '三层缓存，快且省',
    desc: '客户端门控缓存 + 服务端缓存窗口 + CDN 边缘缓存层层兜底；卡片进入视口才按需拉取，重复访问接近零请求。',
  },
  {
    icon: <Rocket className="size-5" />,
    title: '自部署友好',
    desc: 'Fork 仓库导入 Vercel 即得完整应用；API 层为 Next.js 原生路由，EdgeOne Pages / 自托管等任何可运行 Node.js 的托管皆可部署。',
  },
  {
    icon: <Star className="size-5" />,
    title: '开源免费',
    desc: 'MIT 协议，代码完全开源，欢迎 Star、Issue 与 PR。',
  },
]

export function FeatureGrid() {
  return (
    <section className="border-t border-default/50">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeader
          eyebrow="Features"
          sub="没有账号体系、没有信息流推荐，只做一件事：把全网热榜干净地放到同一页。"
          title="为什么选今日热榜"
        />
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon, title, desc }) => (
            <div
              key={title}
              className="flex flex-col gap-3 rounded-xl border border-default/50 bg-surface/40 p-5 transition-colors hover:border-accent/40"
            >
              <span className="flex size-9 items-center justify-center rounded-lg border border-default/50 text-accent">
                {icon}
              </span>
              <Typography type="body-sm" weight="semibold">
                {title}
              </Typography>
              <Typography className="text-balance" color="muted" type="body-xs">
                {desc}
              </Typography>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
