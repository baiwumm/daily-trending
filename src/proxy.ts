import type { NextRequest } from 'next/server'

import { NextResponse } from 'next/server'

/**
 * 爬虫/脚本 UA 清单（自 Edge Functions 时代 _lib.js 的 BOT_UA_RE 移植）：
 * 搜索引擎爬虫、AI 爬虫、SEO 工具、安全扫描器与常见脚本 HTTP 客户端。
 * /api/* 只服务前端榜单消费，爬虫抓取只耗托管配额不产生价值，直接拒绝
 */
const BOT_UA_RE =
  /(?:bot|spider|crawl|slurp|bytespider|petalbot|yisou|datespider|okhttp|python-requests|python-urllib|aiohttp|httpx|go-http-client|java\/|curl\/|wget|axios|scrapy|headlesschrome|lighthouse|pagespeed|gptbot|claudebot|anthropic-ai|perplexitybot|oai-searchbot|meta-externalagent|meta-webindexer|dataforseo|ahrefs|semrush|mj12bot|dotbot|megaindex|seostar|serpstat|buzzsumo|feedly|rss|feedfetcher|arkwright|checkmarknetwork|serpcluster|nanobot|zpider|survey|monitor|scanner|fuzz|nuclei|masscan|zmap|dirbuster|nmap|sqlmap|nikto|acunetix|netsparker|qualys)/i

/** 判断请求是否来自爬虫/脚本：无 UA 也视为脚本（浏览器必带 UA） */
function isBotRequest(request: NextRequest): boolean {
  const ua = request.headers.get('user-agent') ?? ''

  return ua === '' || BOT_UA_RE.test(ua)
}

/**
 * 爬虫早退响应：429（前端已有「请求过于频繁」文案处理）+ 不缓存，
 * 避免拒绝响应被 CDN 钉住殃及正常 UA
 */
function botRejectResponse(): NextResponse {
  return NextResponse.json(
    { msg: '请求过于频繁', code: 429, timestamp: Date.now() },
    {
      status: 429,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    },
  )
}

/**
 * 全局代理（Next 16 起由 middleware 更名）：/api/* 入口 UA 门控，
 * 正常浏览器 UA 与手动刷新 ?t= 不受影响
 */
export function proxy(request: NextRequest) {
  if (isBotRequest(request)) {
    return botRejectResponse()
  }
}

export const config = {
  matcher: '/api/:path*',
}
