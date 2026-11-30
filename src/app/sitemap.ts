import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/config/site'

// output: "export" 下静态导出要求显式声明
export const dynamic = 'force-static'

// 单页站：仅首页一条
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ]
}
