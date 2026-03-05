import { motion } from 'framer-motion';
import { COLORS } from '@/app/config/constants';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionTitle({
  title,
  subtitle,
  centered = true
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={centered ? 'text-center mb-16' : 'mb-12'}
    >
      <h2
        className="text-4xl md:text-6xl font-bold mb-6"
        style={{
          color: COLORS.primary.green,
          fontFamily: 'var(--font-playfair)',
        }}
      >
        {title}
      </h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: '100px' }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className={`h-1 ${centered ? 'mx-auto' : ''} mb-8`}
        style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
      />
      {subtitle && (
        <p className={`text-xl max-w-3xl ${centered ? 'mx-auto' : ''}`} style={{ color: COLORS.neutral.gray, lineHeight: '1.8' }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
