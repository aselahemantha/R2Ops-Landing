export interface ScreenshotItem {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface FeatureCard {
  title: string;
  description: string;
}

export interface AppItem {
  slug: string;
  name: string;
  tagline: string;
  platformLabel: string;
  badge: string;
  description: string;
  highlights: string[];
  features: FeatureCard[];
  detailUrl: string;
  liveUrl?: string;
  icon?: string;
  featureGraphic?: string;
  privacyUrl?: string;
  privacySummary?: string;
  screenshotOrientation: 'landscape' | 'portrait';
  screenshots: ScreenshotItem[];
  mobileScreenshots?: ScreenshotItem[];
}

export const APPS: AppItem[] = [
  {
    slug: 'autoledger',
    name: 'AutoLedger',
    tagline: 'Simple, Fast Workshop & Auto Service Management',
    platformLabel: 'Web & Android',
    badge: 'Workshop Management',
    description:
      'Run your auto repair shop without spreadsheets or paper job books. Track every vehicle from check-in to pickup, manage spare parts stock, print clear invoices, and keep customers updated on WhatsApp.',
    highlights: [
      'Visual job board from check-in to vehicle delivery',
      'Spare parts inventory with low-stock alerts and barcode scan',
      'Invoices, cash drawer shift tracking, and WhatsApp repair updates',
    ],
    features: [
      {
        title: 'Job Board & Repair Tracking',
        description:
          'See every vehicle currently in the workshop across Pending, In Progress, Completed, and Delivered stages in one clear view.',
      },
      {
        title: 'Spare Parts & Stock Alerts',
        description:
          'Keep track of oils, filters, and parts on hand with instant low-stock warnings, barcode lookup, and quick restocking.',
      },
      {
        title: 'Service Menu & Pricing',
        description:
          'Organize labor packages like full servicing, wheel alignment, and AC work with vehicle-specific rates and time estimates.',
      },
      {
        title: 'Billing & Cash Drawer',
        description:
          'Create itemized bills with discounts, accept split cash or card payments, and reconcile opening and closing shift totals.',
      },
      {
        title: 'Live WhatsApp Updates',
        description:
          'Send customers a one-tap WhatsApp link so they can check live repair progress without calling the front desk.',
      },
      {
        title: 'Counter & Mobile Companion',
        description:
          'Use the web console at your reception counter and the Android companion app for mechanics on the floor or owners on the move.',
      },
    ],
    detailUrl: '/apps/autoledger',
    liveUrl: 'https://garage-pos-fe.vercel.app/',
    icon: '/screenshots/garage-pos/icon.svg',
    privacyUrl: '/privacy/autoledger',
    privacySummary:
      'Workshop customer, vehicle, and billing records stay private to your authorized staff accounts and are never shared with ad networks.',
    screenshotOrientation: 'landscape',
    screenshots: [
      {
        src: '/screenshots/garage-pos/screen-1.png',
        alt: 'AutoLedger Inventory & Stock Ledger showing parts, low-stock alerts, and LKR pricing',
        title: 'Inventory & Stock Ledger',
        caption: 'Track spare parts on hand, spot low-stock items early, and restock in seconds.',
      },
      {
        src: '/screenshots/garage-pos/screen-2.png',
        alt: 'AutoLedger Workshop Service Catalog showing service categories, durations, and LKR rates',
        title: 'Workshop Service Catalog',
        caption: 'Standardize labor packages with clear durations, vehicle pricing, and LKR rates.',
      },
      {
        title: 'Live Workshop Job Board',
        src: '/screenshots/garage-pos/screen-3.png',
        alt: 'AutoLedger Live Workshop Job Board displaying Pending, In Progress, Completed, and Delivered columns',
        caption: 'Follow every vehicle from check-in to delivery and search by plate, phone, or job number.',
      },
      {
        src: '/screenshots/garage-pos/screen-4.png',
        alt: 'AutoLedger Cash Drawer & Sessions screen showing opening float input and shift checklist',
        title: 'Cash Drawer & Shift Control',
        caption: 'Open shifts with a verified till float and balance cash collections accurately at close.',
      },
    ],
    mobileScreenshots: [
      {
        src: '/screenshots/garage-pos-mobile/screen-1.png',
        alt: 'AutoLedger mobile Today dashboard showing daily takings, vehicle status counts, and low-stock alerts',
        title: 'Daily Takings Dashboard',
        caption: 'Check daily takings, active vehicles, unpaid balances, and parts alerts right from your phone.',
      },
      {
        src: '/screenshots/garage-pos-mobile/screen-2.png',
        alt: 'AutoLedger mobile Today’s jobs screen showing Pending, In progress, Completed, and Delivered tabs',
        title: 'Workshop Jobs Board',
        caption: 'Track Pending, In progress, Completed, and Delivered vehicle jobs and create new jobs on the floor.',
      },
      {
        src: '/screenshots/garage-pos-mobile/screen-3.png',
        alt: 'AutoLedger mobile Reports screen showing total collected, total invoiced, receivables, and labor vs parts breakdown',
        title: 'Financial Reports & Ledger',
        caption: 'Monitor collections, invoiced totals, receivables, and labor vs parts across Today, Week, and 30-day views.',
      },
      {
        src: '/screenshots/garage-pos-mobile/screen-4.png',
        alt: 'AutoLedger mobile Stock screen showing auto spare parts, SKU codes, sell prices, and low-stock badges',
        title: 'Parts & Stock Inventory',
        caption: 'Search spare parts, filter low-stock items, and receive inventory directly from your mobile device.',
      },
    ],
  },
  {
    slug: 'lumi',
    name: 'Lumi',
    tagline: 'A Calm, Private Cycle & Fertility Companion',
    platformLabel: 'Android App',
    badge: 'Private & On-Device',
    description:
      'Understand your body’s rhythm without giving up your privacy. Lumi keeps your cycle dates, symptoms, moods, and fertility logs safely on your phone—never uploaded to external clouds or sold to advertisers.',
    highlights: [
      'Home view adapts naturally to your current cycle phase',
      'Log flow, moods, symptoms, temperature, and ovulation tests in seconds',
      'Protected on your phone with optional fingerprint or face lock',
    ],
    features: [
      {
        title: 'Phase-Aware Home Views',
        description:
          'The home screen shifts gently with your cycle—highlighting your cycle ring, fertile window shortcuts, or symptom tracking when you need them.',
      },
      {
        title: 'Simple Daily Logging',
        description:
          'Record flow intensity, energy levels, moods, physical symptoms, and custom notes in just a couple of taps.',
      },
      {
        title: 'Fertility & Ovulation Insights',
        description:
          'Track basal body temperature and ovulation test results to see clearer fertile window predictions over time.',
      },
      {
        title: 'Color-Coded Calendar & Trends',
        description:
          'Review upcoming periods, past cycle history, and 30-day symptom patterns in an easy-to-read monthly calendar.',
      },
      {
        title: 'Private by Design',
        description:
          'Your personal health logs stay strictly on your device—never shared with third-party ad networks.',
      },
      {
        title: 'Biometric Lock & Reminders',
        description:
          'Lock the app behind fingerprint or face unlock and set gentle reminders for upcoming periods or daily check-ins.',
      },
    ],
    detailUrl: '/apps/lumi',
    icon: '/screenshots/lumi/icon.jpg',
    featureGraphic: '/screenshots/lumi/feature-graphic.png',
    privacyUrl: '/privacy/lumi',
    privacySummary:
      'Your cycle, mood, and fertility entries never leave your phone and are never used for advertising.',
    screenshotOrientation: 'portrait',
    screenshots: [
      {
        src: '/screenshots/lumi/screen-1.png',
        alt: 'Lumi Today screen showing cycle day 27, Late Luteal Phase, and quick daily symptom logging',
        title: 'Today & Daily Symptom Log',
        caption: 'See your current cycle day, phase summary, and quick flow or symptom logging in one tap.',
      },
      {
        src: '/screenshots/lumi/screen-2.png',
        alt: 'Lumi interactive calendar displaying period, fertile window, and ovulation markers',
        title: 'Interactive Cycle Calendar',
        caption: 'View color-coded period, fertile window, and ovulation dates with upcoming cycle countdowns.',
      },
      {
        src: '/screenshots/lumi/screen-3.png',
        alt: 'Lumi Insights screen showing hormone phase overview, daily tips, and recent cycle lengths',
        title: 'Cycle Insights & Trends',
        caption: 'Review hormone phase context, daily self-care insights, and your recent cycle length history.',
      },
      {
        src: '/screenshots/lumi/screen-4.png',
        alt: 'Lumi Profile screen showing cycle settings, reminders, biometric lock, and privacy export',
        title: 'Health Profile & Privacy',
        caption: 'Manage cycle targets, reminders, biometric app lock, and private data export controls.',
      },
    ],
  },
  {
    slug: 'tranche',
    name: 'Tranche',
    tagline: 'Know Exactly What Your Cards Cost Each Month',
    platformLabel: 'Android App',
    badge: 'Under Development · Offline',
    description:
      'Keep every credit card installment plan, monthly EMI, and payoff date organized in one warm, clutter-free board. Tranche works completely offline with zero internet access so your financial details stay strictly yours.',
    highlights: [
      'See total monthly card commitments, upcoming dues, and remaining payoffs at a glance',
      'Optional bank alert detection plus on-device Teach Parser rules without SMS inbox access',
      '100% offline with AES-256 encrypted storage, encrypted .trbak backups, and screen privacy',
    ],
    features: [
      {
        title: 'All Cards & Plans on One Board',
        description:
          'View monthly commitments, dues in the next 7 days, ending-soon plans, and visual payoff timelines across 8 supported currencies.',
      },
      {
        title: 'Smart Alert Helper & Teach Parser',
        description:
          'Detect bank notifications locally or teach Tranche custom bank patterns right on your phone—without ever granting full SMS inbox access.',
      },
      {
        title: 'Weekly Calendar & Quiet Reminders',
        description:
          'Inspect scheduled deductions across a weekly window and monthly calendar, with local alerts that respect your overnight quiet hours.',
      },
      {
        title: '100% Offline & Encrypted Vault',
        description:
          'Built with zero internet permission, keeping your masked card profiles, plans, and schedules inside an AES-256 encrypted local database.',
      },
      {
        title: 'Biometric Lock & Screen Privacy',
        description:
          'Protect balances with fingerprint or device PIN unlock and automatic hiding in Android’s recent apps switcher.',
      },
      {
        title: 'Encrypted Backups & CSV Export',
        description:
          'Export installment schedules to CSV or save password-protected .trbak backups so switching phones stays private and effortless.',
      },
    ],
    detailUrl: '/apps/tranche',
    icon: '/screenshots/installment-pulse/icon.svg',
    privacyUrl: '/privacy/tranche',
    privacySummary:
      'Tranche has zero internet access, zero ads, and keeps all card and installment records encrypted on your phone.',
    screenshotOrientation: 'portrait',
    screenshots: [
      {
        src: '/screenshots/installment-pulse/screen-1.png',
        alt: 'Tranche Board dashboard showing monthly commitment cards, 7-day dues, ending plans, and card setup',
        title: 'Overview Board & Metrics',
        caption: 'Track monthly commitments, upcoming 7-day dues, and ending-soon plans in one tactile dashboard.',
      },
      {
        src: '/screenshots/installment-pulse/screen-2.png',
        alt: 'Tranche Plans screen with merchant search, active and completed filters, and CSV export button',
        title: 'Installment Plans Tracker',
        caption: 'Filter active or completed plans by card or category, sort by due date, and export to CSV.',
      },
      {
        src: '/screenshots/installment-pulse/screen-3.png',
        alt: 'Tranche Payment Schedule Calendar showing monthly commitment total and weekly deduction window',
        title: 'Payment Schedule Calendar',
        caption: 'See total monthly commitments and tap any day in the weekly deduction window to inspect charges.',
      },
      {
        src: '/screenshots/installment-pulse/screen-4.png',
        alt: 'Tranche Settings screen showing reminder lead time, quiet hours, biometric lock, screen privacy, and Bank Notification Listener',
        title: 'Privacy & Control Settings',
        caption: 'Manage quiet hours, biometric or PIN app lock, screen switcher privacy, and on-device detection.',
      },
    ],
  },
  {
    slug: 'exotics-lanka',
    name: 'Exotics.lk',
    tagline: 'Sri Lanka’s Curated Luxury & Exotic Car Marketplace',
    platformLabel: 'Web Platform',
    badge: 'Luxury Car Marketplace',
    description:
      'Browse verified luxury and performance vehicles across Sri Lanka—complete with rich photo galleries, transparent LKR pricing, an interactive import duty calculator, and direct seller connections.',
    highlights: [
      'Curated marketplace for luxury, sports, and collector vehicles',
      'Detailed vehicle pages with galleries, specs, and WhatsApp contact',
      'Built-in Sri Lanka import duty and landed-cost calculator',
    ],
    features: [
      {
        title: 'Curated Luxury Collection',
        description:
          'Search and filter verified listings by brand, model, year, fuel type, and city across Sri Lanka.',
      },
      {
        title: 'Rich Galleries & 360° Views',
        description:
          'Explore multi-photo vehicle showcases, video previews, 360° views, mileage, and clear LKR pricing.',
      },
      {
        title: 'Import Duty Calculator',
        description:
          'Estimate total landed vehicle cost in Sri Lanka by adjusting CIF value, fuel type, engine capacity, and vehicle age.',
      },
      {
        title: 'Direct Seller & WhatsApp Contact',
        description:
          'Connect directly with verified dealers or private sellers via phone or instant WhatsApp inquiry.',
      },
    ],
    detailUrl: '/apps/exotics-lanka',
    liveUrl: 'https://exotics-lanka-kohl.vercel.app/',
    screenshotOrientation: 'landscape',
    screenshots: [
      {
        src: '/screenshots/exotics-lanka/screen-1.png',
        alt: 'Exotics.lk homepage hero with search bar and View Collection CTA',
        title: 'Homepage Hero & Search',
        caption: 'Search luxury vehicles instantly or jump straight to the curated collection.',
      },
      {
        src: '/screenshots/exotics-lanka/screen-2.png',
        alt: 'Exotics.lk Curated Collection inventory grid showing Porsche 911, Toyota Aqua, and Mercedes-Benz S500',
        title: 'Curated Vehicle Collection',
        caption: 'Filter verified listings with clear LKR pricing, mileage, fuel type, and location.',
      },
      {
        src: '/screenshots/exotics-lanka/screen-3.png',
        alt: 'Exotics.lk Porsche 911 Carrera S listing detail page with 360 View and Contact Seller actions',
        title: 'Vehicle Detail & 360° Gallery',
        caption: 'Inspect full specifications, photo galleries, and reach the seller on WhatsApp.',
      },
      {
        src: '/screenshots/exotics-lanka/screen-4.png',
        alt: 'Exotics.lk Sri Lanka Import Duty Calculator with Tax Composition chart',
        title: 'Sri Lanka Import Duty Calculator',
        caption: 'Estimate total landed cost and tax composition before importing a vehicle.',
      },
    ],
  },
];
