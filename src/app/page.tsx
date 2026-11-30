import { Deploy } from '@/components/landing/deploy'
import { FeatureGrid } from '@/components/landing/feature-grid'
import { Hero } from '@/components/landing/hero'
import { NavBar } from '@/components/landing/nav-bar'
import { NoticeBar } from '@/components/landing/notice-bar'
import { PlatformGrid } from '@/components/landing/platform-grid'
import { Screenshots } from '@/components/landing/screenshots'
import { SiteFooter } from '@/components/landing/site-footer'
import { SITE_NAME, SITE_URL } from '@/config/site'

// 结构化数据（WebSite + Organization）：让搜索与聚合器拿到「是什么 / 哪个
// 仓库 / 作者谁」，与页面文案同源；单页站无内页，@graph 平铺即可。
const SITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
      description: '聚合微博、知乎、B 站、抖音、GitHub 等 47 个平台热榜的纯前端单页应用',
      inLanguage: 'zh-CN',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'baiwumm',
      url: 'https://baiwumm.com',
      sameAs: ['https://github.com/baiwumm'],
    },
  ],
}

// 单页七段（2026-11-30 设计定稿）：导航 → Hero → 功能亮点 → 平台网格 →
// 实例截图 → 自部署 → Footer。页面级 metadata 由根布局统一提供。
export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <script dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }} type="application/ld+json" />
      <NavBar />
      <NoticeBar />
      <main className="flex-1">
        <Hero />
        <FeatureGrid />
        <PlatformGrid />
        <Screenshots />
        <Deploy />
      </main>
      <SiteFooter />
    </div>
  )
}
