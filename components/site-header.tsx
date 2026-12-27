'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Clock, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { Container } from '@/components/container'
import { Logo } from '@/components/logo'
import { buttonVariants } from '@/components/ui/button'
import { addressInline, clinic, whatsappHref } from '@/config/clinic'
import { cn } from '@/lib/utils'

const navLinks = clinic.navigation
const trackedSectionIds = [...navLinks.map((link) => link.href.slice(1)), 'contact']

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const sections = trackedSectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node))

    const visible = new Map<string, boolean>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting)
        }
        setActiveSection(trackedSectionIds.find((id) => visible.get(id)) ?? null)
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return

    const dialog = dialogRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }

      if (event.key !== 'Tab' || !dialog) return

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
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
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <Container className="flex h-8 items-center justify-between gap-4 text-[0.6875rem] font-medium tracking-[0.02em]">
          <p className="flex min-w-0 items-center gap-2">
            <MapPin className="size-3.5 shrink-0 text-accent-soft" aria-hidden="true" />
            <span className="truncate sm:hidden">{clinic.address.areaLabel}</span>
            <span className="hidden truncate sm:inline">
              {addressInline}
              {clinic.identity.topBarNotice ? (
                <span className="text-primary-foreground/70"> — {clinic.identity.topBarNotice}</span>
              ) : null}
            </span>
          </p>
          <div className="flex shrink-0 items-center gap-5">
            <span className="hidden items-center gap-2 text-primary-foreground/75 md:inline-flex">
              <Clock className="size-3.5 text-accent-soft" aria-hidden="true" />
              {clinic.openingHours.summary}
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-primary-foreground/20 md:block" />
            <a
              href={clinic.contact.phone.href}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-soft"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              <span className="sr-only">Call the clinic on </span>
              {clinic.contact.phone.display}
            </a>
          </div>
        </Container>
      </div>

      <header
        className={cn(
          'sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
          scrolled
            ? 'border-border/70 bg-background/85 shadow-[0_18px_40px_-34px_rgb(8_26_44_/_0.6)] backdrop-blur-md supports-[backdrop-filter]:bg-background/75'
            : 'border-transparent bg-background',
        )}
      >
        <Container className="flex h-[4.5rem] items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1)
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'group relative rounded-full px-4 py-2 text-[0.8125rem] font-medium tracking-[0.01em] transition-colors duration-300',
                    isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary',
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-4 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300 ease-out',
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                    )}
                  />
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book an appointment via WhatsApp (opens in a new tab)"
              className={cn(
                buttonVariants({
                  className:
                    'hidden h-11 rounded-full px-5 text-[0.8125rem] font-semibold shadow-[0_16px_34px_-20px_rgb(14_42_71_/_0.6)] sm:inline-flex',
                }),
              )}
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {clinic.actions.bookAppointment}
            </a>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-full border border-border bg-card/60 text-primary transition-colors duration-300 hover:border-primary/20 hover:bg-card lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="menu-panel fixed inset-0 z-[70] flex flex-col bg-background lg:hidden"
        >
          <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-border px-5 sm:px-8">
            <Logo />
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="grid size-11 place-items-center rounded-full border border-border text-primary transition-colors duration-300 hover:bg-muted"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile primary"
            className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pb-8 pt-4 sm:px-8"
          >
            <ul className="flex flex-col">
              {navLinks.map((link, index) => (
                <li
                  key={link.href}
                  className="menu-item border-b border-border/70"
                  style={{ animationDelay: `${100 + index * 55}ms` }}
                >
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="group flex items-center justify-between py-4 transition-colors duration-300"
                  >
                    <span className="font-serif text-[1.85rem] leading-tight text-primary transition-colors group-hover:text-accent">
                      {link.label}
                    </span>
                    <span className="grid size-9 place-items-center rounded-full border border-border text-accent transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div
              className="menu-item mt-auto space-y-5 pt-8"
              style={{ animationDelay: `${100 + navLinks.length * 55}ms` }}
            >
              <div className="space-y-3">
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  aria-label="Book an appointment via WhatsApp (opens in a new tab)"
                  className={cn(
                    buttonVariants({
                      className: 'h-12 w-full rounded-full px-6 text-sm font-semibold',
                    }),
                  )}
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  {clinic.actions.bookAppointment}
                </a>
                <a
                  href={clinic.contact.phone.href}
                  className={cn(
                    buttonVariants({
                      variant: 'outline',
                      className:
                        'h-12 w-full rounded-full border-border bg-card px-6 text-sm font-semibold',
                    }),
                  )}
                >
                  <Phone className="size-4 text-accent" aria-hidden="true" />
                  {clinic.contact.phone.display}
                </a>
              </div>

              <p className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-muted-foreground">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {addressInline}
                  <br />
                  {clinic.openingHours.summaryMobile}
                </span>
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
