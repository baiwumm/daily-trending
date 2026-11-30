// 静态导出的自定义 404：给老收录链接与失效路径一个指路出口。
// 当初拍板「不做自动跳转」——这里只放入口链接，不重定向。

import { ArrowUpRight } from '@gravity-ui/icons'
import { Typography } from '@heroui/react'
import Link from 'next/link'

import { ExternalButton } from '@/components/landing/external-button'
import { DEMO_URL, SITE_NAME } from '@/config/site'

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-24 text-center">
      <div className="flex items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="size-7" height={28} src="/logo.svg" width={28} />
        <Typography className="leading-tight" type="h6" weight="semibold">
          {SITE_NAME}
        </Typography>
      </div>
      <Typography className="text-7xl tabular-nums" weight="semibold">
        404
      </Typography>
      {/* Typography 默认 align-start 会盖掉父级 text-center，逐个显式居中；
          说明文案拆成两条独立行，避免自动换行拆词（如「社/区托管」） */}
      <Typography className="text-center" type="body-sm">
        页面不存在，或已随原在线服务迁移下线。
      </Typography>
      <Typography className="text-center" color="muted" type="body-xs">
        <span className="block">本项目现以源码与自部署为主。</span>
        <span className="block">演示实例由社区托管，也可 Fork 仓库一键自建完整应用。</span>
      </Typography>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <ExternalButton href={DEMO_URL} size="lg" variant="primary">
          在线体验
          <ArrowUpRight className="size-4" />
        </ExternalButton>
        <Link
          className="text-muted text-sm underline-offset-4 transition-colors hover:text-accent hover:underline"
          href="/"
        >
          返回首页
        </Link>
      </div>
    </main>
  )
}
