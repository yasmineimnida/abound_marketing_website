# Abarca — Marketing Website

Standalone marketing site for **Abarca** (by **Abound Group LLC**) — a telecom installation tracking, field operations, and automated Close-Out Package (COP) platform.

This project is fully decoupled from the Abarca application backend. It is a static single-page site.

**Stack:** React 19 · Vite · TypeScript · Tailwind CSS v4 · lucide-react · Poppins (Google Fonts)

---

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check (`tsc --noEmit`) and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint (TypeScript + React Hooks rules) |
| `npm run typecheck` | TypeScript only |

## Deploy

The output in `dist/` is static and can be hosted anywhere.

- **Vercel:** import the repo → framework preset *Vite* → build `npm run build`, output `dist`.
- **Netlify:** build `npm run build`, publish `dist`.
- **AWS S3 + CloudFront / any static host:** upload the contents of `dist/`.

Routing uses hash URLs (`#/privacy`, `#/terms`, `#features`…), so no server rewrites are required.

---

## Placeholders to replace before going live

Almost everything lives in **`src/config/site.ts`**:

| Placeholder | Where | Purpose |
| --- | --- | --- |
| `productName: 'Abarca'` | `src/config/site.ts` | Public product name `[Change if using another public product name]` |
| `[SITE_URL]` | `src/config/site.ts`, `index.html` (canonical, OG, Twitter, JSON-LD), `public/robots.txt` | Production domain |
| `[APP_LOGIN_URL]` | `src/config/site.ts` | “Sign In” / “App Sign-In” links |
| `[ANDROID_APP_URL]` | `src/config/site.ts` | Optional Android app download link |
| `[CONTACT_EMAIL]` | `src/config/site.ts` | Contact email (demo section, footer, FAQ, legal) |
| `[PHONE_NUMBER]` | `src/config/site.ts` | Phone (demo section, footer) |
| `[COMPANY_LOCATION]` | `src/config/site.ts` | Office location (demo section, footer) |
| `[PRIVACY_POLICY_URL]` | `src/config/site.ts` | External privacy policy. While unset, the built-in `#/privacy` placeholder page is used |
| `[TERMS_URL]` | `src/config/site.ts` | External terms. While unset, the built-in `#/terms` placeholder page is used |
| `[PRIVACY_POLICY_CONTENT]`, `[TERMS_CONTENT]` | `src/components/LegalPage.tsx` | Placeholder legal copy (only if you host legal pages on this site) |
| `[DEMO_FORM_ENDPOINT]` | `src/config/site.ts` | Demo form POST endpoint (see below). While unset, submissions are simulated and logged to the console |
| `[OG_IMAGE]` → `/brand/og-image.png` | `public/brand/` + `index.html` | 1200×630 social share image |
| `[OPTIONAL: Add verified client quote]` | `TESTIMONIAL` + `FLAGS.showTestimonial` in `src/config/site.ts` | Hidden by default. Enable **only** with a real, approved quote |

> Official Abarca/Abound logos (`abarca.png`, `abarcawhite.png`, `abound-group-logo.png`, `app-icon.png`) and live sanitized product screenshots in `public/brand/screenshots/` are wired directly into the site. No customer counts, ratings, testimonials, or carrier endorsements are included.

Find any remaining placeholders with:

```bash
# macOS / Linux
grep -rn "\[[A-Z_]*\]" src index.html public
# Windows PowerShell
Get-ChildItem -Recurse src,public,index.html | Select-String -Pattern "\[[A-Z_]+\]"
```

## Wiring the demo form

`src/components/DemoSection.tsx` sends a JSON `POST` to `SITE.demoFormEndpoint` with:

```json
{ "fullName": "", "email": "", "company": "", "role": "", "volume": "", "notes": "", "source": "abarca-marketing-site", "submittedAt": "ISO-8601" }
```

- **Formspree:** set the endpoint to `https://formspree.io/f/<your-id>` — works as-is (JSON + `Accept: application/json`).
- **Resend / custom API:** point the endpoint at your own serverless function (e.g. `/api/demo`) that validates the payload and sends the email. Never put API keys in this frontend.

Client-side validation, a honeypot spam field, accessible error messages, and a confirmation state are already built in.

## Brand assets

See [`public/brand/README.md`](public/brand/README.md) for where to drop `abarca.png`, `abarcawhite.png`, `og-image.png`, and optional real screenshots.

## Project structure

```
src/
  App.tsx                     # Page composition + hash routes (#/privacy, #/terms)
  config/site.ts              # ALL business placeholders & feature flags
  index.css                   # Tailwind v4 theme (brand colors, Poppins, dot-grid utilities)
  components/
    Navbar.tsx                # Sticky header + accessible mobile drawer
    Hero.tsx                  # Hero with coded web + Android mockups
    BeforeAfter.tsx           # “Why Teams Switch to Abarca”
    FeatureShowcase.tsx       # 4-tab interactive platform explorer (ARIA tabs)
    InteractivePdfPreview.tsx # Close-Out PDF engine widget (grids, day scope, fit/fill)
    HowItWorks.tsx            # 3-step field-to-client flow
    RoleBenefits.tsx          # Built for every role
    SecurityStrip.tsx         # Security & cloud reliability
    FaqSection.tsx            # Accessible accordion
    DemoSection.tsx           # Demo request form
    Footer.tsx
    LegalPage.tsx             # Privacy / Terms placeholder pages
    TestimonialSlot.tsx       # Hidden optional testimonial slot
    mockups/                  # Hero mockups (BuilderMockup, PhoneMockup)
    previews/                 # Interactive tab previews
    ui/                       # Logo, SectionHeading, PhotoTile
```

## Brand tokens

| Token | Value |
| --- | --- |
| Primary green | `#00622f` (`brand-600`) |
| Hover green | `#004d24` (`brand-700`) |
| Deep green | `#003d1e` (`brand-800`), `#002e16` (`brand-900`) |
| Gold accent | `#f5c451` (`gold-400`) |
| Sage / soft backgrounds | `#f8f9f3` (`sage`), `#eef6f1` (`brand-50`), `#f8fafc` (`slate-50`) |
| Borders | `#e2e8f0` (`slate-200`) |
| Text | `#0f172a` headings, `#475569` body, `#64748b` muted |
