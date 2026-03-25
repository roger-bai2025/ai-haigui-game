import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, ChevronRight } from 'lucide-react';
import type { Story } from '../../types';
import { getDifficultyLabel, getCategoryLabel } from '../../data/stories';

interface GameCardProps {
  story: Story;
}

export const GameCard: React.FC<GameCardProps> = ({ story }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/game/${story.id}`);
  };

  // 根据难度获取颜色
  const getDifficultyColor = (difficulty: Story['difficulty']) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-neon-green/20 text-neon-green border-neon-green/50';
      case 'medium':
        return 'bg-neon-yellow/20 text-neon-yellow border-neon-yellow/50';
      case 'hard':
        return 'bg-neon-red/20 text-neon-red border-neon-red/50';
      default:
        return 'bg-white/10 text-white border-white/20';
    }
  };

  // 根据类型获取图标颜色
  const getCategoryColor = (category: Story['category']) => {
    switch (category) {
      case 'horror':
        return 'text-neon-red';
      case 'mystery':
        return 'text-neon-cyan';
      case 'funny':
        return 'text-neon-green';
      default:
        return 'text-text-secondary';
    }
  };

  // 根据难度获取卡片边框颜色
  const getCardBorderColor = (difficulty: Story['difficulty']) => {
    switch (difficulty) {
      case 'easy':
        return 'hover:border-neon-green/50 hover:shadow-[0_0_30px_rgba(0,255,136,0.2)]';
      case 'medium':
        return 'hover:border-neon-yellow/50 hover:shadow-[0_0_30px_rgba(255,165,2,0.2)]';
      case 'hard':
        return 'hover:border-neon-red/50 hover:shadow-[0_0_30px_rgba(255,71,87,0.2)]';
      default:
        return 'hover:border-white/20';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className={`
        relative overflow-hidden rounded-2xl cursor-pointer
        bg-card-bg/80 backdrop-blur-md 
        border border-white/10 
        transition-all duration-300
        ${getCardBorderColor(story.difficulty)}
        group
      `}
    >
      {/* 背景渐变装饰 */}
      <div className={`
        absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
        bg-gradient-to-br 
        ${story.difficulty === 'easy' ? 'from-neon-green/5 to-transparent' : ''}
        ${story.difficulty === 'medium' ? 'from-neon-yellow/5 to-transparent' : ''}
        ${story.difficulty === 'hard' ? 'from-neon-red/5 to-transparent' : ''}
      `} />

      {/* 卡片内容 */}
      <div className="relative p-6 flex flex-col h-full">
        {/* 顶部：类型图标和难度标签 */}
        <div className="flex items-center justify-between mb-4">
          <BookOpen className={`w-6 h-6 ${getCategoryColor(story.category)}`} />
          <span className={`
            px-3 py-1 rounded-full text-xs font-semibold border
            ${getDifficultyColor(story.difficulty)}
          `}>
            {getDifficultyLabel(story.difficulty)}
          </span>
        </div>

        {/* 标题 */}
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors">
          {story.title}
        </h3>

        {/* 类型标签 */}
        <p className="text-sm text-text-secondary mb-4">
          {getCategoryLabel(story.category)}
        </p>

        {/* 汤面预览 */}
        <p className="text-sm text-white/70 line-clamp-3 mb-6 flex-grow">
          {story.surface}
        </p>

        {/* 标签 */}
        {story.tags && story.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {story.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-white/5 rounded text-xs text-text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* 开始按钮 */}
        <motion.button
          whileHover={{ x: 5 }}
          className="
            flex items-center justify-center gap-2 
            w-full py-3 rounded-lg
            border border-neon-cyan/30 text-neon-cyan
            group-hover:bg-neon-cyan/10 group-hover:border-neon-cyan
            transition-all duration-200
            text-sm font-medium
          "
        >
          开始推理
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      {/* 角落装饰 */}
      <div className="absolute top-0 right-0 w-20 h-20 opacity-10 group-hover:opacity-20 transition-opacity">
        <div className={`
          absolute top-4 right-4 w-12 h-12 rounded-full blur-xl
          ${story.difficulty === 'easy' ? 'bg-neon-green' : ''}
          ${story.difficulty === 'medium' ? 'bg-neon-yellow' : ''}
          ${story.difficulty === 'hard' ? 'bg-neon-red' : ''}
        `} />
      </div>
    </motion.div>
  );
};

export default GameCard;
