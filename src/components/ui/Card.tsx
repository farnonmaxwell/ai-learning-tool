import { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'bordered' | 'elevated'
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({ variant = 'default', padding = 'md', className = '', children, ...props }: CardProps) {
  const variants = {
    default: 'bg-white border border-gray-100 rounded-xl',
    bordered: 'bg-white border-2 border-gray-200 rounded-xl',
    elevated: 'bg-white rounded-xl shadow-lg shadow-gray-100/50',
  }

  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  return (
    <div className={`${variants[variant]} ${paddings[padding]} ${className}`} {...props}>
      {children}
    </div>
  )
}
