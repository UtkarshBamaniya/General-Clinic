import type { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type ArrowLinkProps = {
  href: string
  children: ReactNode
  tone?: 'default' | 'light'
  className?: string
}

export function ArrowLink({ href, children, tone = 'default', className }: ArrowLinkProps) {
  const onDark = tone === 'light'

  return (
    <a
      href={href}
      className={cn(
        'group/arrow inline-flex items-center gap-3 text-sm font-semibold tracking-[0.01em] transition-colors duration-300',
        onDark ? 'text-primary-foreground hover:text-accent-soft' : 'text-primary hover:text-accent',
        className,
      )}
    >
      <span className="relative">
        {children}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-out group-hover/arrow:scale-x-100"
        />
      </span>
      <span
        className={cn(
          'grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-300 group-hover/arrow:translate-x-0.5',
          onDark
            ? 'border-primary-foreground/25 group-hover/arrow:border-accent-soft group-hover/arrow:bg-accent-soft/10'
            : 'border-primary/20 group-hover/arrow:border-accent group-hover/arrow:bg-accent group-hover/arrow:text-accent-foreground',
        )}
      >
        <ArrowRight className="size-4" aria-hidden="true" />
      </span>
    </a>
  )
}
