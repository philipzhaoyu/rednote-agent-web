# 部署指南

本文档介绍如何部署小红书写作助手到生产环境。

## 前置要求

- Node.js 18+ 和 npm
- Supabase 账户和项目
-（可选）Vercel 账户或其他托管平台

## 部署步骤

### 1. 准备 Supabase

#### 1.1 创建项目

1. 访问 [Supabase](https://supabase.com)
2. 创建新项目
3. 等待项目初始化完成

#### 1.2 配置数据库

1. 在 Supabase 控制台中，打开 **SQL Editor**
2. 复制 `supabase/schema.sql` 中的内容
3. 粘贴并执行 SQL 语句
4. 确保所有表、视图、触发器和 RLS 策略都创建成功

#### 1.3 获取配置信息

在 Supabase 项目设置中获取以下信息：

- **Project URL**：`https://your-project.supabase.co`
- **anon/public key**：在 API 设置中找到

#### 1.4 创建管理员账户

1. 在 Supabase 控制台的 **Authentication** → **Users** 中创建用户
2. 在 **SQL Editor** 中执行：

```sql
UPDATE public.profiles
SET role = 'admin', usage_limit = 999999
WHERE email = 'your-admin-email@example.com';
```

### 2. 配置应用

#### 2.1 安装依赖

```bash
cd rednote-agent-web
npm install
```

#### 2.2 配置环境变量

创建 `.env.local` 文件：

```bash
cp .env.local.example .env.local
```

编辑 `.env.local`：

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_AGENT_API_URL=http://localhost:8000
```

#### 2.3 集成智能体 API

目前使用模拟数据，如需集成真实智能体：

1. 修改 `lib/agent-api.ts` 中的 `callAgent` 函数
2. 替换为实际的智能体 API 调用
3. 确保 API 支持跨域请求（CORS）

### 3. 本地测试

```bash
npm run dev
```

访问 http://localhost:3000 测试所有功能。

### 4. 部署到生产环境

#### 方案 A：Vercel（推荐）

1. 将代码推送到 GitHub
2. 访问 [Vercel](https://vercel.com)
3. 点击 "New Project"
4. 导入 GitHub 仓库
5. 配置环境变量：
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_AGENT_API_URL`
6. 点击 "Deploy"
7. 等待部署完成

#### 方案 B：Docker

1. 构建 Docker 镜像：

```bash
docker build -t rednote-agent-web .
```

2. 运行容器：

```bash
docker run -d -p 3000:3000 \
  --name rednote-agent-web \
  -e NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co \
  -e NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key \
  -e NEXT_PUBLIC_AGENT_API_URL=https://your-agent-api.com \
  rednote-agent-web
```

3. 配置反向代理（Nginx 示例）：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### 方案 C：传统部署

1. 构建生产版本：

```bash
npm run build
```

2. 启动生产服务器：

```bash
npm start
```

3. 使用 PM2 守护进程：

```bash
npm install -g pm2
pm2 start npm --name "rednote-agent-web" -- start
pm2 save
pm2 startup
```

### 5. 配置域名和 SSL

如果使用自己的域名：

1. 在域名注册商配置 DNS（A 记录或 CNAME）
2. 配置 SSL 证书（Let's Encrypt 免费证书）
3. 确保 HTTPS 正常工作

### 6. 监控和维护

#### 6.1 日志监控

- 使用 Vercel Dashboard 查看日志
- 或使用 PM2 logs：

```bash
pm2 logs rednote-agent-web
```

#### 6.2 数据库备份

在 Supabase 中设置自动备份：

1. 进入 Database → Backups
2. 配置备份策略（每天/每周）

#### 6.3 性能优化

- 启用 CDN
- 配置缓存策略
- 监控 API 响应时间

### 7. 安全建议

- 定期更新依赖：`npm audit fix`
- 启用 Supabase RLS 策略
- 使用强密码
- 配置防火墙规则
- 定期备份数据

## 故障排除

### 问题 1：无法连接到 Supabase

**解决方案**：
- 检查环境变量是否正确
- 确认 Supabase 项目 URL 和 Key 是否正确
- 检查网络连接

### 问题 2：智能体 API 调用失败

**解决方案**：
- 检查 `NEXT_PUBLIC_AGENT_API_URL` 是否正确
- 确认智能体服务是否正常运行
- 检查 CORS 配置

### 问题 3：用户无法注册/登录

**解决方案**：
- 检查 Supabase Auth 是否启用
- 确认邮箱验证设置
- 检查数据库触发器是否创建成功

### 问题 4：管理员无法访问后台

**解决方案**：
- 确认用户角色设置为 'admin'
- 检查 RLS 策略配置
- 查看数据库日志

## 更新部署

当需要更新应用时：

```bash
# 拉取最新代码
git pull origin main

# 安装新依赖
npm install

# 重新构建
npm run build

# 重启服务
pm2 restart rednote-agent-web
```

或使用 Vercel 自动部署（推送到主分支即自动部署）。

## 支持

如有问题，请查看：
- [Supabase 文档](https://supabase.com/docs)
- [Next.js 文档](https://nextjs.org/docs)
- [Vercel 文档](https://vercel.com/docs)
