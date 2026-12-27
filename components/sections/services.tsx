import { ArrowUpRight, Phone } from 'lucide-react'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { EmphasisText, sectionTitleClass } from '@/components/section-heading'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { clinic, serviceWhatsappHref } from '@/config/clinic'
import { cn } from '@/lib/utils'

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-secondary py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <SectionEyebrow>{clinic.services.eyebrow}</SectionEyebrow>
            <h2 id="services-title" className={cn(sectionTitleClass(), 'mt-5 max-w-2xl')}>
              <EmphasisText text={clinic.services.title} className="text-accent" />
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={120}>
            <p className="max-w-md pb-1 text-[1.0625rem] leading-[1.7] text-muted-foreground lg:ml-auto">
              {clinic.services.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {clinic.services.items.map((service, index) => (
            <Reveal key={service.title} delay={(index % 3) * 90} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-primary/[0.08] bg-card p-7 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-lift">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-7 top-0 h-px origin-left scale-x-0 bg-accent/60 transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
                <span className="grid size-12 place-items-center rounded-full bg-secondary text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-accent-foreground">
                  <service.icon
                    className="size-[1.3rem]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </span>
                <h3 className="mt-6 font-serif text-[1.45rem] leading-snug text-primary">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-[0.9375rem] leading-[1.7] text-muted-foreground">
                  {service.description}
                </p>
                <a
                  href={serviceWhatsappHref(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${clinic.services.ctaLabel} about ${service.title.toLowerCase()} via WhatsApp (opens in a new tab)`}
                  className="mt-6 inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-muted-foreground transition-colors duration-300 hover:text-accent group-hover:text-accent"
                >
                  {clinic.services.ctaLabel}
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal
          className="mt-12 flex flex-col items-start gap-4 border-t border-primary/10 pt-7 sm:flex-row sm:items-center sm:justify-between"
          delay={80}
        >
          <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
            {clinic.services.outro}
          </p>
          <a
            href={clinic.contact.phone.href}
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-primary/15 bg-card px-5 py-2.5 text-sm font-semibold text-primary transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            <Phone
              className="size-4 text-accent transition-transform duration-300 group-hover:-rotate-12"
              aria-hidden="true"
            />
            {clinic.contact.phone.display}
          </a>
        </Reveal>
      </Container>
    </section>
  )
}
