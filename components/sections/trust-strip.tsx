import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { clinic } from '@/config/clinic'
import { cn } from '@/lib/utils'

export function TrustStrip() {
  const trustItems = clinic.trustStrip

  return (
    <section aria-label="Clinic credentials" className="border-y border-border bg-card">
      <Container className="grid grid-cols-1 gap-x-8 gap-y-6 py-8 sm:grid-cols-2 sm:py-10 lg:grid-cols-4 lg:gap-x-0 lg:gap-y-0">
        {trustItems.map((item, index) => (
          <Reveal
            key={item.title}
            delay={index * 80}
            className={cn(
              'flex items-start gap-4 lg:px-7',
              index !== 0 && 'lg:border-l lg:border-border',
              index === 0 && 'lg:pl-0',
              index === trustItems.length - 1 && 'lg:pr-0',
            )}
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-accent">
              <item.icon className="size-[1.15rem]" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-primary">{item.title}</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  )
}
