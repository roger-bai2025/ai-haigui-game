# AI海龟汤游戏 PRD

## 产品概述
一个AI驱动的海龟汤游戏网站，玩家可以与AI主持人对话，通过提问推理出故事真相。

## 目标用户
- 喜欢推理游戏的玩家
- 想要轻松娱乐的上班族
- 对AI应用感兴趣的技术爱好者

## 核心功能

### MVP（必须做）
1. **游戏大厅**
   - 显示游戏列表（不同难度/类型的海龟汤）
   - 点击开始游戏

2. **游戏页面**
   - 显示汤面故事
   - 聊天输入框，可以输入问题
   - AI只回答"是"、"否"、"无关"
   - 显示对话历史
   - "查看汤底"按钮
   - "结束游戏"按钮

3. **汤底页面**
   - 显示完整汤底
   - 显示玩家推理过程
   - "再来一局"按钮

### 后续可以做
- 用户登录系统
- 游戏记录保存
- 排行榜
- 自定义海龟汤
- 多人对战模式

## 界面设计要求

### 整体风格
- **主题**：神秘悬疑，深蓝色调
- **设计理念**：营造沉浸式推理氛围，让玩家仿佛置身于神秘的侦探世界

### 色彩方案
| 用途 | 颜色值 | 说明 |
|------|--------|------|
| 背景主色 | `#0a0a1a` | 深邃夜空黑 |
| 背景次色 | `#1a1a2e` | 深蓝紫 |
| 卡片背景 | `#16213e` | 半透明深蓝 |
| 强调色1 | `#00d9ff` | 霓虹青 |
| 强调色2 | `#00ff88` | 霓虹绿 |
| 文字主色 | `#ffffff` | 纯白 |
| 文字次色 | `#a0a0b0` | 灰蓝 |
| 回答-是 | `#00ff88` | 绿色渐变 |
| 回答-否 | `#ff4757` | 红色渐变 |
| 回答-无关 | `#ffa502` | 黄色渐变 |

### 页面详细设计

#### 1. 首页/入口页
- **布局**：居中布局，全屏背景
- **元素**：
  - 动态标题："AI海龟汤"带呼吸灯效果
  - 副标题："与AI一起推理真相"
  - 开始按钮：霓虹边框，悬停发光
  - 背景：粒子动画或星空效果

#### 2. 游戏大厅
- **布局**：网格布局，响应式设计
- **元素**：
  - 顶部导航栏：Logo + 用户头像占位
  - 故事卡片：
    - 封面图（渐变色块+图标）
    - 故事标题
    - 难度标签（简单/中等/困难）
    - 类型标签（恐怖/悬疑/搞笑）
    - 简短描述
    - "开始推理"按钮
  - 卡片悬停：上浮+阴影+边框发光

#### 3. 游戏页面
- **布局**：三栏布局（左-中-右）
- **左侧栏 - 故事信息（25%）**：
  - 故事标题
  - 汤面内容（毛玻璃卡片）
  - 难度标识
  - 提示按钮（可选）

- **中间栏 - 对话区（50%）**：
  - 聊天记录滚动区
  - 消息气泡样式：
    - 玩家消息：右侧，霓虹青边框
    - AI消息：左侧，带"是/否/无关"彩色标签
  - 输入框区域：
    - 圆角输入框
    - 发送按钮（图标按钮）
    - 快捷提问标签（可选）

- **右侧栏 - 功能区（25%）**：
  - 游戏状态卡片
  - "查看汤底"按钮（危险红色）
  - "结束游戏"按钮
  - "新游戏"按钮
  - 当前回合数统计

#### 4. 汤底页面
- **布局**：全屏居中
- **元素**：
  - 揭晓动画：卡片翻转或渐变揭示
  - 汤底内容（大字体，重要信息高亮）
  - 推理过程回顾（折叠面板）
  - "再来一局"按钮（霓虹绿）
  - "返回大厅"按钮

### 动画效果规范

| 动画 | 时长 | 效果 |
|------|------|------|
| 页面切换 | 300ms | 淡入淡出 |
| 消息发送 | 200ms | 从底部滑入 |
| 按钮悬停 | 150ms | 放大1.05倍+发光 |
| 卡片悬停 | 200ms | 上浮8px+阴影加深 |
| 输入框聚焦 | 150ms | 边框发光扩散 |
| 汤底揭示 | 800ms | 渐变遮罩消失 |

### 响应式设计
- **桌面端**：三栏布局，完整功能
- **平板端**：双栏布局，左侧栏折叠为顶部
- **移动端**：单栏布局，底部固定输入区

## 技术栈建议
- 前端：React + TypeScript + Tailwind CSS
- 状态管理：Zustand 或 React Context
- 动画库：Framer Motion
- 图标：Lucide React
- 后端：Node.js + Express
- AI：DeepSeek / Claude API
- 部署：Vercel

## 数据结构

### 故事数据
```typescript
interface Story {
  id: string;
  title: string;
  surface: string; // 汤面
  broth: string;   // 汤底
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'horror' | 'mystery' | 'funny' | 'others';
  hints?: string[];
}
```

### 对话记录
```typescript
interface Message {
  id: string;
  role: 'player' | 'ai';
  content: string;
  answer?: 'yes' | 'no' | 'irrelevant'; // AI回答类型
  timestamp: number;
}
```

### 游戏会话
```typescript
interface GameSession {
  id: string;
  storyId: string;
  messages: Message[];
  startTime: number;
  endTime?: number;
  isCompleted: boolean;
}
```

## API设计

### 获取故事列表
```
GET /api/stories
Response: Story[]
```

### 开始游戏
```
POST /api/game/start
Body: { storyId: string }
Response: { sessionId: string, story: Story }
```

### 发送问题
```
POST /api/game/ask
Body: { sessionId: string, question: string }
Response: { answer: 'yes' | 'no' | 'irrelevant', messageId: string }
```

### 获取汤底
```
GET /api/game/broth?sessionId=xxx
Response: { broth: string, messages: Message[] }
```

## 开发里程碑

### Phase 1 - 基础框架（Week 1）
- [ ] 项目初始化
- [ ] 基础组件搭建
- [ ] 路由配置
- [ ] 静态页面实现

### Phase 2 - 核心功能（Week 2）
- [ ] AI接口对接
- [ ] 游戏逻辑实现
- [ ] 对话系统
- [ ] 状态管理

### Phase 3 - 优化完善（Week 3）
- [ ] 动画效果
- [ ] 响应式适配
- [ ] 性能优化
- [ ] 测试修复

### Phase 4 - 上线部署（Week 4）
- [ ] 部署配置
- [ ] 文档编写
- [ ] 正式发布
