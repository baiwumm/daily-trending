// 顶部导航：logo 锁定（单行标题）+ 在线体验 / GitHub 两枚图标按钮（新窗口
// 打开），hairline 底边。恒为暗色。

import { ChartLineArrowUp, LogoGithub } from '@gravity-ui/icons'
import { Typography } from '@heroui/react'
import Link from 'next/link'

import { ExternalButton } from './external-button'
import { DEMO_URL, REPO_URL, SITE_NAME } from '@/config/site'

export function NavBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-default/50 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-4 px-6">
        <Link aria-label={SITE_NAME} className="flex min-w-0 items-center gap-2.5" href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" className="size-7 shrink-0" height={28} src="/logo.svg" width={28} />
          <Typography className="leading-tight" type="h6" weight="semibold">
            {SITE_NAME}
          </Typography>
        </Link>

        <div className="ml-auto flex items-center gap-2">
          <ExternalButton ariaLabel="在线体验" href={DEMO_URL} isIconOnly size="sm" variant="outline">
            <ChartLineArrowUp className="size-4" />
          </ExternalButton>
          <ExternalButton ariaLabel="GitHub 仓库" href={REPO_URL} isIconOnly size="sm" variant="outline">
            <LogoGithub className="size-4" />
          </ExternalButton>
        </div>
      </div>
    </header>
  )
}
