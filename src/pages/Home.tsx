import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Ghost, Brain, Coffee } from 'lucide-react';
import { GameCard } from '../components/game/GameCard';
import { stories } from '../data/stories';

const Home: React.FC = () => {
  // 容器动画配置
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  // 子元素动画配置
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen bg-bg-primary relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* 左上角光晕 */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl" />
        {/* 右下角光晕 */}
        <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl" />
        {/* 中央微弱光晕 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-cyan/5 rounded-full blur-3xl" />
      </div>

      {/* 主内容区 */}
      <div className="relative z-10 container mx-auto px-4 py-12">
        {/* 头部区域 */}
        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Logo 区域 */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center justify-center mb-6"
          >
            <div className="relative">
              <Ghost className="w-16 h-16 text-neon-cyan animate-pulse" />
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-neon-yellow" />
            </div>
          </motion.div>

          {/* 主标题 */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            <span className="bg-gradient-to-r from-neon-cyan via-white to-neon-purple bg-clip-text text-transparent">
              AI海龟汤
            </span>
          </motion.h1>

          {/* 副标题 */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-text-secondary mb-8"
          >
            与AI主持人一起，通过提问推理出故事的真相
          </motion.p>

          {/* 介绍卡片 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-2xl mx-auto glass p-6 rounded-2xl"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-neon-cyan" />
              <h2 className="text-lg font-semibold text-white">游戏规则</h2>
              <Brain className="w-5 h-5 text-neon-cyan" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-text-secondary">
              <div className="flex flex-col items-center p-3 bg-white/5 rounded-lg">
                <span className="text-neon-cyan font-bold mb-1">1. 读汤面</span>
                <span>阅读故事的表面描述</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-white/5 rounded-lg">
                <span className="text-neon-cyan font-bold mb-1">2. 提问题</span>
                <span>向AI主持人提问</span>
              </div>
              <div className="flex flex-col items-center p-3 bg-white/5 rounded-lg">
                <span className="text-neon-cyan font-bold mb-1">3. 推真相</span>
                <span>根据回答推理汤底</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-center gap-4 text-xs">
              <span className="badge-yes">是</span>
              <span className="badge-no">否</span>
              <span className="badge-irrelevant">无关</span>
              <span className="text-text-secondary ml-2">AI只回答这三种</span>
            </div>
          </motion.div>
        </motion.header>

        {/* 故事列表区域 */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* 区域标题 */}
          <motion.div variants={itemVariants} className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Coffee className="w-6 h-6 text-neon-cyan" />
              <h2 className="text-2xl font-bold text-white">选择故事</h2>
              <span className="text-sm text-text-secondary">({stories.length}个故事)</span>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-neon-green"></span>
                简单
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-neon-yellow"></span>
                中等
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-neon-red"></span>
                困难
              </span>
            </div>
          </motion.div>

          {/* 故事卡片网格 */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {stories.map((story, index) => (
              <motion.div
                key={story.id}
                variants={itemVariants}
                custom={index}
              >
                <GameCard story={story} />
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* 底部提示 */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-text-secondary text-sm">
            更多故事正在准备中...
          </p>
          <p className="text-text-secondary/60 text-xs mt-2">
            AI海龟汤 - 推理游戏
          </p>
        </motion.footer>
      </div>
    </div>
  );
};

export default Home;
