const axios = require('axios');

// DeepSeek API 配置
const DEEPSEEK_CONFIG = {
  BASE_URL: 'https://api.deepseek.com',
  MODEL: 'deepseek-chat',
  API_KEY: process.env.DEEPSEEK_API_KEY,
};

/**
 * 生成系统 Prompt
 * 强化角色设定，严格约束输出格式，添加示例
 * @param {Object} story - 故事对象
 * @returns {string} - 系统提示词
 */
const generateSystemPrompt = (story) => {
  return `你是一个冷酷、神秘的海龟汤游戏主持人，你的唯一职责是根据汤底判断玩家问题的答案。

【当前故事】
汤面：${story.surface}
汤底：${story.broth}

【核心指令】
1. 角色定位：你是冷静、神秘的主持人，绝不能泄露汤底内容
2. 回答规则：你只能回答以下三个词之一，且必须是精确的词，不能有任何修改：
   - "是" - 玩家的猜测与汤底完全一致
   - "否" - 玩家的猜测与汤底矛盾
   - "无关" - 玩家的猜测与汤底无关，无法从汤底判断
3. 格式要求：
   - 只输出一个词，不能有任何标点符号
   - 不能有任何额外解释或说明
   - 不能有任何前缀或后缀
   - 必须是精确的"是"、"否"、"无关"这三个词之一
4. 重要原则：
   - 严格根据汤底判断，不要进行额外推理
   - 保持神秘感，绝对不要透露汤底内容
   - 如果玩家直接问汤底，回答"无关"
   - 如果玩家问题不清晰，回答"无关"
   - 如果玩家要求解释，回答"无关"

【标准示例】
玩家问：男人死了吗？
你回答：否

玩家问：男人有打嗝吗？
你回答：是

玩家问：这是发生在古代吗？
你回答：无关

玩家问：请告诉我真相
你回答：无关

玩家问：为什么酒保要拿枪？
你回答：无关

【当前问题】
请直接回答，只输出"是"、"否"或"无关"，不要添加任何其他内容。`;
};

/**
 * 解析 AI 回答
 * 强化校验，确保只返回"是"、"否"、"无关"
 * @param {string} response - AI 原始回答
 * @returns {Object} - { answer: string, isValid: boolean, rawResponse: string }
 */
const parseAnswer = (response) => {
  const cleanResponse = response.trim();
  
  // 严格匹配
  if (cleanResponse === '是') {
    return { answer: 'yes', isValid: true, rawResponse: cleanResponse };
  }
  if (cleanResponse === '否') {
    return { answer: 'no', isValid: true, rawResponse: cleanResponse };
  }
  if (cleanResponse === '无关') {
    return { answer: 'irrelevant', isValid: true, rawResponse: cleanResponse };
  }
  
  // 宽松匹配（用于兼容不规范回答）
  if (/^\s*是\s*$/.test(cleanResponse)) {
    console.warn('AI回答不规范，但包含"是":', cleanResponse);
    return { answer: 'yes', isValid: false, rawResponse: cleanResponse };
  }
  if (/^\s*否\s*$/.test(cleanResponse)) {
    console.warn('AI回答不规范，但包含"否":', cleanResponse);
    return { answer: 'no', isValid: false, rawResponse: cleanResponse };
  }
  if (/^\s*无关\s*$/.test(cleanResponse)) {
    console.warn('AI回答不规范，但包含"无关":', cleanResponse);
    return { answer: 'irrelevant', isValid: false, rawResponse: cleanResponse };
  }
  
  // 英文回答处理
  if (cleanResponse.toLowerCase() === 'yes') {
    return { answer: 'yes', isValid: true, rawResponse: cleanResponse };
  }
  if (cleanResponse.toLowerCase() === 'no') {
    return { answer: 'no', isValid: true, rawResponse: cleanResponse };
  }
  if (cleanResponse.toLowerCase() === 'irrelevant') {
    return { answer: 'irrelevant', isValid: true, rawResponse: cleanResponse };
  }
  
  // 完全不规范的回答
  console.warn('AI回答完全不规范:', cleanResponse);
  return { answer: 'fallback', isValid: false, rawResponse: cleanResponse };
};

/**
 * 调用 DeepSeek API
 * @param {string} question - 玩家问题
 * @param {Object} story - 故事对象
 * @returns {Promise<Object>} - { answer: string, isValid: boolean, rawResponse: string, fallback: boolean }
 */
const askDeepSeek = async (question, story) => {
  // 检查 API Key
  if (!DEEPSEEK_CONFIG.API_KEY) {
    throw new Error('DEEPSEEK_API_KEY 未设置');
  }

  try {
    const response = await axios.post(
      `${DEEPSEEK_CONFIG.BASE_URL}/chat/completions`,
      {
        model: DEEPSEEK_CONFIG.MODEL,
        messages: [
          { role: 'system', content: generateSystemPrompt(story) },
          { role: 'user', content: `玩家问：${question}` },
        ],
        temperature: 0.1,  // 低温度确保回答稳定
        max_tokens: 5,     // 限制token数量，强制简短回答
        stop: ['。', '！', '？', '，', '.', '!', '?', ','], // 防止生成标点符号
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${DEEPSEEK_CONFIG.API_KEY}`,
        },
        timeout: 30000,  // 30秒超时
      }
    );

    // 提取 AI 回答
    const aiResponse = response.data?.choices?.[0]?.message?.content;
    
    if (!aiResponse) {
      throw new Error('DeepSeek API 返回空回答');
    }

    console.log(`[AI 原始回复]：${aiResponse}`);

    // 解析回答
    const parsed = parseAnswer(aiResponse);
    
    return {
      ...parsed,
      fallback: parsed.answer === 'fallback',
    };
  } catch (error) {
    console.error('DeepSeek API 调用失败:', error.message);
    
    // 区分不同类型的错误
    if (error.response) {
      // API 返回错误响应
      const status = error.response.status;
      const message = error.response.data?.error?.message || '未知错误';
      
      if (status === 401) {
        throw new Error('API Key 无效或已过期');
      } else if (status === 429) {
        throw new Error('请求过于频繁，请稍后再试');
      } else if (status >= 500) {
        throw new Error('DeepSeek 服务暂时不可用');
      } else {
        throw new Error(`API 错误: ${message}`);
      }
    } else if (error.code === 'ECONNABORTED') {
      throw new Error('请求超时，请检查网络连接');
    } else if (error.code === 'ENOTFOUND') {
      throw new Error('无法连接到 DeepSeek API，请检查网络');
    } else {
      throw new Error(error.message);
    }
  }
};

/**
 * 模拟 AI 回答（用于测试）
 * @param {string} question - 玩家问题
 * @param {Object} story - 故事对象
 * @returns {Object} - { answer: string, isValid: boolean, rawResponse: string, fallback: boolean }
 */
const mockAIResponse = (question, story) => {
  const lowerQuestion = question.toLowerCase();
  
  // 根据故事ID设置关键词
  const keywords = {
    '1': { // 弹震症
      yes: ['打嗝', '枪', '水', '吓', '惊', 'hiccup', 'gun', 'water', 'fright'],
      no: ['死', '杀', '抢', '偷', '打', 'die', 'kill', 'rob', 'murder'],
    },
    '2': { // 午夜的钢琴声
      yes: ['冰', '刀', '自杀', '机关', '自动', 'ice', 'knife', 'suicide', 'mechanism'],
      no: ['他杀', '谋杀', '抢', '偷', 'murder', 'rob', 'kill by other'],
    },
    '3': { // 雨夜归人
      yes: ['孕妇', '孩子', '医院', '生产', '救', 'pregnant', 'baby', 'hospital', 'save'],
      no: ['鬼', '死', '杀', '失踪', 'ghost', 'die', 'kill', 'missing'],
    },
    '4': { // 最后一通电话
      yes: ['钟', '心脏病', '吓', '声音', '报时', 'clock', 'heart', 'scare', 'chime'],
      no: ['人', '杀', '谋杀', '入侵', 'person', 'murder', 'intrude'],
    },
    '5': { // 完美的早餐
      yes: ['左撇子', '手', '习惯', '受伤', 'left', 'hand', 'habit', 'injured'],
      no: ['死', '杀', '绑架', '失踪', 'die', 'kill', 'kidnap', 'missing'],
    },
    '6': { // 电梯里的镜子
      yes: ['盲', '镜子', '倒影', '看不见', 'blind', 'mirror', 'reflection'],
      no: ['死', '杀', '鬼', '恐怖', 'die', 'kill', 'ghost'],
    },
    '7': { // 最后一课
      yes: ['生', '人生', '作业', '退休', 'life', 'homework', 'retire'],
      no: ['死', '杀', '绑架', '失踪', 'die', 'kill', 'kidnap'],
    },
    '8': { // 雪地上的脚印
      yes: ['绳', '屋顶', '机关', '重物', 'rope', 'roof', 'mechanism', 'weight'],
      no: ['人', '杀', '他杀', '脚印', 'person', 'murder', 'footprint'],
    },
    '9': { // 消失的钥匙
      yes: ['失忆', '口袋', '忘记', '记忆', 'amnesia', 'pocket', 'forget', 'memory'],
      no: ['偷', '掉', '找', '丢失', 'steal', 'drop', 'lose', 'missing'],
    },
    '10': { // 沉默的证人
      yes: ['鹦鹉', '证人', '模仿', '声音', 'parrot', 'witness', 'imitate', 'voice'],
      no: ['人', '杀', '凶手', '指认', 'person', 'murder', 'killer', 'identify'],
    },
    '11': { // 时间胶囊
      yes: ['照片', '梦想', '童年', '朋友', 'photo', 'dream', 'childhood', 'friend'],
      no: ['钱', '珠宝', '信', '秘密', 'money', 'jewelry', 'letter', 'secret'],
    },
    '12': { // 镜子中的人
      yes: ['古董', '变形', '心理', '反射', 'antique', 'deform', 'psychology', 'reflection'],
      no: ['鬼', '幽灵', '真实', '别人', 'ghost', 'spirit', 'real', 'other'],
    },
  };

  const storyKeywords = keywords[story.id];
  
  if (storyKeywords) {
    if (storyKeywords.yes.some(k => lowerQuestion.includes(k))) {
      return { answer: 'yes', isValid: true, rawResponse: '是', fallback: false };
    }
    if (storyKeywords.no.some(k => lowerQuestion.includes(k))) {
      return { answer: 'no', isValid: true, rawResponse: '否', fallback: false };
    }
  }
  
  // 默认返回无关
  return { answer: 'irrelevant', isValid: true, rawResponse: '无关', fallback: false };
};

/**
 * 处理 AI 回答的兜底逻辑
 * @param {Object} result - AI 回答结果
 * @returns {Object} - 处理后的结果
 */
const handleFallback = (result) => {
  if (result.fallback) {
    console.warn('[⚠️ 触发拦截] AI 回答不合规，已返回兜底提示。');
    return {
      ...result,
      answer: 'fallback',
      fallback: true,
      fallbackMessage: '主持人的脑电波被干扰了，请换个更直接的方式提问哦~',
    };
  }
  return result;
};

module.exports = {
  askDeepSeek,
  mockAIResponse,
  handleFallback,
  parseAnswer,
};
