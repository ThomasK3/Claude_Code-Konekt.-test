import { motion, type HTMLMotionProps } from 'framer-motion';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'heavy' | 'dark';
  hover?: boolean;
  padding?: string;
}

export function GlassCard({
  children,
  variant = 'default',
  hover = false,
  padding = 'p-6',
  className = '',
  ...props
}: GlassCardProps) {
  const variantClasses = {
    default: 'glass',
    heavy: 'glass-heavy',
    dark: 'glass-dark text-white',
  };

  return (
    <motion.div
      className={`${variantClasses[variant]} rounded-2xl ${padding} shadow-glass ${className}`}
      whileHover={hover ? { y: -2, scale: 1.005 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
