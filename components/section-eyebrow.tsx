import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type SectionEyebrowProps = {
  children: ReactNode
  className?: string
  tone?: 'default' | 'light'
}

export function SectionEyebrow({ children, className, tone = 'default' }: SectionEyebrowProps) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.22em]',
        tone === 'light' ? 'text-accent-soft' : 'text-accent',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn('h-px w-6', tone === 'light' ? 'bg-accent-soft/60' : 'bg-accent/50')}
      />
      {children}
    </p>
  )
}
