/**
 * ============================================================================
 *  SITE CONFIGURATION — every business-specific placeholder lives here.
 *  Replace each value wrapped in [BRACKETS] before going live.
 *  (Static SEO placeholders also live in /index.html and /public/robots.txt.)
 * ============================================================================
 */

export const SITE = {
  /** Public product name. [Change if using another public product name] */
  productName: 'Abarca',
  companyName: 'Abound Group LLC',
  tagline: 'Manage projects, teams, and field operations across every site from a single dashboard.',

  /** Production domain, e.g. https://www.example.com */
  siteUrl: '[SITE_URL]',
  /** Web app sign-in URL, e.g. https://app.example.com/login */
  appLoginUrl: '[APP_LOGIN_URL]',
  /** Optional Android app download link (Google Play / MDM / APK) */
  androidAppUrl: '[ANDROID_APP_URL]',

  contactEmail: '[CONTACT_EMAIL]',
  phoneNumber: '[PHONE_NUMBER]',
  companyLocation: '[COMPANY_LOCATION]',

  /** External legal URLs. While these are placeholders the built-in #/privacy and #/terms pages are used. */
  privacyPolicyUrl: '[PRIVACY_POLICY_URL]',
  termsUrl: '[TERMS_URL]',

  /**
   * Demo form endpoint (Formspree, Resend proxy, or your own API).
   * Receives a JSON POST. While this is a placeholder, submissions are simulated locally.
   * Example (Formspree): https://formspree.io/f/xxxxxxx
   */
  demoFormEndpoint: '[DEMO_FORM_ENDPOINT]',
} as const;

export const BRAND = {
  logoColorSrc: '/brand/abarca.png',
  logoWhiteSrc: '/brand/abarcawhite.png',
  aboundGroupLogoSrc: '/brand/abound-group-logo.png',
  appIconSrc: '/brand/app-icon.png',
  backgrounds: {
    heroTower: '/brand/bg-hero-tower.jpg',
    infraTower: '/brand/bg-infra-tower.jpg',
  },
  screenshots: {
    closeoutBuilder: '/brand/screenshots/closeout-builder.png',
    pdfExportPreview: '/brand/screenshots/pdf-export-preview.png',
    deploymentCalendar: '/brand/screenshots/deployment-pipeline-calendar.png',
    invoicingDashboard: '/brand/screenshots/invoicing-dashboard.png',
    mobileHomePredeparture: '/brand/screenshots/mobile-home-predeparture.png',
    mobileUploadQueue: '/brand/screenshots/mobile-upload-queue.png',
  },
  copPhotos: {
    foundationPad: '/brand/cop/foundation-pad.jpg',
    anchorBolts: '/brand/cop/anchor-bolts.jpg',
    compoundRack: '/brand/cop/compound-rack.jpg',
    antennaSector: '/brand/cop/antenna-sector.jpg',
    rruJumpers: '/brand/cop/rru-jumpers.jpg',
    mastClamps: '/brand/cop/mast-clamps.jpg',
    towerOverview: '/brand/cop/tower-overview.jpg',
    microwaveArray: '/brand/cop/microwave-array.jpg',
  },
  videos: {
    fullMp4: '/brand/video/abarca-product-demo.mp4',
    fullWebm: '/brand/video/abarca-product-demo.webm',
    poster: '/brand/video/abarca-demo-poster.jpg',
    clips: {
      pipelineCalendar: '/brand/video/clip-pipeline-calendar.mp4',
      closeoutBuilder: '/brand/video/clip-closeout-builder.mp4',
      mobileApp: '/brand/video/clip-mobile-app.mp4',
      copPdfEngine: '/brand/video/clip-cop-pdf-engine.mp4',
      invoicing: '/brand/video/clip-invoicing.mp4',
    },
  },
} as const;

export const FLAGS = {
  /** [OPTIONAL: Add verified client quote] — keep false until you have a real, approved quote. */
  showTestimonial: false,
} as const;

export const TESTIMONIAL = {
  quote: '[OPTIONAL: Add verified client quote]',
  name: '[CLIENT_NAME]',
  title: '[CLIENT_TITLE]',
  company: '[CLIENT_COMPANY]',
} as const;

/** True when a value is still an unreplaced [PLACEHOLDER]. */
export const isPlaceholder = (value: string): boolean => /^\[.*\]$/.test(value.trim());

/** Returns a safe href: the real URL if configured, otherwise the fallback. */
export const resolveHref = (value: string, fallback = '#'): string =>
  isPlaceholder(value) ? fallback : value;

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Close-Out PDF', href: '#closeout-pdf' },
  { label: 'Mobile App', href: '#mobile-app' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'For Teams', href: '#teams' },
  { label: 'FAQ', href: '#faq' },
] as const;
