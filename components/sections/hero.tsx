import Image from 'next/image'
import { MessageCircle, Phone } from 'lucide-react'
import { Container } from '@/components/container'
import { EmphasisText } from '@/components/section-heading'
import { buttonVariants } from '@/components/ui/button'
import { clinic, doctorInitials, doctorName, whatsappHref } from '@/config/clinic'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-background">
      <Container className="grid items-center gap-12 py-12 sm:gap-14 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:py-16 xl:py-20">
        <div className="lg:col-span-6 xl:pr-6">
          <div className="hero-rise flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-card px-3.5 py-1.5 text-xs font-semibold text-primary shadow-[0_10px_24px_-18px_rgb(8_26_44_/_0.4)]">
              <span className="status-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
              {clinic.hero.badge}
            </span>
            <span className="hidden items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:inline-flex">
              <span aria-hidden="true" className="h-px w-6 bg-border" />
              {clinic.address.areaLabel}
            </span>
          </div>

          <h1
            id="hero-title"
            className="hero-rise mt-6 text-balance font-serif text-[2.7rem] font-normal leading-[1.02] tracking-[-0.025em] text-primary sm:text-[3.4rem] lg:text-[4rem] xl:text-[4.4rem]"
            style={{ animationDelay: '80ms' }}
          >
            <EmphasisText text={clinic.hero.title} className="text-accent" />
          </h1>

          <p
            className="hero-rise mt-6 max-w-[34rem] text-pretty text-[1.0625rem] leading-[1.7] text-muted-foreground sm:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            {clinic.hero.intro}
          </p>

          <div
            className="hero-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '240ms' }}
          >
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book an appointment via WhatsApp (opens in a new tab)"
              className={cn(
                buttonVariants({
                  className:
                    'h-[3.25rem] rounded-full px-7 text-[0.9375rem] font-semibold shadow-[0_22px_44px_-22px_rgb(14_42_71_/_0.6)]',
                }),
              )}
            >
              <MessageCircle className="size-[1.1rem]" aria-hidden="true" />
              {clinic.actions.bookAppointment}
            </a>
            <a
              href={clinic.contact.phone.href}
              className={cn(
                buttonVariants({
                  variant: 'outline',
                  className:
                    'h-[3.25rem] rounded-full border-border bg-card/80 px-6 text-[0.9375rem] font-semibold backdrop-blur-sm hover:border-primary/20 hover:bg-card',
                }),
              )}
            >
              <Phone className="size-4 text-accent" aria-hidden="true" />
              {clinic.contact.phone.display}
            </a>
          </div>

          <dl
            className="hero-rise mt-11 grid max-w-lg grid-cols-3 gap-5 border-t border-border pt-6 sm:gap-8"
            style={{ animationDelay: '340ms' }}
          >
            {clinic.hero.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[0.625rem] font-semibold uppercase leading-relaxed tracking-[0.18em] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 font-serif text-[1.2rem] leading-tight text-primary sm:text-[1.4rem]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual lg:col-span-6">
          <figure className="relative mx-auto w-full max-w-[28rem] lg:mr-0">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-b-[2.5rem] rounded-t-[999px] bg-secondary sm:translate-x-5 sm:translate-y-5"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-b-[3rem] rounded-t-[999px] border border-accent/30 sm:-inset-4"
              />
              <div className="relative overflow-hidden rounded-b-[2.5rem] rounded-t-[999px] bg-secondary shadow-lift">
                <Image
                  src={clinic.hero.image.src}
                  alt={clinic.hero.image.alt}
                  width={895}
                  height={1120}
                  priority
                  sizes="(min-width: 480px) 448px, 92vw"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              <div className="relative z-10 mx-auto mt-5 max-w-sm lg:absolute lg:-left-10 lg:bottom-9 lg:mt-0 lg:w-[18.5rem] lg:max-w-none">
                <div className="rounded-[1.5rem] border border-border/60 bg-card/95 p-5 shadow-soft backdrop-blur-md">
                  <div className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-full bg-primary font-serif text-base text-primary-foreground"
                    >
                      {doctorInitials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-accent">
                        {clinic.hero.physicianCard.eyebrow}
                      </p>
                      <p className="mt-1.5 font-serif text-[1.25rem] leading-none text-primary">
                        {doctorName}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 border-t border-border/80 pt-3 text-[0.8125rem] leading-relaxed text-muted-foreground">
                    {clinic.doctor.role}
                  </p>
                  <p className="mt-2.5 flex items-center gap-2 text-[0.8125rem] font-medium text-primary">
                    <span className="status-dot size-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {clinic.hero.physicianCard.status}
                  </p>
                </div>
              </div>
            </div>

            <figcaption className="mt-5 text-center text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground lg:text-left">
              {clinic.hero.image.caption}
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  )
}
