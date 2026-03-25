# AI海龟汤后端服务

Node.js + Express 后端服务，为 AI海龟汤游戏提供 API 支持。

## 项目结构

```
backend/
├── src/
│   └── server.js          # 服务器入口文件
├── .env                   # 环境变量（需要创建）
├── .env.example           # 环境变量示例
├── .gitignore             # Git 忽略文件
├── package.json           # 项目配置
└── README.md              # 项目说明
```

## 安装依赖

```bash
cd backend
npm install
```

## 配置环境变量

复制 `.env.example` 为 `.env`，并填写你的配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
PORT=3001
NODE_ENV=development
DEEPSEEK_API_KEY=your_api_key_here
```

## 启动服务器

### 开发模式（带热重载）

```bash
npm run dev
```

### 生产模式

```bash
npm start
```

## API 接口

### 测试接口

```http
GET http://localhost:3001/api/test
```

响应：

```json
{
  "success": true,
  "message": "后端服务运行正常！",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "data": {
    "version": "1.0.0",
    "service": "AI海龟汤后端"
  }
}
```

### 健康检查

```http
GET http://localhost:3001/api/health
```

### 获取故事列表

```http
GET http://localhost:3001/api/stories
```

### AI 问答

```http
POST http://localhost:3001/api/ask
Content-Type: application/json

{
  "question": "男人有打嗝吗？",
  "storyId": "1"
}
```

## CORS 配置

默认允许以下地址访问：

- http://localhost:5173
- http://localhost:3000
- http://127.0.0.1:5173
- http://127.0.0.1:3000

如需修改，请编辑 `src/server.js` 中的 `corsOptions`。

## 技术栈

- **Express** - Web 框架
- **CORS** - 跨域支持
- **dotenv** - 环境变量管理

## 注意事项

1. 确保 `.env` 文件中的 `DEEPSEEK_API_KEY` 已正确设置
2. 前端开发服务器默认运行在 5173 端口
3. 后端服务默认运行在 3001 端口
