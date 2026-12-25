import { ArrowRight, CloudUpload, MonitorSmartphone, ShieldCheck } from 'lucide-react';
import BuilderMockup from './mockups/BuilderMockup';
import PhoneMockup from './mockups/PhoneMockup';
import { BRAND } from '../config/site';

const capabilities = [
  { icon: MonitorSmartphone, label: 'Web dashboard & Android crew app' },
  { icon: CloudUpload, label: 'Offline-resilient field uploads' },
  { icon: ShieldCheck, label: 'Role-based access control' },
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-brand-900">
      {/* Real telecom tower photographic backdrop */}
      <img
        src={BRAND.backgrounds.heroTower}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-right select-none"
        fetchPriority="high"
      />
      {/* Deep forest-green editorial scrim for WCAG AA+ readability */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-brand-900/95 via-brand-900/82 to-brand-800/60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-brand-900/80 via-transparent to-brand-900/45"
        aria-hidden="true"
      />

      <div className="container-page grid items-center gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:pb-24 lg:pt-24">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
            <span className="h-px w-6 bg-gold-400" aria-hidden="true" />
            Telecom Field Operations &amp; Close-Out Platform
          </p>

          <h1
            id="hero-heading"
            className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.25rem]"
          >
            Stop building close-out packages by hand.{' '}
            <span className="text-gold-400">Connect every crew to the office.</span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-brand-50/95 sm:text-lg">
            Abarca connects office managers and on-site crews in real time—from NTP and site surveys through installation,
            structured photo capture, one-click client-ready Close-Out PDFs, and invoicing.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#demo"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-gold-400 px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-lg shadow-brand-900/30 transition-colors hover:bg-gold-300"
            >
              Book a Live Demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-lg bg-white/10 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-xs transition-colors hover:bg-white/15"
            >
              Explore the Platform
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm text-brand-100">
            {capabilities.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-gold-400" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Clean desktop + Android screenshot composition */}
        <div className="relative mx-auto w-full max-w-2xl pb-12 sm:pb-16 lg:pb-8">
          <BuilderMockup />
          <div className="absolute -bottom-2 right-0 w-[32%] max-w-[180px] min-w-[120px] sm:-bottom-6 sm:right-2 lg:-bottom-10 lg:-right-3">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
