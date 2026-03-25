# AI海龟汤游戏架构图

## 系统架构

```mermaid
graph TB
    subgraph 客户端[客户端 Client]
        A[用户界面<br/>React + TypeScript]
        B[状态管理<br/>React Hooks]
        C[路由管理<br/>React Router]
        D[动画效果<br/>Framer Motion]
    end

    subgraph 服务端[服务端 Server]
        E[API网关<br/>Node.js + Express]
        F[业务逻辑层]
        G[Prompt工程]
    end

    subgraph AI服务[AI服务 AI Service]
        H[DeepSeek API<br/>deepseek-chat]
    end

    subgraph 数据层[数据层 Data]
        I[故事数据<br/>stories.ts]
        J[类型定义<br/>TypeScript]
    end

    A <-->|HTTP/JSON| E
    B --> A
    C --> A
    D --> A
    E --> F
    F --> G
    G <-->|API调用| H
    F --> I
    I --> J
```

## 数据流

```mermaid
sequenceDiagram
    participant U as 用户
    participant F as 前端React
    participant A as AI服务
    participant S as 故事数据

    U->>F: 1. 选择故事
    F->>S: 2. 获取汤面
    S-->>F: 返回故事数据
    F-->>U: 显示汤面

    U->>F: 3. 输入问题
    F->>F: 4. 显示用户消息
    F->>A: 5. 发送问题+汤底
    A-->>F: 6. 返回是/否/无关
    F-->>U: 7. 显示AI回答

    U->>F: 8. 点击查看汤底
    F-->>U: 9. 跳转结果页显示汤底
```

## 前端架构

```mermaid
graph LR
    subgraph 页面层[页面层 Pages]
        P1[Home<br/>游戏大厅]
        P2[Game<br/>游戏页面]
        P3[Result<br/>结果页面]
    end

    subgraph 组件层[组件层 Components]
        C1[GameCard<br/>故事卡片]
        C2[ChatBox<br/>聊天框]
        C3[Message<br/>消息组件]
        C4[LoadingSpinner<br/>加载动画]
    end

    subgraph 工具层[工具层 Utils]
        U1[ai.ts<br/>AI接口]
        U2[stories.ts<br/>故事数据]
    end

    P1 --> C1
    P2 --> C2
    P2 --> C3
    C2 --> C3
    P2 --> U1
    P2 --> U2
    P3 --> U2
```

## 技术栈

| 层级 | 技术 | 用途 |
|------|------|------|
| 前端框架 | React 18 | UI构建 |
| 开发语言 | TypeScript | 类型安全 |
| 构建工具 | Vite | 快速开发 |
| 样式 | Tailwind CSS | 原子化CSS |
| 动画 | Framer Motion | 交互动画 |
| 路由 | React Router | 页面导航 |
| AI服务 | DeepSeek API | 智能回答 |

## 部署架构

```mermaid
graph LR
    A[开发者] -->|代码推送| B[GitHub]
    B -->|自动部署| C[Vercel]
    C -->|静态资源| D[CDN]
    E[用户] -->|访问| D
    C -->|API请求| F[DeepSeek]
```
