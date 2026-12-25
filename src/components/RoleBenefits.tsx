import { ClipboardCheck, HardHat, Receipt, Users, type LucideIcon } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import TiltCard from './ui/TiltCard';
import Reveal from './ui/Reveal';
import { BRAND } from '../config/site';

const roles: { icon: LucideIcon; role: string; summary: string; benefits: string[]; iconGrad: string }[] = [
  {
    icon: Users,
    role: 'Project Managers',
    summary: 'See every site’s status without chasing updates.',
    benefits: ['9-stage pipeline across all sites', 'Crew Calendar & weekly schedule emails', 'Live End-of-Week field status'],
    iconGrad: 'from-brand-400 to-brand-500 text-midnight shadow-brand-400/35',
  },
  {
    icon: HardHat,
    role: 'Field Crews',
    summary: 'Know exactly what to shoot—and leave site once.',
    benefits: ['Assigned activity & required photos', 'Pre-Departure Check before leaving', 'Uploads that survive weak signal'],
    iconGrad: 'from-gold-300 to-gold-500 text-midnight shadow-gold-400/40',
  },
  {
    icon: ClipboardCheck,
    role: 'QA & Close-Out Coordinators',
    summary: 'Review, organize, and deliver COPs in minutes.',
    benefits: ['Folder-by-folder photo review', 'Crew field notes in context', 'Gridded, branded PDF export by day'],
    iconGrad: 'from-teal-300 to-brand-400 text-midnight shadow-teal-400/35',
  },
  {
    icon: Receipt,
    role: 'Billing & Operations',
    summary: 'Bill completed work faster and stay on top of subs.',
    benefits: ['Multi-step invoice generator', 'Subcontractor invoice reminders', 'Executive analytics dashboard'],
    iconGrad: 'from-brand-300 to-brand-500 text-midnight shadow-brand-400/35',
  },
];

export default function RoleBenefits() {
  return (
    <section
      id="teams"
      aria-labelledby="teams-heading"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#072216] via-[#0a2d1d] to-midnight py-20 sm:py-28"
    >
      <img
        src={BRAND.backgrounds.heroTower}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-right opacity-20 select-none"
        loading="lazy"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-midnight/85 via-[#072216]/75 to-midnight/92"
        aria-hidden="true"
      />

      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="teams-heading"
            tone="dark"
            eyebrow="Built for Every Role"
            title={
              <>
                Everyone works from <span className="text-gradient-vibrant">the same source of truth.</span>
              </>
            }
            description="Role-based dashboards for Admins, Managers, Engineers, and Field Workers—each seeing what they need, nothing they don’t."
          />
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map(({ icon: Icon, role, summary, benefits, iconGrad }, idx) => (
            <Reveal key={role} delay={idx * 75} className="h-full">
              <TiltCard
                as="article"
                maxTilt={7}
                lift={10}
                glare="dark"
                className="glass-dark group flex h-full flex-col rounded-2xl p-6 hover:border-brand-400/55"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg transition-transform duration-200 group-hover:scale-105 ${iconGrad}`}
                  style={{ transform: 'translateZ(20px)' }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-bold text-white">{role}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-100/80">{summary}</p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {benefits.map((b) => (
                    <li key={b} className="flex gap-2 text-[13px] text-white/90">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
