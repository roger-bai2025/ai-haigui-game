import type { Story, AnswerType } from '../types';

/**
 * 后端 API 配置
 */
const API_CONFIG = {
  // 后端服务地址（开发环境使用空字符串，通过 Vite 代理）
  BASE_URL: '',
  // AI 对话接口
  CHAT_ENDPOINT: '/api/chat',
};

/**
 * 调用后端 AI 对话接口
 * @param question - 玩家问题
 * @param story - 当前故事
 * @returns Promise<{ answer: AnswerType; isValid: boolean }>
 */
export const askAI = async (
  question: string,
  story: Story
): Promise<{ answer: AnswerType; isValid: boolean }> => {
  try {
    const apiUrl = `${API_CONFIG.BASE_URL}${API_CONFIG.CHAT_ENDPOINT}`;
    console.log('调用后端 AI 接口:', apiUrl);

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        question,
        story: {
          id: story.id,
          title: story.title,
          surface: story.surface,
          broth: story.broth,
        },
      }),
    });

    // 处理网络错误
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('后端接口请求失败:', response.status, errorData);

      // 根据状态码返回友好的错误信息
      if (response.status === 404) {
        throw new Error('后端接口不存在，请检查后端服务是否启动');
      } else if (response.status === 500) {
        throw new Error('后端服务内部错误');
      } else if (response.status === 503) {
        throw new Error('无法连接到 AI 服务，请检查网络');
      } else if (response.status === 504) {
        throw new Error('AI 服务响应超时，请稍后重试');
      } else {
        throw new Error(errorData.message || `请求失败: ${response.status}`);
      }
    }

    const data = await response.json();
    console.log('后端接口响应:', data);

    if (!data.success) {
      throw new Error(data.message || '后端返回错误');
    }

    const answer = data.data?.answer as AnswerType;
    const fallback = data.data?.fallback;
    const fallbackMessage = data.data?.fallbackMessage;

    // 处理兜底情况
    if (fallback && fallbackMessage) {
      console.log('后端返回兜底提示:', fallbackMessage);
      throw new Error(fallbackMessage);
    }

    if (!answer || !['yes', 'no', 'irrelevant'].includes(answer)) {
      throw new Error('后端返回无效的回答');
    }

    return { answer, isValid: true };
  } catch (error) {
    console.error('调用后端接口失败:', error);

    // 网络错误处理
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.warn('网络错误，降级到模拟回答');
      const answer = await mockAIResponse(question, story);
      return { answer, isValid: true };
    }

    // 其他错误也降级到模拟回答
    console.warn('API 调用失败，降级到模拟回答:', error);
    const answer = await mockAIResponse(question, story);
    return { answer, isValid: true };
  }
};

/**
 * 模拟 AI 回答（用于测试或后端不可用时）
 * 基于关键词匹配
 */
export const mockAIResponse = async (
  question: string,
  story: Story
): Promise<AnswerType> => {
  const lowerQuestion = question.toLowerCase();

  // 根据故事ID设置关键词
  const keywords: Record<string, { yes: string[]; no: string[] }> = {
    '1': { // 弹震症
      yes: ['打嗝', '枪', '水', '吓', '惊', ' cure', 'stop', 'fright', '治疗', ' cure'],
      no: ['死', '杀', '抢', '偷', '打', 'die', 'kill', 'rob', '谋杀', '犯罪'],
    },
    '2': { // 午夜的钢琴声
      yes: ['冰', '刀', '自杀', '机关', '自动', 'ice', 'knife', 'suicide', '融化', '定时'],
      no: ['他杀', '谋杀', '抢', '偷', 'murder', 'rob', '被杀', '被害'],
    },
    '3': { // 雨夜归人
      yes: ['孕妇', '孩子', '医院', '生产', '救', 'pregnant', 'baby', 'hospital', '分娩', '临产'],
      no: ['鬼', '死', '杀', '失踪', 'ghost', 'die', 'kill', '幽灵', '鬼魂'],
    },
    '4': { // 最后一通电话
      yes: ['钟', '心脏病', '吓', '声音', '报时', 'clock', 'heart', 'scare', '钟声', '守夜'],
      no: ['人', '杀', '谋杀', '入侵', 'person', 'murder', 'intrude', '凶手', '罪犯'],
    },
    '5': { // 完美的早餐
      yes: ['左撇子', '手', '习惯', '受伤', 'left', 'hand', 'habit', 'injured', '右手', '左手'],
      no: ['死', '杀', '绑架', '失踪', 'die', 'kill', 'kidnap', '被害', '遇害'],
    },
  };

  const storyKeywords = keywords[story.id];

  if (storyKeywords) {
    // 检查是否包含"是"的关键词
    for (const keyword of storyKeywords.yes) {
      if (lowerQuestion.includes(keyword.toLowerCase())) {
        return 'yes';
      }
    }
    // 检查是否包含"否"的关键词
    for (const keyword of storyKeywords.no) {
      if (lowerQuestion.includes(keyword.toLowerCase())) {
        return 'no';
      }
    }
  }

  // 默认返回无关
  return 'irrelevant';
};

/**
 * 验证后端服务是否可用
 */
export const validateBackend = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/test`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.ok;
  } catch {
    return false;
  }
};

/**
 * @deprecated 使用 validateBackend 替代
 * 验证 API Key 是否有效（保留函数签名兼容性）
 */
export const validateApiKey = async (_apiKey: string): Promise<boolean> => {
  return validateBackend();
};

export default askAI;
