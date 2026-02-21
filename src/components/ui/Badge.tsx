import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'coral' | 'green' | 'blue' | 'orange' | 'gray' | 'purple' | 'gold';
  size?: 'sm' | 'md';
}

const variantClasses = {
  coral: 'bg-coral/10 text-coral',
  green: 'bg-emerald-100 text-emerald-700',
  blue: 'bg-blue-100 text-blue-700',
  orange: 'bg-orange/10 text-orange',
  gray: 'bg-gray-100 text-gray-600',
  purple: 'bg-purple-100 text-purple-700',
  gold: 'bg-amber-100 text-amber-700',
};

export function Badge({ children, variant = 'coral', size = 'sm' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-medium rounded-full ${variantClasses[variant]} ${
        size === 'sm' ? 'text-xs px-2.5 py-0.5' : 'text-sm px-3 py-1'
      }`}
    >
      {children}
    </span>
  );
}
