import Image from 'next/image'
import { Check } from 'lucide-react'
import { ArrowLink } from '@/components/arrow-link'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { sectionTitleClass } from '@/components/section-heading'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { clinic, doctorName } from '@/config/clinic'
import { cn } from '@/lib/utils'

export function AboutDoctor() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-background py-20 sm:py-28 lg:py-36">
      <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="mx-auto w-full max-w-md lg:col-span-5 lg:mx-0 lg:max-w-none">
          <figure className="relative">
            <div
              aria-hidden="true"
              className="absolute -right-5 bottom-8 top-8 hidden w-[88%] rounded-[2rem] bg-secondary sm:block"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-secondary shadow-soft">
              <Image
                src={clinic.about.image.src}
                alt={clinic.about.image.alt}
                width={895}
                height={1120}
                sizes="(min-width: 1200px) 429px, (min-width: 1024px) 356px, (min-width: 480px) 448px, 92vw"
                className="reveal-media aspect-[4/5] w-full object-cover"
              />
            </div>
            <figcaption className="absolute inset-x-5 bottom-5">
              <div className="inline-flex flex-col rounded-2xl bg-background/90 px-4 py-3.5 backdrop-blur-md">
                <span className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-accent">
                  {clinic.about.profileLabel}
                </span>
                <span className="mt-1 font-serif text-xl leading-none text-primary">
                  {doctorName}
                </span>
              </div>
            </figcaption>
          </figure>
          <p className="mt-4 text-[0.6875rem] uppercase tracking-[0.16em] text-muted-foreground">
            {clinic.about.image.caption}
          </p>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={100}>
          <SectionEyebrow>{clinic.about.eyebrow}</SectionEyebrow>
          <h2 id="about-title" className={cn(sectionTitleClass(), 'mt-5')}>
            {clinic.doctor.honorific}{' '}
            <em className="italic text-accent">{clinic.doctor.firstName}</em>{' '}
            {clinic.doctor.lastName}
          </h2>
          <p className="mt-4 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {clinic.doctor.role}
            {clinic.about.roleSuffix}
          </p>

          <div className="mt-7 max-w-[38rem] space-y-4 text-[1.0625rem] leading-[1.75] text-muted-foreground">
            {clinic.doctor.introduction.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? 'text-foreground/80' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>

          <figure className="mt-9 max-w-xl border-t border-border pt-6">
            <blockquote className="font-serif text-[1.55rem] italic leading-[1.4] tracking-[-0.01em] text-primary sm:text-[1.7rem]">
              &ldquo;{clinic.doctor.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-3 text-[0.625rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
              {doctorName}
              {clinic.doctor.quoteNote ? ` · ${clinic.doctor.quoteNote}` : null}
            </figcaption>
          </figure>

          <div className="mt-9 rounded-[1.5rem] border border-border/80 bg-card p-6 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-serif text-xl leading-snug text-primary">
                {clinic.about.credentialsTitle}
              </h3>
              <span className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                {clinic.about.credentialsBadge}
              </span>
            </div>
            <ul className="mt-5 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
              {clinic.doctor.credentials.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/85"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-border/70 pt-4 text-xs leading-relaxed text-muted-foreground">
              {clinic.about.credentialsNote}
            </p>
          </div>

          <ArrowLink href="#services" className="mt-8">
            {clinic.about.linkLabel}
          </ArrowLink>
        </Reveal>
      </Container>
    </section>
  )
}
