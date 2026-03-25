import React from 'react';
import { motion } from 'framer-motion';
import { User, Bot } from 'lucide-react';
import type { Message as MessageType } from '../../types';

interface MessageProps {
  message: MessageType;
}

export const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === 'user';

  // 获取回答标签的样式
  const getAnswerBadgeClass = () => {
    if (!message.answer) return '';

    switch (message.answer) {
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

  // 格式化时间
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className={`flex gap-2 sm:gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* 头像/图标 */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        className="flex-shrink-0"
      >
        <div
          className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${
            isUser
              ? 'bg-neon-cyan/20 border border-neon-cyan/50'
              : 'bg-card-bg border border-white/20'
          }`}
        >
          {isUser ? (
            <User className="w-4 h-4 sm:w-5 sm:h-5 text-neon-cyan" />
          ) : (
            <Bot className="w-4 h-4 sm:w-5 sm:h-5 text-neon-purple" />
          )}
        </div>
      </motion.div>

      {/* 消息内容 */}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[85%] sm:max-w-[80%]`}>
        {/* 角色标签 */}
        <motion.span
          initial={{ opacity: 0, x: isUser ? 10 : -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="text-xs text-text-secondary mb-1"
        >
          {isUser ? '你' : 'AI主持人'}
          <span className="ml-2 text-text-secondary/60">
            {formatTime(message.timestamp)}
          </span>
        </motion.span>

        {/* 消息气泡 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.2,
            duration: 0.3,
            ease: 'backOut'
          }}
          whileHover={{ scale: 1.02 }}
          className={`relative px-3 sm:px-4 py-2 sm:py-3 rounded-2xl ${
            isUser
              ? 'bg-neon-cyan/20 border border-neon-cyan/50 rounded-tr-sm'
              : 'bg-card-bg border border-white/10 rounded-tl-sm'
          }`}
        >
          {/* 如果是AI回答，显示标签 */}
          {message.answer ? (
            <div className="flex items-center gap-2">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 500 }}
                className={getAnswerBadgeClass()}
              >
                {message.content}
              </motion.span>
            </div>
          ) : (
            <div className="text-white whitespace-pre-wrap text-sm leading-relaxed">
              {message.content}
            </div>
          )}

          {/* 装饰性光点 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className={`absolute -bottom-1 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full ${
              isUser ? 'right-2 bg-neon-cyan/50' : 'left-2 bg-white/30'
            }`}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Message;
