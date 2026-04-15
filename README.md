# 小红书写作助手

基于 AI 的小红书智能写作助手，帮助用户快速生成高质量的小红书笔记文案。

## ✨ 功能特点

- 🔐 **用户认证**：支持注册/登录，安全的用户管理
- ✍️ **智能写作**：5 种文案风格（热门爆款、情感共鸣、专业干货、幽默搞笑、文艺清新）
- 📊 **使用统计**：实时查看使用次数和限额
- 👨‍💼 **管理后台**：管理员可查看用户统计、设置使用限额
- 🎨 **精美界面**：简洁美观的中文用户界面，符合小红书风格

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.local.example` 为 `.env.local` 并填写配置：

```bash
cp .env.local.example .env.local
```

编辑 `.env.local` 文件：

```env
# Supabase 配置
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# 智能体 API 配置
NEXT_PUBLIC_AGENT_API_URL=your-agent-api-url
```

### 3. 初始化数据库

在 Supabase 控制台中执行 `supabase/schema.sql` 文件中的 SQL 语句：

```sql
-- 创建 profiles 表
-- 创建 usage_logs 表
-- 配置 RLS 策略
-- 创建触发器
-- 创建用户统计视图
```

### 4. 创建第一个管理员账户

在 Supabase 控制台中手动插入管理员记录：

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE email = 'admin@example.com';
```

### 5. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 📁 项目结构

```
rednote-agent-web/
├── app/                      # Next.js App Router
│   ├── (auth)/              # 认证页面
│   │   ├── login/           # 登录页
│   │   └── register/        # 注册页
│   ├── (main)/              # 主应用页面
│   │   ├── dashboard/       # 用户仪表盘
│   │   ├── write/           # 写作页面
│   │   └── admin/           # 管理员后台
│   ├── api/                 # API 路由
│   │   ├── auth/            # 认证 API
│   │   ├── agent/           # 智能体 API
│   │   ├── user/            # 用户 API
│   │   └── admin/           # 管理员 API
│   ├── layout.tsx           # 根布局
│   └── page.tsx             # 首页
├── components/              # 可复用组件
├── lib/                     # 工具库
│   ├── supabase.ts         # Supabase 客户端
│   ├── agent-api.ts        # 智能体 API 封装
│   └── utils.ts            # 工具函数
├── supabase/                # 数据库脚本
│   └── schema.sql          # 数据库结构
└── public/                  # 静态资源
```

## 🎯 核心功能

### 用户端功能

1. **注册/登录**
   - 使用邮箱和密码注册/登录
   - 自动创建用户档案

2. **写作功能**
   - 输入主题
   - 选择文案风格
   - 添加关键词（可选）
   - 一键生成小红书文案
   - 复制文案到剪贴板

3. **使用统计**
   - 查看本月使用次数
   - 查看限额和剩余次数

### 管理员功能

1. **用户列表**
   - 查看所有用户信息
   - 查看使用情况
   - 查看写作次数
   - 查看最后活跃时间

2. **限额管理**
   - 为每个用户设置月度使用限额
   - 实时查看用户使用进度

3. **数据统计**
   - 总用户数
   - 管理员数量
   - 总写作次数
   - 活跃用户数（7天）

## 🔧 技术栈

- **前端框架**：Next.js 14 (App Router)
- **语言**：TypeScript
- **样式**：Tailwind CSS
- **数据库**：Supabase (PostgreSQL)
- **认证**：Supabase Auth
- **智能体**：自定义 Agent API

## 📝 待完成功能

- [ ] 集成真实的 Supabase 认证
- [ ] 集成真实的智能体 API
- [ ] 添加用户登出功能
- [ ] 添加用户个人资料编辑
- [ ] 添加使用历史记录
- [ ] 添加批量生成功能
- [ ] 添加文案收藏功能
- [ ] 添加评论/点赞功能
- [ ] 添加多语言支持

## 🚢 部署指南

### Vercel 部署（推荐）

1. 将项目推送到 GitHub
2. 在 Vercel 中导入项目
3. 配置环境变量
4. 自动部署

### Docker 部署

```bash
# 构建镜像
docker build -t rednote-agent-web .

# 运行容器
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SUPABASE_URL=your-url \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY=your-key \
  rednote-agent-web
```

## 📄 许可证

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题，请提交 Issue 或联系开发者。
