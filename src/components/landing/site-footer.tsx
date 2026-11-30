// Footer：品牌 + 资源链接（仓库 / Issues / License / 作者 / 在线体验）+
// 备案小字。文本链接 hover 主题色。

import { ChartLineArrowUp, LogoGithub } from '@gravity-ui/icons'
import { Typography } from '@heroui/react'
import Link from 'next/link'

import { AUTHOR_URL, DEMO_URL, ISSUES_URL, LICENSE_URL, REPO_URL, SITE_NAME } from '@/config/site'

const LINKS = [
  { label: 'GitHub', href: REPO_URL, external: true },
  { label: 'Issues', href: ISSUES_URL, external: true },
  { label: 'MIT License', href: LICENSE_URL, external: true },
  { label: '作者', href: AUTHOR_URL, external: true },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-default/50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link aria-label={SITE_NAME} className="flex items-center gap-2.5" href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="" className="size-7 shrink-0" height={28} src="/logo.svg" width={28} />
            <Typography className="leading-tight" type="h6" weight="semibold">
              {SITE_NAME}
            </Typography>
            <Typography className="hidden text-muted sm:inline" type="body-xs">
              看看全网都在聊什么
            </Typography>
          </Link>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {LINKS.map(({ label, href }) => (
              <a
                key={label}
                className="text-muted text-xs underline-offset-4 transition-colors hover:text-accent hover:underline"
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {label}
              </a>
            ))}
            <a
              className="flex items-center gap-1.5 text-muted text-xs underline-offset-4 transition-colors hover:text-accent hover:underline"
              href={DEMO_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              <ChartLineArrowUp className="size-3.5" />
              在线体验
            </a>
            <a
              aria-label="GitHub 仓库"
              className="text-muted transition-colors hover:text-accent"
              href={REPO_URL}
              rel="noopener noreferrer"
              target="_blank"
            >
              <LogoGithub className="size-4" />
            </a>
          </nav>
        </div>

        <div className="flex flex-col gap-1 border-t border-default/50 pt-5 text-[11px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <Typography className="text-[11px] text-muted" type="body-xs">
            © 2026 baiwumm · MIT License
          </Typography>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {/* 备案链接带官方图标（参考 token-usage landing：14px 图标 + hover 主题色），公安备案直链查询页 */}
            <a
              className="group inline-flex items-center gap-1"
              href="https://beian.miit.gov.cn/"
              rel="noopener noreferrer"
              target="_blank"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt=""
                aria-hidden="true"
                className="size-3.5 shrink-0"
                height={14}
                loading="lazy"
                src="/beian/icp.png"
                width={14}
              />
              <Typography
                className="transition-colors group-hover:text-accent"
                color="muted"
                type="body-xs"
              >
                粤ICP备2023007649号
              </Typography>
            </a>
            <a
              className="group inline-flex items-center gap-1"
              href="https://beian.mps.gov.cn/#/query/webSearch?code=44030402006402"
              rel="noopener noreferrer"
              target="_blank"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt=""
                aria-hidden="true"
                className="size-3.5 shrink-0"
                height={14}
                loading="lazy"
                src="/beian/gongan.png"
                width={14}
              />
              <Typography
                className="transition-colors group-hover:text-accent"
                color="muted"
                type="body-xs"
              >
                粤公网安备44030402006402号
              </Typography>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
