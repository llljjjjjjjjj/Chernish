import { motion } from 'framer-motion';
import { COLORS } from '@/app/config/constants';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  gradient?: string;
}

export default function Card({
  children,
  className = '',
  hoverEffect = true,
  gradient
}: CardProps) {
  return (
    <motion.div
      whileHover={hoverEffect ? { y: -10 } : {}}
      className={`bg-white rounded-2xl p-6 shadow-lg ${className}`}
      style={{
        border: `2px solid ${COLORS.primary.gold}30`,
        background: gradient || COLORS.background.white
      }}
    >
      {children}
    </motion.div>
  );
}
