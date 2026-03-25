// 回答类型
export type AnswerType = 'yes' | 'no' | 'irrelevant';

// 角色类型
export type Role = 'user' | 'assistant';

// 难度类型
export type Difficulty = 'easy' | 'medium' | 'hard';

// 故事类型
export type Category = 'horror' | 'mystery' | 'funny' | 'others';

// 海龟汤故事
export interface Story {
  id: string;
  title: string;
  difficulty: Difficulty;
  category: Category;
  surface: string;      // 汤面
  broth: string;        // 汤底
  hints?: string[];     // 提示（可选）
  tags?: string[];      // 标签
}

// 对话消息
export interface Message {
  id: string;
  role: Role;
  content: string;
  answer?: AnswerType;  // AI回答类型
  timestamp: number;
}

// 游戏状态
export interface GameState {
  sessionId: string;
  story: Story | null;
  messages: Message[];
  isLoading: boolean;
  isCompleted: boolean;
  startTime: number;
}

// 游戏会话
export interface GameSession {
  id: string;
  storyId: string;
  messages: Message[];
  startTime: number;
  endTime?: number;
  isCompleted: boolean;
}
