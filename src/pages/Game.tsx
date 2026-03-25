import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Eye, RotateCcw, ChevronLeft, Sparkles, Flag, LogOut, Menu, X, WifiOff } from 'lucide-react';
import { ChatBox } from '../components/game/ChatBox';
import { ToastContainer } from '../components/common/Toast';
import { useToast } from '../hooks/useToast';
import { getStoryById } from '../data/stories';
import { askAI } from '../utils/ai';
import type { Message, AnswerType } from '../types';

// 游戏状态类型
type GameStatus = 'playing' | 'completed' | 'abandoned';

const Game: React.FC = () => {
  const { storyId } = useParams<{ storyId: string }>();
  const navigate = useNavigate();
  const { toasts, success, error: showError, removeToast } = useToast();

  const story = storyId ? getStoryById(storyId) : undefined;

  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [startTime] = useState<number>(Date.now());
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [isOffline, setIsOffline] = useState(false);

  // 初始化消息
  useEffect(() => {
    if (story) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: `欢迎来到AI海龟汤！我是你的主持人。\n\n【${story.title}】\n${story.surface}\n\n请通过提问来推理出这个故事的真相吧！`,
          timestamp: Date.now(),
        },
      ]);
      setGameStatus('playing');
    }
  }, [story]);

  // 监听网络状态
  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      success('网络已恢复');
    };
    const handleOffline = () => {
      setIsOffline(true);
      showError('网络已断开，请检查网络连接');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    setIsOffline(!navigator.onLine);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [success, showError]);

  // 处理发送消息
  const handleSendMessage = useCallback(async (content: string) => {
    if (!story || gameStatus !== 'playing') return;

    // 1. 立即显示用户消息
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // 2. 调用 AI API 获取回答
      const { answer, isValid } = await askAI(content, story);

      // 3. 显示 AI 回答
      const answerTextMap: Record<AnswerType, string> = {
        yes: '是',
        no: '否',
        irrelevant: '无关',
      };

      // 如果不规范，添加提示
      let aiContent = answerTextMap[answer];
      if (!isValid) {
        aiContent += '\n\n⚠️ 提示：AI回答可能不准确，建议换个方式提问';
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiContent,
        answer,
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      // 4. 错误处理 - 使用 Toast 提示
      console.error('发送消息失败:', err);
      const errorMessage = err instanceof Error ? err.message : 'AI 回答失败，请重试';
      showError(errorMessage);

      // 添加错误提示消息
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: '抱歉，我遇到了一些问题，请重新提问。',
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  }, [story, gameStatus, showError]);

  // 查看汤底 - 完成游戏
  const handleViewBroth = useCallback(() => {
    if (confirm('确定要查看汤底吗？这会结束当前游戏。')) {
      setGameStatus('completed');
      navigate('/result', {
        state: {
          story,
          messages,
          gameStatus: 'completed',
          duration: Date.now() - startTime
        }
      });
    }
  }, [story, messages, startTime, navigate]);

  // 放弃游戏
  const handleAbandonGame = useCallback(() => {
    if (confirm('确定要放弃当前游戏吗？\n\n你的进度将不会保存。')) {
      setGameStatus('abandoned');
      navigate('/');
    }
  }, [navigate]);

  // 结束游戏返回首页
  const handleEndGame = useCallback(() => {
    if (confirm('确定要结束游戏吗？')) {
      setGameStatus('abandoned');
      navigate('/');
    }
  }, [navigate]);

  // 重新开始当前故事
  const handleRestart = useCallback(() => {
    if (confirm('确定要重新开始吗？\n\n当前进度将丢失。')) {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: `欢迎来到AI海龟汤！我是你的主持人。\n\n【${story?.title}】\n${story?.surface}\n\n请通过提问来推理出这个故事的真相吧！`,
          timestamp: Date.now(),
        },
      ]);
      setGameStatus('playing');
      success('游戏已重新开始');
    }
  }, [story, success]);

  // 如果故事不存在
  if (!story) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <Sparkles className="w-16 h-16 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">故事不存在</h2>
          <p className="text-text-secondary mb-6 text-sm sm:text-base">该故事ID无效或已被移除</p>
          <button
            onClick={() => navigate('/')}
            className="neon-btn-cyan flex items-center gap-2 mx-auto text-sm sm:text-base"
          >
            <ChevronLeft className="w-4 h-4" />
            返回首页
          </button>
        </motion.div>
      </div>
    );
  }

  // 计算游戏时长
  const gameDuration = Math.floor((Date.now() - startTime) / 1000);
  const minutes = Math.floor(gameDuration / 60);
  const seconds = gameDuration % 60;

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      {/* Toast 通知 */}
      <ToastContainer toasts={toasts} onClose={removeToast} />

      {/* 网络状态提示 */}
      <AnimatePresence>
        {isOffline && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="bg-neon-red/20 border-b border-neon-red/50 px-4 py-2 flex items-center justify-center gap-2"
          >
            <WifiOff className="w-4 h-4 text-neon-red" />
            <span className="text-neon-red text-sm">网络已断开，请检查网络连接</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 顶部导航栏 */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-bg-secondary/80 backdrop-blur-md border-b border-white/10 px-3 sm:px-4 py-3 sm:py-4"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* 返回按钮和标题 */}
          <div className="flex items-center gap-2 sm:gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAbandonGame}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              title="放弃游戏"
            >
              <LogOut className="w-4 h-4 sm:w-5 sm:h-5 text-text-secondary" />
            </motion.button>

            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-bold text-white flex items-center gap-2 truncate">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-neon-cyan flex-shrink-0" />
                <span className="truncate">{story.title}</span>
              </h1>
              <div className="flex items-center gap-2 text-xs text-text-secondary mt-0.5">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                  <span className="hidden sm:inline">游戏中</span>
                </span>
                <span className="hidden sm:inline">•</span>
                <span>{minutes}:{seconds.toString().padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          {/* 桌面端操作按钮 */}
          <div className="hidden sm:flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRestart}
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/20 text-text-secondary hover:text-white hover:border-white/40 transition-colors text-sm"
              title="重新开始"
            >
              <RotateCcw className="w-4 h-4" />
              <span>重新开始</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleViewBroth}
              className="neon-btn-red text-sm py-2 px-4 flex items-center gap-2"
            >
              <Eye className="w-4 h-4" />
              <span>查看汤底</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleEndGame}
              className="neon-btn-cyan text-sm py-2 px-4 flex items-center gap-2"
            >
              <Flag className="w-4 h-4" />
              <span>结束游戏</span>
            </motion.button>
          </div>

          {/* 移动端菜单按钮 */}
          <div className="flex sm:hidden items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              {showMobileMenu ? (
                <X className="w-5 h-5 text-text-secondary" />
              ) : (
                <Menu className="w-5 h-5 text-text-secondary" />
              )}
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* 移动端菜单 */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden bg-bg-secondary/95 backdrop-blur-md border-b border-white/10"
          >
            <div className="p-4 space-y-2">
              <button
                onClick={() => { handleRestart(); setShowMobileMenu(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white"
              >
                <RotateCcw className="w-5 h-5" />
                重新开始
              </button>
              <button
                onClick={() => { handleViewBroth(); setShowMobileMenu(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-neon-red/20 hover:bg-neon-red/30 text-white"
              >
                <Eye className="w-5 h-5" />
                查看汤底
              </button>
              <button
                onClick={() => { handleEndGame(); setShowMobileMenu(false); }}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 hover:bg-white/10 text-white"
              >
                <Flag className="w-5 h-5" />
                结束游戏
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 主内容区 */}
      <main className="flex-1 max-w-6xl mx-auto w-full p-2 sm:p-4 flex flex-col lg:flex-row gap-2 sm:gap-4 overflow-hidden">
        {/* 左侧：故事信息 */}
        <motion.aside
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="hidden lg:block lg:w-1/3 flex-shrink-0"
        >
          <div className="glass p-4 sm:p-6 rounded-2xl sticky top-4">
            <h2 className="text-base sm:text-lg font-bold text-neon-cyan mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
              汤面
            </h2>

            <p className="text-white/90 leading-relaxed mb-6 text-sm sm:text-base">
              {story.surface}
            </p>

            {/* 提示 */}
            <div className="bg-white/5 rounded-lg p-3 sm:p-4 mb-4">
              <h3 className="text-xs sm:text-sm font-semibold text-text-secondary mb-2">
                💡 游戏提示
              </h3>
              <ul className="text-xs text-text-secondary space-y-1">
                <li>• 通过提问推理真相</li>
                <li>• AI只回答"是"、"否"、"无关"</li>
                <li>• 从汤面细节入手提问</li>
                <li>• 注意反常的行为和细节</li>
              </ul>
            </div>

            {/* 快捷操作 */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleRestart}
                className="flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-text-secondary hover:text-white transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                重新开始
              </button>
              <button
                onClick={handleAbandonGame}
                className="flex items-center justify-center gap-1 px-3 py-2 rounded-lg bg-white/5 hover:bg-neon-red/20 text-xs text-text-secondary hover:text-neon-red transition-colors"
              >
                <LogOut className="w-3 h-3" />
                放弃游戏
              </button>
            </div>

            {/* 回合统计 */}
            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-text-secondary">已提问</span>
                <span className="text-neon-cyan font-bold">
                  {messages.filter(m => m.role === 'user').length} 回合
                </span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-text-secondary">游戏时长</span>
                <span className="text-neon-green font-bold">
                  {minutes}:{seconds.toString().padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </motion.aside>

        {/* 右侧：聊天区域 */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 min-h-0 flex flex-col"
        >
          <ChatBox
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
          />
        </motion.div>
      </main>
    </div>
  );
};

export default Game;
