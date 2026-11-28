/**
 * Central site configuration for R2Ops.
 * Update your logo, domain, Upwork profile URL, and contact channels here.
 */

export const SITE = {
  brandName: 'R²Ops',
  tagline: 'Software Studio · Android, Web & Backend Systems',
  description:
    'R²Ops is an independent software engineering studio building native Android apps, scalable backend APIs, and modern web applications.',
  domain: 'https://r2ops.com',
  // LOGO SWAP: Replace `public/logo.svg` directly, OR point `logoPath` to `/logo.png` / `/logo.webp`.
  logoPath: '/logo.svg',
  logoAlt: 'R²Ops Studio Logo',
  legalEntity: 'R²Ops (NebulaTech Apps)',
  location: 'Sri Lanka · Remote Worldwide',
  timezone: 'UTC+5:30 (IST)',
  copyrightYear: 2026,
} as const;

export const CONTACT = {
  email: 'asela.hemantha.p@gmail.com',
  githubUrl: 'https://github.com/aselahemantha',
  githubHandle: '@aselahemantha',
  // TODO: Replace with your exact Upwork freelancer or agency profile URL
  upworkUrl: 'https://www.upwork.com/freelancers/YOUR_UPWORK_ID',
  upworkDisplayHandle: 'R²Ops · Upwork',
  // Optional: uncomment or fill in when ready to display
  linkedinUrl: '',
  whatsappNumber: '',
} as const;

export const UPWORK_PROFILE = {
  headline: 'Senior Android (Kotlin / Jetpack Compose) & Full-Stack Web Engineer',
  availability: 'Open for Contract & Milestone Projects',
  summary:
    'I design and ship production Android applications, full-stack business operations platforms (POS, billing, inventory), and modern web applications from architecture to release.',
  skills: [
    'Kotlin & Jetpack Compose',
    'Clean Architecture & MVI',
    'Room + SQLCipher (AES-256)',
    'React 18 & TypeScript',
    'Astro & Tailwind CSS',
    'REST APIs, JWT & RBAC',
    'POS, Billing & Inventory Systems',
    'Docker & GitHub Actions CI/CD',
  ],
  offerings: [
    {
      title: 'Android App Engineering',
      description:
        'Native Kotlin & Jetpack Compose apps with Clean Architecture, MVI, Room/SQLCipher encryption, biometric locks, and Play Store release pipelines.',
      deliverables: 'MVI Architecture · Material 3 UI · Release CI/CD',
    },
    {
      title: 'Full-Stack POS & Operations Systems',
      description:
        'End-to-end business workflows like Garage POS — job boards, inventory control, invoicing, cash drawers, role permissions, and mobile companions.',
      deliverables: 'Web Frontend · REST Backend · Android Client',
    },
    {
      title: 'Modern Web Apps & API Integration',
      description:
        'Responsive React, TypeScript, and Astro web applications integrated with REST APIs, role-based authentication, and automated Docker delivery.',
      deliverables: 'React & TypeScript · REST APIs · Docker CI/CD',
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Upwork', href: '/#upwork' },
  { label: 'Contact', href: '/#contact' },
] as const;
