import { Info, Quote } from 'lucide-react'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { EmphasisText, sectionTitleClass } from '@/components/section-heading'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { clinic } from '@/config/clinic'
import { cn } from '@/lib/utils'

export function Testimonials() {
  const { testimonials } = clinic

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="bg-secondary py-20 sm:py-28 lg:py-36"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <SectionEyebrow>{testimonials.eyebrow}</SectionEyebrow>
            <h2 id="testimonials-title" className={cn(sectionTitleClass(), 'mt-5')}>
              <EmphasisText text={testimonials.title} className="text-accent" />
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={120}>
            <p className="flex items-start gap-2.5 rounded-2xl border border-primary/10 bg-card/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground lg:ml-auto lg:max-w-sm">
              <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>{testimonials.notice}</span>
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {testimonials.items.map((testimonial, index) => {
            const featured = index === 0
            return (
              <Reveal key={testimonial.context} delay={index * 90} className="h-full">
                <figure
                  className={cn(
                    'flex h-full flex-col rounded-[1.5rem] border p-8 transition-all duration-500 ease-out hover:-translate-y-1.5',
                    featured
                      ? 'border-primary/40 bg-primary text-primary-foreground shadow-lift'
                      : 'border-primary/[0.08] bg-card hover:shadow-soft',
                  )}
                >
                  <Quote
                    className={cn('size-7', featured ? 'text-accent-soft' : 'text-accent')}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <blockquote
                    className={cn(
                      'mt-6 flex-1 font-serif text-[1.3rem] leading-[1.5]',
                      featured ? 'text-primary-foreground' : 'text-primary',
                    )}
                  >
                    {`\u201C${testimonial.quote}\u201D`}
                  </blockquote>
                  <figcaption
                    className={cn(
                      'mt-7 flex items-center gap-3.5 border-t pt-5',
                      featured ? 'border-primary-foreground/15' : 'border-border',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'grid size-11 shrink-0 place-items-center rounded-full font-serif text-base',
                        featured
                          ? 'bg-primary-foreground/10 text-accent-soft'
                          : 'bg-secondary text-primary',
                      )}
                    >
                      {testimonial.initials}
                    </span>
                    <span>
                      <span
                        className={cn(
                          'block text-sm font-semibold',
                          featured ? 'text-primary-foreground' : 'text-primary',
                        )}
                      >
                        {testimonial.name}
                      </span>
                      <span
                        className={cn(
                          'mt-0.5 block text-xs',
                          featured ? 'text-primary-foreground/60' : 'text-muted-foreground',
                        )}
                      >
                        {testimonial.context}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
