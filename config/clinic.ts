import {
  Accessibility,
  Activity,
  Armchair,
  Baby,
  BadgeCheck,
  Bandage,
  Clock,
  DoorOpen,
  FileText,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  LockKeyhole,
  Microscope,
  ReceiptText,
  ShieldCheck,
  Stethoscope,
  Syringe,
  type LucideIcon,
} from 'lucide-react'

/**
 * Clinic configuration — the single source of truth for all content on this website.
 *
 * To customise the site for a real clinic, edit the values in this file only:
 * sections, navigation, contact details, opening hours, services, imagery and copy
 * are all read from here.
 *
 * Anything labelled "placeholder", "sample" or "demonstration" is demo content
 * and should be replaced before launch. Notes can be hidden by setting them to ''.
 */

export type HeadingText = {
  /** Text before the italic accent, e.g. "Calm," */
  lead: string
  /** The word or phrase rendered in the italic accent colour */
  emphasis: string
  /** Optional text after the accent, including trailing punctuation */
  tail?: string
}

export type OpeningSession = {
  /** 24-hour time, e.g. "09:00" */
  opens: string
  /** 24-hour time, e.g. "13:00" */
  closes: string
}

export type OpeningDay = {
  /** JavaScript weekday number: 0 = Sunday, 1 = Monday … 6 = Saturday */
  day: number
  /** Full weekday name, used in labels and opening-hours structured data */
  label: string
  closed?: boolean
  /** 24-hour time, e.g. "08:30" (used when `sessions` is omitted) */
  opens?: string
  /** 24-hour time, e.g. "18:00" (used when `sessions` is omitted) */
  closes?: string
  /** Optional multiple daily sessions, e.g. morning and evening hours */
  sessions?: OpeningSession[]
}

export type IconItem = {
  icon: LucideIcon
  title: string
  description: string
}

export type TrustItem = {
  icon: LucideIcon
  title: string
  detail: string
}

export type LinkItem = {
  label: string
  href: string
}

export type ImageItem = {
  src: string
  alt: string
  caption?: string
}

export const clinic = {
  identity: {
    name: 'Anu',
    descriptor: 'Clinic · Homeopathic Practice',
    fullName: 'Anu Clinic',
    logoInitial: 'A',
    copyrightName: 'Anu Clinic',
    /** Small label shown next to the address in the top bar; leave empty to hide */
    topBarNotice: 'demonstration website',
    /** Notice shown in the footer; leave empty to hide */
    demoNotice:
      'This is a demonstration website. Clinic name, address, phone number, photographs, credentials and testimonials are all placeholders.',
  },

  /** Primary call-to-action labels used across the header, hero and mobile menu */
  actions: {
    bookAppointment: 'Book an appointment',
  },

  seo: {
    language: 'en-GB',
    /** Public site origin used for canonical links, Open Graph URLs, sitemap and robots.txt. Replace with the live domain before launch. */
    siteUrl: 'https://alderhouseclinic.example',
    ogImage: '/og-image.jpg',
    ogImageAlt: 'Anu Clinic — calm, considered care for every stage of life.',
    title: 'Anu Clinic — Homeopathic Physician Practice, Vanakbara, Diu',
    description:
      'A modern homeopathic physician clinic in Vanakbara, Diu offering unhurried consultations, preventive health checks and continuity of care.',
    keywords: [
      'homeopathic physician clinic',
      'private GP',
      'health checks',
      'preventive care',
      'Vanakbara clinic',
      'Diu clinic',
      'primary care',
    ],
    locale: 'en_GB',
    colorScheme: 'light' as const,
    themeColor: '#fbf9f5',
    icon: '/icon.svg',
  },

  doctor: {
    honorific: 'Dr.',
    firstName: 'Pareshkumar Chhagan',
    lastName: 'Solanki',
    /** Specialisation and title, shown on the physician card and profile */
    role: 'Homeopathic Physician · B.H.M.S.',
    credentials: [
      'B.H.M.S. — Bachelor of Homoeopathic Medicine & Surgery',
      'Council of Homoeopathic System of Medicine, Gujarat State',
      'Registration No.: G-37547',
      'Registration Date: 29-03-2025',
    ],
    introduction: [
      'Dr. Solanki leads Anu Clinic with a simple belief: good medicine begins with listening. With a background in homeopathic medicine and preventive care, he takes the time to understand the full picture before agreeing on a plan with you.',
      'Consultations are unhurried and conversational. Whether you are managing a long-term condition, booking a routine health check or simply unsure whether something needs attention, you will leave with clear answers and practical next steps.',
    ],
    quote: 'My aim is simple: to listen properly, explain clearly, and treat promptly.',
    /** Note appended to the quote attribution; leave empty to show the name only */
    quoteNote: 'Placeholder quote',
  },

  contact: {
    phone: {
      display: '+91-7990133288',
      /** Used for the tel: link — international format without spaces */
      href: 'tel:+917990133288',
    },
    whatsapp: {
      /** International format, digits only, no "+" — used to build wa.me links */
      number: '917990133288',
      display: '+91-7990133288',
      defaultMessage:
        'Hello Anu Clinic, I would like to book an appointment. Could you let me know your next available times?',
    },
    email: 'hello@alderhouseclinic.example',
  },

  address: {
    line1: '1902/2, Chadikawadi',
    line2: 'Nagoa Road, Vanakbara',
    city: 'Diu',
    state: '',
    postcode: '362570',
    country: 'India',
    /** ISO country code used for structured data, e.g. GB, IN */
    countryCode: 'IN',
    /** Short location label shown in the top bar and hero */
    areaLabel: 'Vanakbara, Diu',
    /** Small note shown beneath the address; leave empty to hide */
    note: '',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Chadikawadi%2C+Nagoa+Road%2C+Vanakbara%2C+Diu+362570&z=15&output=embed',
    mapIframeTitle: 'Google Map showing Anu Clinic in Vanakbara, Diu',
    mapBadge: 'Vanakbara, Diu',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Chadikawadi%2C+Nagoa+Road%2C+Vanakbara%2C+Diu+362570',
  },

  timings: [
    {
      day: 1,
      label: 'Monday',
      sessions: [
        { opens: '09:00', closes: '13:00' },
        { opens: '17:00', closes: '21:00' },
      ],
    },
    {
      day: 2,
      label: 'Tuesday',
      sessions: [
        { opens: '09:00', closes: '13:00' },
        { opens: '17:00', closes: '21:00' },
      ],
    },
    {
      day: 3,
      label: 'Wednesday',
      sessions: [
        { opens: '09:00', closes: '13:00' },
        { opens: '17:00', closes: '21:00' },
      ],
    },
    {
      day: 4,
      label: 'Thursday',
      sessions: [
        { opens: '09:00', closes: '13:00' },
        { opens: '17:00', closes: '21:00' },
      ],
    },
    {
      day: 5,
      label: 'Friday',
      sessions: [
        { opens: '09:00', closes: '13:00' },
        { opens: '17:00', closes: '21:00' },
      ],
    },
    {
      day: 6,
      label: 'Saturday',
      sessions: [
        { opens: '09:00', closes: '13:00' },
        { opens: '17:00', closes: '21:00' },
      ],
    },
    { day: 0, label: 'Sunday', closed: true },
  ] as OpeningDay[],

  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'The clinic', href: '#facilities' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Visit', href: '#visit' },
  ] as LinkItem[],

  /** Set href to '' to hide a social link */
  socialLinks: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ] as LinkItem[],

  hero: {
    badge: 'Now welcoming new patients',
    title: {
      lead: 'Calm,',
      emphasis: 'considered',
      tail: 'care for every stage of life.',
    } satisfies HeadingText,
    intro:
      'Anu Clinic is a modern homeopathic physician clinic led by Dr. Pareshkumar Chhagan Solanki — offering unhurried consultations, preventive health checks and genuine continuity of care for adults and families.',
    image: {
      src: '/images/optimized/hero-doctor-1344.webp',
      alt: 'Placeholder portrait of Dr. Pareshkumar Chhagan Solanki, a homeopathic physician in a white coat with a stethoscope, standing in a bright consultation room.',
      caption: 'Placeholder photograph & sample profile',
    },
    physicianCard: {
      eyebrow: 'Your physician',
      status: 'Same-day appointments available',
    },
    facts: [
      { label: 'Appointments', value: 'Same-day' },
      { label: 'Consultations', value: '30 minutes' },
      { label: 'Continuity', value: 'One physician' },
    ],
  },

  trustStrip: [
    {
      icon: ShieldCheck,
      title: 'Verified clinic details',
      detail: 'Registered practice · Reg. No. G-37547',
    },
    {
      icon: BadgeCheck,
      title: 'Qualified physician',
      detail: 'B.H.M.S. · Gujarat State Council',
    },
    {
      icon: ReceiptText,
      title: 'Transparent fees',
      detail: 'Every cost agreed before any treatment',
    },
    {
      icon: LockKeyhole,
      title: 'Confidential records',
      detail: 'Secure, encrypted clinical notes',
    },
  ] as TrustItem[],

  about: {
    eyebrow: 'About the doctor',
    image: {
      src: '/images/optimized/doctor-profile-1344.webp',
      alt: 'Placeholder photograph of Dr. Pareshkumar Chhagan Solanki seated at his desk in a sunlit consultation room.',
      caption: 'Placeholder photograph · Sample profile details',
    },
    profileLabel: 'Clinical lead',
    /** Appended to the doctor's role line in this section; leave empty to hide */
    roleSuffix: '',
    credentialsTitle: 'Qualifications & clinical interests',
    credentialsBadge: 'Registered credentials',
    credentialsNote:
      'Registered with the Council of Homoeopathic System of Medicine, Gujarat State (Reg. No. G-37547).',
    linkLabel: 'Explore our services',
  },

  services: {
    eyebrow: 'Our services',
    title: {
      lead: 'Everyday medicine, handled with',
      emphasis: 'care',
      tail: '.',
    } satisfies HeadingText,
    intro:
      'From a one-off concern to long-term health, our services cover the breadth of general practice — with the same physician wherever possible.',
    items: [
      {
        icon: Stethoscope,
        title: 'General consultations',
        description:
          'For new symptoms, minor illness, follow-ups and any concern you would like to talk through.',
      },
      {
        icon: HeartPulse,
        title: 'Preventive health checks',
        description:
          'Screening, blood tests and a clear, personalised picture of your health — with time to discuss it.',
      },
      {
        icon: Activity,
        title: 'Chronic disease management',
        description:
          'Structured, ongoing support for conditions such as asthma, diabetes and high blood pressure.',
      },
      {
        icon: Syringe,
        title: 'Vaccinations & immunisations',
        description:
          'Routine, travel and seasonal vaccinations, given by an experienced clinician.',
      },
      {
        icon: Bandage,
        title: 'Minor procedures',
        description:
          'Wound care, small surgical procedures and skin lesion checks in a calm, sterile setting.',
      },
      {
        icon: Baby,
        title: 'Family & child health',
        description:
          'Attentive care for children and families, from newborn checks to school-age concerns.',
      },
    ] as IconItem[],
    /** WhatsApp message for a service card; {service} is replaced with the lower-cased service title */
    bookingMessage:
      'Hello Anu Clinic, I would like to book a consultation about {service}. Could you let me know your next available times?',
    ctaLabel: 'Book a consultation',
    outro: 'Not sure which service you need? Our team is happy to point you in the right direction.',
  },

  whyClinic: {
    eyebrow: 'Why Anu Clinic',
    title: {
      lead: 'A different pace of',
      emphasis: 'primary care',
      tail: '.',
    } satisfies HeadingText,
    intro:
      'We built Anu Clinic around the things that make a real difference to patients: time, continuity and clarity.',
    items: [
      {
        icon: Clock,
        title: '30-minute consultations',
        description: 'Longer appointments as standard, so there is always time for your questions.',
      },
      {
        icon: HeartHandshake,
        title: 'Continuity of care',
        description: 'See the same physician at each visit and build a relationship that lasts.',
      },
      {
        icon: Microscope,
        title: 'On-site diagnostics',
        description: 'Bloods, ECG and urine testing during your visit, with results explained clearly.',
      },
      {
        icon: FileText,
        title: 'Plain-English plans',
        description: 'A written summary and transparent pricing after every appointment.',
      },
    ] as IconItem[],
    image: {
      src: '/images/optimized/doctor-consult-1344.webp',
      alt: 'Placeholder photograph of Dr. Pareshkumar Chhagan Solanki listening attentively to a patient across a consultation desk.',
      caption: "Placeholder photograph — replace with your clinic's own imagery",
    },
    imageBadge: {
      eyebrow: 'In consultation',
      text: 'Thirty minutes, every appointment.',
    },
  },

  facilities: {
    eyebrow: 'The clinic',
    title: {
      lead: 'A quiet space,',
      emphasis: 'thoughtfully',
      tail: 'designed.',
    } satisfies HeadingText,
    intro:
      'Light-filled rooms, comfortable seating and step-free access — every detail at Anu Clinic is considered to help you feel settled from the moment you arrive.',
    items: [
      {
        icon: Armchair,
        title: 'Comfortable lounge',
        description: 'A quiet waiting area with Wi-Fi, water and reading material.',
      },
      {
        icon: FlaskConical,
        title: 'On-site laboratory',
        description: 'Fast sample analysis and clear explanations of your results.',
      },
      {
        icon: DoorOpen,
        title: 'Treatment room',
        description: 'Equipped for minor procedures, dressings and clinical checks.',
      },
      {
        icon: Accessibility,
        title: 'Step-free access',
        description: 'Ground-floor consulting rooms and an accessible washroom.',
      },
    ] as IconItem[],
    images: {
      main: {
        src: '/images/optimized/facility-lounge-1344.webp',
        alt: 'Placeholder photograph of the clinic waiting lounge with linen armchairs, sheer curtains and a soft teal cushion.',
        caption: 'The waiting lounge',
      },
      inset: {
        src: '/images/optimized/facility-consult-room-1344.webp',
        alt: 'Placeholder photograph of a calm consultation room with an oak desk, soft chairs and an examination couch.',
        caption: 'Consultation room',
      },
    },
  },

  gallery: {
    eyebrow: 'Gallery',
    title: {
      lead: 'A look inside',
      emphasis: 'Anu Clinic',
      tail: '.',
    } satisfies HeadingText,
    intro:
      'Every corner of the clinic is designed to feel calm and considered. All photographs below are placeholders, ready to be swapped for your own — select any image to enlarge it.',
    images: [
      {
        src: '/images/optimized/gallery-exterior-1344.webp',
        alt: 'Placeholder photograph of the clinic entrance — an ivory Georgian townhouse with a deep navy front door and clipped topiary in teal planters.',
        caption: 'The entrance on Nagoa Road',
      },
      {
        src: '/images/optimized/gallery-reception-1344.webp',
        alt: 'Placeholder photograph of the clinic reception — a curved walnut desk beneath a softly lit arched niche.',
        caption: 'Reception and welcome desk',
      },
      {
        src: '/images/optimized/gallery-detail-1344.webp',
        alt: 'Placeholder still life photograph of a stethoscope on an oak desk beside a linen notebook and a small vase of eucalyptus.',
        caption: 'Consultation desk details',
      },
      {
        src: '/images/optimized/gallery-treatment-1344.webp',
        alt: 'Placeholder photograph of a bright treatment room with a linen-covered examination couch and pale oak cabinetry.',
        caption: 'Treatment room',
      },
      {
        src: '/images/optimized/gallery-corridor-1344.webp',
        alt: 'Placeholder photograph of a calm clinic corridor with ivory walls, oak flooring and framed abstract prints.',
        caption: 'Corridor to the consulting rooms',
      },
      {
        src: '/images/optimized/gallery-diagnostics-1344.webp',
        alt: 'Placeholder photograph of an on-site diagnostics corner with an ECG machine, blood pressure monitor and sample trays.',
        caption: 'On-site diagnostics',
      },
    ] as ImageItem[],
    lightboxNote: 'Placeholder photograph · Use arrow keys to browse',
  },

  testimonials: {
    eyebrow: 'Patient stories',
    title: {
      lead: 'In their',
      emphasis: 'words',
      tail: '.',
    } satisfies HeadingText,
    notice:
      'Sample quotes for layout only. Replace with real, consented patient feedback before launch.',
    items: [
      {
        quote:
          'I have never felt rushed in an appointment here. The doctor listened carefully, explained everything in plain language and followed up within days.',
        name: 'Placeholder patient',
        context: 'Annual health check',
        initials: 'PP',
      },
      {
        quote:
          'Booking was straightforward, the clinic felt calm and the results were explained clearly. It is the first time I have properly understood my own blood test.',
        name: 'Placeholder patient',
        context: 'Preventive health screening',
        initials: 'PP',
      },
      {
        quote:
          'The continuity is what makes the difference. Seeing the same physician each time means I never have to start my story from the beginning.',
        name: 'Placeholder patient',
        context: 'Ongoing care',
        initials: 'PP',
      },
    ],
  },

  openingHours: {
    eyebrow: 'Opening hours',
    title: {
      lead: "When we're",
      emphasis: 'open',
      tail: '.',
    } satisfies HeadingText,
    intro:
      'Appointments are available throughout the week, with early-morning and Saturday slots for busy schedules. Walk-in availability may vary, so please call ahead.',
    receptionNote: 'Reception answers calls during opening hours.',
    afterHoursNote:
      'Outside opening hours, contact your local urgent care service. For emergencies, call 999 or go to your nearest A&E.',
    cardTitle: 'This week at Anu Clinic',
    footnote: 'Morning 9:00 am – 1:00 pm · Evening 5:00 pm – 9:00 pm.',
    /** IANA time zone used to work out the live open/closed status for every visitor */
    timeZone: 'Asia/Kolkata',
    /** Short summary shown in the top bar — keep consistent with `timings` above */
    summary: 'Mon–Sat · 9am–1pm, 5pm–9pm',
    /** Summary shown at the bottom of the mobile menu — keep consistent with `timings` above */
    summaryMobile: 'Mon–Sat · 9am–1pm & 5pm–9pm',
  },

  location: {
    eyebrow: 'Finding us',
    title: {
      lead: 'Visit',
      emphasis: 'Anu Clinic',
      tail: '.',
    } satisfies HeadingText,
    intro:
      'The clinic is located at Chadikawadi on Nagoa Road in Vanakbara, Diu.',
    gettingHere: {
      primary: 'Street parking nearby · Step-free entrance',
      secondary: 'Nagoa Road, Vanakbara, Diu — 362570',
    },
    directionsLabel: 'Get directions',
  },

  enquiry: {
    eyebrow: 'Appointments',
    title: {
      lead: 'Request an',
      emphasis: 'appointment',
      tail: '.',
    } satisfies HeadingText,
    intro:
      'Tell us a little about what you need and when suits you. Sending opens WhatsApp with your enquiry prefilled, and reception will confirm a time — usually within one working day.',
    callPrompt: 'Prefer to call?',
    whatsappLinkLabel: 'Or message us on WhatsApp',
    emergency: {
      lead: 'Medical emergency?',
      body: 'Call 999 or go to your nearest A&E. This form is for non-urgent enquiries only.',
    },
    /** First line of the prefilled WhatsApp message sent from the form */
    messageHeading: 'Hello Anu Clinic, I would like to request an appointment.',
    reasons: [
      'New patient appointment',
      'Existing patient appointment',
      'Preventive health check',
      'Vaccination enquiry',
      'General question',
    ],
    preferredTimes: [
      'No preference',
      'Morning (9am – 1pm)',
      'Evening (5pm – 9pm)',
    ],
  },

  footer: {
    description:
      'A modern homeopathic physician clinic in Vanakbara, Diu, offering unhurried consultations, preventive care and genuine continuity for adults and families.',
    disclaimer:
      'This website is for general information and is not a substitute for professional medical advice. Always seek the advice of a qualified clinician about a medical condition. In an emergency, call 999 or go to your nearest A&E.',
  },
}

/* -------------------------------------------------------------------------- */
/* Derived values and helpers — no content to edit below this line            */
/* -------------------------------------------------------------------------- */

export const doctorName = [clinic.doctor.honorific, clinic.doctor.firstName, clinic.doctor.lastName]
  .filter(Boolean)
  .join(' ')

export const doctorInitials = `${clinic.doctor.firstName.charAt(0)}${clinic.doctor.lastName.charAt(0)}`.toUpperCase()

const addressLocalityLine = [clinic.address.city, clinic.address.state].filter(Boolean).join(', ')
const addressPostcodeLine = [addressLocalityLine, clinic.address.postcode].filter(Boolean).join(' ')

/** Postal address as display lines, e.g. ["12 Marlowe Street", "Marylebone", "London W1G 9XX"] */
export const addressLines = [
  clinic.address.line1,
  clinic.address.line2,
  addressPostcodeLine,
].filter(Boolean)

/** Postal address as a single line for compact spaces */
export const addressInline = addressLines.join(', ')

export function whatsappHref(message: string = clinic.contact.whatsapp.defaultMessage) {
  return `https://wa.me/${clinic.contact.whatsapp.number}?text=${encodeURIComponent(message)}`
}

export function serviceWhatsappHref(serviceTitle: string) {
  return whatsappHref(clinic.services.bookingMessage.replace('{service}', serviceTitle.toLowerCase()))
}

export function getDaySessions(entry: OpeningDay): OpeningSession[] {
  if (entry.closed) return []
  if (entry.sessions && entry.sessions.length > 0) return entry.sessions
  if (entry.opens && entry.closes) return [{ opens: entry.opens, closes: entry.closes }]
  return []
}

export function formatTime12Hour(time: string) {
  const [rawHours, rawMinutes] = time.split(':').map(Number)
  const period = rawHours >= 12 ? 'pm' : 'am'
  const hours = rawHours % 12 || 12
  return `${hours}:${String(rawMinutes).padStart(2, '0')} ${period}`
}

export function formatSession(session: OpeningSession) {
  return `${formatTime12Hour(session.opens)} – ${formatTime12Hour(session.closes)}`
}

const weekdayOrder = [1, 2, 3, 4, 5, 6, 0]

/** Opening hours grouped by consecutive days with identical times, e.g. "Mon – Sat" */
export const footerHours: { label: string; values: string[] }[] = (() => {
  const ordered = [...clinic.timings].sort(
    (a, b) => weekdayOrder.indexOf(a.day) - weekdayOrder.indexOf(b.day),
  )
  const groups: OpeningDay[][] = []

  const signature = (entry: OpeningDay) => {
    if (entry.closed) return 'closed'
    return getDaySessions(entry)
      .map((session) => `${session.opens}-${session.closes}`)
      .join('|')
  }

  for (const entry of ordered) {
    const currentGroup = groups[groups.length - 1]
    const previous = currentGroup?.[currentGroup.length - 1]
    const sameHours = previous !== undefined && signature(previous) === signature(entry)

    if (sameHours && currentGroup) currentGroup.push(entry)
    else groups.push([entry])
  }

  return groups.map((group) => {
    const first = group[0]
    const last = group[group.length - 1]
    const label =
      group.length === 1 ? first.label : `${first.label.slice(0, 3)} – ${last.label.slice(0, 3)}`
    const sessions = getDaySessions(first)
    const values = first.closed || sessions.length === 0 ? ['Closed'] : sessions.map(formatSession)
    return { label, values }
  })
})()
