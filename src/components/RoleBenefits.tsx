import { ClipboardCheck, HardHat, Receipt, Users, type LucideIcon } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import TiltCard from './ui/TiltCard';
import Reveal from './ui/Reveal';

const roles: { icon: LucideIcon; role: string; summary: string; benefits: string[]; iconGrad: string }[] = [
  {
    icon: Users,
    role: 'Project Managers',
    summary: 'See every site’s status without chasing updates.',
    benefits: ['9-stage pipeline across all sites', 'Crew Calendar & weekly schedule emails', 'Live End-of-Week field status'],
    iconGrad: 'from-brand-400 to-brand-600 text-white shadow-brand-500/30',
  },
  {
    icon: HardHat,
    role: 'Field Crews',
    summary: 'Know exactly what to shoot—and leave site once.',
    benefits: ['Assigned activity & required photos', 'Pre-Departure Check before leaving', 'Uploads that survive weak signal'],
    iconGrad: 'from-gold-300 to-gold-500 text-brand-900 shadow-gold-400/35',
  },
  {
    icon: ClipboardCheck,
    role: 'QA & Close-Out Coordinators',
    summary: 'Review, organize, and deliver COPs in minutes.',
    benefits: ['Folder-by-folder photo review', 'Crew field notes in context', 'Gridded, branded PDF export by day'],
    iconGrad: 'from-teal-400 to-brand-600 text-white shadow-teal-500/30',
  },
  {
    icon: Receipt,
    role: 'Billing & Operations',
    summary: 'Bill completed work faster and stay on top of subs.',
    benefits: ['Multi-step invoice generator', 'Subcontractor invoice reminders', 'Executive analytics dashboard'],
    iconGrad: 'from-brand-500 to-brand-700 text-white shadow-brand-600/30',
  },
];

export default function RoleBenefits() {
  return (
    <section
      id="teams"
      aria-labelledby="teams-heading"
      className="relative isolate overflow-hidden bg-gradient-to-br from-brand-50 via-white to-gold-100/55 py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 -z-10 h-96 w-96 rounded-full bg-brand-200/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-8 -z-10 h-80 w-80 rounded-full bg-gold-200/55 blur-3xl"
      />

      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="teams-heading"
            eyebrow="Built for Every Role"
            title={
              <>
                Everyone works from <span className="text-gradient-emerald">the same source of truth</span>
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
                glare="light"
                className="glass-light group flex h-full flex-col rounded-2xl border-brand-100/90 p-6 hover:border-brand-400/70"
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shadow-lg transition-transform duration-200 group-hover:scale-105 ${iconGrad}`}
                  style={{ transform: 'translateZ(20px)' }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-semibold text-slate-900">{role}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{summary}</p>
                <ul className="mt-5 space-y-2 border-t border-slate-200/60 pt-4">
                  {benefits.map((b) => (
                    <li key={b} className="flex gap-2 text-[13px] text-slate-700">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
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
