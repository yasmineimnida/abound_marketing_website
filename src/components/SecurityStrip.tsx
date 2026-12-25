import { Cloud, Database, KeyRound, ShieldCheck, WifiOff, type LucideIcon } from 'lucide-react';
import TiltCard from './ui/TiltCard';
import Reveal from './ui/Reveal';
import { BRAND } from '../config/site';

const items: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: ShieldCheck, title: 'Role-Based Access Control', body: 'Admin, Manager, Engineer, and Field Worker permissions.' },
  { icon: Cloud, title: 'AWS S3 Media Storage', body: 'Site photos and videos stored in cloud object storage.' },
  { icon: WifiOff, title: 'Offline-Resilient Uploads', body: 'Queued uploads pause, resume, and retry on weak signal.' },
  { icon: Database, title: 'Centralized PostgreSQL Sync', body: 'One audit-ready record shared by web and mobile.' },
  { icon: KeyRound, title: 'Secure Account Recovery', body: 'OTP password recovery & enforced first-login updates.' },
];

export default function SecurityStrip() {
  return (
    <section aria-labelledby="security-heading" className="relative isolate overflow-hidden bg-brand-800 py-20 sm:py-24">
      <img
        src={BRAND.backgrounds.infraTower}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-left select-none"
        loading="lazy"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-brand-900/72 via-brand-700/56 to-brand-900/76"
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 -z-10 h-80 w-80 rounded-full bg-brand-400/25 blur-3xl"
      />

      <div className="container-page relative">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                <span className="h-0.5 w-6 rounded-full bg-gradient-to-r from-brand-400 to-gold-400" aria-hidden="true" />
                Security &amp; Cloud Reliability
              </p>
              <h2 id="security-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Enterprise-grade foundations <span className="text-gradient-gold">for field data</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/85">
              Built so the office and field always see the same, permissioned data—whether crews are online or not.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map(({ icon: Icon, title, body }, idx) => (
            <li key={title} className="h-full">
              <Reveal delay={idx * 65} className="h-full">
                <TiltCard
                  maxTilt={7}
                  lift={10}
                  glare="dark"
                  className="glass-dark h-full rounded-2xl p-5 hover:border-gold-300/60"
                >
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400/30 to-gold-400/25 ring-1 ring-gold-300/40"
                    style={{ transform: 'translateZ(18px)' }}
                  >
                    <Icon className="h-5 w-5 text-gold-300" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-brand-50/90">{body}</p>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
