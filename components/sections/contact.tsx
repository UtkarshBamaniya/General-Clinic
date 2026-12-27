'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2, ChevronDown, Mail, MapPin, MessageCircle, PhoneCall } from 'lucide-react'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { EmphasisText, sectionTitleClass } from '@/components/section-heading'
import { SectionEyebrow } from '@/components/section-eyebrow'
import { buttonVariants } from '@/components/ui/button'
import { addressInline, clinic, whatsappHref } from '@/config/clinic'
import { cn } from '@/lib/utils'

type FormValues = {
  name: string
  email: string
  phone: string
  reason: string
  preferredTime: string
  message: string
  consent: boolean
}

type FieldErrors = Partial<Record<'name' | 'email' | 'message' | 'consent', string>>

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  reason: clinic.enquiry.reasons[0],
  preferredTime: clinic.enquiry.preferredTimes[0],
  message: '',
  consent: false,
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldClass =
  'h-12 w-full rounded-xl border bg-background px-3.5 text-[0.9375rem] text-foreground placeholder:text-muted-foreground transition-colors focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/25'

function Field({
  label,
  htmlFor,
  error,
  required,
  className,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  required?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="flex items-center gap-1 text-[0.8125rem] font-semibold text-primary">
        {label}
        {required && (
          <span className="text-destructive" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [enquiry, setEnquiry] = useState<{ firstName: string; href: string } | null>(null)

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((previous) => ({ ...previous, [key]: value }))
    if (key === 'name' || key === 'email' || key === 'message' || key === 'consent') {
      clearError(key)
    }
  }

  function clearError(key: keyof FieldErrors) {
    setErrors((previous) => (previous[key] ? { ...previous, [key]: undefined } : previous))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors: FieldErrors = {}
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.'
    }
    if (!emailPattern.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please add a little more detail (at least 10 characters).'
    }
    if (!values.consent) {
      nextErrors.consent = 'Please confirm we may contact you about this enquiry.'
    }

    setErrors(nextErrors)

    const firstInvalid = (['name', 'email', 'message', 'consent'] as const).find(
      (key) => nextErrors[key],
    )
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus()
      return
    }

    const firstName = values.name.trim().split(/\s+/)[0]
    const lines = [
      clinic.enquiry.messageHeading,
      '',
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
    ]
    if (values.phone.trim()) lines.push(`Phone: ${values.phone.trim()}`)
    lines.push(
      `Reason: ${values.reason}`,
      `Preferred time: ${values.preferredTime}`,
      '',
      values.message.trim(),
    )

    const href = whatsappHref(lines.join('\n'))
    window.open(href, '_blank', 'noopener,noreferrer')
    setEnquiry({ firstName, href })
  }

  function resetForm() {
    setValues(initialValues)
    setErrors({})
    setEnquiry(null)
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-primary py-20 text-primary-foreground sm:py-28 lg:py-36"
    >
      <Container className="relative grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionEyebrow tone="light">{clinic.enquiry.eyebrow}</SectionEyebrow>
          <h2 id="contact-title" className={cn(sectionTitleClass('light'), 'mt-5')}>
            <EmphasisText text={clinic.enquiry.title} className="text-accent-soft" />
          </h2>
          <p className="mt-5 max-w-md text-[1.0625rem] leading-[1.7] text-primary-foreground/70">
            {clinic.enquiry.intro}
          </p>

          <div className="mt-10">
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
              {clinic.enquiry.callPrompt}
            </p>
            <a
              href={clinic.contact.phone.href}
              className="mt-2 inline-block font-serif text-[2.1rem] leading-tight text-primary-foreground underline-offset-8 transition-colors duration-300 hover:text-accent-soft sm:text-[2.5rem]"
            >
              {clinic.contact.phone.display}
            </a>
            <p className="mt-3">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary-foreground/75 underline-offset-4 transition-colors duration-300 hover:text-accent-soft hover:underline"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {clinic.enquiry.whatsappLinkLabel}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3 text-sm text-primary-foreground/75">
            <a
              href={`mailto:${clinic.contact.email}`}
              className="group inline-flex items-center gap-3 break-all underline-offset-4 transition-colors duration-300 hover:text-accent-soft"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary-foreground/10 bg-primary-foreground/[0.06] text-accent-soft transition-colors duration-300 group-hover:border-accent-soft/40">
                <Mail className="size-4" aria-hidden="true" />
              </span>
              {clinic.contact.email}
            </a>
            <p className="inline-flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-primary-foreground/10 bg-primary-foreground/[0.06] text-accent-soft">
                <MapPin className="size-4" aria-hidden="true" />
              </span>
              <span className="pt-2">{addressInline}</span>
            </p>
          </div>

          <div className="mt-9 flex max-w-md items-start gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.05] p-5 text-sm leading-relaxed text-primary-foreground/70">
            <PhoneCall className="mt-0.5 size-4 shrink-0 text-accent-soft" aria-hidden="true" />
            <p>
              <span className="font-semibold text-primary-foreground">
                {clinic.enquiry.emergency.lead}
              </span>{' '}
              {clinic.enquiry.emergency.body}
            </p>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <div className="rounded-[2rem] bg-card p-6 text-card-foreground shadow-lift sm:p-9">
            {enquiry ? (
              <div role="status" className="flex min-h-[28rem] flex-col items-center justify-center py-6 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-accent/10 text-accent">
                  <CheckCircle2 className="size-8" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-serif text-3xl text-primary">
                  Thank you, {enquiry.firstName}.
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  WhatsApp should have opened in a new tab with your enquiry ready to send — just
                  press send to reach reception.
                </p>
                <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
                  <a
                    href={enquiry.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({
                        className:
                          'h-11 rounded-full px-5 text-sm font-semibold shadow-[0_16px_34px_-20px_rgb(14_42_71_/_0.6)]',
                      }),
                    )}
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Open WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className={cn(
                      buttonVariants({
                        variant: 'outline',
                        className: 'h-11 rounded-full border-border px-5 text-sm font-semibold',
                      }),
                    )}
                  >
                    Start a new enquiry
                  </button>
                </div>
                <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted-foreground">
                  Nothing from this form is stored on this website.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-[1.65rem] leading-snug text-primary">
                      Appointment enquiry
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      Fields marked with an asterisk (*) are required.
                    </p>
                  </div>
                  <span className="hidden shrink-0 rounded-full bg-muted px-3 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:inline-block">
                    Opens WhatsApp
                  </span>
                </div>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="name" error={errors.name} required>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="e.g. Jordan Taylor"
                      value={values.name}
                      onChange={(event) => updateField('name', event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={cn(fieldClass, errors.name ? 'border-destructive' : 'border-input')}
                    />
                  </Field>

                  <Field label="Email address" htmlFor="email" error={errors.email} required>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(event) => updateField('email', event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={cn(fieldClass, errors.email ? 'border-destructive' : 'border-input')}
                    />
                  </Field>

                  <Field label="Phone number" htmlFor="phone">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Optional"
                      value={values.phone}
                      onChange={(event) => updateField('phone', event.target.value)}
                      className={cn(fieldClass, 'border-input')}
                    />
                  </Field>

                  <Field label="Reason for enquiry" htmlFor="reason">
                    <div className="relative">
                      <select
                        id="reason"
                        name="reason"
                        value={values.reason}
                        onChange={(event) => updateField('reason', event.target.value)}
                        className={cn(fieldClass, 'appearance-none border-input pr-10')}
                      >
                        {clinic.enquiry.reasons.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </div>
                  </Field>

                  <Field label="Preferred time" htmlFor="preferredTime" className="sm:col-span-2">
                    <div className="relative">
                      <select
                        id="preferredTime"
                        name="preferredTime"
                        value={values.preferredTime}
                        onChange={(event) => updateField('preferredTime', event.target.value)}
                        className={cn(fieldClass, 'appearance-none border-input pr-10')}
                      >
                        {clinic.enquiry.preferredTimes.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </div>
                  </Field>

                  <Field label="Message" htmlFor="message" error={errors.message} required className="sm:col-span-2">
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell us briefly what you would like help with and any dates that suit you."
                      value={values.message}
                      onChange={(event) => updateField('message', event.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={cn(
                        fieldClass,
                        'h-auto min-h-[8.5rem] resize-y py-3 leading-relaxed',
                        errors.message ? 'border-destructive' : 'border-input',
                      )}
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="consent"
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <input
                        id="consent"
                        name="consent"
                        type="checkbox"
                        required
                        checked={values.consent}
                        onChange={(event) => updateField('consent', event.target.checked)}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? 'consent-error' : undefined}
                        className="mt-1 size-4 shrink-0 rounded border-input accent-accent"
                      />
                      <span>
                        I agree to be contacted by the clinic about this enquiry.{' '}
                        <span className="text-muted-foreground">
                          Your details are only sent through your own WhatsApp app.
                        </span>
                      </span>
                    </label>
                    {errors.consent && (
                      <p
                        id="consent-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-destructive"
                      >
                        {errors.consent}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-4 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className={cn(
                      buttonVariants({
                        className:
                          'h-12 rounded-full px-7 text-sm font-semibold shadow-[0_20px_40px_-22px_rgb(14_42_71_/_0.6)]',
                      }),
                    )}
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Send on WhatsApp
                  </button>
                  <p className="max-w-[15rem] text-xs leading-relaxed text-muted-foreground">
                    Opens WhatsApp with your details prefilled. Nothing is saved on this site.
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
