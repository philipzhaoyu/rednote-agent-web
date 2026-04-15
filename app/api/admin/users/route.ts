import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // TODO: 验证管理员权限
    // TODO: 从 Supabase 查询用户列表

    // 模拟返回用户列表
    return NextResponse.json({
      users: [
        {
          id: '1',
          email: 'admin@example.com',
          full_name: '管理员',
          role: 'admin',
          usage_limit: 999999,
          usage_count: 50,
          total_actions: 60,
          write_count: 50,
          last_active: new Date().toISOString(),
        },
        {
          id: '2',
          email: 'user@example.com',
          full_name: '测试用户',
          role: 'user',
          usage_limit: 100,
          usage_count: 25,
          total_actions: 30,
          write_count: 25,
          last_active: new Date(Date.now() - 86400000).toISOString(),
        },
      ],
    });
  } catch (error) {
    console.error('获取用户列表错误:', error);
    return NextResponse.json(
      { error: '获取用户列表失败' },
      { status: 500 }
    );
  }
}
