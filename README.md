# Image Background Remover Web

> 🖼️ 图片背景移除工具 - Web 界面版本

基于 Next.js + Tailwind CSS 构建的图片背景移除工具 Web 界面。

## ✨ 功能特性

- 🎯 **拖拽上传** - 支持拖拽图片到上传区域
- 🤖 **AI 处理** - 使用 rembg AI 模型自动移除背景
- 📥 **一键下载** - 处理后直接下载透明背景 PNG
- 📱 **响应式设计** - 完美适配手机和电脑

## 🛠️ 技术栈

- **前端**: Next.js 15 + React 19 + TypeScript
- **样式**: Tailwind CSS
- **后端**: Next.js API Routes
- **AI 处理**: Python rembg

## 🚀 快速开始

### 前置要求

1. 安装 Node.js (v18+)
2. 安装 Python 3.9+
3. 安装 rembg 库:
   ```bash
   pip install rembg
   ```

### 安装依赖

```bash
cd image-bg-remover-web
npm install
```

### 启动开发服务器

```bash
npm run dev
```

打开浏览器访问: http://localhost:3000

### 构建生产版本

```bash
npm run build
npm start
```

## 📁 项目结构

```
image-bg-remover-web/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── remove-bg/
│   │   │       └── route.ts    # API 端点
│   │   ├── globals.css         # 全局样式
│   │   ├── layout.tsx          # 布局组件
│   │   └── page.tsx            # 主页面
│   └── ...
├── public/                     # 静态资源
├── next.config.mjs             # Next.js 配置
├── tailwind.config.ts          # Tailwind 配置
├── tsconfig.json               # TypeScript 配置
└── package.json                # 项目依赖
```

## 🌐 部署

### Vercel 部署（推荐）

1. 推送代码到 GitHub
2. 在 Vercel 导入项目
3. 一键部署

**注意**: Vercel Serverless 环境不支持 Python，需要使用外部 API 服务（如 remove.bg API）或部署到支持 Python 的平台。

### 自托管部署

```bash
npm run build
npm start
```

## 📖 学习资源

- [Next.js 官方文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [rembg GitHub](https://github.com/danielgatis/rembg)

## 📄 License

MIT License

## 👤 作者

- GitHub: [@duw291269-max](https://github.com/duw291269-max)
