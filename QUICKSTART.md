# 快速启动指南

本指南帮助您快速启动小红书写作助手项目。

## 📦 前置条件

- Node.js 18+ 和 npm
- Supabase 账户（免费版即可）
- Git（可选，用于版本控制）

## 🚀 5 分钟快速启动

### 步骤 1：安装依赖

```bash
cd rednote-agent-web
npm install --legacy-peer-deps
```

### 步骤 2：配置 Supabase

1. 访问 [supabase.com](https://supabase.com) 并创建新项目
2. 在项目设置中获取 **Project URL** 和 **anon/public key**
3. 复制 `.env.local.example` 为 `.env.local`
4. 编辑 `.env.local`：

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_AGENT_API_URL=http://localhost:8000
```

### 步骤 3：初始化数据库

1. 在 Supabase 控制台打开 **SQL Editor**
2. 复制 `supabase/schema.sql` 的全部内容
3. 粘贴并点击 "Run"

### 步骤 4：创建管理员账户

在 Supabase SQL Editor 中执行：

```sql
UPDATE public.profiles
SET role = 'admin', usage_limit = 999999
WHERE email = 'your-admin-email@example.com';
```

### 步骤 5：启动应用

```bash
npm run dev
```

### 步骤 6：访问应用

打开浏览器访问 http://localhost:3000

## 🧪 测试流程

### 1. 注册用户
- 访问 http://localhost:3000/register
- 填写信息并注册

### 2. 登录系统
- 访问 http://localhost:3000/login
- 使用注册的账号登录

### 3. 体验写作功能
- 登录后跳转到仪表盘
- 点击"开始写作"
- 输入主题、选择风格
- 点击"生成文案"

### 4. 管理员功能
- 使用管理员账户登录
- 访问 /admin 查看用户列表
- 为用户设置使用限额

## 🎯 核心功能演示

### 写作功能
```
主题：推荐一款好用的美白精华
风格：热门爆款
关键词：美白,护肤,精华

生成结果：
🔥【小红书文案】🔥

推荐一款好用的美白精华

🔥 超级推荐！

✨ 核心亮点：
• 温和不刺激
• 28天见效
• 性价比超高

💡 小贴士：
这里写一些实用小建议
关键词：美白、护肤、精华

#美白 #护肤 #精华 #热门
```

### 管理员后台
```
统计面板：
- 总用户数：2
- 管理员数量：1
- 总写作次数：50
- 活跃用户（7天）：2

用户列表：
- 测试用户 | 使用：25/100 | 写作：25次 | [设置限额]
- 管理员 | 使用：50/999999 | 写作：50次 | [设置限额]
```

## ⚠️ 注意事项

1. **依赖安装**：如果 npm install 失败，尝试 `--legacy-peer-deps` 参数
2. **环境变量**：确保 `.env.local` 文件正确配置，不要提交到 Git
3. **数据库初始化**：必须执行 `schema.sql` 才能使用完整功能
4. **智能体 API**：当前使用模拟数据，需要集成真实 API 才能生成高质量文案

## 🐛 常见问题

### 问题 1：npm install 失败
**解决方案**：
```bash
npm install --legacy-peer-deps
```

### 问题 2：无法连接到 Supabase
**解决方案**：
- 检查 `.env.local` 中的 URL 和 Key 是否正确
- 确认 Supabase 项目是否正常运行

### 问题 3：登录/注册失败
**解决方案**：
- 确认数据库 schema 是否正确执行
- 检查 Supabase Auth 是否启用
- 查看浏览器控制台错误信息

### 问题 4：管理员无法访问后台
**解决方案**：
- 确认用户角色设置为 'admin'
- 检查数据库中 profiles 表的 role 字段

## 📚 更多文档

- [README.md](./README.md) - 完整项目文档
- [DEPLOYMENT.md](./DEPLOYMENT.md) - 部署指南
- [SUPABASE.md](./SUPABASE.md) - Supabase 集成指南
- [STATUS.md](./STATUS.md) - 项目状态

## 🎉 开始使用

现在您已经准备好使用小红书写作助手了！

1. 注册账户
2. 开始创作
3. 生成高质量文案
4. 分享到小红书

祝使用愉快！✨
