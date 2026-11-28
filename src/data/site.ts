/**
 * Central site configuration for R2Ops.
 * Update your logo, domain, Upwork profile URL, and contact channels here.
 */

export const SITE = {
  brandName: 'R2Ops',
  tagline: 'Software Studio · Mobile, Web & Workshop POS Systems',
  description:
    'R2Ops is the software engineering studio of Asela Hemantha — building privacy-first Android apps, full-stack Garage POS platforms, and lightweight web systems.',
  domain: 'https://r2ops.com',
  // LOGO SWAP: Replace `public/logo.svg` directly, OR point `logoPath` to `/logo.png` / `/logo.webp`.
  logoPath: '/logo.svg',
  logoAlt: 'R2Ops Studio Logo',
  founder: 'Asela Hemantha',
  legalEntity: 'R2Ops (NebulaTech Apps)',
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
  upworkDisplayHandle: 'Asela Hemantha · Upwork',
  // Optional: uncomment or fill in when ready to display
  linkedinUrl: '',
  whatsappNumber: '',
} as const;

export const UPWORK_PROFILE = {
  headline: 'Senior Android (Kotlin / Jetpack Compose) & Full-Stack Web Engineer',
  availability: 'Open for Contract & Milestone Projects',
  summary:
    'I design and ship production mobile applications, full-stack business operations platforms (POS, billing, inventory), and ultra-fast static web experiences tailored for lean VPS infrastructure.',
  skills: [
    'Kotlin & Jetpack Compose',
    'Clean Architecture & MVI',
    'Room + SQLCipher (AES-256)',
    'React 18 & TypeScript',
    'Astro & Tailwind CSS',
    'REST APIs, JWT & RBAC',
    'POS, Billing & Inventory Systems',
    'Linux VPS, Nginx & Docker',
  ],
  offerings: [
    {
      title: 'Android App Engineering',
      description:
        'Offline-first Kotlin & Jetpack Compose apps with Room/SQLCipher encryption, biometric locks, WorkManager, and Google Play–ready architecture.',
      deliverables: 'MVI Architecture · Material 3 UI · Release CI/CD',
    },
    {
      title: 'Full-Stack POS & Operations Systems',
      description:
        'End-to-end business workflows like Garage POS — job boards, inventory control, invoicing, cash drawers, role permissions, and mobile companions.',
      deliverables: 'Web Frontend · REST Backend · Android Client',
    },
    {
      title: 'High-Speed Static Web & VPS Setup',
      description:
        'Zero-JS-by-default Astro sites and React dashboards tuned for minimal RAM (~10–20 MB on Nginx), clean SEO, and automated deployment.',
      deliverables: 'Astro + Tailwind · Nginx Config · Technical SEO',
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: 'Apps', href: '/#apps' },
  { label: 'Garage POS', href: '/apps/garage-pos' },
  { label: 'Upwork', href: '/#upwork' },
  { label: 'Contact', href: '/#contact' },
] as const;
