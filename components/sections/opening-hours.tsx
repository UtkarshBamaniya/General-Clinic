'use client'

import { useEffect, useState } from 'react'
import { Clock, Phone, PhoneCall } from 'lucide-react'
import { Container } from '@/components/container'
import { Reveal } from '@/components/reveal'
import { EmphasisText, sectionTitleClass } from '@/components/section-heading'
import { SectionEyebrow } from '@/components/section-eyebrow'
import {
  clinic,
  formatSession,
  formatTime12Hour,
  getDaySessions,
  type OpeningDay,
} from '@/config/clinic'
import { cn } from '@/lib/utils'

type OpenStatus = { open: boolean; label: string }
type ClinicTime = { day: number; minutes: number }

const weekdayNumbers: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
}

function toMinutes(time: string) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

/** Current weekday and minutes in the clinic's time zone, so status is correct for every visitor. */
function getClinicTime(timeZone: string): ClinicTime {
  const now = new Date()
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(now)
    const part = (type: Intl.DateTimeFormatPartTypes) =>
      parts.find((item) => item.type === type)?.value ?? ''
    const day = weekdayNumbers[part('weekday')]
    return {
      day: day ?? now.getDay(),
      minutes: Number(part('hour')) * 60 + Number(part('minute')),
    }
  } catch {
    return { day: now.getDay(), minutes: now.getHours() * 60 + now.getMinutes() }
  }
}

function getOpenStatus(now: ClinicTime, hours: OpeningDay[]): OpenStatus {
  const today = now.day
  const minutesNow = now.minutes

  for (const entry of hours) {
    if (entry.day !== today || entry.closed) continue
    for (const session of getDaySessions(entry)) {
      if (minutesNow >= toMinutes(session.opens) && minutesNow < toMinutes(session.closes)) {
        return { open: true, label: `Open now · closes at ${formatTime12Hour(session.closes)}` }
      }
    }
  }

  for (let offset = 0; offset < 7; offset += 1) {
    const day = (today + offset) % 7
    const entry = hours.find((item) => item.day === day)
    const sessions = entry ? getDaySessions(entry) : []
    if (!entry || entry.closed || sessions.length === 0) continue

    if (offset === 0) {
      const nextSession = sessions.find((session) => minutesNow < toMinutes(session.opens))
      if (nextSession) {
        return {
          open: false,
          label: `Closed · opens today at ${formatTime12Hour(nextSession.opens)}`,
        }
      }
      continue
    }

    return {
      open: false,
      label: `Closed · opens ${entry.label} at ${formatTime12Hour(sessions[0].opens)}`,
    }
  }

  return { open: false, label: 'Closed' }
}

export function OpeningHours({ hours, timeZone }: { hours: OpeningDay[]; timeZone: string }) {
  const [now, setNow] = useState<ClinicTime | null>(null)

  useEffect(() => {
    const update = () => setNow(getClinicTime(timeZone))
    update()
    const timer = window.setInterval(update, 60_000)
    return () => window.clearInterval(timer)
  }, [timeZone])

  const today = now ? now.day : null
  const status = now ? getOpenStatus(now, hours) : null

  return (
    <section id="hours" aria-labelledby="hours-title" className="bg-background py-20 sm:py-28 lg:py-36">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <Reveal className="lg:col-span-5">
          <SectionEyebrow>{clinic.openingHours.eyebrow}</SectionEyebrow>
          <h2 id="hours-title" className={cn(sectionTitleClass(), 'mt-5')}>
            <EmphasisText text={clinic.openingHours.title} className="text-accent" />
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-[1.7] text-muted-foreground">
            {clinic.openingHours.intro}
          </p>

          <div className="mt-8">
            <a href={clinic.contact.phone.href} className="group inline-flex items-center gap-3">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                <Phone className="size-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-[1.9rem] leading-none text-primary transition-colors duration-300 group-hover:text-accent">
                {clinic.contact.phone.display}
              </span>
            </a>
            <p className="mt-3 text-sm text-muted-foreground">
              {clinic.openingHours.receptionNote}
            </p>
          </div>

          <div className="mt-8 flex max-w-md items-start gap-3 rounded-2xl border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
            <PhoneCall className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
            <p>{clinic.openingHours.afterHoursNote}</p>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          <div className="overflow-hidden rounded-[1.75rem] border border-border/80 bg-card shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 px-6 py-5 sm:px-8">
              <p className="flex items-center gap-2.5 text-sm font-semibold text-primary">
                <Clock className="size-4 text-accent" aria-hidden="true" />
                {clinic.openingHours.cardTitle}
              </p>
              <div aria-live="polite" className="flex min-h-7 items-center">
                {status && (
                  <span
                    className={cn(
                      'inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold',
                      status.open ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-1.5 rounded-full',
                        status.open ? 'status-dot bg-accent' : 'bg-muted-foreground/70',
                      )}
                    />
                    {status.label}
                  </span>
                )}
              </div>
            </div>

            <ul>
              {hours.map((entry) => {
                const isToday = today === entry.day
                return (
                  <li
                    key={entry.label}
                    className={cn(
                      'flex items-center justify-between gap-4 border-b border-border/60 px-6 py-4 text-sm last:border-b-0 sm:px-8',
                      isToday && 'bg-secondary/60',
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={cn(
                          'w-24 font-medium',
                          isToday ? 'text-primary' : 'text-foreground/85',
                        )}
                      >
                        {entry.label}
                      </span>
                      {isToday && (
                        <span className="rounded-full bg-accent px-2.5 py-0.5 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-accent-foreground">
                          Today
                        </span>
                      )}
                    </span>
                    <span
                      className={cn(
                        'text-right tabular-nums',
                        entry.closed ? 'text-muted-foreground' : 'font-medium text-primary',
                      )}
                    >
                      {entry.closed ? (
                        'Closed'
                      ) : (
                        <span className="flex flex-col items-end gap-0.5 sm:flex-row sm:items-center sm:gap-2">
                          {getDaySessions(entry).map((session, index) => (
                            <span key={`${session.opens}-${session.closes}`} className="whitespace-nowrap">
                              {index > 0 ? (
                                <span aria-hidden="true" className="mr-2 hidden text-muted-foreground sm:inline">
                                  ·
                                </span>
                              ) : null}
                              {formatSession(session)}
                            </span>
                          ))}
                        </span>
                      )}
                    </span>
                  </li>
                )
              })}
            </ul>

            {clinic.openingHours.footnote ? (
              <p className="border-t border-border/80 bg-muted/40 px-6 py-4 text-xs leading-relaxed text-muted-foreground sm:px-8">
                {clinic.openingHours.footnote}
              </p>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
