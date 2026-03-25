import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
  onClose: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({
  id,
  message,
  type,
  duration = 3000,
  onClose,
}) => {
  const typeStyles = {
    success: {
      bg: 'bg-neon-green/20',
      border: 'border-neon-green/50',
      icon: 'text-neon-green',
      Icon: CheckCircle,
    },
    error: {
      bg: 'bg-neon-red/20',
      border: 'border-neon-red/50',
      icon: 'text-neon-red',
      Icon: AlertCircle,
    },
    warning: {
      bg: 'bg-neon-yellow/20',
      border: 'border-neon-yellow/50',
      icon: 'text-neon-yellow',
      Icon: AlertCircle,
    },
    info: {
      bg: 'bg-neon-cyan/20',
      border: 'border-neon-cyan/50',
      icon: 'text-neon-cyan',
      Icon: Info,
    },
  };

  const styles = typeStyles[type];
  const Icon = styles.Icon;

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose(id);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [id, duration, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.9 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`${styles.bg} border ${styles.border} rounded-lg px-4 py-3 flex items-center gap-3 shadow-lg backdrop-blur-md min-w-[280px] max-w-[400px]`}
    >
      <Icon className={`w-5 h-5 ${styles.icon} flex-shrink-0`} />
      <span className="text-white text-sm flex-1">{message}</span>
      <button
        onClick={() => onClose(id)}
        className={`${styles.icon} hover:text-white transition-colors p-1 rounded hover:bg-white/10`}
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

// Toast 容器组件
interface ToastContainerProps {
  toasts: Array<{
    id: string;
    message: string;
    type: ToastType;
  }>;
  onClose: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onClose,
}) => {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            id={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={onClose}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default Toast;
