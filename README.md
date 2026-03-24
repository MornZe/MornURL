# MornURL

> 个人开发者的短链接解决方案

**开源地址**: [GitHub](https://github.com/your-username/mornurl)

基于 **pnpm + Shadcn-Vue + Vercel Postgres + Vercel Serverless** 构建的轻量级短链接系统，专为个人开发者设计，可在 Vercel 上快速部署。

## ✨ 特性

- 🚀 **快速生成** - 输入长链接，立即生成简短 URL，支持自定义短码
- 🔐 **密码保护** - 为敏感链接设置访问密码
- 📊 **点击统计** - 实时追踪链接点击数据
- ⏰ **过期设置** - 设置链接自动失效时间
- 🎨 **现代 UI** - Shadcn-Vue + 精致网格背景设计
- 📱 **响应式** - 完美适配各种设备

## 🛠️ 技术栈

| 技术 | 说明 |
|------|------|
| **Vercel** | Serverless 部署 |
| **Vercel Postgres** | 数据库 |
| **Vue 3** | 前端框架 |
| **TypeScript** | 类型安全 |
| **Shadcn-Vue** | UI 组件库 |
| **Tailwind CSS** | 样式框架 |

## 📦 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 配置环境变量

```bash
cp .env.example .env.local
```

编辑 `.env.local`，设置 `ADMIN_TOKEN`：

```env
ADMIN_TOKEN=your-secure-token
```

### 3. 本地开发

```bash
pnpm dev
```

访问 http://localhost:5173

## 🚀 部署到 Vercel

### 1. 安装 Vercel CLI

```bash
pnpm add -g vercel
```

### 2. 创建 Vercel Postgres 数据库

1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 创建或选择项目
3. 在 **Storage** 中创建 **Vercel Postgres**
4. 绑定到项目

### 3. 配置环境变量

在 Vercel 项目设置中添加：
- `ADMIN_TOKEN` - 管理员访问 Token

### 4. 运行数据库迁移

```bash
pnpm db:migrate
```

### 5. 部署

```bash
vercel deploy --prod
```

## 📁 项目结构

```
MornURL/
├── api/                     # Vercel Serverless API
│   ├── short-url.ts        # 创建短链接
│   ├── redirect.ts         # 短链接跳转
│   └── admin.ts            # 管理接口
├── src/
│   ├── components/ui/      # Shadcn-Vue 组件
│   ├── views/
│   │   ├── HomeView.vue    # 首页（展示）
│   │   └── DashboardView.vue  # 管理后台
│   ├── lib/
│   │   ├── api.ts          # API 工具
│   │   └── db.ts           # 数据库
│   └── router.ts
├── scripts/
│   └── migrate.ts          # 数据库迁移
├── vercel.json
└── .env.example
```

## 🔌 API 接口

### 创建短链接
```http
POST /api/short-url
Content-Type: application/json

{
  "original_url": "https://example.com",
  "short_code": "custom",
  "password": "secret",
  "expires_at": "2024-12-31T23:59:59Z"
}
```

### 短链接跳转
```http
GET /api/redirect?code=xxxx&password=xxx
```

### 管理接口
```http
GET /api/admin         # 获取所有链接
DELETE /api/admin?id=1 # 删除链接
PUT /api/admin?id=1    # 更新链接

Headers:
  Authorization: Bearer <ADMIN_TOKEN>
```

## 🎨 Logo

Logo 位于 `/public/logo.svg`，采用圆角正方形背景 + 白色圆体 M 字母设计：

```svg
<svg viewBox="0 0 42 42" fill="none">
  <!-- 圆角正方形背景 -->
  <rect x="3" y="3" width="36" height="36" rx="10" fill="currentColor"/>
  <!-- 圆字母 M -->
  <path d="M14 29 V16 L17.5 16 L21 24 L24.5 16 L28 16 V29 L25 29 L25 19 L21 27 L17 19 L17 29 Z" fill="white"/>
</svg>
```

## 📝 使用说明

1. **访问首页** - 浏览产品介绍和功能特性
2. **进入控制台** - 点击右上角"控制台"按钮
3. **身份验证** - 输入 `ADMIN_TOKEN` 登录
4. **创建链接** - 在左侧面板输入原始链接，可选设置短码、密码、过期时间
5. **管理链接** - 在右侧列表查看、编辑、删除、禁用链接

## 🔒 安全提示

- 请妥善保管 `ADMIN_TOKEN`，建议使用强随机字符串
- 生产环境请启用 HTTPS
- 密码使用 SHA-256 哈希存储

## 📄 License

MIT

---

**开源地址**: [GitHub](https://github.com/your-username/mornurl)
