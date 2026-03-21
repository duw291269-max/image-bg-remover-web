/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages 适配器配置
  output: 'export',

  // 图片优化配置（Cloudflare Pages 需要）
  images: {
    unoptimized: true,
  },

  // 允许上传大文件
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
}

export default nextConfig
