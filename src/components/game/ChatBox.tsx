import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, MessageSquare, Lightbulb, Loader2 } from 'lucide-react';
import { Message } from './Message';
import type { Message as MessageType } from '../../types';

interface ChatBoxProps {
  messages: MessageType[];
  onSendMessage: (content: string) => void;
  isLoading?: boolean;
}

export const ChatBox: React.FC<ChatBoxProps> = ({
  messages,
  onSendMessage,
  isLoading = false,
}) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // 自动滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };

  // 当消息变化时滚动到底部
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 处理发送消息
  const handleSend = () => {
    if (!input.trim() || isLoading) return;

    onSendMessage(input.trim());
    setInput('');
  };

  // 处理键盘事件
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // 聚焦输入框
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // 示例问题
  const exampleQuestions = [
    '男人死了吗？',
    '这是关于爱情的故事吗？',
    '有超自然现象吗？',
  ];

  const handleExampleClick = (question: string) => {
    if (!isLoading) {
      onSendMessage(question);
    }
  };

  // 判断是否有真实消息（排除欢迎消息）
  const hasRealMessages = messages.length > 1;

  return (
    <div
      ref={containerRef}
      className="flex flex-col h-full min-h-[400px] sm:min-h-[500px] bg-bg-primary/50 rounded-2xl border border-white/10 overflow-hidden"
    >
      {/* 消息列表区域 */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 scrollbar-thin">
        <AnimatePresence mode="wait">
          {!hasRealMessages ? (
            // 空状态提示
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center justify-center h-full min-h-[250px] sm:min-h-[300px] text-center px-4"
            >
              {/* 动画图标 */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                className="mb-4 sm:mb-6"
              >
                <div className="relative">
                  <MessageSquare className="w-12 h-12 sm:w-16 sm:h-16 text-neon-cyan/50" />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-1 -right-1"
                  >
                    <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-neon-yellow" />
                  </motion.div>
                </div>
              </motion.div>

              {/* 标题 */}
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                开始你的推理之旅
              </h3>

              {/* 说明文字 */}
              <p className="text-text-secondary text-xs sm:text-sm mb-4 sm:mb-6 max-w-xs">
                AI主持人会回答你的问题，但只回答"是"、"否"或"无关"
              </p>

              {/* 示例问题 */}
              <div className="w-full max-w-sm">
                <p className="text-xs text-text-secondary mb-2 sm:mb-3 flex items-center gap-1">
                  <Lightbulb className="w-3 h-3" />
                  点击示例问题快速开始
                </p>
                <div className="space-y-2">
                  {exampleQuestions.map((question, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleExampleClick(question)}
                      disabled={isLoading}
                      className="w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-white/5 hover:bg-neon-cyan/10 border border-white/10 hover:border-neon-cyan/30 transition-all text-xs sm:text-sm text-text-secondary hover:text-white disabled:opacity-50"
                    >
                      {question}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            // 消息列表
            <motion.div
              key="messages"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3 sm:space-y-4"
            >
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: index === messages.length - 1 ? 0 : index * 0.05,
                    duration: 0.3
                  }}
                >
                  <Message message={message} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* 加载状态 - AI思考中 */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2 sm:gap-3 pl-10 sm:pl-14"
            >
              <div className="flex items-center gap-2 sm:gap-3 bg-card-bg border border-white/10 rounded-2xl rounded-tl-sm px-3 sm:px-4 py-2 sm:py-3">
                <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 text-neon-cyan animate-spin" />
                <span className="text-text-secondary text-xs sm:text-sm">AI思考中</span>
                <span className="flex gap-0.5">
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                    className="text-neon-cyan text-xs"
                  >
                    .
                  </motion.span>
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                    className="text-neon-cyan text-xs"
                  >
                    .
                  </motion.span>
                  <motion.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                    className="text-neon-cyan text-xs"
                  >
                    .
                  </motion.span>
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 滚动锚点 */}
        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <motion.div
        className="p-3 sm:p-4 border-t border-white/10 bg-bg-secondary/50"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex gap-2 sm:gap-3 max-w-4xl mx-auto">
          {/* 输入框 */}
          <motion.div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={isLoading ? 'AI思考中，请稍候...' : '输入你的问题...'}
              disabled={isLoading}
              className="w-full glow-input text-sm pr-10 disabled:opacity-50"
            />
            {/* 输入字数提示 */}
            {input.length > 0 && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-text-secondary/50"
              >
                {input.length}
              </motion.span>
            )}
          </motion.div>

          {/* 发送按钮 */}
          <motion.button
            whileHover={{ scale: isLoading ? 1 : 1.05 }}
            whileTap={{ scale: isLoading ? 1 : 0.95 }}
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="neon-btn-cyan px-3 sm:px-4 py-2 sm:py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 sm:gap-2 whitespace-nowrap"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="hidden sm:inline text-sm">思考中</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline text-sm">发送</span>
              </>
            )}
          </motion.button>
        </div>

        {/* 提示文字 */}
        <motion.p
          className="text-center text-xs text-text-secondary/60 mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          按 Enter 快速发送 • AI只回答"是"、"否"、"无关"
        </motion.p>
      </motion.div>
    </div>
  );
};

export default ChatBox;
