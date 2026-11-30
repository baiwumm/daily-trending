import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/config/site'

// output: "export" 下静态导出要求显式声明
export const dynamic = 'force-static'

// 全站 allow：落地页是纯静态内容页，欢迎所有爬虫（API 已随主应用下线）
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
