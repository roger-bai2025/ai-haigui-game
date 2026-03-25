import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onClose?: () => void;
  type?: 'error' | 'warning' | 'info';
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  onClose,
  type = 'error'
}) => {
  const typeStyles = {
    error: {
      bg: 'bg-neon-red/20',
      border: 'border-neon-red/50',
      icon: 'text-neon-red',
      text: 'text-white',
    },
    warning: {
      bg: 'bg-neon-yellow/20',
      border: 'border-neon-yellow/50',
      icon: 'text-neon-yellow',
      text: 'text-white',
    },
    info: {
      bg: 'bg-neon-cyan/20',
      border: 'border-neon-cyan/50',
      icon: 'text-neon-cyan',
      text: 'text-white',
    },
  };

  const styles = typeStyles[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      className={`${styles.bg} border ${styles.border} rounded-lg px-4 py-3 flex items-center gap-3`}
    >
      <AlertCircle className={`w-5 h-5 ${styles.icon} flex-shrink-0`} />
      <span className={`${styles.text} text-sm flex-1`}>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className={`${styles.icon} hover:text-white transition-colors p-1 rounded hover:bg-white/10`}
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </motion.div>
  );
};

export default ErrorMessage;
