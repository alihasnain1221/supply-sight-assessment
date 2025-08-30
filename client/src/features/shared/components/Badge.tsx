import React from 'react'
import { clsx } from 'clsx'

interface BadgeProps {
  variant?: 'healthy' | 'low' | 'critical' | 'default'
  children: React.ReactNode
  className?: string
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  children,
  className = ''
}) => {
  const baseClasses = 'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium'
  
  const variantClasses = {
    healthy: 'bg-status-healthy/10 text-status-healthy border border-status-healthy/20',
    low: 'bg-status-low/10 text-status-low border border-status-low/20',
    critical: 'bg-status-critical/10 text-status-critical border border-status-critical/20',
    default: 'bg-gray-100 text-gray-800 border border-gray-200'
  }

  return (
    <span className={clsx(
      baseClasses,
      variantClasses[variant],
      className
    )}>
      {children}
    </span>
  )
}
