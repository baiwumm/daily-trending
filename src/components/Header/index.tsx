/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2025-11-19 17:52:08
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2026-10-09 09:06:01
 * @Description: 顶部布局
 */
'use client'
import { HouseFill, LogoGithub } from '@gravity-ui/icons'
import { Button, Description, Tooltip } from '@heroui/react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

import HotSearch from '@/components/HotSearch'
import ThemeSwitcher from '@/components/ThemeSwitcher'
import TimeAndLunar from '@/components/TimeAndLunar'
import pkg from '#/package.json'

// Vercel 最佳实践：HotSettings 含 @dnd-kit 等重依赖，动态导入避免进入首屏 bundle
const HotSettings = dynamic(() => import('@/components/HotSettings'))

export default function Header() {
  const pathname = usePathname()
  // 唯一 h1 归属：首页由品牌位承担，落地页（/hot/[platform]）与 404 有自己的内容 h1，
  // 其余页面品牌位降级为 div，保证一页只有一个 h1（SEO 规范）
  const BrandTag = pathname === '/' ? 'h1' : 'div'

  return (
    <div className="shrink-0 sticky top-0 z-20 backdrop-blur-sm p-4 container mx-auto grid grid-cols-2 sm:grid-cols-3 items-center">
      <div className="flex gap-2 items-center justify-self-start">
        <div className="size-9 relative">
          <Image fill alt="Logo" src="/logo.svg" />
        </div>
        <div>
          <BrandTag className="font-black text-base">{process.env.NEXT_PUBLIC_APP_NAME}</BrandTag>
          <Description className="mt-0.5 hidden sm:block">{process.env.NEXT_PUBLIC_APP_DESC}</Description>
        </div>
      </div>
      <TimeAndLunar />
      <div className="flex gap-1 justify-self-end">
        {/* 全局搜索（Ctrl/⌘+K，触发按钮与 Modal 一体在 HotSearch 内部） */}
        <HotSearch />

        {/* 热榜设置（Tooltip 内置于 HotSettings，只包裹触发按钮；若在此包住整个 Modal，
            弹窗经 portal 渲染后仍在 Tooltip 触发元素之下，弹窗内 hover 会误触发 Tooltip） */}
        <HotSettings />

        {/* 主题切换按钮 */}
        <ThemeSwitcher />
        {/* Github */}
        <Tooltip delay={0}>
          <Button
            isIconOnly
            aria-label="Github"
            size="sm"
            variant="ghost"
            onPress={() => window.open(`https://github.com/${pkg.author.name}/${pkg.name}`)}
          >
            <LogoGithub />
          </Button>
          <Tooltip.Content showArrow>
            <Tooltip.Arrow />
            Github
          </Tooltip.Content>
        </Tooltip>
        {/* 主页 */}
        <Tooltip delay={0}>
          <Button
            isIconOnly
            aria-label="个人主页"
            size="sm"
            variant="ghost"
            onPress={() => window.open(pkg.author.url)}
          >
            <HouseFill />
          </Button>
          <Tooltip.Content showArrow>
            <Tooltip.Arrow />
            个人主页
          </Tooltip.Content>
        </Tooltip>
      </div>
    </div>
  )
}
