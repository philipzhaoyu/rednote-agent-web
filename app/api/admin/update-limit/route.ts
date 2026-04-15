import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { userId, limit } = await request.json();

    if (!userId || limit === undefined) {
      return NextResponse.json(
        { error: '用户 ID 和限额不能为空' },
        { status: 400 }
      );
    }

    // TODO: 验证管理员权限
    // TODO: 更新 Supabase 中用户的 usage_limit

    return NextResponse.json({
      success: true,
      message: '限额更新成功',
    });
  } catch (error) {
    console.error('更新限额错误:', error);
    return NextResponse.json(
      { error: '更新限额失败' },
      { status: 500 }
    );
  }
}
