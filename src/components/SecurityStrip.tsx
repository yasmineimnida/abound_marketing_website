import { Cloud, Database, KeyRound, ShieldCheck, WifiOff, type LucideIcon } from 'lucide-react';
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
    <section aria-labelledby="security-heading" className="relative isolate overflow-hidden bg-brand-900 py-20 sm:py-24">
      <img
        src={BRAND.backgrounds.infraTower}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-left select-none"
        loading="lazy"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-brand-900/92 via-brand-800/86 to-brand-900/94"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
              <span className="h-px w-5 bg-gold-400" aria-hidden="true" />
              Security &amp; Cloud Reliability
            </p>
            <h2 id="security-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Enterprise-grade foundations for field data
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-brand-100">
            Built so the office and field always see the same, permissioned data—whether crews are online or not.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="rounded-2xl border border-white/15 bg-brand-900/65 p-5 backdrop-blur-sm transition-colors hover:border-gold-400/40"
            >
              <Icon className="h-6 w-6 text-gold-400" aria-hidden="true" />
              <h3 className="mt-4 text-sm font-semibold text-white">{title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-brand-100">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
