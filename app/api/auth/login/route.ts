import { NextRequest, NextResponse } from 'next/server';

// TODO: 集成 Supabase 认证
export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    // 模拟登录逻辑
    // 实际项目中应该调用 Supabase Auth API
    if (email && password) {
      // 临时模拟登录成功
      return NextResponse.json({
        success: true,
        message: '登录成功',
        // TODO: 返回真实的 session token
      });
    }

    return NextResponse.json(
      { error: '邮箱和密码不能为空' },
      { status: 400 }
    );
  } catch (error) {
    console.error('登录错误:', error);
    return NextResponse.json(
      { error: '登录失败' },
      { status: 500 }
    );
  }
}
