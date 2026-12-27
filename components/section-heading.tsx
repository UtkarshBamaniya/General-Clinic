import type { ReactNode } from 'react'
import { SectionEyebrow } from '@/components/section-eyebrow'
import type { HeadingText } from '@/config/clinic'
import { cn } from '@/lib/utils'

type Tone = 'default' | 'light'

/** Renders a config heading with its italic accent word or phrase */
export function EmphasisText({ text, className }: { text: HeadingText; className?: string }) {
  const tailNeedsSpace = text.tail ? !/^[.,;:!?]/.test(text.tail) : false

  return (
    <>
      {text.lead}{' '}
      <em className={cn('italic', className)}>{text.emphasis}</em>
      {text.tail ? (
        <>
          {tailNeedsSpace ? ' ' : ''}
          {text.tail}
        </>
      ) : null}
    </>
  )
}

export function sectionTitleClass(tone: Tone = 'default') {
  return cn(
    'font-serif text-[2rem] leading-[1.05] tracking-[-0.022em] sm:text-[2.6rem] lg:text-[3.05rem]',
    tone === 'light' ? 'text-primary-foreground' : 'text-primary',
  )
}

type SectionHeadingProps = {
  id?: string
  eyebrow: ReactNode
  title: ReactNode
  description?: ReactNode
  tone?: Tone
  align?: 'start' | 'center'
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = 'default',
  align = 'start',
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  return (
    <div className={cn(align === 'center' && 'flex flex-col items-center text-center', className)}>
      <SectionEyebrow tone={tone} className={cn(align === 'center' && 'justify-center')}>
        {eyebrow}
      </SectionEyebrow>
      <h2 id={id} className={cn(sectionTitleClass(tone), 'mt-5', titleClassName)}>
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 max-w-xl text-[1.0625rem] leading-[1.7]',
            tone === 'light' ? 'text-primary-foreground/70' : 'text-muted-foreground',
            descriptionClassName,
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
