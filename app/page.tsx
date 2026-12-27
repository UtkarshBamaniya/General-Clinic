import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { AboutDoctor } from '@/components/sections/about-doctor'
import { Contact } from '@/components/sections/contact'
import { Facilities } from '@/components/sections/facilities'
import { Gallery } from '@/components/sections/gallery'
import { Hero } from '@/components/sections/hero'
import { Location } from '@/components/sections/location'
import { OpeningHours } from '@/components/sections/opening-hours'
import { Services } from '@/components/sections/services'
import { Testimonials } from '@/components/sections/testimonials'
import { TrustStrip } from '@/components/sections/trust-strip'
import { WhyClinic } from '@/components/sections/why-clinic'
import { clinic, getDaySessions } from '@/config/clinic'

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: clinic.identity.fullName,
  description: clinic.seo.description,
  url: clinic.seo.siteUrl,
  image: `${clinic.seo.siteUrl}${clinic.seo.ogImage}`,
  medicalSpecialty: 'PrimaryCare',
  telephone: clinic.contact.phone.display,
  email: clinic.contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: [clinic.address.line1, clinic.address.line2].filter(Boolean).join(', '),
    addressLocality: clinic.address.city,
    ...(clinic.address.state ? { addressRegion: clinic.address.state } : {}),
    postalCode: clinic.address.postcode,
    addressCountry: clinic.address.countryCode,
  },
  openingHoursSpecification: clinic.timings
    .filter((day) => !day.closed)
    .flatMap((day) =>
      getDaySessions(day).map((session) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${day.label}`,
        opens: session.opens,
        closes: session.closes,
      })),
    ),
}

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <AboutDoctor />
        <Services />
        <WhyClinic />
        <Facilities />
        <Gallery />
        <Testimonials />
        <OpeningHours hours={clinic.timings} timeZone={clinic.openingHours.timeZone} />
        <Location />
        <Contact />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  )
}
