/** @type {import('next').NextConfig} */
const nextConfig = {
  // 允许上传大文件
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
}

export default nextConfig
