import { motion } from 'framer-motion';
import { COLORS } from '@/app/config/constants';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button'
}: ButtonProps) {
  const variants = {
    primary: {
      background: `linear-gradient(135deg, ${COLORS.primary.green} 0%, #2a5a20 100%)`,
      color: COLORS.background.white,
      border: `2px solid ${COLORS.primary.gold}`
    },
    secondary: {
      background: COLORS.primary.gold,
      color: COLORS.primary.green,
      border: `2px solid ${COLORS.primary.gold}`
    },
    outline: {
      background: 'transparent',
      color: COLORS.primary.green,
      border: `2px solid ${COLORS.primary.gold}`
    }
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`rounded-xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed ${sizes[size]} ${className}`}
      style={variants[variant]}
    >
      {children}
    </motion.button>
  );
}
