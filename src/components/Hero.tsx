import { ArrowRight, CloudUpload, MonitorSmartphone, ShieldCheck } from 'lucide-react';
import BuilderMockup from './mockups/BuilderMockup';
import PhoneMockup from './mockups/PhoneMockup';

const proofPoints = [
  { icon: MonitorSmartphone, label: 'Web dashboard + Android crew app' },
  { icon: CloudUpload, label: 'Offline-resilient uploads' },
  { icon: ShieldCheck, label: 'Role-based access control' },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800"
    >
      {/* Backdrop texture */}
      <div className="dot-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]" aria-hidden="true" />
      <div className="absolute -right-40 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-brand-500/20 blur-3xl" aria-hidden="true" />
      <div className="absolute -bottom-48 -left-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-brand-900/60 blur-3xl" aria-hidden="true" />

      <div className="container-page grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1fr_1.08fr] lg:gap-10 lg:pb-28 lg:pt-24">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-gold-300 ring-1 ring-white/15">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" />
            Telecom Field Operations &amp; Close-Out Platform
          </p>

          <h1 id="hero-heading" className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-white text-balance sm:text-5xl lg:text-[3.4rem]">
            Stop building close-out packages by hand.{' '}
            <span className="text-gold-400">Connect every crew to the office.</span>
          </h1>

          <p className="mt-6 text-base leading-relaxed text-brand-50 sm:text-lg">
            Abarca connects office managers and on-site crews in real time—from NTP and site surveys through installation,
            structured photo capture, one-click client-ready Close-Out PDFs, and invoicing. Manage projects, teams, and field
            operations across every site from a single dashboard.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#demo"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-gold-400 px-6 py-3.5 text-sm font-semibold text-brand-900 shadow-lg shadow-brand-900/20 transition-colors hover:bg-gold-300"
            >
              Book a Live Demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-lg px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/30 transition-colors hover:bg-white/10"
            >
              Explore the Platform
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-brand-100">
            {proofPoints.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-gold-400" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Product screenshot composition */}
        <div className="relative mx-auto w-full max-w-2xl pb-12 sm:pb-16 lg:pb-6">
          <BuilderMockup />
          <div className="absolute -bottom-2 right-0 w-[33%] max-w-[185px] min-w-[125px] sm:-bottom-6 sm:right-2 lg:-bottom-10 lg:-right-4">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
