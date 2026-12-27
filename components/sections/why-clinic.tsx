import Image from 'next/image'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { EmphasisText, sectionTitleClass } from '@/components/section-heading'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { clinic } from '@/config/clinic'
import { cn } from '@/lib/utils'

export function WhyClinic() {
  const { whyClinic } = clinic

  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="relative overflow-hidden bg-primary py-20 text-primary-foreground sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-1/2 hidden h-[36rem] w-[28rem] -translate-y-1/2 rounded-b-[3rem] rounded-t-[999px] border border-primary-foreground/[0.08] lg:block"
      />
      <Container className="relative grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-6">
          <SectionEyebrow tone="light">{whyClinic.eyebrow}</SectionEyebrow>
          <h2 id="why-title" className={cn(sectionTitleClass('light'), 'mt-5 max-w-xl')}>
            <EmphasisText text={whyClinic.title} className="text-accent-soft" />
          </h2>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-[1.7] text-primary-foreground/70">
            {whyClinic.intro}
          </p>

          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {whyClinic.items.map((item) => (
              <li key={item.title} className="group border-t border-primary-foreground/15 pt-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-foreground/[0.07] text-accent-soft transition-colors duration-300 group-hover:bg-accent-soft group-hover:text-primary">
                    <item.icon className="size-[1.1rem]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-[1.2rem] leading-snug text-primary-foreground">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-primary-foreground/65">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-6" delay={120}>
          <figure className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-primary-foreground/10">
              <Image
                src={whyClinic.image.src}
                alt={whyClinic.image.alt}
                width={1152}
                height={864}
                sizes="(min-width: 1200px) 528px, (min-width: 1024px) 440px, 92vw"
                className="reveal-media aspect-[4/3] w-full object-cover lg:aspect-[5/4]"
              />
            </div>
            <figcaption className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-[17rem]">
              <div className="rounded-2xl border border-primary-foreground/15 bg-primary/70 px-4 py-3.5 backdrop-blur-md">
                <span className="text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-accent-soft">
                  {whyClinic.imageBadge.eyebrow}
                </span>
                <span className="mt-1 block font-serif text-lg leading-snug text-primary-foreground">
                  {whyClinic.imageBadge.text}
                </span>
              </div>
            </figcaption>
          </figure>
          <p className="mt-4 text-[0.6875rem] uppercase tracking-[0.16em] text-primary-foreground/70">
            {whyClinic.image.caption}
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
