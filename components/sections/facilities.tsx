import Image from 'next/image'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { EmphasisText, sectionTitleClass } from '@/components/section-heading'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { clinic } from '@/config/clinic'
import { cn } from '@/lib/utils'

export function Facilities() {
  const { facilities } = clinic

  return (
    <section
      id="facilities"
      aria-labelledby="facilities-title"
      className="bg-background py-20 sm:py-28 lg:py-36"
    >
      <Container className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionEyebrow>{facilities.eyebrow}</SectionEyebrow>
          <h2 id="facilities-title" className={cn(sectionTitleClass(), 'mt-5')}>
            <EmphasisText text={facilities.title} className="text-accent" />
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-[1.7] text-muted-foreground">
            {facilities.intro}
          </p>

          <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {facilities.items.map((item) => (
              <li key={item.title} className="group border-t border-border pt-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                    <item.icon className="size-[1.1rem]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-[1.15rem] leading-snug text-primary">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <div className="relative pb-10 lg:pb-12">
            <figure className="relative overflow-hidden rounded-[2rem] border border-border/60 bg-secondary shadow-soft">
              <Image
                src={facilities.images.main.src}
                alt={facilities.images.main.alt}
                width={1152}
                height={864}
                sizes="(min-width: 1200px) 627px, (min-width: 1024px) 524px, 92vw"
                className="reveal-media aspect-[4/3] w-full object-cover"
              />
              <figcaption className="absolute bottom-4 right-4 rounded-full bg-background/90 px-3.5 py-1.5 text-xs font-medium text-primary shadow-sm backdrop-blur-md">
                {facilities.images.main.caption}
              </figcaption>
            </figure>

            <figure className="absolute bottom-0 -left-4 z-10 hidden w-[44%] overflow-hidden rounded-[1.5rem] border-[6px] border-background bg-secondary shadow-lift sm:block lg:-left-10">
              <Image
                src={facilities.images.inset.src}
                alt={facilities.images.inset.alt}
                width={1152}
                height={864}
                sizes="(min-width: 1200px) 280px, 44vw"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 text-[0.6875rem] font-medium text-primary shadow-sm backdrop-blur-md">
                {facilities.images.inset.caption}
              </figcaption>
            </figure>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
