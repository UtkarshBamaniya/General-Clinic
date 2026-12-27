import { ArrowUpRight, Car, Mail, MapPin, Phone } from 'lucide-react'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { EmphasisText, sectionTitleClass } from '@/components/section-heading'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { buttonVariants } from '@/components/ui/button'
import { addressLines, clinic } from '@/config/clinic'
import { cn } from '@/lib/utils'

const detailLabelClass = 'text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground'

export function Location() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-title"
      className="border-t border-border bg-card py-20 sm:py-28 lg:py-36"
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionEyebrow>{clinic.location.eyebrow}</SectionEyebrow>
          <h2 id="visit-title" className={cn(sectionTitleClass(), 'mt-5')}>
            <EmphasisText text={clinic.location.title} className="text-accent" />
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-[1.7] text-muted-foreground">
            {clinic.location.intro}
          </p>

          <dl className="mt-9 divide-y divide-border border-y border-border">
            <div className="flex gap-4 py-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-accent">
                <MapPin className="size-[1.1rem]" aria-hidden="true" />
              </span>
              <div>
                <dt className={detailLabelClass}>Address</dt>
                <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-primary">
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  {clinic.address.note ? (
                    <span className="text-muted-foreground">{clinic.address.note}</span>
                  ) : null}
                </dd>
              </div>
            </div>

            <div className="flex gap-4 py-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-accent">
                <Phone className="size-[1.1rem]" aria-hidden="true" />
              </span>
              <div>
                <dt className={detailLabelClass}>Telephone</dt>
                <dd className="mt-1.5 text-[0.9375rem] text-primary">
                  <a
                    href={clinic.contact.phone.href}
                    className="underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {clinic.contact.phone.display}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex gap-4 py-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-accent">
                <Mail className="size-[1.1rem]" aria-hidden="true" />
              </span>
              <div>
                <dt className={detailLabelClass}>Email</dt>
                <dd className="mt-1.5 break-all text-[0.9375rem] text-primary">
                  <a
                    href={`mailto:${clinic.contact.email}`}
                    className="underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    {clinic.contact.email}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex gap-4 py-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-accent">
                <Car className="size-[1.1rem]" aria-hidden="true" />
              </span>
              <div>
                <dt className={detailLabelClass}>Getting here</dt>
                <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-primary">
                  {clinic.location.gettingHere.primary}
                  <br />
                  <span className="text-muted-foreground">
                    {clinic.location.gettingHere.secondary}
                  </span>
                </dd>
              </div>
            </div>
          </dl>

          <a
            href={clinic.address.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({
                variant: 'outline',
                className:
                  'group/button mt-8 h-12 rounded-full border-border bg-background px-6 text-sm font-semibold hover:border-primary/20 hover:bg-muted',
              }),
            )}
          >
            {clinic.location.directionsLabel}
            <span className="sr-only">(opens in a new tab)</span>
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover/button:-translate-y-0.5 group-hover/button:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border/70 bg-secondary shadow-soft lg:aspect-auto lg:h-full lg:min-h-[34rem]">
            <iframe
              title={clinic.address.mapIframeTitle}
              src={clinic.address.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
            <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-background/90 px-3.5 py-1.5 text-xs font-medium text-primary shadow-sm backdrop-blur-md">
              {clinic.address.mapBadge}
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
