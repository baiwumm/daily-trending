// 落地页：纯静态单页，无 /docs、无运行时 API、无登录。
// output: "export" 产物 out/ 交给 EdgeOne Pages 托管（见仓库根 edgeone.json，
// 仅本分支存在）；trailingSlash 让每个路由落为目录 index.html，静态托管
// 无需扩展名改写，根路径 / 不受影响。
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
