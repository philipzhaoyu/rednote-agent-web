import { NextRequest, NextResponse } from 'next/server';

// TODO: 集成实际智能体 API
export async function POST(request: NextRequest) {
  try {
    const { topic, style, keywords } = await request.json();

    // 检查用户是否还有使用额度
    // TODO: 从 session 获取用户信息并检查 usage_count < usage_limit

    // 调用智能体生成文案
    const response = await generateRedNote(topic, style, keywords);

    // TODO: 记录使用次数到数据库

    return NextResponse.json({
      success: true,
      response,
    });
  } catch (error) {
    console.error('生成文案错误:', error);
    return NextResponse.json(
      { error: '生成文案失败' },
      { status: 500 }
    );
  }
}

async function generateRedNote(
  topic: string,
  style: string,
  keywords: string[]
): Promise<string> {
  // 模拟智能体生成文案
  const styleMap: Record<string, string> = {
    popular: '🔥',
    emotional: '💕',
    professional: '📚',
    humorous: '😂',
    literary: '🌸',
  };

  const icon = styleMap[style] || '✨';
  const keywordText = keywords.length > 0 ? `\n关键词：${keywords.join('、')}` : '';

  return `${icon}【小红书文案】${icon}

${topic}

${style === 'popular' ? '🔥 超级推荐！' : ''}${style === 'emotional' ? '💕 深有感触！' : ''}${style === 'professional' ? '📚 干货满满！' : ''}${style === 'humorous' ? '😂 笑出腹肌！' : ''}${style === 'literary' ? '🌸 温柔治愈！' : ''}

✨ 核心亮点：
• 第一点：这里写第一点内容
• 第二点：这里写第二点内容
• 第三点：这里写第三点内容

💡 小贴士：
这里写一些实用小建议${keywordText}

${keywords.map(k => `#${k}`).join(' ')}

#小红书 #笔记 #文案${style !== 'custom' ? ` #${style === 'popular' ? '热门' : ''}${style === 'emotional' ? '情感' : ''}${style === 'professional' ? '干货' : ''}${style === 'humorous' ? '搞笑' : ''}${style === 'literary' ? '文艺' : ''}` : ''}`;
}
