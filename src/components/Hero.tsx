import { ArrowRight, CloudUpload, MonitorSmartphone, ShieldCheck } from 'lucide-react';
import HeroStage3D from './ui/HeroStage3D';
import { BRAND } from '../config/site';

const capabilities = [
  { icon: MonitorSmartphone, label: 'Web dashboard & Android crew app' },
  { icon: CloudUpload, label: 'Offline-resilient field uploads' },
  { icon: ShieldCheck, label: 'Role-based access control' },
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-brand-800">
      {/* Vibrant golden-hour 5G tower photographic backdrop in full color */}
      <img
        src={BRAND.backgrounds.heroTower}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full scale-[1.02] object-cover object-right select-none"
        fetchPriority="high"
      />
      {/* Directional emerald-teal clarity scrim — keeps text razor-sharp while letting sunlight & tower glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-brand-900/82 via-brand-800/52 to-brand-700/18"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-brand-900/75 via-transparent to-brand-900/25"
        aria-hidden="true"
      />
      {/* Subtle radiant emerald highlight bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 -z-10 h-96 w-96 rounded-full bg-brand-500/25 blur-3xl"
      />

      <div className="container-page grid items-center gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:pb-24 lg:pt-24">
        <div className="max-w-xl animate-fade-in">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
            <span className="h-0.5 w-6 rounded-full bg-gradient-to-r from-brand-400 to-gold-400" aria-hidden="true" />
            Telecom Field Operations &amp; Close-Out Platform
          </p>

          <h1
            id="hero-heading"
            className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-white text-balance drop-shadow-xs sm:text-5xl lg:text-[3.35rem]"
          >
            Stop building close-out packages by hand.{' '}
            <span className="text-gradient-gold">Connect every crew to the office.</span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-white/90 sm:text-lg">
            Abarca connects office managers and on-site crews in real time—from NTP and site surveys through installation,
            structured photo capture, one-click client-ready Close-Out PDFs, and invoicing.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#demo"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-[0_14px_34px_-8px_rgba(245,196,81,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              Book a Live Demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href="#features"
              className="glass-dark inline-flex items-center justify-center rounded-xl px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-300/60"
            >
              Explore the Platform
            </a>
          </div>

          <ul className="glass-dark mt-10 grid gap-3 rounded-2xl p-4 text-sm text-white sm:grid-cols-3 sm:gap-4">
            {capabilities.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-400/20 text-gold-300 ring-1 ring-gold-300/30">
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-xs leading-snug text-brand-50">{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive 3D multi-plane product showcase */}
        <HeroStage3D />
      </div>
    </section>
  );
}
