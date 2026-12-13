import { type SVGAttributes } from 'react'
import { cn } from '@/lib/utils'

interface PatternProps extends SVGAttributes<SVGSVGElement> {
  variant?: 'dots' | 'grid' | 'lines'
  opacity?: number
  color?: string
}

const patterns = {
  dots: (
    <pattern id="pattern-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="10" cy="10" r="1.5" fill="currentColor" />
    </pattern>
  ),
  grid: (
    <pattern id="pattern-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M0 40H40M40 0V40" stroke="currentColor" strokeWidth="0.5" />
    </pattern>
  ),
  lines: (
    <pattern id="pattern-lines" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M0 20L40 20M20 0L20 40" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
    </pattern>
  ),
}

export function Pattern({ variant = 'dots', opacity = 0.05, color = '#3b82f6', className, ...props }: PatternProps) {
  return (
    <svg className={cn('absolute inset-0', className)} aria-hidden="true" {...props}>
      <defs>
        {patterns[variant]}
      </defs>
      <rect width="100%" height="100%" fill={`url(#pattern-${variant})`} opacity={opacity} style={{ fill: color }} />
    </svg>
  )
}

export function PatternOverlay({ variant = 'dots', opacity = 0.05, color = '#3b82f6', className }: Omit<PatternProps, 'children'>) {
  return (
    <div className={cn('absolute inset-0 pointer-events-none', className)} aria-hidden="true">
      <Pattern variant={variant} opacity={opacity} color={color} />
    </div>
  )
}