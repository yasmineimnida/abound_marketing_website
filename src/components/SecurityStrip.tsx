import { Cloud, Database, KeyRound, ShieldCheck, WifiOff, type LucideIcon } from 'lucide-react';

const items: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: ShieldCheck, title: 'Role-Based Access Control', body: 'Admin, Manager, Engineer, and Field Worker permissions.' },
  { icon: Cloud, title: 'AWS S3 Media Storage', body: 'Site photos and videos stored in cloud object storage.' },
  { icon: WifiOff, title: 'Offline-Resilient Uploads', body: 'Queued uploads pause, resume, and retry on weak signal.' },
  { icon: Database, title: 'Centralized PostgreSQL Sync', body: 'One audit-ready record shared by web and mobile.' },
  { icon: KeyRound, title: 'Secure Account Recovery', body: 'OTP password recovery & enforced first-login updates.' },
];

export default function SecurityStrip() {
  return (
    <section aria-labelledby="security-heading" className="relative overflow-hidden bg-brand-800 py-16 sm:py-20">
      <div className="dot-grid absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="container-page relative">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-400">Security &amp; Cloud Reliability</p>
            <h2 id="security-heading" className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Enterprise-grade foundations for field data
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-brand-100">
            Built so the office and field always see the same, permissioned data—whether crews are online or not.
          </p>
        </div>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {items.map(({ icon: Icon, title, body }) => (
            <li key={title} className="bg-brand-800/95 p-5">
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
