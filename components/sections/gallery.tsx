'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Maximize2, X } from 'lucide-react'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { EmphasisText, sectionTitleClass } from '@/components/section-heading'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { clinic } from '@/config/clinic'
import { cn } from '@/lib/utils'

const galleryImages = clinic.gallery.images

const tileLayouts = [
  'col-span-2 aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto',
  'col-span-2 aspect-[16/10] md:col-span-2 md:row-span-1 md:aspect-auto',
  'col-span-1 aspect-square md:col-span-1 md:row-span-1 md:aspect-auto',
  'col-span-1 aspect-square md:col-span-1 md:row-span-1 md:aspect-auto',
  'col-span-2 aspect-[16/10] md:col-span-2 md:row-span-1 md:aspect-auto',
  'col-span-2 aspect-[16/10] md:col-span-2 md:row-span-1 md:aspect-auto',
]

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  const openGallery = (index: number, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setActiveIndex(index)
  }

  const closeGallery = () => setActiveIndex(null)
  const isOpen = activeIndex !== null

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null)
        return
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((current) =>
          current === null ? current : (current + 1) % galleryImages.length,
        )
        return
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((current) =>
          current === null
            ? current
            : (current - 1 + galleryImages.length) % galleryImages.length,
        )
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null)

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      triggerRef.current?.focus({ preventScroll: true })
    }
  }, [isOpen])

  const activeImage = activeIndex !== null ? galleryImages[activeIndex] : null

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="bg-card py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <Reveal className="lg:col-span-7">
            <SectionEyebrow>{clinic.gallery.eyebrow}</SectionEyebrow>
            <h2 id="gallery-title" className={cn(sectionTitleClass(), 'mt-5 max-w-2xl')}>
              <EmphasisText text={clinic.gallery.title} className="text-accent" />
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={120}>
            <p className="max-w-md pb-1 text-[1.0625rem] leading-[1.7] text-muted-foreground lg:ml-auto">
              {clinic.gallery.intro}
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-12 lg:mt-16" delay={80}>
          <div className="grid grid-cols-2 gap-3 md:auto-rows-[13.5rem] md:grid-cols-4 md:gap-4 lg:auto-rows-[15.5rem]">
            {galleryImages.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={(event) => openGallery(index, event.currentTarget)}
                aria-label={`View larger image: ${image.caption}`}
                className={cn(
                  'group relative overflow-hidden rounded-[1.5rem] border border-border/60 bg-secondary text-left transition-shadow duration-500 hover:shadow-lift focus-visible:shadow-lift',
                  tileLayouts[index % tileLayouts.length],
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1200px) 552px, (min-width: 1024px) 464px, (min-width: 768px) 344px, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3"
                >
                  <span className="rounded-full bg-background/90 px-2.5 py-1.5 text-[0.6875rem] font-medium leading-snug text-primary shadow-sm backdrop-blur-md transition-colors duration-300 group-hover:bg-background sm:px-3 sm:text-xs">
                    {image.caption}
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-background/90 text-primary opacity-0 shadow-sm backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Maximize2 className="size-3.5" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </Reveal>
      </Container>

      {activeImage && activeIndex !== null && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image: ${activeImage.caption}`}
          onClick={closeGallery}
          className="menu-panel fixed inset-0 z-[80] flex flex-col bg-navy-deep/95 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 text-primary-foreground sm:px-8">
            <p className="flex items-baseline gap-3 text-sm font-medium">
              {activeImage.caption}
              <span className="text-xs tabular-nums text-primary-foreground/70">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(galleryImages.length).padStart(2, '0')}
              </span>
            </p>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeGallery}
              aria-label="Close gallery"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-primary-foreground/20 text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-4 sm:px-8"
          >
            <div className="relative h-full min-h-0 w-full max-w-5xl">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="(min-width: 640px) 90vw, 96vw"
                className="object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveIndex((activeIndex - 1 + galleryImages.length) % galleryImages.length)
              }
              aria-label="Previous image"
              className="absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-primary-foreground/20 bg-navy-deep/60 text-primary-foreground backdrop-blur-md transition-colors hover:bg-primary-foreground/10 sm:left-8"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % galleryImages.length)}
              aria-label="Next image"
              className="absolute right-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-primary-foreground/20 bg-navy-deep/60 text-primary-foreground backdrop-blur-md transition-colors hover:bg-primary-foreground/10 sm:right-8"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>

          <p className="px-5 pb-5 text-center text-xs text-primary-foreground/70 sm:px-8">
            {clinic.gallery.lightboxNote}
          </p>
        </div>
      )}
    </section>
  )
}
