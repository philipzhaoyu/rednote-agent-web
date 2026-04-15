# Supabase 集成指南

本文档详细介绍如何将小红书写作助手与 Supabase 集成。

## 目录

- [项目设置](#项目设置)
- [数据库结构](#数据库结构)
- [认证集成](#认证集成)
- [客户端配置](#客户端配置)
- [服务端配置](#服务端配置)
- [常见问题](#常见问题)

## 项目设置

### 1. 创建 Supabase 项目

1. 访问 [supabase.com](https://supabase.com)
2. 登录或注册账户
3. 点击 "New Project"
4. 填写项目信息：
   - **Name**: `rednote-agent`
   - **Database Password**: 设置强密码并保存
   - **Region**: 选择离用户最近的区域
5. 点击 "Create new project"
6. 等待项目初始化（约 2 分钟）

### 2. 获取项目信息

创建成功后，在项目设置中获取：

- **Project URL**: 在 Settings → API 中
- **anon/public key**: 在 Settings → API 中

### 3. 配置环境变量

在项目根目录创建 `.env.local`：

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## 数据库结构

### 执行 SQL 脚本

1. 在 Supabase 控制台，点击左侧菜单的 **SQL Editor**
2. 点击 "New Query"
3. 复制 `supabase/schema.sql` 中的所有内容
4. 粘贴到编辑器
5. 点击 "Run" 或按 `Ctrl+Enter` 执行

### 表结构说明

#### profiles 表

扩展 `auth.users` 表，存储用户额外信息。

```sql
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'user',
  usage_limit INTEGER DEFAULT 100,
  usage_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**字段说明**：
- `id`: 用户 ID（与 auth.users 关联）
- `email`: 用户邮箱
- `full_name`: 用户姓名
- `avatar_url`: 头像 URL
- `role`: 用户角色（'user' | 'admin'）
- `usage_limit`: 月度使用限额
- `usage_count`: 当前月使用次数

#### usage_logs 表

记录用户操作日志。

```sql
CREATE TABLE usage_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  action TEXT NOT NULL,
  details JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**字段说明**：
- `id`: 日志 ID
- `user_id`: 用户 ID
- `action`: 操作类型（'write' | 'login' | 'register'）
- `details`: 详细信息（JSON 格式）
- `created_at`: 创建时间

### RLS（行级安全）策略

Supabase 启用了 RLS，确保数据安全：

```sql
-- profiles 表策略
- Public profiles are viewable by everyone (所有人可读)
- Users can update own profile (用户只能更新自己的)
- Admins can update all profiles (管理员可更新所有)

-- usage_logs 表策略
- Users can view own usage logs (用户只能查看自己的)
- Admins can view all usage logs (管理员可查看所有)
- System can insert usage logs (系统可插入日志)
```

### 触发器

自动为新用户创建 profile：

```sql
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
```

### 视图

用户统计视图：

```sql
CREATE VIEW user_stats AS
SELECT
  u.id, p.email, p.full_name, p.role,
  p.usage_limit, p.usage_count,
  COUNT(ul.id) as total_actions,
  COUNT(CASE WHEN ul.action = 'write' THEN 1 END) as write_count,
  MAX(ul.created_at) as last_active
FROM auth.users u
LEFT JOIN public.profiles p ON u.id = p.id
LEFT JOIN public.usage_logs ul ON u.id = ul.user_id
GROUP BY u.id, p.email, p.full_name, p.role, p.usage_limit, p.usage_count;
```

## 认证集成

### 1. 安装依赖

```bash
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs
```

### 2. 创建 Supabase 客户端

#### 客户端（浏览器）

`lib/supabase.ts`:

```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

#### 服务端（API 路由）

在 API 路由中使用服务端客户端：

```typescript
import { createServerClient } from '@supabase/auth-helpers-nextjs';

export async function POST(request: NextRequest) {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
      },
    }
  );

  // 使用 supabase 客户端
}
```

### 3. 实现注册功能

更新 `app/api/auth/register/route.ts`:

```typescript
import { createServerClient } from '@supabase/auth-helpers-nextjs';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, password, fullName } = await request.json();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value;
          },
          set(name: string, value: string, options: any) {
            // 这里需要设置 cookies
          },
          remove(name: string, options: any) {
            // 这里需要删除 cookies
          },
        },
      }
    );

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ error: '注册失败' }, { status: 500 });
  }
}
```

### 4. 实现登录功能

更新 `app/api/auth/login/route.ts`:

```typescript
import { createServerClient } from '@supabase/auth-helpers-nextjs';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value;
          },
          set(name: string, value: string, options: any) {
            // 设置 cookies
          },
          remove(name: string, options: any) {
            // 删除 cookies
          },
        },
      }
    );

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ error: '登录失败' }, { status: 500 });
  }
}
```

### 5. 获取用户信息

更新 `app/api/user/profile/route.ts`:

```typescript
import { createServerClient } from '@supabase/auth-helpers-nextjs';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return request.cookies.get(name)?.value;
          },
        },
      }
    );

    // 获取当前用户
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    // 获取用户 profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError) {
      return NextResponse.json({ error: '获取用户信息失败' }, { status: 500 });
    }

    return NextResponse.json({
      user: profile,
      usage_count: profile.usage_count,
      usage_limit: profile.usage_limit,
    });
  } catch (error) {
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
```

## 服务端配置

### API 路由示例

#### 管理员获取用户列表

```typescript
import { createServerClient } from '@supabase/auth-helpers-nextjs';

export async function GET(request: NextRequest) {
  const supabase = createServerClient(/* ... */);

  // 验证管理员权限
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user?.id)
    .single();

  if (profile?.role !== 'admin') {
    return NextResponse.json({ error: '权限不足' }, { status: 403 });
  }

  // 获取用户列表
  const { data: users } = await supabase
    .from('user_stats')
    .select('*')
    .order('created_at', { ascending: false });

  return NextResponse.json({ users });
}
```

#### 更新用户限额

```typescript
export async function POST(request: NextRequest) {
  const supabase = createServerClient(/* ... */);

  const { userId, limit } = await request.json();

  const { error } = await supabase
    .from('profiles')
    .update({ usage_limit: limit })
    .eq('id', userId);

  if (error) {
    return NextResponse.json({ error: '更新失败' }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
```

## 常见问题

### Q1: 如何创建管理员账户？

在 Supabase SQL Editor 中执行：

```sql
-- 方法 1：直接更新已有用户
UPDATE public.profiles
SET role = 'admin', usage_limit = 999999
WHERE email = 'your-admin-email@example.com';

-- 方法 2：手动创建
INSERT INTO public.profiles (id, email, role, usage_limit)
VALUES (
  'user-uuid-here',
  'admin@example.com',
  'admin',
  999999
);
```

### Q2: 如何重置用户使用次数？

```sql
UPDATE public.profiles
SET usage_count = 0
WHERE id = 'user-uuid-here';
```

### Q3: 如何批量设置限额？

```sql
UPDATE public.profiles
SET usage_limit = 200
WHERE role = 'user';
```

### Q4: 如何查看用户详细使用记录？

```sql
SELECT *
FROM public.usage_logs
WHERE user_id = 'user-uuid-here'
ORDER BY created_at DESC
LIMIT 50;
```

### Q5: 如何备份和恢复数据？

**备份**：
- 使用 Supabase Dashboard 的备份功能
- 或使用 pg_dump 命令行工具

**恢复**：
- 使用 Supabase Dashboard 的恢复功能
- 或使用 psql 导入备份文件

## 相关资源

- [Supabase 官方文档](https://supabase.com/docs)
- [Supabase Auth 指南](https://supabase.com/docs/guides/auth)
- [Supabase RLS 指南](https://supabase.com/docs/guides/auth/row-level-security)
- [Next.js + Supabase 示例](https://supabase.com/docs/guides/with-nextjs)
