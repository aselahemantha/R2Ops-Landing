/**
 * Central site configuration for R²Ops.
 * Update your logo, domain, Upwork profile URL, and contact channels here.
 */

export const SITE = {
  brandName: 'R²Ops',
  tagline: 'Software Studio · Mobile Apps, Business Tools & Web Platforms',
  description:
    'R²Ops designs and builds reliable Android apps, business tools, and custom web platforms—crafted to be fast, private, and simple to use.',
  domain: 'https://r2ops.com',
  // LOGO SWAP: Replace `public/logo.svg` directly, OR point `logoPath` to `/logo.png` / `/logo.webp`.
  logoPath: '/logo.svg',
  logoAlt: 'R²Ops Studio Logo',
  legalEntity: 'R²Ops',
  location: 'Sri Lanka · Remote Worldwide',
  timezone: 'UTC+5:30 (IST)',
  copyrightYear: new Date().getFullYear(),
} as const;

export const LEGAL_DATES = {
  effectiveDate: 'November 29, 2026',
  lastUpdated: 'November 29, 2026',
} as const;

export const CONTACT = {
  email: 'asela.hemantha.p@gmail.com',
  githubUrl: 'https://github.com/aselahemantha',
  githubHandle: '@aselahemantha',
  upworkUrl: 'https://www.upwork.com/freelancers/~01413e60383025ce58',
  upworkDisplayHandle: 'R²Ops · Upwork',
  linkedinUrl: 'https://www.linkedin.com/in/aselahemantha/',
  linkedinHandle: 'in/aselahemantha',
  whatsappNumber: '+94 76 569 3665',
  whatsappUrl: 'https://wa.me/94765693665',
} as const;

export const UPWORK_PROFILE = {
  headline: 'Mobile Apps, Business Tools & Custom Web Platforms',
  availability: 'Open for Contract & Milestone Projects',
  summary:
    'Need a reliable Android app, a custom system to run your business, or a modern website? I handle design, development, and launch end to end.',
  offerings: [
    {
      title: 'Android Mobile Apps',
      description:
        'Fast, intuitive Android apps built for daily use—with offline storage, security locks, and smooth Play Store launches.',
      deliverables: 'Custom Design · Private Storage · Play Store Ready',
    },
    {
      title: 'Business & Workshop Software',
      description:
        'Practical tools like AutoLedger for managing job tracking, parts stock, billing, cash drawers, and customer updates.',
      deliverables: 'Web Counter · Mobile Companion · Team Roles',
    },
    {
      title: 'Custom Web Platforms',
      description:
        'Clean, responsive websites and marketplaces tailored for your brand, clear navigation, and smooth mobile viewing.',
      deliverables: 'Fast Loading · Mobile Friendly · Easy Updates',
    },
  ],
} as const;

export const TECH_STACK = [
  {
    category: 'Android',
    items: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room & SQLCipher', 'WorkManager'],
  },
  {
    category: 'Web',
    items: ['React', 'TypeScript', 'Astro', 'Tailwind CSS', 'Vite'],
  },
  {
    category: 'Backend',
    items: ['REST APIs', 'JWT & RBAC', 'SQL Databases', 'Microservices'],
  },
  {
    category: 'Cloud & Delivery',
    items: ['Docker', 'GitHub Actions', 'Nginx', 'Google Play'],
  },
] as const;

export const NAV_LINKS = [
  { label: 'Upwork', href: '/#upwork' },
  { label: 'Contact', href: '/#contact' },
] as const;
