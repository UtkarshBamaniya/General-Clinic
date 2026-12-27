import { clinic } from '@/config/clinic'
import { cn } from '@/lib/utils'

type LogoProps = {
  className?: string
  tone?: 'dark' | 'light'
}

export function Logo({ className, tone = 'dark' }: LogoProps) {
  const onDark = tone === 'light'

  return (
    <a
      href="#top"
      aria-label={`${clinic.identity.fullName} — back to top`}
      className={cn('group inline-flex items-center gap-3', className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          'relative grid h-11 w-9 shrink-0 place-items-center rounded-t-full rounded-b-[0.6rem] pt-0.5 font-serif text-[1.3rem] leading-none shadow-[0_10px_24px_-14px_rgb(8_26_44_/_0.5)] transition-transform duration-500 ease-out group-hover:-translate-y-0.5',
          onDark ? 'bg-primary-foreground text-primary' : 'bg-primary text-primary-foreground',
        )}
      >
        {clinic.identity.logoInitial}
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif text-[1.375rem] tracking-[-0.015em] transition-colors duration-300',
            onDark ? 'text-primary-foreground' : 'text-primary group-hover:text-accent',
          )}
        >
          {clinic.identity.name}
        </span>
        <span
          className={cn(
            'mt-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.24em]',
            onDark ? 'text-primary-foreground/60' : 'text-muted-foreground',
          )}
        >
          {clinic.identity.descriptor}
        </span>
      </span>
    </a>
  )
}
