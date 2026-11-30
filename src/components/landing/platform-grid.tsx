// 平台网格：七大分类 × 47 个平台清单，名称 + 榜单类型。纯静态展示，
// 数据与主应用 hotItemsConfig 同源维护（见 src/config/platforms.ts）。

import type { ReactNode } from 'react'

import { BookOpen, ChartLineArrowUp, Display, Gear, Hashtag, Heart, Puzzle } from '@gravity-ui/icons'
import { Typography } from '@heroui/react'

import { SectionHeader } from './section-header'
import { PLATFORM_CATEGORIES, PLATFORM_COUNT, type PlatformCategory } from '@/config/platforms'

/** 分类图标：与分类语义一一对应，仅装饰 */
const CATEGORY_ICONS: Record<PlatformCategory['category'], ReactNode> = {
  资讯综合: <Hashtag className="size-4" />,
  社区讨论: <Heart className="size-4" />,
  财经: <ChartLineArrowUp className="size-4" />,
  科技数码: <Gear className="size-4" />,
  影音娱乐: <Display className="size-4" />,
  阅读: <BookOpen className="size-4" />,
  游戏: <Puzzle className="size-4" />,
}

export function PlatformGrid() {
  return (
    <section className="border-t border-default/50">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:py-20">
        <SectionHeader
          eyebrow="Sources"
          sub="持续维护的上游解析器，一个配置项就是一个榜单；下线平台会同步从这里移除。"
          title={`覆盖 ${PLATFORM_COUNT} 个平台`}
        />
        <div className="mt-10 flex flex-col gap-8">
          {PLATFORM_CATEGORIES.map(({ category, children }) => (
            <div key={category} className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex size-7 items-center justify-center rounded-md border border-default/50 text-accent">
                  {CATEGORY_ICONS[category]}
                </span>
                <Typography type="body-sm" weight="semibold">
                  {category}
                </Typography>
                <Typography className="tabular-nums" color="muted" type="body-xs">
                  {children.length} 个
                </Typography>
              </div>
              <div className="flex flex-wrap gap-2">
                {children.map(({ label, tip }) => (
                  <span
                    key={label}
                    className="flex items-center gap-2 rounded-full border border-default/50 bg-surface/40 px-3 py-1.5 transition-colors hover:border-accent/40"
                  >
                    <Typography type="body-xs" weight="medium">
                      {label}
                    </Typography>
                    <Typography className="text-muted" type="body-xs">
                      {tip}
                    </Typography>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
