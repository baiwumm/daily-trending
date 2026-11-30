import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import '@/app/globals.css'

import { SITE_DESC, SITE_NAME, SITE_URL } from '@/config/site'

// 全站 SEO 基座只在这一处（单页站，页面级 metadata 不另声明）。
// GSC/Bing/百度/字节验证标记沿用主应用已配置的值（公开信息，非机密）——
// 域名不变换页面形态，原验证继续有效。
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - 看看全网都在聊什么`,
    template: `%s - ${SITE_NAME}`,
  },
  description: SITE_DESC,
  keywords: ['今日热榜', '全网热榜', '微博热榜', '知乎热榜', 'B站热榜', '抖音热榜', '热榜聚合'],
  applicationName: SITE_NAME,
  authors: [{ name: 'baiwumm', url: 'https://baiwumm.com' }],
  creator: 'baiwumm',
  publisher: 'baiwumm',
  category: 'technology',
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `${SITE_NAME} - 看看全网都在聊什么`,
    description: SITE_DESC,
    url: '/',
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary',
    title: `${SITE_NAME} - 看看全网都在聊什么`,
    description: SITE_DESC,
  },
  icons: {
    icon: [{ url: '/logo.svg', type: 'image/svg+xml' }],
  },
  formatDetection: { telephone: false, address: false, email: false },
  verification: {
    google: '4YBtBTmg5H9MGoyvCmvEeJx8viyBPjLnK4INCHT9SQs',
    other: {
      'msvalidate.01': '6DEA985B20CA4A215DAC4EA659011A8A',
      'baidu-site-verification': 'codeva-kYzuuOyYCZ',
      'bytedance-verification-code': 'oPgCIrgBz/3Lhr9BoNE2',
    },
  },
}

export const viewport: Viewport = {
  // 暗色单主题：地址栏与浏览器 UI 跟随页面底色（oklch(12% 0.0015 30.44) 近似值）
  themeColor: '#1f1d1c',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className="dark" lang="zh-CN" suppressHydrationWarning>
      <body className="bg-background text-foreground flex min-h-screen flex-col antialiased">
        {children}
      </body>
    </html>
  )
}
