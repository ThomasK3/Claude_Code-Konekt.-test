import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon?: ReactNode;
}

export function StatCard({ label, value, change, changeType = 'neutral', icon }: StatCardProps) {
  const changeColors = {
    up: 'text-emerald-600',
    down: 'text-red-500',
    neutral: 'text-gray-500',
  };

  return (
    <motion.div
      className="glass-heavy rounded-2xl p-5 shadow-glass"
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{label}</p>
          <p className="text-2xl font-bold text-deep-blue mt-1">{value}</p>
          {change && (
            <p className={`text-xs font-medium mt-1 ${changeColors[changeType]}`}>
              {change}
            </p>
          )}
        </div>
        {icon && (
          <div className="w-10 h-10 rounded-xl gradient-coral flex items-center justify-center text-white">
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}
