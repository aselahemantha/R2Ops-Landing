export interface ScreenshotItem {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface AppItem {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  platformLabel: string;
  packageOrDomain: string;
  status: string;
  privacyBadge: string;
  description: string;
  highlights: string[];
  techStack: string[];
  detailUrl: string;
  privacyUrl?: string;
  repoUrls: { label: string; url: string }[];
  screenshotOrientation: 'landscape' | 'portrait';
  screenshots: ScreenshotItem[];
}

export const APPS: AppItem[] = [
  {
    slug: 'garage-pos',
    name: 'Garage POS Suite',
    tagline: 'End-to-End Automotive Workshop Management (FE, BE & Mobile)',
    category: 'Full-Stack Business Platform',
    platformLabel: 'Web FE · REST API BE · Android',
    packageOrDomain: 'com.nebulatech.garagepos',
    status: 'Production System',
    privacyBadge: 'Role-Based Access & JWT Auth',
    description:
      'A complete automotive service center platform uniting a React workshop ledger, a multi-module /api/v1 REST backend, and a native Android companion app for mechanics and owners.',
    highlights: [
      'Live Job Board with date-filtered workflow (Pending → In Progress → Completed → Delivered)',
      'Vehicle plate history, customer CRM, barcode part scanning, and low-stock restock batches',
      'Invoicing, line-item discounts, cash drawer shift open/close, EOD reports, and WhatsApp repair tracking',
    ],
    techStack: [
      'React 18',
      'TypeScript',
      'TanStack Query',
      'REST /api/v1',
      'JWT + httpOnly Cookies',
      'Kotlin & Compose',
    ],
    detailUrl: '/apps/garage-pos',
    privacyUrl: '/privacy/garage-pos',
    repoUrls: [
      { label: 'Live Demo', url: 'https://garage-pos-fe.vercel.app/' },
      { label: 'Frontend Repo', url: 'https://github.com/aselahemantha/Garage-Pos-FE' },
      { label: 'Mobile Repo', url: 'https://github.com/aselahemantha/Garage-Pos-Mobile' },
    ],
    screenshotOrientation: 'landscape',
    screenshots: [
      {
        src: '/screenshots/garage-pos/screen-1.png',
        alt: 'Garage POS Inventory & Stock Ledger showing 8 parts, low-stock alerts, and LKR pricing',
        title: 'Inventory & Stock Ledger',
        caption: 'SKU & barcode catalog with LKR valuation, low-stock replenishment alerts, category filters, and quick + Stock actions.',
      },
      {
        src: '/screenshots/garage-pos/screen-2.png',
        alt: 'Garage POS Workshop Service Catalog showing service categories, durations, and LKR rates',
        title: 'Workshop Service Catalog',
        caption: 'Categorized labor packages with estimated durations, vehicle-specific pricing overrides, and standard LKR rates.',
      },
      {
        src: '/screenshots/garage-pos/screen-3.png',
        alt: 'Garage POS Live Workshop Job Board displaying Pending, In Progress, Completed, and Delivered columns',
        title: 'Live Workshop Job Board',
        caption: 'Four-stage workflow board (Pending, In Progress, Completed, Delivered) with global plate/phone search and date/mechanic filters.',
      },
      {
        src: '/screenshots/garage-pos/screen-4.png',
        alt: 'Garage POS Cash Drawer & Sessions screen showing opening float input and shift checklist',
        title: 'Cash Drawer & Shift Sessions',
        caption: 'Physical till opening float control, shift notes, cash control checklist, and shift reconciliation history.',
      },
    ],
  },
  {
    slug: 'lumi',
    name: 'Lumi',
    tagline: 'Intelligent, Privacy-First Cycle & Fertility Tracker',
    category: 'Android Health & Wellness',
    platformLabel: 'Android · Kotlin & Compose',
    packageOrDomain: 'com.nebulatech.lumi',
    status: 'Android Release v1.10',
    privacyBadge: 'Local-First Health Storage',
    description:
      'Designed around the philosophy that reproductive health data belongs exclusively to the user. Stores cycle logs, BBT, LH ovulation strips, and symptoms locally with biometric gating.',
    highlights: [
      '3 phase-adaptive Home layouts: Cycle Ring, Fertility Dashboard, and Late-Luteal Symptom Grid',
      'Mathematical rolling phase engine with 3-month historical calibration, BBT, and LH tracking',
      'Hardware-backed biometric lock, Room SQLite persistence, and automated signed release CI/CD',
    ],
    techStack: [
      'Kotlin 2.2',
      'Jetpack Compose M3',
      'Clean Architecture + MVI',
      'Koin 4.0',
      'Room SQLite',
      'WorkManager',
    ],
    detailUrl: '/apps/lumi',
    privacyUrl: '/privacy/lumi',
    repoUrls: [{ label: 'GitHub Repo', url: 'https://github.com/aselahemantha/Lumi' }],
    screenshotOrientation: 'portrait',
    screenshots: [
      {
        src: '/screenshots/lumi/screen-1.svg',
        alt: 'Lumi Cycle Ring Home Screen mockup',
        title: 'Cycle Ring Home Layout',
        caption: 'Calming phase-aware ring view for Menstruation, Follicular, and Luteal phases.',
      },
      {
        src: '/screenshots/lumi/screen-2.svg',
        alt: 'Lumi Fertility and Ovulation Dashboard mockup',
        title: 'Fertility & Ovulation Dashboard',
        caption: 'Adaptive fertile window view with quick BBT and LH strip logging shortcuts.',
      },
      {
        src: '/screenshots/lumi/screen-3.svg',
        alt: 'Lumi daily health logging bottom sheet mockup',
        title: 'Daily Flow, BBT & LH Logging',
        caption: 'Track flow intensity, moods, symptoms, basal temperature, and ovulation surges.',
      },
      {
        src: '/screenshots/lumi/screen-4.svg',
        alt: 'Lumi interactive calendar and 30-day symptom trends mockup',
        title: 'Calendar & 30-Day Trends',
        caption: 'Color-coded cycle calendar and symptom trend correlations stored on-device.',
      },
    ],
  },
  {
    slug: 'installment-pulse',
    name: 'InstallmentPulse',
    tagline: 'Zero-Cloud Credit Card & EMI Installment Tracker',
    category: 'Android Personal Finance',
    platformLabel: 'Android · 100% Offline',
    packageOrDomain: 'com.nebulatech.installmentpulse',
    status: 'Android App',
    privacyBadge: 'Zero Internet · AES-256 SQLCipher',
    description:
      'Tracks credit card installment plans, monthly amortization schedules, and card utilization entirely on-device—with zero internet permission and hardware-backed encryption.',
    highlights: [
      'AES-256 SQLCipher database with Android Keystore passphrase and biometric + FLAG_SECURE lock',
      'Opt-in on-device Bank Notification Listener (no READ_SMS) + Share-to-App parsing mode',
      'Amortization calculator, due-date calendar, encrypted local backup/restore, and CSV export',
    ],
    techStack: [
      'Kotlin',
      'Jetpack Compose M3',
      'Room + SQLCipher',
      'Android Keystore',
      'Biometric API',
      'WorkManager',
    ],
    detailUrl: '/apps/installment-pulse',
    privacyUrl: '/privacy/installment-pulse',
    repoUrls: [{ label: 'GitHub Repo', url: 'https://github.com/aselahemantha/Installment-Cal' }],
    screenshotOrientation: 'portrait',
    screenshots: [
      {
        src: '/screenshots/installment-pulse/screen-1.svg',
        alt: 'InstallmentPulse dashboard and credit card visuals mockup',
        title: 'Monthly Pulse & Cards Overview',
        caption: 'Live monthly EMI commitment summary across all tracked credit cards.',
      },
      {
        src: '/screenshots/installment-pulse/screen-2.svg',
        alt: 'InstallmentPulse plan detail and amortization schedule mockup',
        title: 'Amortization Schedule Detail',
        caption: 'Per-plan payoff progress, remaining months, and exact monthly principal breakdown.',
      },
      {
        src: '/screenshots/installment-pulse/screen-3.svg',
        alt: 'InstallmentPulse on-device bank notification review queue mockup',
        title: 'On-Device Alert Review Queue',
        caption: 'Opt-in Notification Listener & Share-to-App extraction—zero READ_SMS permission.',
      },
      {
        src: '/screenshots/installment-pulse/screen-4.svg',
        alt: 'InstallmentPulse SQLCipher encryption and privacy settings mockup',
        title: 'AES-256 Vault & Privacy Controls',
        caption: 'Biometric lock, FLAG_SECURE screen privacy, encrypted backup, and CSV export.',
      },
    ],
  },
  {
    slug: 'exotics-lanka',
    name: 'Exotics.lk',
    tagline: 'Sri Lanka Luxury Vehicle Marketplace & Dealer Portal',
    category: 'Web Marketplace Platform',
    platformLabel: 'Web · React & Cloud Build',
    packageOrDomain: 'exotics.lk',
    status: 'Web Platform',
    privacyBadge: 'Microservice Architecture',
    description:
      'A curated automotive marketplace built for luxury dealers and buyers in Sri Lanka, engineered with React, shadcn/ui, and a documented microservice backend topology.',
    highlights: [
      'Dedicated dealer & buyer flows for Mercedes-Benz, BMW, Porsche, and high-end inventory',
      'Documented Auth, User/Profile, and Listing microservice contracts with JWT token hydration',
      'Containerized Dockerfile & Google Cloud Build deployment pipeline for static edge delivery',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'shadcn/ui',
      'Docker & GCP',
    ],
    detailUrl: '/apps/exotics-lanka',
    repoUrls: [{ label: 'Live Demo', url: 'https://exotics-lanka-kohl.vercel.app/' }],
    screenshotOrientation: 'landscape',
    screenshots: [
      {
        src: '/screenshots/exotics-lanka/screen-1.png',
        alt: 'Exotics.lk homepage hero with search bar and View Collection CTA',
        title: 'Homepage Hero & Search',
        caption: 'Editorial sports-car hero with instant make/model search and Collection / Sell Your Car actions.',
      },
      {
        src: '/screenshots/exotics-lanka/screen-2.png',
        alt: 'Exotics.lk Curated Collection inventory grid showing Porsche 911, Toyota Aqua, and Mercedes-Benz S500',
        title: 'Curated Vehicle Collection',
        caption: 'Filterable inventory grid featuring verified listings, LKR pricing, mileage, fuel type, and Colombo locations.',
      },
      {
        src: '/screenshots/exotics-lanka/screen-3.png',
        alt: 'Exotics.lk Porsche 911 Carrera S listing detail page with 360 View and Contact Seller actions',
        title: 'Vehicle Detail & 360° Gallery',
        caption: 'Multi-photo gallery with Video and 360° View controls, specs, Contact Seller, and WhatsApp chat actions.',
      },
      {
        src: '/screenshots/exotics-lanka/screen-4.png',
        alt: 'Exotics.lk Sri Lanka Import Duty Calculator with Tax Composition chart',
        title: 'Sri Lanka Import Duty Calculator',
        caption: 'Interactive landed-cost calculator with CIF input, engine capacity slider, Tax Composition chart, and duty breakdown.',
      },
    ],
  },
];

export const GARAGE_POS_DETAILS = {
  title: 'Garage POS — Full-Stack Workshop Architecture',
  subtitle:
    'A unified automotive workshop operating system connecting web reception desks, a versioned REST backend, and native Android devices for mechanics and garage owners.',
  apiBaseNote: '/api/v1 (hosted instance: garage-pos-be.onrender.com)',
  frontend: {
    name: 'Garage-Pos-FE (Web Console)',
    summary:
      'Fast React 18 + Vite workshop ledger designed with Barlow Condensed & IBM Plex Sans typography, role-protected routing, and zero-friction daily counter operations.',
    stack: [
      'React 18.3 + TypeScript 5.7',
      'Vite 6 + Tailwind CSS 3.4',
      'React Router v7 (Protected Routes)',
      'TanStack React Query v5 & React Table v8',
      'Zustand v5 + React Hook Form + Zod',
      'Recharts Analytics & html5-qrcode Scanner',
    ],
    features: [
      'Live Job Board with themed calendar popover filter and instant status progression',
      'New Job Card wizard with barcode/QR scanning for parts and service items',
      'Public customer live repair tracking portal (/track/:token) shared via WhatsApp (wa.me)',
      'Dedicated print-optimized views for Invoices (/invoices/:id/print) and Work Orders (/jobs/:id/print)',
      'Customer CRM, Vehicle Service History timelines, Parts Inventory, Cash Drawer, and Staff Roles',
    ],
    repoUrl: 'https://github.com/aselahemantha/Garage-Pos-FE',
  },
  backend: {
    name: 'Garage-Pos-BE (REST API Service)',
    summary:
      'Versioned /api/v1 REST backend powering both the React web dashboard and the Android mobile app with consistent JSON envelopes, cookie-backed session rotation, and transactional billing.',
    security: [
      'Short-lived JWT Bearer access tokens paired with httpOnly refresh cookie rotation (/api/v1/auth/refresh)',
      'Role-Based Access Control (RBAC) separating Owner/Admin, Reception/Cashier, and Mechanic capabilities',
      'Structured JSON envelopes: { data, meta } for paginated lists and { error: { code, message, fields } } for validation',
      'Public tokenized tracking endpoints (/track/:token) exposing only safe job progress without internal financials',
    ],
    modules: [
      {
        module: 'Auth & Sessions',
        endpoints: 'POST /auth/login, /auth/refresh, /auth/logout, GET /auth/me',
        purpose: 'Token issuance, httpOnly cookie rotation, and current user hydration.',
      },
      {
        module: 'Job Cards & Board',
        endpoints: 'GET /jobs/board, POST /jobs, GET/PATCH /jobs/:id, POST /jobs/:id/status, /items',
        purpose: 'Daily workshop board, technician line items (parts & labor), and status lifecycle.',
      },
      {
        module: 'Vehicles & History',
        endpoints: 'GET /vehicles?q=&plate=, GET /vehicles/:id/history, POST/PATCH /vehicles',
        purpose: 'License plate lookup, vehicle registry, and full past service audit trail.',
      },
      {
        module: 'Customers CRM',
        endpoints: 'GET /customers?q=&phone=, GET /customers/:id, POST/PATCH /customers',
        purpose: 'Phone-first customer lookup, vehicle ownership links, and billing history.',
      },
      {
        module: 'Service Catalog',
        endpoints: 'GET/POST /service-categories, GET/POST/PATCH /services, POST /services/:id/vehicle-prices',
        purpose: 'Categorized labor services with vehicle-class pricing overrides.',
      },
      {
        module: 'Parts Inventory',
        endpoints: 'GET/POST/PATCH /parts, GET /parts/low-stock, POST /parts/:id/stock-in, /adjust, /batch-restock',
        purpose: 'SKU/barcode catalog, stock-in adjustments, low-stock alerts, and batch restocking.',
      },
      {
        module: 'Billing & Invoices',
        endpoints: 'GET/POST /invoices, POST /invoices/:id/payments, /discount, /items/:itemId/discount, /void',
        purpose: 'Minor-unit currency invoicing, split payments, line/bill discounts, and audit-safe voids.',
      },
      {
        module: 'Cash Drawer',
        endpoints: 'GET /cash-sessions, GET /cash-sessions/active, POST /cash-sessions, /close',
        purpose: 'Shift opening float tracking, cash reconciliation, and drawer closing.',
      },
      {
        module: 'Reports & EOD',
        endpoints: 'GET /reports/summary, /revenue-trend, /payment-methods, /top-items, /end-of-day',
        purpose: 'Revenue charts, payment-method splits, top-selling services/parts, and EOD summaries.',
      },
      {
        module: 'Settings & Staff',
        endpoints: 'GET/PUT /settings, GET/POST/PATCH /users, POST /users/:id/password',
        purpose: 'Workshop branding/currency settings, staff provisioning, and password management.',
      },
    ],
  },
  mobile: {
    name: 'GaragePosMobile (Android App)',
    summary:
      'Native Android companion app (`com.nebulatech.garagepos`) built for mechanics on the shop floor and owners checking live daily revenue on the go.',
    stack: [
      'Kotlin + Jetpack Compose Material 3',
      'Navigation Compose & ViewModels',
      'Retrofit + OkHttp + Kotlinx Serialization',
      'PersistentCookieJar & AuthInterceptor',
      'Custom PlateBadge, MoneyText & StatusBadge UI',
    ],
    screens: [
      'Role-tailored views: Mechanic Job Queue vs. Owner Today Summary & Reports',
      'Mobile Job Detail, New Job Check-in, Invoice Payments, and Cash Drawer check',
      'Vehicle History & Customer lookup with skeleton loading and pull-to-refresh',
    ],
    repoUrl: 'https://github.com/aselahemantha/Garage-Pos-Mobile',
  },
} as const;

export const LUMI_DETAILS = {
  title: 'Lumi — Privacy-First Cycle & Fertility Intelligence',
  subtitle:
    'Built with Clean Architecture, MVI, and local-only Room SQLite storage so reproductive health logs stay exclusively on your device.',
  adaptiveLayouts: [
    {
      layoutKey: 'CYCLE_RING',
      name: 'Cycle Ring Layout',
      phases: 'Menstruation, Follicular & Mid-Luteal',
      description:
        'Visualizes current cycle day, active hormonal context, and predicted next period countdown in a calm ring interface.',
    },
    {
      layoutKey: 'FERTILITY_DASHBOARD',
      name: 'Fertility & Ovulation Dashboard',
      phases: 'Peak Fertile Window (e.g. CD 11–15)',
      description:
        'Surfaces high-fertility indicators alongside one-tap shortcuts for Basal Body Temperature (BBT) and LH surge strips.',
    },
    {
      layoutKey: 'SYMPTOM_GRID',
      name: 'Symptom Grid & PMS Monitor',
      phases: 'Late Luteal Phase (L - 6 to L)',
      description:
        'Adapts automatically as progesterone tapers, prioritizing symptom tracking, mood logging, and phase-specific guidance.',
    },
  ],
  phaseEngine: [
    { label: 'Cycle Length (L)', formula: 'Rolling average of completed cycles (default: 28 days)' },
    { label: 'Period Duration (P)', formula: 'Rolling average of logged flow days (default: 5 days)' },
    { label: 'Ovulation Day (O)', formula: 'L - 14' },
    { label: 'Fertile Window', formula: 'max(O - 3, P + 1) through O + 1' },
    { label: 'Late Luteal Start', formula: 'L - 6' },
  ],
  biomarkers: [
    'Flow intensity tracking: Light, Medium, Heavy, and Spotting with automatic cycle recalculation',
    'Moods (Calm, Energetic, Sensitive, Tired) and symptoms (Cramps, Bloating, Headache, Acne, Backache + custom)',
    'Basal Body Temperature (BBT) in Celsius/Fahrenheit with sleep disturbance and fever filters',
    'LH Ovulation strip logging (Low, High, Peak) with test brand metadata and 30-day trend charts',
  ],
  techStack: [
    'Kotlin 2.2.10',
    'Jetpack Compose (Material 3)',
    'Clean Architecture + MVI',
    'Koin 4.0 DI',
    'Room SQLite 2.7+ & Flow',
    'Type-Safe Navigation Compose',
    'WorkManager & AlarmManager',
    'AndroidX Biometrics & GitHub Actions CI',
  ],
  repoUrl: 'https://github.com/aselahemantha/Lumi',
} as const;

export const INSTALLMENT_PULSE_DETAILS = {
  title: 'InstallmentPulse — Zero-Cloud EMI & Card Tracker',
  subtitle:
    'Tracks credit card installment plans, monthly deductions, and payoff timelines 100% offline—protected by AES-256 SQLCipher and zero INTERNET permission.',
  securityPillars: [
    {
      title: 'Zero INTERNET Permission',
      detail:
        'The Android manifest does not declare INTERNET, making off-device data transmission physically impossible.',
    },
    {
      title: 'AES-256 SQLCipher + Keystore',
      detail:
        'Room SQLite is encrypted with SQLCipher using a passphrase protected by the hardware-backed Android Keystore.',
    },
    {
      title: 'Zero READ_SMS Permission',
      detail:
        'Never asks for invasive SMS inbox access; uses an opt-in NotificationListenerService or manual Share-to-App.',
    },
    {
      title: 'Biometric Lock & FLAG_SECURE',
      detail:
        'Supports fingerprint/face unlock, blocks OS screenshots/Recents previews, and sets allowBackup="false".',
    },
  ],
  detectionModes: [
    {
      mode: 'Opt-In Notification Listener',
      description:
        'BankNotificationListenerService inspects incoming bank alerts locally via regex to queue new installment conversions, deductions, and statements for your review.',
    },
    {
      mode: 'Share-to-App Mode (Zero Listener)',
      description:
        'Keep Notification Access turned off and simply share any individual bank alert text directly to InstallmentPulse via Android’s Share sheet.',
    },
  ],
  features: [
    'AmortizationCalculator engine computing remaining principal, payoff progress, and monthly EMI totals',
    'Visual CreditCard deck, monthly payment calendar, and due-date reminder schedules via WorkManager',
    'TeachParser screen to customize local bank alert regex rules without waiting for app updates',
    'Password-protected encrypted local backups, restore flow, and one-tap CSV exports',
  ],
  techStack: [
    'Kotlin & Jetpack Compose M3',
    'Room + SQLCipher (AES-256)',
    'Android Keystore Passphrase Provider',
    'DataStore Preferences',
    'AndroidX Biometric & Fragment KTX',
    'WorkManager & Kotlinx Serialization',
  ],
  repoUrl: 'https://github.com/aselahemantha/Installment-Cal',
} as const;

export const EXOTICS_LANKA_DETAILS = {
  title: 'Exotics.lk — Luxury Vehicle Marketplace Platform',
  subtitle:
    'A specialized automotive marketplace built for Sri Lanka’s luxury segment (Mercedes-Benz, BMW, Porsche, and exotic imports) backed by a clean microservice contract.',
  capabilities: [
    'Curated luxury vehicle browsing with high-impact editorial cards, make/model filters, and transparent pricing',
    'Dedicated buyer, private seller, and verified dealer workflows designed for high-value vehicle listings',
    'Containerized Vite + React build with Docker and automated Google Cloud Build (GCP) deployment manifests',
  ],
  microservices: [
    {
      service: 'Auth Service',
      endpoints: 'POST /api/auth/register, /login, /refresh, /logout, GET /api/auth/me',
      responsibility: 'JWT access token issuance, refresh rotation, and password reset flows.',
    },
    {
      service: 'User & Profile Service',
      endpoints: 'Profile hydration, verification status, avatar uploads & dealer metadata',
      responsibility: 'Manages buyer, seller, and verified dealer identities linked to Auth UUIDs.',
    },
    {
      service: 'Listings & Media Frontend',
      endpoints: 'React + TypeScript + shadcn/ui + Tailwind CSS',
      responsibility: 'Responsive vehicle showcase, spec comparisons, and direct inquiry routing.',
    },
  ],
  techStack: [
    'React + TypeScript',
    'Vite',
    'Tailwind CSS',
    'shadcn/ui',
    'Docker',
    'Google Cloud Build (cloudbuild.yaml)',
  ],
} as const;
