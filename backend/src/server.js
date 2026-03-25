const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
require('dotenv').config();

const { askDeepSeek, mockAIResponse, handleFallback } = require('./services/deepseek');

const app = express();
const PORT = process.env.PORT || 3001;

// Swagger 配置
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'AI海龟汤 API',
      version: '1.0.0',
      description: 'AI海龟汤游戏后端 API 文档',
      contact: {
        name: 'AI海龟汤',
      },
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
        description: '开发服务器',
      },
    ],
  },
  apis: ['./src/server.js'], // 扫描当前文件中的 Swagger 注解
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// 配置CORS - 允许前端访问
const corsOptions = {
  origin: [
    'http://localhost:5173',  // Vite 开发服务器
    'http://localhost:3000',  // React 开发服务器
    'http://127.0.0.1:5173',
    'http://127.0.0.1:3000',
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
};

// 使用中间件
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger 文档路由
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// 请求日志中间件
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

/**
 * @swagger
 * /api/test:
 *   get:
 *     summary: 测试接口
 *     description: 用于测试后端服务是否正常运行
 *     tags: [测试]
 *     responses:
 *       200:
 *         description: 服务运行正常
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: 后端服务运行正常！
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 data:
 *                   type: object
 *                   properties:
 *                     version:
 *                       type: string
 *                       example: 1.0.0
 *                     service:
 *                       type: string
 *                       example: AI海龟汤后端
 */
// 测试接口 GET /api/test
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: '后端服务运行正常！',
    timestamp: new Date().toISOString(),
    data: {
      version: '1.0.0',
      service: 'AI海龟汤后端',
    },
  });
});

/**
 * @swagger
 * /api/health:
 *   get:
 *     summary: 健康检查
 *     description: 检查服务健康状态
 *     tags: [系统]
 *     responses:
 *       200:
 *         description: 服务健康
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                 uptime:
 *                   type: number
 *                   description: 服务运行时间（秒）
 */
// 健康检查接口
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

/**
 * @swagger
 * /api/stories:
 *   get:
 *     summary: 获取故事列表
 *     description: 获取所有可用的海龟汤故事
 *     tags: [故事]
 *     responses:
 *       200:
 *         description: 成功获取故事列表
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       title:
 *                         type: string
 *                       difficulty:
 *                         type: string
 *                         enum: [easy, medium, hard]
 *                       category:
 *                         type: string
 *                         enum: [horror, mystery, funny, others]
 *                       surface:
 *                         type: string
 *                         description: 汤面内容
 */
// 获取所有故事
app.get('/api/stories', (req, res) => {
  const stories = [
    // 简单 (easy)
    {
      id: '1',
      title: '弹震症',
      difficulty: 'easy',
      category: 'funny',
      surface: '一个男人走进酒吧，向酒保要了一杯水。酒保突然拿出一把枪指着他。男人说"谢谢"，然后离开了。',
      tags: ['经典', '酒吧', '医疗', '误会'],
    },
    {
      id: '5',
      title: '完美的早餐',
      difficulty: 'easy',
      category: 'funny',
      surface: '一个女人每天给丈夫做同样的早餐：两个煎蛋、两片吐司、一杯橙汁。某天早上，丈夫看到早餐后，立刻报警说妻子失踪了。',
      tags: ['早餐', '习惯', '左撇子', '观察'],
    },
    {
      id: '11',
      title: '时间胶囊',
      difficulty: 'easy',
      category: 'funny',
      surface: '一个男孩在公园埋了一个时间胶囊，约定十年后打开。十年后，当他和朋友打开胶囊时，里面的东西却让他们大吃一惊。',
      tags: ['时间胶囊', '童年', '惊喜', '友情'],
    },
    
    // 中等 (medium)
    {
      id: '2',
      title: '午夜的钢琴声',
      difficulty: 'medium',
      category: 'mystery',
      surface: '一位钢琴家每天晚上都会弹奏钢琴。某天晚上，邻居听到钢琴声后报警，警察赶到时发现钢琴家已经死亡，但钢琴还在自动演奏。',
      tags: ['音乐', '机关', '自杀', '绝症'],
    },
    {
      id: '3',
      title: '雨夜归人',
      difficulty: 'medium',
      category: 'horror',
      surface: '一个男人在雨夜开车回家，途中看到路边有个女人招手拦车。他停车让女人上了车，开了一段路后，他回头看，后座空无一人。',
      tags: ['雨夜', '误会', '温情', '孕妇'],
    },
    {
      id: '6',
      title: '电梯里的镜子',
      difficulty: 'medium',
      category: 'horror',
      surface: '一个女人每天乘坐同一部电梯上班。某天，电梯里安装了一面新镜子。女人看了一眼镜子后，尖叫着跑出电梯。',
      tags: ['电梯', '镜子', '盲人', '心理'],
    },
    {
      id: '9',
      title: '消失的钥匙',
      difficulty: 'medium',
      category: 'mystery',
      surface: '一个女人回到家，发现钥匙不见了。她找遍了所有地方都没找到，最后却在自己的口袋里发现了钥匙。',
      tags: ['钥匙', '失忆', '心理', '日常'],
    },
    {
      id: '12',
      title: '镜子中的人',
      difficulty: 'medium',
      category: 'horror',
      surface: '一个女人买了一面古老的镜子，挂在卧室里。每天晚上，她都会在镜子里看到一个陌生的女人在看着她。',
      tags: ['镜子', '古物', '幻觉', '心理'],
    },
    
    // 困难 (hard)
    {
      id: '4',
      title: '最后一通电话',
      difficulty: 'hard',
      category: 'mystery',
      surface: '一个男人在深夜接到一个电话，对方只说了一句"我快到了"就挂断了。男人听完脸色惨白，立刻报警说自己即将被谋杀。',
      tags: ['电话', '钟楼', '心脏病', '机关'],
    },
    {
      id: '7',
      title: '最后一课',
      difficulty: 'hard',
      category: 'mystery',
      surface: '一位老师在退休前的最后一堂课上，对学生说："我给你们留一道永远不用交的作业。"说完在黑板上写下一个字，然后微笑着离开了。',
      tags: ['教育', '人生', '哲学', '退休'],
    },
    {
      id: '8',
      title: '雪地上的脚印',
      difficulty: 'hard',
      category: 'horror',
      surface: '一个男人被发现死在自己的别墅里，门窗都从内部锁死。雪地上只有一排脚印从别墅延伸到远处，但没有返回的脚印。',
      tags: ['密室', '雪地', '机关', '自杀'],
    },
    {
      id: '10',
      title: '沉默的证人',
      difficulty: 'hard',
      category: 'horror',
      surface: '一个男人被谋杀，现场只有一个目击证人——一只鹦鹉。警方询问鹦鹉时，它只重复说一句话："是他干的！"',
      tags: ['鹦鹉', '谋杀', '证人', '悬疑'],
    },
  ];

  res.json({
    success: true,
    data: stories,
  });
});

/**
 * @swagger
 * /api/chat:
 *   post:
 *     summary: AI 对话接口
 *     description: 向 AI 主持人提问，获取"是"、"否"或"无关"的回答
 *     tags: [AI对话]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - question
 *               - story
 *             properties:
 *               question:
 *                 type: string
 *                 description: 玩家的问题
 *                 example: 男人有打嗝吗？
 *               story:
 *                 type: object
 *                 required:
 *                   - id
 *                   - title
 *                   - surface
 *                   - broth
 *                 properties:
 *                   id:
 *                     type: string
 *                   title:
 *                     type: string
 *                   surface:
 *                     type: string
 *                     description: 汤面内容
 *                   broth:
 *                     type: string
 *                     description: 汤底内容（真相）
 *     responses:
 *       200:
 *         description: 成功获取 AI 回答
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     answer:
 *                       type: string
 *                       enum: [yes, no, irrelevant]
 *                       description: AI 的回答
 *                     question:
 *                       type: string
 *                     story:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                         title:
 *                           type: string
 *                     timestamp:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: 参数错误
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                 error:
 *                   type: string
 *       500:
 *         description: 服务器错误
 *       503:
 *         description: AI 服务不可用
 *       504:
 *         description: AI 服务超时
 */
// AI 对话接口 POST /api/chat
app.post('/api/chat', async (req, res) => {
  try {
    const { question, story } = req.body;

    // 参数验证
    if (!question || typeof question !== 'string') {
      return res.status(400).json({
        success: false,
        message: '缺少必要参数：question（问题）',
        error: 'PARAM_MISSING',
      });
    }

    if (!story || typeof story !== 'object') {
      return res.status(400).json({
        success: false,
        message: '缺少必要参数：story（故事对象）',
        error: 'PARAM_MISSING',
      });
    }

    // 验证 story 对象必需字段
    if (!story.surface || !story.broth) {
      return res.status(400).json({
        success: false,
        message: 'story 对象缺少必要字段：surface（汤面）或 broth（汤底）',
        error: 'PARAM_INVALID',
      });
    }

    console.log(`[玩家提问]：${question}`);
    console.log(`[AI对话] 故事: ${story.title || '未命名'}`);

    let result;

    // 根据环境变量决定是否使用真实 API 或模拟响应
    if (process.env.USE_MOCK_AI === 'true' || !process.env.DEEPSEEK_API_KEY) {
      // 使用模拟响应
      console.log('[AI对话] 使用模拟响应');
      result = mockAIResponse(question, story);
    } else {
      // 调用 DeepSeek API
      console.log('[AI对话] 调用 DeepSeek API');
      result = await askDeepSeek(question, story);
    }

    // 处理兜底逻辑
    const processedResult = handleFallback(result);

    console.log(`[AI对话] 回答: ${processedResult.answer}`);
    if (processedResult.fallback) {
      console.log(`[AI对话] 兜底提示: ${processedResult.fallbackMessage}`);
    }

    // 检查是否是兜底情况
    if (processedResult.fallback) {
      // 返回兜底提示
      return res.json({
        success: true,
        data: {
          answer: 'fallback',
          question,
          story: {
            id: story.id,
            title: story.title,
          },
          timestamp: new Date().toISOString(),
          fallback: true,
          fallbackMessage: processedResult.fallbackMessage,
        },
      });
    }

    // 提取回答字符串
    const answer = processedResult.answer;

    // 返回 AI 的回答
    res.json({
      success: true,
      data: {
        answer,
        question,
        story: {
          id: story.id,
          title: story.title,
        },
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('[AI对话] 错误:', error.message);

    // 根据错误类型返回不同的状态码和统一的错误格式
    if (error.message.includes('API Key')) {
      return res.status(500).json({
        success: false,
        message: '服务器配置错误：API Key 未设置',
        error: 'CONFIG_ERROR',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
    }

    if (error.message.includes('超时') || error.code === 'ECONNABORTED') {
      return res.status(504).json({
        success: false,
        message: 'AI 服务响应超时，请稍后重试',
        error: 'TIMEOUT',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
    }

    if (error.message.includes('网络') || error.code === 'ENOTFOUND') {
      return res.status(503).json({
        success: false,
        message: '无法连接到 AI 服务，请检查网络',
        error: 'NETWORK_ERROR',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
    }

    // 默认错误处理
    res.status(500).json({
      success: false,
      message: 'AI 服务调用失败',
      error: 'INTERNAL_ERROR',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

// 404 处理 - 接口不存在
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: '接口不存在',
    error: 'NOT_FOUND',
    path: req.path,
  });
});

// 全局错误处理中间件 - 捕获所有未处理的错误
app.use((err, req, res, next) => {
  console.error('服务器错误:', err);

  // 确保返回统一的 JSON 格式
  const statusCode = err.statusCode || err.status || 500;
  const errorResponse = {
    success: false,
    message: err.message || '服务器内部错误',
    error: err.code || 'INTERNAL_ERROR',
  };

  // 开发环境添加错误详情
  if (process.env.NODE_ENV === 'development') {
    errorResponse.details = err.stack;
  }

  res.status(statusCode).json(errorResponse);
});

// 处理未捕获的 Promise 异常
process.on('unhandledRejection', (reason, promise) => {
  console.error('未处理的 Promise 异常:', reason);
});

// 处理未捕获的异常
process.on('uncaughtException', (error) => {
  console.error('未捕获的异常:', error);
  // 给进程一些时间来处理剩余请求，然后退出
  setTimeout(() => {
    process.exit(1);
  }, 1000);
});

// 启动服务器
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🎮 AI海龟汤后端服务已启动！');
  console.log('='.repeat(50));
  console.log(`📡 服务地址: http://localhost:${PORT}`);
  console.log(`📚 API 文档: http://localhost:${PORT}/api-docs`);
  console.log(`🔍 测试接口: http://localhost:${PORT}/api/test`);
  console.log(`💓 健康检查: http://localhost:${PORT}/api/health`);
  console.log(`📚 故事列表: http://localhost:${PORT}/api/stories`);
  console.log(`🤖 AI 对话: http://localhost:${PORT}/api/chat (POST)`);
  console.log('='.repeat(50));
  console.log(`📝 API Key 状态: ${process.env.DEEPSEEK_API_KEY ? '✅ 已设置' : '❌ 未设置'}`);
  console.log(`🔧 模拟模式: ${process.env.USE_MOCK_AI === 'true' ? '✅ 开启' : '❌ 关闭'}`);
  console.log('='.repeat(50));
});

module.exports = app;
