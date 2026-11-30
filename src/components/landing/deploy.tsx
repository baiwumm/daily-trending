// 自部署：三步卡片（fork → Vercel 导入 → 完成）+ 托管说明。
// fork 用户走平台默认 Next 构建即得完整 app（根 edgeone.json 仅本落地页
// 分支存在，不影响 fork 默认流程）。

import { CloudArrowUpIn, LogoGithub, Rocket } from '@gravity-ui/icons'
import { Typography } from '@heroui/react'

import { SectionHeader } from './section-header'
import { REPO_URL } from '@/config/site'

const STEPS = [
  {
    icon: <LogoGithub className="size-5" />,
    title: 'Fork 仓库',
    desc: '在 GitHub 上将 daily-trending Fork 到自己的账号，零配置改动。',
  },
  {
    icon: <CloudArrowUpIn className="size-5" />,
    title: '导入 Vercel',
    desc: '在 vercel.com/new 导入仓库，自动识别 Next.js 并完成构建，无需任何自定义配置。',
  },
  {
    icon: <Rocket className="size-5" />,
    title: '完成部署',
    desc: '构建产出一个完整应用：页面与全部榜单 API 同时就绪，开箱即用。',
  },
]

export function Deploy() {
  return (
    <section id="self-host" className="scroll-mt-14 border-t border-default/50">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeader
          eyebrow="Self-host"
          sub="整个项目就是一个标准的 Next.js 应用，没有私有依赖。"
          title="三步自部署"
        />
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {STEPS.map(({ icon, title, desc }, index) => (
            <div key={title} className="flex flex-col gap-3 rounded-xl border border-default/50 bg-surface/40 p-5">
              <div className="flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-lg border border-default/50 text-accent">
                  {icon}
                </span>
                <Typography className="text-3xl font-semibold text-default tabular-nums" type="body-sm">
                  {String(index + 1).padStart(2, '0')}
                </Typography>
              </div>
              <Typography type="body-sm" weight="semibold">
                {title}
              </Typography>
              <Typography className="text-balance" color="muted" type="body-xs">
                {desc}
              </Typography>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-xl border border-default/50 bg-surface/20 p-5">
          <Typography className="text-balance" color="muted" type="body-xs">
            API 层为 Next.js 原生 Route Handlers：除 Vercel 外，EdgeOne Pages /
            Trae / 自托管服务器等任何可运行 Node.js 的托管平台皆可部署。仓库与部署说明见{' '}
            <a
              className="text-accent underline-offset-4 hover:underline"
              href={`${REPO_URL}#readme`}
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub README
            </a>
            。
          </Typography>
        </div>
      </div>
    </section>
  )
}
