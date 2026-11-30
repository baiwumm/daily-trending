// 实例截图：在线 demo（NEXT_PUBLIC_DEMO_URL，当前 Trae 实例）的真实界面，
// 构建前用浏览器自动化截取到 public/screenshots/。loading="lazy" 不拖首屏。

import { Typography } from '@heroui/react'

import { SectionHeader } from './section-header'

export function Screenshots() {
  return (
    <section className="border-t border-default/50">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeader
          eyebrow="Preview"
          sub="在线实例的真实界面截图，数据每一刻都在更新。"
          title="产品预览"
        />
        <figure className="mt-10 flex flex-col gap-3">
          <div className="overflow-hidden rounded-xl border border-default/50 bg-surface/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="今日热榜首页顶部：多张平台热榜卡片与真实数据"
              className="w-full"
              loading="lazy"
              src="/screenshots/home-top.png"
            />
          </div>
          <figcaption className="flex items-center gap-2">
            <span className="size-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
            <Typography color="muted" type="body-xs">
              首页 · 全部榜单一页聚合
            </Typography>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
