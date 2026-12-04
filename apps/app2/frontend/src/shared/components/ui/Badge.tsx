import React from 'react';
import { cn } from '@/src/shared/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'recorded' | 'missed' | 'pending' | 'streak' | 'primary' | 'neutral' | 'protected' | 'today' | 'placebo';
  size?: 'sm' | 'md';
  dot?: boolean;
  icon?: React.ReactNode;
}

export function Badge({
  children,
  variant = 'primary',
  size = 'md',
  dot = false,
  icon,
  className,
  ...props
}: BadgeProps) {
  const baseStyles = 'inline-flex items-center font-semibold rounded-full select-none';

  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 gap-1',
    md: 'text-xs px-3 py-1 gap-1.5',
  };

  const variantStyles: Record<string, string> = {
    recorded: 'bg-[#E6F2F0] text-[#115E59] border border-[#D3EAE6]',
    protected: 'bg-[#E6F2F0] text-[#115E59] border border-[#D3EAE6]',
    missed: 'bg-[#FAF0EC] text-[#A85840] border border-[#F3DBD3]',
    pending: 'bg-[#FAF0EC] text-[#C26D53] border border-[#F3DBD3]',
    today: 'bg-[#FAF0EC] text-[#C26D53] border border-[#F3DBD3]',
    placebo: 'bg-[#FAF8F5] text-[#72827E] border border-[#E6E1D8]',
    streak: 'bg-[#115E59] text-white',
    primary: 'bg-[#E6F2F0] text-[#115E59] border border-[#D3EAE6]',
    neutral: 'bg-[#F3EFEA] text-[#42524E] border border-[#E6E1D8]',
  };

  const dotColors: Record<string, string> = {
    recorded: 'bg-[#115E59]',
    protected: 'bg-[#115E59]',
    missed: 'bg-[#C2410C]',
    pending: 'bg-[#C26D53]',
    today: 'bg-[#C26D53]',
    placebo: 'bg-[#72827E]',
    streak: 'bg-white',
    primary: 'bg-[#115E59]',
    neutral: 'bg-[#72827E]',
  };

  return (
    <span
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      {dot && (
        <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', dotColors[variant])} />
      )}
      {icon && <span className='shrink-0'>{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
