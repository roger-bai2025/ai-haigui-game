# AI海龟汤游戏 - Agent 开发指南

## 项目概述

AI海龟汤游戏是一个基于React + TypeScript的网页游戏，玩家可以与AI主持人对话，通过提问推理出故事真相。

## 核心规则

- **汤面**：故事的表面描述（谜面）
- **汤底**：故事的真相（谜底）
- **AI主持人**：只回答"是"、"否"、"无关"
- **游戏目标**：通过提问推理出汤底真相

## 技术栈

- 前端：React 18 + TypeScript + Vite
- 样式：Tailwind CSS
- 动画：Framer Motion
- 图标：Lucide React
- AI API：DeepSeek

## 开发规范

### 代码风格

- 使用函数组件 + Hooks
- 所有组件必须添加类型定义
- 使用 `const` 和 `let`，避免 `var`
- 组件文件使用 PascalCase 命名
- 工具函数使用 camelCase 命名

### 组件模板

```typescript
import React from 'react';

interface ComponentNameProps {
  // props定义
}

export const ComponentName: React.FC<ComponentNameProps> = ({ prop1, prop2 }) => {
  return (
    <div>
      {/* 组件内容 */}
    </div>
  );
};
```

### 颜色规范

必须使用以下颜色变量：

```css
/* 背景 */
bg-[#0a0a1a]      /* 主背景 - 深邃夜空黑 */
bg-[#1a1a2e]      /* 次背景 - 深蓝紫 */
bg-[#16213e]      /* 卡片背景 - 半透明深蓝 */

/* 强调色 */
text-[#00d9ff]    /* 霓虹青 */
text-[#00ff88]    /* 霓虹绿 */
text-[#ff4757]    /* 霓虹红 */
text-[#ffa502]    /* 霓虹黄 */

/* 文字色 */
text-[#ffffff]    /* 纯白 */
text-[#a0a0b0]    /* 灰蓝 */
```

### 动画规范

| 动画 | 时长 | 效果 |
|------|------|------|
| 页面切换 | 300ms | 淡入淡出 |
| 消息发送 | 200ms | 从底部滑入 |
| 按钮悬停 | 150ms | 放大1.05倍+发光 |
| 卡片悬停 | 200ms | 上浮8px+阴影加深 |
| 输入框聚焦 | 150ms | 边框发光扩散 |
| 汤底揭示 | 800ms | 渐变遮罩消失 |

### 响应式断点

```javascript
screens: {
  'sm': '640px',   // 移动端
  'md': '768px',   // 平板端
  'lg': '1024px',  // 桌面端
  'xl': '1280px',  // 大屏
}
```

## 项目结构

```
src/
├── components/     # 可复用组件
│   ├── common/    # 通用组件
│   │   ├── Button.tsx      # 霓虹按钮
│   │   ├── Card.tsx        # 毛玻璃卡片
│   │   ├── Badge.tsx       # 标签组件
│   │   └── Input.tsx       # 发光输入框
│   ├── game/      # 游戏组件
│   │   ├── GameCard.tsx    # 游戏卡片
│   │   ├── ChatBox.tsx     # 聊天框容器
│   │   ├── Message.tsx     # 单条消息
│   │   ├── MessageList.tsx # 消息列表
│   │   ├── InputArea.tsx   # 输入区域
│   │   ├── StoryPanel.tsx  # 汤面展示面板
│   │   └── AnswerBadge.tsx # 回答标签（是/否/无关）
│   └── effects/   # 特效组件
│       ├── NeonGlow.tsx    # 霓虹发光效果
│       ├── ParticleBg.tsx  # 粒子背景
│       └── FlipCard.tsx    # 翻转卡片
├── pages/         # 页面
│   ├── Home.tsx        # 首页/游戏大厅
│   ├── Game.tsx        # 游戏页面
│   └── Result.tsx      # 结果/汤底页面
├── hooks/         # 自定义Hooks
│   ├── useGame.ts      # 游戏逻辑
│   ├── useChat.ts      # 聊天逻辑
│   └── useAI.ts        # AI接口调用
├── context/       # 状态管理
│   └── GameContext.tsx # 游戏状态管理
├── types/         # 类型定义
│   └── index.ts
├── data/          # 静态数据
│   └── stories.ts      # 海龟汤故事数据
├── utils/         # 工具函数
│   ├── ai.ts           # AI相关工具
│   └── helpers.ts      # 通用工具
├── styles/        # 样式文件
│   └── globals.css
├── App.tsx
└── main.tsx
```

## 数据类型定义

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
type Role = 'user' | 'assistant';

interface Message {
  id: string;
  role: Role;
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

## 页面布局规范

### 首页/入口页
- **布局**：居中布局，全屏背景
- **元素**：
  - 动态标题："AI海龟汤"带呼吸灯效果
  - 副标题："与AI一起推理真相"
  - 开始按钮：霓虹边框，悬停发光
  - 背景：粒子动画或星空效果

### 游戏大厅
- **布局**：网格布局，响应式设计
- **元素**：
  - 顶部导航栏：Logo + 用户头像占位
  - 故事卡片：封面图、标题、难度标签、类型标签、描述、开始按钮
  - 卡片悬停：上浮+阴影+边框发光

### 游戏页面
- **桌面端**：三栏布局（左25%-中50%-右25%）
  - 左侧：故事信息（汤面、难度）
  - 中间：对话区（聊天记录、输入框）
  - 右侧：功能区（查看汤底、结束游戏、回合统计）
- **平板端**：双栏布局，左侧栏折叠到顶部
- **移动端**：单栏布局，底部固定输入区

### 汤底页面
- **布局**：全屏居中
- **元素**：
  - 揭晓动画：卡片翻转或渐变揭示
  - 汤底内容（大字体，重要信息高亮）
  - 推理过程回顾（折叠面板）
  - "再来一局"按钮（霓虹绿）
  - "返回大厅"按钮

## 常用样式类

```css
/* 毛玻璃效果 */
.glass {
  @apply bg-[#16213e]/80 backdrop-blur-md border border-white/10 rounded-xl;
}

/* 霓虹按钮 - 青色 */
.neon-btn-cyan {
  @apply px-6 py-3 rounded-lg border-2 border-[#00d9ff] text-[#00d9ff] 
         hover:bg-[#00d9ff]/20 hover:shadow-[0_0_20px_rgba(0,217,255,0.5)]
         transition-all duration-150;
}

/* 霓虹按钮 - 绿色 */
.neon-btn-green {
  @apply px-6 py-3 rounded-lg border-2 border-[#00ff88] text-[#00ff88] 
         hover:bg-[#00ff88]/20 hover:shadow-[0_0_20px_rgba(0,255,136,0.5)]
         transition-all duration-150;
}

/* 霓虹按钮 - 红色（危险操作） */
.neon-btn-red {
  @apply px-6 py-3 rounded-lg border-2 border-[#ff4757] text-[#ff4757] 
         hover:bg-[#ff4757]/20 hover:shadow-[0_0_20px_rgba(255,71,87,0.5)]
         transition-all duration-150;
}

/* 发光输入框 */
.glow-input {
  @apply bg-[#1a1a2e] border border-white/20 rounded-lg px-4 py-3 text-white
         focus:border-[#00d9ff] focus:shadow-[0_0_15px_rgba(0,217,255,0.3)]
         focus:outline-none transition-all duration-150;
}

/* 消息气泡 - 用户 */
.message-user {
  @apply bg-[#00d9ff]/20 border border-[#00d9ff]/50 rounded-2xl rounded-tr-sm 
         px-4 py-2 text-white max-w-[80%];
}

/* 消息气泡 - AI */
.message-ai {
  @apply bg-[#16213e] border border-white/10 rounded-2xl rounded-tl-sm 
         px-4 py-2 text-white max-w-[80%];
}

/* 回答标签 */
.badge-yes {
  @apply bg-gradient-to-r from-[#00ff88] to-[#00cc6a] text-black 
         px-3 py-1 rounded-full text-sm font-bold;
}

.badge-no {
  @apply bg-gradient-to-r from-[#ff4757] to-[#cc3846] text-white 
         px-3 py-1 rounded-full text-sm font-bold;
}

.badge-irrelevant {
  @apply bg-gradient-to-r from-[#ffa502] to-[#cc8400] text-black 
         px-3 py-1 rounded-full text-sm font-bold;
}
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

## 常用命令

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 开发任务清单

### Phase 1: 基础框架
- [ ] 初始化Vite项目（React + TypeScript）
- [ ] 配置Tailwind CSS
- [ ] 安装依赖：framer-motion, lucide-react, react-router-dom
- [ ] 创建基础组件（Button, Card, Input, Badge）
- [ ] 配置路由（Home, Game, Result）
- [ ] 创建类型定义文件

### Phase 2: 核心功能
- [ ] 创建故事数据文件（stories.ts）
- [ ] 实现游戏大厅页面（Home.tsx）
  - [ ] 故事列表网格布局
  - [ ] GameCard组件（难度标签、类型标签）
  - [ ] 卡片悬停效果
- [ ] 实现游戏页面（Game.tsx）
  - [ ] 三栏布局（桌面端）
  - [ ] StoryPanel组件（汤面展示）
  - [ ] ChatBox组件（聊天区域）
  - [ ] Message组件（消息气泡）
  - [ ] AnswerBadge组件（是/否/无关标签）
  - [ ] InputArea组件（输入框+发送按钮）
- [ ] 实现AI对话逻辑（useAI.ts）
  - [ ] Mock API（前期使用）
  - [ ] DeepSeek API集成
- [ ] 实现汤底页面（Result.tsx）
  - [ ] 汤底展示
  - [ ] 推理过程回顾
  - [ ] FlipCard翻转动画

### Phase 3: 动画优化
- [ ] 页面切换动画（Framer Motion）
- [ ] 消息气泡滑入动画
- [ ] 按钮悬停发光效果
- [ ] 卡片悬停上浮效果
- [ ] 输入框聚焦发光效果
- [ ] 粒子背景效果（ParticleBg）
- [ ] 汤底揭示翻转动画

### Phase 4: 完善上线
- [ ] 响应式适配（移动端、平板、桌面端）
- [ ] 错误处理（AI接口、边界情况）
- [ ] 加载状态（发送消息、页面切换）
- [ ] 性能优化（虚拟滚动、懒加载）
- [ ] 部署配置（Vercel）

## 组件开发指南

### GameCard 游戏卡片
```typescript
interface GameCardProps {
  story: Story;
  onClick: (story: Story) => void;
}
```
- 渐变色背景（根据难度：简单-绿、中等-黄、困难-红）
- 悬停发光效果（霓虹边框）
- 难度标签（Badge组件）
- 类型图标（Lucide图标）

### ChatBox 聊天框
```typescript
interface ChatBoxProps {
  messages: Message[];
  onSend: (content: string) => void;
  isLoading: boolean;
}
```
- 消息列表自动滚动到底部
- 空状态提示
- 加载状态指示器

### Message 消息组件
```typescript
interface MessageProps {
  message: Message;
}
```
- 左右对齐（用户右，AI左）
- 不同样式区分（用户-青色边框，AI-默认边框）
- AI消息带彩色回答标签（AnswerBadge）
- 显示时间戳

### AnswerBadge 回答标签
```typescript
interface AnswerBadgeProps {
  answer: AnswerType;
}
```
- 是（yes）：绿色渐变背景
- 否（no）：红色渐变背景
- 无关（irrelevant）：黄色渐变背景

## 注意事项

1. **类型安全**：所有数据必须定义TypeScript类型，避免使用`any`
2. **错误处理**：AI接口调用必须try-catch，显示友好的错误提示
3. **加载状态**：所有异步操作都要有loading状态，避免用户重复提交
4. **响应式**：使用Tailwind响应式类，确保移动端体验良好
5. **可访问性**：支持键盘操作（Tab导航、Enter发送），添加适当的ARIA属性
6. **性能优化**：避免不必要的重渲染，使用React.memo和useMemo
7. **代码复用**：通用逻辑提取到hooks，通用样式提取到CSS类

## 文件命名规范

- 组件：`PascalCase.tsx`（如 `GameCard.tsx`）
- 页面：`PascalCase.tsx`（如 `Home.tsx`）
- Hooks：`useCamelCase.ts`（如 `useGame.ts`）
- 工具函数：`camelCase.ts`（如 `helpers.ts`）
- 类型定义：`types.ts` 或 `index.ts`
- 样式文件：`globals.css`

## Git 提交规范

```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式调整
refactor: 重构
perf: 性能优化
test: 测试相关
chore: 构建/工具相关
```

## 参考文档

- [research.md](./research.md) - 需求研究（UI设计需求、色彩方案、动画效果）
- [prd.md](./prd.md) - 产品需求文档（功能需求、页面设计、数据结构）
- [tech-design.md](./tech-design.md) - 技术设计文档（技术栈、项目结构、API设计）

## 开发优先级

1. **P0 - 核心功能**（必须完成）
   - 游戏大厅（故事列表展示）
   - 游戏页面（汤面展示、聊天功能）
   - AI回答逻辑（是/否/无关判断）
   - 汤底页面（真相展示）

2. **P1 - 体验优化**（重要）
   - 动画效果实现
   - 响应式适配
   - 加载状态处理

3. **P2 - 增强功能**（可选）
   - 粒子背景
   - 音效反馈
   - 快捷提问标签
