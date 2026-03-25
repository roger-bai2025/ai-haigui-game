# AI海龟汤游戏技术设计

## 技术栈
- 前端：React + TypeScript + Vite
- 样式：Tailwind CSS
- 状态管理：React Hooks（useState, useContext）
- 路由：React Router
- 动画：Framer Motion
- 图标：Lucide React
- 后端：Node.js + Express（可选，前期可用前端模拟）
- AI API：DeepSeek / 智谱AI（比较推荐Deepseek，token很便宜）

## 项目结构
```
src/
├── components/          # 可复用组件
│   ├── common/         # 通用组件
│   │   ├── Button.tsx      # 霓虹按钮
│   │   ├── Card.tsx        # 毛玻璃卡片
│   │   ├── Badge.tsx       # 标签组件
│   │   └── Input.tsx       # 发光输入框
│   ├── game/           # 游戏相关组件
│   │   ├── GameCard.tsx    # 游戏卡片
│   │   ├── ChatBox.tsx     # 聊天框容器
│   │   ├── Message.tsx     # 单条消息
│   │   ├── MessageList.tsx # 消息列表
│   │   ├── InputArea.tsx   # 输入区域
│   │   ├── StoryPanel.tsx  # 汤面展示面板
│   │   └── AnswerBadge.tsx # 回答标签（是/否/无关）
│   └── effects/        # 特效组件
│       ├── NeonGlow.tsx    # 霓虹发光效果
│       ├── ParticleBg.tsx  # 粒子背景
│       └── FlipCard.tsx    # 翻转卡片
├── pages/              # 页面组件
│   ├── Home.tsx        # 首页/游戏大厅
│   ├── Game.tsx        # 游戏页面
│   └── Result.tsx      # 结果/汤底页面
├── hooks/              # 自定义Hooks
│   ├── useGame.ts      # 游戏逻辑
│   ├── useChat.ts      # 聊天逻辑
│   └── useAI.ts        # AI接口调用
├── context/            # React Context
│   └── GameContext.tsx # 游戏状态管理
├── types/              # TypeScript类型定义
│   └── index.ts
├── data/               # 静态数据
│   └── stories.ts      # 海龟汤故事数据
├── utils/              # 工具函数
│   ├── ai.ts           # AI相关工具
│   └── helpers.ts      # 通用工具
├── styles/             # 样式文件
│   └── globals.css
├── App.tsx
└── main.tsx
```

## 数据模型

### Story（海龟汤故事）
```typescript
interface Story {
  id: string;
  title: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'horror' | 'mystery' | 'funny' | 'others';
  surface: string;      // 汤面
  broth: string;        // 汤底
  hints?: string[];     // 提示（可选）
  tags?: string[];      // 标签
}
```

### Message（对话消息）
```typescript
type AnswerType = 'yes' | 'no' | 'irrelevant';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  answer?: AnswerType;  // AI回答类型
  timestamp: number;
}
```

### GameState（游戏状态）
```typescript
interface GameState {
  sessionId: string;
  story: Story | null;
  messages: Message[];
  isLoading: boolean;
  isCompleted: boolean;
  startTime: number;
}
```

## 核心流程

### 1. 游戏初始化流程
```
玩家进入大厅 → 加载故事列表 → 选择故事 → 初始化游戏状态 → 跳转游戏页面
```

### 2. 对话流程
```
玩家输入问题 → 本地添加用户消息 → 调用AI接口 → 接收回答 → 添加AI消息 → 更新界面
```

### 3. 游戏结束流程
```
玩家点击"查看汤底" → 确认对话框 → 跳转结果页面 → 显示汤底 → 显示推理过程
```

## AI Prompt设计

### 系统Prompt
```
你是一个海龟汤游戏的主持人，负责根据汤底判断玩家问题的答案。

【当前故事】
汤面：{surface}
汤底：{broth}

【回答规则】
你只能回答以下三种之一：
1. "是"：玩家的猜测与汤底完全一致
2. "否"：玩家的猜测与汤底矛盾
3. "无关"：玩家的猜测与汤底无关，无法从汤底判断

【重要原则】
1. 严格根据汤底判断，不要进行额外推理
2. 只回答"是"、"否"、"无关"，不要有任何解释
3. 保持神秘感，绝对不要透露汤底内容
4. 如果玩家直接问汤底，回答"无关"
5. 如果玩家问题不清晰，回答"无关"

请直接回答，不要添加任何前缀或说明。
```

### 用户Prompt
```
玩家问：{question}
```

## 组件设计

### GameCard 游戏卡片
```typescript
interface GameCardProps {
  story: Story;
  onClick: (story: Story) => void;
}
```
- 渐变色背景（根据难度）
- 悬停发光效果
- 难度标签（颜色区分）
- 类型图标

### ChatBox 聊天框
```typescript
interface ChatBoxProps {
  messages: Message[];
  onSend: (content: string) => void;
  isLoading: boolean;
}
```
- 消息列表滚动
- 自动滚动到底部
- 输入框+发送按钮

### Message 消息组件
```typescript
interface MessageProps {
  message: Message;
}
```
- 左右对齐（用户右，AI左）
- 不同样式区分
- AI消息带彩色回答标签

### AnswerBadge 回答标签
```typescript
interface AnswerBadgeProps {
  answer: AnswerType;
}
```
- 是：绿色渐变
- 否：红色渐变
- 无关：黄色渐变

## 样式规范

### Tailwind 自定义配置
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0a0a1a',
        'bg-secondary': '#1a1a2e',
        'card-bg': '#16213e',
        'neon-cyan': '#00d9ff',
        'neon-green': '#00ff88',
        'neon-red': '#ff4757',
        'neon-yellow': '#ffa502',
        'text-primary': '#ffffff',
        'text-secondary': '#a0a0b0',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #00d9ff, 0 0 10px #00d9ff' },
          '100%': { boxShadow: '0 0 20px #00d9ff, 0 0 30px #00d9ff' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
}
```

### 常用样式类
```css
/* 毛玻璃效果 */
.glass {
  @apply bg-card-bg/80 backdrop-blur-md border border-white/10;
}

/* 霓虹按钮 */
.neon-btn {
  @apply px-6 py-3 rounded-lg border-2 border-neon-cyan text-neon-cyan 
         hover:bg-neon-cyan/20 hover:shadow-[0_0_20px_rgba(0,217,255,0.5)]
         transition-all duration-200;
}

/* 发光输入框 */
.glow-input {
  @apply bg-bg-secondary border border-white/20 rounded-lg px-4 py-3
         focus:border-neon-cyan focus:shadow-[0_0_15px_rgba(0,217,255,0.3)]
         focus:outline-none transition-all duration-150;
}
```

## API接口设计

### 前端模拟API（前期使用）
```typescript
// utils/mockApi.ts
export const mockAIResponse = async (
  question: string, 
  story: Story
): Promise<AnswerType> => {
  // 基于关键词的简单判断逻辑
  // 实际项目中调用真实AI API
};
```

### 真实AI API调用
```typescript
// utils/ai.ts
export const askAI = async (
  question: string,
  story: Story,
  apiKey: string
): Promise<AnswerType> => {
  const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        { role: 'system', content: generateSystemPrompt(story) },
        { role: 'user', content: question },
      ],
      temperature: 0.3,
    }),
  });
  // 解析返回结果
};
```

## 性能优化

1. **消息列表虚拟滚动** - 对话过多时使用
2. **组件懒加载** - 使用React.lazy
3. **动画优化** - 使用transform和opacity
4. **状态管理优化** - 避免不必要的重渲染
5. **图片优化** - 使用WebP格式

## 开发注意事项

1. **类型安全** - 所有数据都有TypeScript类型定义
2. **错误处理** - AI接口调用需要try-catch
3. **加载状态** - 所有异步操作都要有loading状态
4. **响应式** - 移动端优先设计
5. **可访问性** - 支持键盘操作和屏幕阅读器

## 页面实现对照表

| 页面 | PRD设计要点 | 技术实现组件 |
|------|-------------|--------------|
| 首页 | 呼吸灯标题、霓虹按钮、粒子背景 | `ParticleBg`, `NeonGlow`, `Button` |
| 游戏大厅 | 网格卡片、难度标签、悬停效果 | `GameCard`, `Badge` |
| 游戏页面 | 三栏布局、毛玻璃卡片、消息气泡 | `StoryPanel`, `ChatBox`, `Message`, `AnswerBadge` |
| 汤底页面 | 翻转动画、渐变揭示 | `FlipCard`, `Result.tsx` |

## 动画实现方案

| 动画效果 | 实现方式 | 库/技术 |
|----------|----------|---------|
| 页面切换淡入淡出 | 路由过渡动画 | Framer Motion |
| 消息滑入 | 消息列表动画 | Framer Motion + AnimatePresence |
| 按钮悬停发光 | CSS动画 | Tailwind + 自定义keyframes |
| 卡片悬停上浮 | CSS过渡 | Tailwind transform |
| 输入框聚焦发光 | CSS过渡 | Tailwind focus状态 |
| 汤底揭示翻转 | 3D翻转动画 | Framer Motion |
| 背景粒子效果 | Canvas动画 | 自定义ParticleBg组件 |

## 响应式断点

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    screens: {
      'sm': '640px',   // 移动端
      'md': '768px',   // 平板端
      'lg': '1024px',  // 桌面端
      'xl': '1280px',  // 大屏
    },
  },
}
```

### 布局适配方案

| 设备 | 游戏页面布局 | 说明 |
|------|--------------|------|
| 桌面端 (lg+) | 三栏布局 25%-50%-25% | 完整三栏显示 |
| 平板端 (md) | 双栏布局 | 左侧栏折叠到顶部 |
| 移动端 (sm) | 单栏布局 | 底部固定输入区，侧边栏变抽屉 |

## 数据结构对照

| 概念 | research.md | prd.md | tech-design.md |
|------|-------------|--------|----------------|
| 故事 | 汤面+汤底 | Story接口 | Story接口（扩展） |
| 消息 | 对话历史 | Message接口 | Message接口（扩展） |
| 回答 | 是/否/无关 | answer字段 | AnswerType类型 |

## 开发优先级

根据PRD的MVP需求，按以下优先级开发：

1. **P0 - 核心功能**
   - 游戏大厅（故事列表展示）
   - 游戏页面（汤面展示、聊天功能）
   - AI回答逻辑（是/否/无关判断）
   - 汤底页面（真相展示）

2. **P1 - 体验优化**
   - 动画效果实现
   - 响应式适配
   - 加载状态处理

3. **P2 - 增强功能**
   - 粒子背景
   - 音效反馈
   - 快捷提问标签
