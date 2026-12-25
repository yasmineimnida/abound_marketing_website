import { Cloud, Database, KeyRound, ShieldCheck, WifiOff, type LucideIcon } from 'lucide-react';
import TiltCard from './ui/TiltCard';
import Reveal from './ui/Reveal';
import SignalWaves from './ui/SignalWaves';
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
    <section aria-labelledby="security-heading" className="relative isolate overflow-x-clip bg-midnight py-20 sm:py-28">
      <img
        src={BRAND.backgrounds.infraTower}
        alt=""
        aria-hidden="true"
        className="photo-fade-y pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover object-left opacity-45 select-none"
        loading="lazy"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-midnight via-midnight/65 to-midnight"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-r from-midnight/80 via-transparent to-midnight/85"
        aria-hidden="true"
      />
      <SignalWaves className="wave-fade absolute inset-x-0 bottom-6 -z-10 h-52 w-full opacity-75" />

      <div className="container-page relative">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-brand-400">
                <span className="h-0.5 w-6 rounded-full bg-gradient-to-r from-brand-400 to-gold-400" aria-hidden="true" />
                Security &amp; Cloud Reliability
              </p>
              <h2 id="security-heading" className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Enterprise-grade foundations <span className="text-gradient-vibrant">for field data.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-brand-100/85">
              Built so the office and field always see the same, permissioned data—whether crews are online or not.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {items.map(({ icon: Icon, title, body }, idx) => (
            <li key={title} className="h-full">
              <Reveal delay={idx * 85} variant="scale" className="h-full">
                <TiltCard
                  maxTilt={7}
                  lift={10}
                  glare="dark"
                  className="glass-dark h-full rounded-2xl p-5 hover:border-brand-400/60"
                >
                  <span
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-500 text-midnight shadow-md shadow-brand-400/30"
                    style={{ transform: 'translateZ(18px)' }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold text-white">{title}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-brand-100/80">{body}</p>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
