# Image Background Remover Web

> 🖼️ 图片背景移除工具 - Web 界面版本

基于 Next.js + Tailwind CSS 构建的图片背景移除工具 Web 界面。

## ✨ 功能特性

- 🎯 **拖拽上传** - 支持拖拽图片到上传区域
- 🤖 **AI 处理** - 使用 remove.bg API 自动移除背景
- 📥 **一键下载** - 处理后直接下载透明背景 PNG
- 📱 **响应式设计** - 完美适配手机和电脑

## 🛠️ 技术栈

- **前端**: Next.js 15 + React 19 + TypeScript
- **样式**: Tailwind CSS
- **后端**: Next.js API Routes
- **AI 处理**: remove.bg API

## 🚀 快速开始

### 前置要求

1. 安装 Node.js (v18+)
2. 获取 remove.bg API Key: https://www.remove.bg/api
   - 免费账号每月 50 张额度

### 安装依赖

```bash
cd image-bg-remover-web
npm install
```

### 配置环境变量

1. 复制 `.env.example` 为 `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. 编辑 `.env.local`，填入你的 API Key:
   ```env
   REMOVE_BG_API_KEY=your_api_key_here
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
├── .env.example               # 环境变量示例
├── next.config.mjs             # Next.js 配置
├── tailwind.config.ts          # Tailwind 配置
├── tsconfig.json               # TypeScript 配置
└── package.json                # 项目依赖
```

## 🌐 Cloudflare Pages 部署

### 方式一：通过 Cloudflare Dashboard（推荐）

1. **登录 Cloudflare Dashboard**
   - 访问: https://dash.cloudflare.com/
   - 选择你的账户

2. **创建 Pages 项目**
   - 进入 "Workers & Pages" → "Create application"
   - 选择 "Pages" → "Connect to Git"

3. **授权 GitHub**
   - 点击 "Install & Authorize" 授权 Cloudflare 访问你的 GitHub
   - 选择 `duw291269-max/image-bg-remover-web` 仓库

4. **配置构建设置**
   - **Framework preset**: Next.js
   - **Build command**: `npm run build`
   - **Build output directory**: `.next`

5. **添加环境变量**
   - 在 "Environment variables" 中添加:
     - `REMOVE_BG_API_KEY` = 你的 remove.bg API Key
   - 在 "Production" 和 "Preview" 环境都添加

6. **部署**
   - 点击 "Save and Deploy"
   - 等待构建完成（首次约 2-3 分钟）
   - 访问生成的 URL

### 更新部署

每次推送到 `main` 分支会自动触发重新部署。

### 自定义域名（可选）

在 Cloudflare Pages 项目设置中：
- "Custom domains" → "Set up a custom domain"
- 输入你的域名（如 `bg-remover.yourdomain.com`）
- Cloudflare 会自动配置 DNS

## 📖 学习资源

- [Next.js 官方文档](https://nextjs.org/docs)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [remove.bg API 文档](https://www.remove.bg/api)

## 📄 License

MIT License

## 👤 作者

- GitHub: [@duw291269-max](https://github.com/duw291269-max)
