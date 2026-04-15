import { NextRequest, NextResponse } from 'next/server';

// TODO: 集成 Supabase 认证
export async function POST(request: NextRequest) {
  try {
    const { email, password, fullName } = await request.json();

    // 模拟注册逻辑
    // 实际项目中应该调用 Supabase Auth API
    if (email && password && fullName) {
      return NextResponse.json({
        success: true,
        message: '注册成功',
      });
    }

    return NextResponse.json(
      { error: '所有字段都不能为空' },
      { status: 400 }
    );
  } catch (error) {
    console.error('注册错误:', error);
    return NextResponse.json(
      { error: '注册失败' },
      { status: 500 }
    );
  }
}
