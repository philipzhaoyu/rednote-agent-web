// 智能体 API 封装

export interface AgentRequest {
  message: string;
  userId?: string;
}

export interface AgentResponse {
  response: string;
  usage?: {
    tokens: number;
  };
}

/**
 * 调用智能体 API
 * 这里需要根据实际的智能体集成方式进行调整
 */
export async function callAgent(request: AgentRequest): Promise<AgentResponse> {
  try {
    // TODO: 集成实际智能体 API
    // 这里暂时返回模拟数据
    await new Promise(resolve => setTimeout(resolve, 1000)); // 模拟延迟

    return {
      response: `【小红书文案助手】\n\n您的要求：${request.message}\n\n这里是小红书风格的写作建议：\n\n✨ 标题：吸引人的标题\n\n正文：\n📌 第一点建议\n📌 第二点建议\n📌 第三点建议\n\n#小红书 #写作 #创意`,
      usage: {
        tokens: 100,
      },
    };
  } catch (error) {
    console.error('调用智能体失败:', error);
    throw new Error('智能体调用失败，请稍后重试');
  }
}

/**
 * 小红书写作专用接口
 */
export async function writeRedNote(params: {
  topic: string;
  style?: string;
  keywords?: string[];
}): Promise<AgentResponse> {
  const prompt = `请帮我写一篇小红书笔记，主题：${params.topic}${params.style ? `，风格：${params.style}` : ''}${params.keywords?.length ? `，关键词：${params.keywords.join('、')}` : ''}`;

  return callAgent({ message: prompt });
}
