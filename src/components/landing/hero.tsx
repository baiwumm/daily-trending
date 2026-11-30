// Hero（2026-11-30）：暗底氛围光 + 左文案右榜单纹样卡（纯装饰，非真实
// 数据），双 CTA = 在线体验（demo 实例）+ GitHub 仓库。区块按 80ms 步进
// blur→clear 淡入（reduced-motion 全局关停）。

import { ArrowUpRight, ChartLineArrowUp } from '@gravity-ui/icons'
import { Typography } from '@heroui/react'

import { ExternalButton } from './external-button'
import { DEMO_URL, REPO_URL } from '@/config/site'
import { PLATFORM_COUNT } from '@/config/platforms'

/** 统计条：全部为可从仓库推导的静态事实，不依赖运行时数据 */
const STATS = [
  { label: '热榜平台', value: `${PLATFORM_COUNT} 个` },
  { label: '内容分类', value: '7 类' },
  { label: '登录要求', value: '无' },
  { label: '开源协议', value: 'MIT' },
]

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* 暗底氛围光：品牌朱橙的低占比 radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(720px circle at 80% 28%, color-mix(in oklab, var(--accent) 14%, transparent), transparent 72%)',
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-16 sm:pt-24">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <Typography
              className="landing-reveal text-[11px] tracking-[0.2em] uppercase text-accent"
              type="body-xs"
              weight="semibold"
            >
              Daily Trending · 全网热榜聚合
            </Typography>
            <Typography
              className="landing-reveal max-w-xl text-balance text-4xl leading-tight sm:text-5xl"
              style={{ animationDelay: '80ms' }}
              type="h1"
              weight="semibold"
            >
              一页看尽全网热点
            </Typography>
            <Typography
              className="landing-reveal max-w-xl text-balance"
              color="muted"
              style={{ animationDelay: '160ms' }}
              type="body-sm"
            >
              聚合微博、知乎、B 站、抖音、GitHub 等 {PLATFORM_COUNT} 个平台的热门内容。纯聚合前端，
              无需登录，打开即看。
            </Typography>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ExternalButton
                className="landing-reveal"
                href={DEMO_URL}
                size="lg"
                style={{ animationDelay: '240ms' }}
                variant="primary"
              >
                在线体验
                <ChartLineArrowUp className="size-4" />
              </ExternalButton>
              <ExternalButton
                className="landing-reveal"
                href={REPO_URL}
                size="lg"
                style={{ animationDelay: '320ms' }}
                variant="outline"
              >
                GitHub
                <ArrowUpRight className="size-4" />
              </ExternalButton>
            </div>
          </div>

          <div className="relative flex min-w-0 flex-1 justify-center lg:justify-end">
            <HeroMotif />
          </div>
        </div>

        <div className="mt-14 border-t border-default/50 pt-8">
          <div className="landing-reveal grid grid-cols-2 gap-8 sm:grid-cols-4" style={{ animationDelay: '400ms' }}>
            {STATS.map(({ label, value }) => (
              <div key={label} className="flex min-w-0 flex-col gap-1">
                <Typography color="muted" type="body-xs">
                  {label}
                </Typography>
                {/* 常规字重（Maple Mono CN 仅 400 字重，semibold 会触发合成加粗，与参考站观感不一致） */}
                <Typography className="text-3xl tabular-nums sm:text-4xl">{value}</Typography>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// 榜单卡片纹样：纯装饰的排行榜形态示意（排名徽标 + 渐弱热度条），不含
// 真实数据，aria-hidden 对辅助技术整体隐藏。
function HeroMotif() {
  const bars = [92, 78, 64, 52, 42]

  return (
    <div
      aria-hidden="true"
      className="landing-reveal w-full max-w-md rounded-xl border border-default/50 bg-surface/60 p-5 shadow-2xl backdrop-blur-sm"
      style={{ animationDelay: '240ms' }}
    >
      <div className="flex items-center gap-2.5 border-b border-default/50 pb-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" className="size-5" height={20} src="/logo.svg" width={20} />
        <Typography type="body-xs" weight="medium">
          热榜卡片 · 形态示意
        </Typography>
        <span className="ml-auto flex items-center gap-1.5 text-[11px] text-muted">
          <span className="size-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
          实时刷新
        </span>
      </div>
      <div className="flex flex-col gap-3 pt-3">
        {bars.map((width, index) => (
          <div key={width} className="flex items-center gap-3">
            <span
              className="w-6 shrink-0 text-center text-[13px] font-semibold tabular-nums"
              style={{ color: index < 3 ? 'var(--accent)' : 'var(--muted)' }}
            >
              {index + 1}
            </span>
            <span className="h-2 flex-1 rounded-[2px]" style={{ background: 'var(--default)' }}>
              <span
                className="block h-full rounded-[2px]"
                style={{
                  width: `${width}%`,
                  background:
                    index === 0
                      ? 'linear-gradient(90deg, var(--accent), color-mix(in oklab, var(--accent) 55%, transparent))'
                      : 'color-mix(in oklab, var(--accent) 30%, var(--default))',
                }}
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
