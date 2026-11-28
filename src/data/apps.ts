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
  privacyUrl?: string;
  privacySummary?: string;
  screenshotOrientation: 'landscape' | 'portrait';
  screenshots: ScreenshotItem[];
}

export const APPS: AppItem[] = [
  {
    slug: 'garage-pos',
    name: 'Garage POS',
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
    detailUrl: '/apps/garage-pos',
    liveUrl: 'https://garage-pos-fe.vercel.app/',
    privacyUrl: '/privacy/garage-pos',
    privacySummary:
      'Workshop customer, vehicle, and billing records stay private to your authorized staff accounts and are never shared with ad networks.',
    screenshotOrientation: 'landscape',
    screenshots: [
      {
        src: '/screenshots/garage-pos/screen-1.png',
        alt: 'Garage POS Inventory & Stock Ledger showing parts, low-stock alerts, and LKR pricing',
        title: 'Inventory & Stock Ledger',
        caption: 'Track spare parts on hand, spot low-stock items early, and restock in seconds.',
      },
      {
        src: '/screenshots/garage-pos/screen-2.png',
        alt: 'Garage POS Workshop Service Catalog showing service categories, durations, and LKR rates',
        title: 'Workshop Service Catalog',
        caption: 'Standardize labor packages with clear durations, vehicle pricing, and LKR rates.',
      },
      {
        title: 'Live Workshop Job Board',
        src: '/screenshots/garage-pos/screen-3.png',
        alt: 'Garage POS Live Workshop Job Board displaying Pending, In Progress, Completed, and Delivered columns',
        caption: 'Follow every vehicle from check-in to delivery and search by plate, phone, or job number.',
      },
      {
        src: '/screenshots/garage-pos/screen-4.png',
        alt: 'Garage POS Cash Drawer & Sessions screen showing opening float input and shift checklist',
        title: 'Cash Drawer & Shift Control',
        caption: 'Open shifts with a verified till float and balance cash collections accurately at close.',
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
    privacyUrl: '/privacy/lumi',
    privacySummary:
      'Your cycle, mood, and fertility entries never leave your phone and are never used for advertising.',
    screenshotOrientation: 'portrait',
    screenshots: [
      {
        src: '/screenshots/lumi/screen-1.svg',
        alt: 'Lumi Cycle Ring Home Screen preview',
        title: 'Cycle Ring Home View',
        caption: 'See your current cycle day, phase, and upcoming period countdown at a glance.',
      },
      {
        src: '/screenshots/lumi/screen-2.svg',
        alt: 'Lumi Fertility and Ovulation Dashboard preview',
        title: 'Fertility & Ovulation View',
        caption: 'Quick access to fertile window predictions, temperature, and ovulation logs.',
      },
      {
        src: '/screenshots/lumi/screen-3.svg',
        alt: 'Lumi daily health logging sheet preview',
        title: 'Daily Flow & Symptom Log',
        caption: 'Log flow intensity, moods, and physical symptoms quickly each day.',
      },
      {
        src: '/screenshots/lumi/screen-4.svg',
        alt: 'Lumi interactive calendar and 30-day symptom trends preview',
        title: 'Calendar & Monthly Trends',
        caption: 'Spot recurring patterns across months with all records kept privately on your phone.',
      },
    ],
  },
  {
    slug: 'installment-pulse',
    name: 'InstallmentPulse',
    tagline: 'Know Exactly What Your Cards Cost Each Month',
    platformLabel: 'Android App',
    badge: '100% Offline & Locked',
    description:
      'Keep every credit card installment plan, monthly EMI, and payoff date organized in one place. InstallmentPulse works completely offline with zero internet access so your financial details stay strictly yours.',
    highlights: [
      'See total monthly card commitments and remaining payoffs at a glance',
      'Optional bank alert detection without reading your private SMS inbox',
      'Works 100% offline with encrypted storage and screen privacy',
    ],
    features: [
      {
        title: 'All Cards & Plans in One Place',
        description:
          'View every active credit card installment, total monthly deduction, and how many months remain on each purchase.',
      },
      {
        title: 'Smart Alert Helper (Your Choice)',
        description:
          'Let the app detect bank card alert notifications automatically—or share single alert messages manually—without ever granting full SMS inbox access.',
      },
      {
        title: 'Clear Payoff Schedules & Reminders',
        description:
          'Check upcoming due dates on a monthly calendar and get timely local reminders before each card statement or deduction.',
      },
      {
        title: '100% Offline & Encrypted',
        description:
          'Built with no internet permission at all, keeping every card number and installment amount encrypted locally on your device.',
      },
      {
        title: 'Screen Privacy & Biometric Lock',
        description:
          'Protect sensitive balances with fingerprint/face unlock and automatic hiding in your phone’s recent apps switcher.',
      },
      {
        title: 'Backups & CSV Export',
        description:
          'Export your installment schedule to a spreadsheet or create password-protected backup files whenever you switch phones.',
      },
    ],
    detailUrl: '/apps/installment-pulse',
    privacyUrl: '/privacy/installment-pulse',
    privacySummary:
      'InstallmentPulse has zero internet access, zero ads, and keeps all card and installment records encrypted on your phone.',
    screenshotOrientation: 'portrait',
    screenshots: [
      {
        src: '/screenshots/installment-pulse/screen-1.svg',
        alt: 'InstallmentPulse monthly card overview preview',
        title: 'Monthly Pulse & Cards',
        caption: 'See your total monthly installment commitment across every credit card.',
      },
      {
        src: '/screenshots/installment-pulse/screen-2.svg',
        alt: 'InstallmentPulse payoff schedule detail preview',
        title: 'Payoff Progress & Schedule',
        caption: 'Track paid vs. remaining installments and exact monthly deductions.',
      },
      {
        src: '/screenshots/installment-pulse/screen-3.svg',
        alt: 'InstallmentPulse alert review queue preview',
        title: 'Bank Alert Review Queue',
        caption: 'Review detected card alerts locally before adding them—no SMS inbox access needed.',
      },
      {
        src: '/screenshots/installment-pulse/screen-4.svg',
        alt: 'InstallmentPulse security and backup settings preview',
        title: 'Offline Vault & Backups',
        caption: 'Biometric lock, screen privacy, encrypted backups, and one-tap CSV export.',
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
