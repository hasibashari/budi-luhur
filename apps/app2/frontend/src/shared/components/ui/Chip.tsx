import React from 'react';
import { cn } from '@/src/shared/utils/cn';

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  icon?: React.ReactNode;
  size?: 'sm' | 'md';
}

export function Chip({
  children,
  active = false,
  icon,
  size = 'md',
  className,
  ...props
}: ChipProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-full transition-colors duration-150 cursor-pointer select-none active:scale-[0.98]';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1 gap-1.5',
    md: 'text-sm px-4 py-1.5 gap-2',
  };

  const stateStyles = active
    ? 'bg-[#115E59] text-white font-semibold border border-[#115E59]'
    : 'bg-white text-[#42524E] border border-[#E6E1D8] hover:bg-[#E6F2F0] hover:text-[#115E59] hover:border-[#D3EAE6]';

  return (
    <button
      type='button'
      className={cn(baseStyles, sizeStyles[size], stateStyles, className)}
      {...props}
    >
      {icon && <span className='shrink-0'>{icon}</span>}
      <span>{children}</span>
    </button>
  );
}
