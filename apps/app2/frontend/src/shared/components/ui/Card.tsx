import React from 'react'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'hero' | 'blush' | 'flat'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hoverable?: boolean
}

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  hoverable = false,
  className,
  ...props
}: CardProps) {
  const baseStyles = 'rounded-2xl transition-all duration-200'

  const paddingStyles = {
    none: 'p-0',
    sm: 'p-3.5',
    md: 'p-4 sm:p-5',
    lg: 'p-6',
  }

  const variantStyles = {
    default: 'bg-white border border-[#E6E1D8]',
    hero: 'bg-gradient-to-br from-[#F2F8F7] via-[#FFFFFF] to-[#E6F2F0]/40 border border-[#D3EAE6]',
    blush: 'bg-[#FAF8F5] border border-[#E6E1D8]',
    soft: 'bg-[#FAF8F5] border border-[#E6E1D8]',
    flat: 'bg-white border border-[#EFECE6]',
  }

  return (
    <div
      className={twMerge(
        clsx(
          baseStyles,
          paddingStyles[padding],
          variantStyles[variant as keyof typeof variantStyles] || variantStyles.default,
          hoverable && 'hover:shadow-sm hover:border-[#0D9488]/40 hover:-translate-y-0.5',
          className
        )
      )}
      {...props}
    >
      {children}
    </div>
  )
}
