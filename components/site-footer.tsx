import { ArrowUp, ArrowUpRight, Info, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Container } from '@/components/container'
import { Logo } from '@/components/logo'
import { addressLines, clinic, footerHours, whatsappHref } from '@/config/clinic'

const footerHeadingClass = 'text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-accent-soft'

const navLinks = clinic.navigation
const activeSocialLinks = clinic.socialLinks.filter((social) => social.href.trim().length > 0)

export function SiteFooter() {
  return (
    <footer className="border-t border-primary-foreground/10 bg-navy-deep text-primary-foreground">
      <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
        <div className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/65">
            {clinic.footer.description}
          </p>
          {clinic.identity.demoNotice ? (
            <p className="mt-6 flex max-w-sm items-start gap-2.5 rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.04] px-4 py-3 text-xs leading-relaxed text-primary-foreground/60">
              <Info className="mt-0.5 size-4 shrink-0 text-accent-soft" aria-hidden="true" />
              <span>{clinic.identity.demoNotice}</span>
            </p>
          ) : null}

          {activeSocialLinks.length > 0 && (
            <div className="mt-8">
              <h2 className={footerHeadingClass}>Follow</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {activeSocialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/15 px-3.5 py-1.5 text-xs font-medium text-primary-foreground/75 transition-colors duration-300 hover:border-accent-soft/50 hover:text-primary-foreground"
                    >
                      {social.label}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className={footerHeadingClass}>Explore</h2>
          <ul className="mt-5 space-y-3 text-sm text-primary-foreground/70">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-block transition-all duration-300 hover:translate-x-0.5 hover:text-primary-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                className="inline-block transition-all duration-300 hover:translate-x-0.5 hover:text-primary-foreground"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className={footerHeadingClass}>Visit</h2>
          <address className="mt-5 space-y-3.5 text-sm not-italic leading-relaxed text-primary-foreground/70">
            <p className="flex gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent-soft" aria-hidden="true" />
              <span>
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                {clinic.address.note ? (
                  <span className="text-primary-foreground/60">{clinic.address.note}</span>
                ) : null}
              </span>
            </p>
            <p>
              <a
                href={clinic.contact.phone.href}
                className="inline-flex items-center gap-2.5 underline-offset-4 transition-colors hover:text-primary-foreground hover:underline"
              >
                <Phone className="size-4 shrink-0 text-accent-soft" aria-hidden="true" />
                {clinic.contact.phone.display}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${clinic.contact.email}`}
                className="inline-flex items-center gap-2.5 break-all underline-offset-4 transition-colors hover:text-primary-foreground hover:underline"
              >
                <Mail className="size-4 shrink-0 text-accent-soft" aria-hidden="true" />
                {clinic.contact.email}
              </a>
            </p>
            <p>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 underline-offset-4 transition-colors hover:text-primary-foreground hover:underline"
              >
                <MessageCircle className="size-4 shrink-0 text-accent-soft" aria-hidden="true" />
                WhatsApp {clinic.contact.whatsapp.display}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </p>
          </address>
        </div>

        <div className="lg:col-span-3">
          <h2 className={footerHeadingClass}>Hours</h2>
          <dl className="mt-5 space-y-2.5 text-sm">
            {footerHours.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 text-primary-foreground/65"
              >
                <dt className="whitespace-nowrap">{row.label}</dt>
                <dd className="whitespace-nowrap text-right tabular-nums text-primary-foreground/90">
                  {row.values.map((value) => (
                    <span key={value} className="block">
                      {value}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>

      <div className="border-t border-primary-foreground/10">
        <Container className="flex flex-col gap-3 py-6 text-xs text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {clinic.identity.copyrightName}. All rights reserved.</p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 self-start transition-colors hover:text-primary-foreground sm:self-auto"
          >
            Back to top
            <span className="grid size-7 place-items-center rounded-full border border-primary-foreground/15 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-primary-foreground/40">
              <ArrowUp className="size-3.5" aria-hidden="true" />
            </span>
          </a>
        </Container>
      </div>

      <Container className="pb-8">
        {clinic.footer.disclaimer ? (
          <p className="max-w-3xl text-xs leading-relaxed text-primary-foreground/60">
            {clinic.footer.disclaimer}
          </p>
        ) : null}
      </Container>
    </footer>
  )
}
