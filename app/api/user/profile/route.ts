import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // TODO: 从 session 中获取用户 ID
    // 模拟返回用户信息
    return NextResponse.json({
      user: {
        id: 'mock-user-id',
        email: 'user@example.com',
        full_name: '测试用户',
        role: 'user',
      },
      usage_count: 10,
      usage_limit: 100,
    });
  } catch (error) {
    console.error('获取用户信息错误:', error);
    return NextResponse.json(
      { error: '获取用户信息失败' },
      { status: 500 }
    );
  }
}
