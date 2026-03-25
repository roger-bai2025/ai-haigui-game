import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  RotateCcw, 
  Home, 
  BookOpen, 
  MessageCircle, 
  Lightbulb,
  ChevronDown,
  ChevronUp,
  Trophy
} from 'lucide-react';
import type { Story, Message, AnswerType } from '../types';

interface LocationState {
  story?: Story;
  messages?: Message[];
}

const Result: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { story, messages = [] } = (location.state as LocationState) || {};
  
  const [showHistory, setShowHistory] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // 页面加载后延迟显示汤底，增加仪式感
  useEffect(() => {
    const timer = setTimeout(() => {
      setRevealed(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  // 如果没有故事数据，显示错误
  if (!story) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <Sparkles className="w-16 h-16 text-neon-cyan mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">数据丢失</h2>
          <p className="text-text-secondary mb-6">游戏数据未找到</p>
          <button
            onClick={() => navigate('/')}
            className="neon-btn-cyan flex items-center gap-2 mx-auto"
          >
            <Home className="w-4 h-4" />
            返回首页
          </button>
        </motion.div>
      </div>
    );
  }

  // 获取回答标签样式
  const getAnswerBadgeClass = (answer: AnswerType) => {
    switch (answer) {
      case 'yes':
        return 'badge-yes';
      case 'no':
        return 'badge-no';
      case 'irrelevant':
        return 'badge-irrelevant';
      default:
        return '';
    }
  };

  // 获取回答文本
  const getAnswerText = (answer: AnswerType) => {
    const map: Record<AnswerType, string> = {
      yes: '是',
      no: '否',
      irrelevant: '无关',
    };
    return map[answer];
  };

  // 格式化时间
  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // 统计信息
  const userMessages = messages.filter(m => m.role === 'user');
  const questionCount = userMessages.length;

  return (
    <div className="min-h-screen bg-bg-primary relative overflow-hidden">
      {/* 背景特效 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* 顶部光晕 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: revealed ? 0.3 : 0 }}
          transition={{ duration: 2 }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-neon-yellow/20 rounded-full blur-3xl"
        />
        {/* 底部光晕 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: revealed ? 0.2 : 0 }}
          transition={{ duration: 2, delay: 0.3 }}
          className="absolute bottom-0 left-1/4 w-[600px] h-[300px] bg-neon-cyan/20 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: revealed ? 0.2 : 0 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute bottom-0 right-1/4 w-[600px] h-[300px] bg-neon-green/20 rounded-full blur-3xl"
        />
      </div>

      {/* 主内容 */}
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        {/* 标题区域 */}
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-neon-yellow/20 border-2 border-neon-yellow mb-4"
          >
            <Trophy className="w-10 h-10 text-neon-yellow" />
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            <span className="bg-gradient-to-r from-neon-yellow via-white to-neon-cyan bg-clip-text text-transparent">
              汤底揭晓
            </span>
          </h1>
          <p className="text-text-secondary">真相大白</p>
        </motion.div>

        {/* 故事标题卡片 */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="glass p-6 rounded-2xl mb-6 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <BookOpen className="w-5 h-5 text-neon-cyan" />
            <span className="text-text-secondary">故事</span>
          </div>
          <h2 className="text-2xl font-bold text-white">{story.title}</h2>
        </motion.div>

        {/* 汤底揭晓区域 */}
        <motion.div
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ 
            rotateX: revealed ? 0 : -90, 
            opacity: revealed ? 1 : 0 
          }}
          transition={{ 
            duration: 0.8, 
            delay: 0.5,
            type: 'spring',
            stiffness: 100
          }}
          className="perspective-1000 mb-8"
        >
          <div className="glass p-8 rounded-2xl border-2 border-neon-yellow/50 bg-gradient-to-b from-neon-yellow/5 to-transparent">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Lightbulb className="w-8 h-8 text-neon-yellow" />
              <h3 className="text-2xl font-bold text-neon-yellow">汤底真相</h3>
              <Lightbulb className="w-8 h-8 text-neon-yellow" />
            </div>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: revealed ? 1 : 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-lg text-white/90 leading-relaxed text-center whitespace-pre-wrap"
            >
              {story.broth}
            </motion.p>

            {/* 装饰性光点 */}
            <div className="flex justify-center gap-2 mt-6">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0 }}
                  animate={{ scale: revealed ? 1 : 0 }}
                  transition={{ delay: 1.2 + i * 0.1 }}
                  className="w-2 h-2 rounded-full bg-neon-yellow"
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* 统计信息 */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="glass p-6 rounded-2xl mb-6"
        >
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-neon-cyan">{questionCount}</div>
              <div className="text-sm text-text-secondary">提问次数</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-neon-green">
                {messages.filter(m => m.answer === 'yes').length}
              </div>
              <div className="text-sm text-text-secondary">"是"回答</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-neon-yellow">
                {Math.round((messages.filter(m => m.answer === 'yes').length / Math.max(questionCount, 1)) * 100)}%
              </div>
              <div className="text-sm text-text-secondary">命中率</div>
            </div>
          </div>
        </motion.div>

        {/* 对话历史（可折叠） */}
        {messages.length > 1 && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.7 }}
            className="glass rounded-2xl mb-8 overflow-hidden"
          >
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-neon-cyan" />
                <span className="font-semibold">对话历史</span>
                <span className="text-sm text-text-secondary">({messages.length - 1} 条消息)</span>
              </div>
              {showHistory ? (
                <ChevronUp className="w-5 h-5 text-text-secondary" />
              ) : (
                <ChevronDown className="w-5 h-5 text-text-secondary" />
              )}
            </button>
            
            <AnimatePresence>
              {showHistory && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-4 space-y-3 max-h-96 overflow-y-auto scrollbar-thin border-t border-white/10">
                    {messages.slice(1).map((msg, index) => (
                      <motion.div
                        key={msg.id}
                        initial={{ x: msg.role === 'user' ? 20 : -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[80%] ${
                          msg.role === 'user'
                            ? 'bg-neon-cyan/20 border border-neon-cyan/50 rounded-2xl rounded-tr-sm px-4 py-2'
                            : 'bg-card-bg border border-white/10 rounded-2xl rounded-tl-sm px-4 py-2'
                        }`}>
                          {msg.answer ? (
                            <span className={getAnswerBadgeClass(msg.answer)}>
                              {getAnswerText(msg.answer)}
                            </span>
                          ) : (
                            <p className="text-sm text-white/90">{msg.content}</p>
                          )}
                          <span className="text-xs text-text-secondary/60 ml-2">
                            {formatTime(msg.timestamp)}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* 操作按钮 */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="neon-btn-green flex items-center justify-center gap-2 px-8 py-4 text-lg"
          >
            <RotateCcw className="w-5 h-5" />
            再来一局
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="neon-btn-cyan flex items-center justify-center gap-2 px-8 py-4 text-lg"
          >
            <Home className="w-5 h-5" />
            返回大厅
          </motion.button>
        </motion.div>

        {/* 底部提示 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1 }}
          className="text-center text-text-secondary/60 text-sm mt-8"
        >
          感谢游玩 AI海龟汤！
        </motion.p>
      </div>
    </div>
  );
};

export default Result;
