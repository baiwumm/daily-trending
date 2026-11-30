// 服务迁移公告条：向回访用户交代「原在线应用去向」。低调一行，位于导航
// 下方、随滚动让位；文案口径中性（迁移/政策调整），不示弱、不展开内部细节。

import { Typography } from '@heroui/react'

import { DEMO_URL } from '@/config/site'

export function NoticeBar() {
  return (
    <div className="border-b border-default/50 bg-surface/40">
      <Typography
        className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-2 gap-y-1 px-6 py-2"
        color="muted"
        type="body-xs"
      >
        <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full" style={{ background: 'var(--accent)' }} />
        <span>
          服务迁移：因托管平台额度政策调整，原在线应用已下线。
          <a className="text-accent underline-offset-4 hover:underline" href={DEMO_URL} rel="noopener noreferrer" target="_blank">
            演示实例
          </a>
          由社区托管，也可
          <a className="text-accent underline-offset-4 hover:underline" href="#self-host">
            Fork 仓库一键自建
          </a>
          。
        </span>
      </Typography>
    </div>
  )
}
