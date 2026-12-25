import { ClipboardCheck, HardHat, Receipt, Users, type LucideIcon } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import { BRAND } from '../config/site';

const roles: { icon: LucideIcon; role: string; summary: string; benefits: string[] }[] = [
  {
    icon: Users,
    role: 'Project Managers',
    summary: 'See every site’s status without chasing updates.',
    benefits: ['9-stage pipeline across all sites', 'Crew Calendar & weekly schedule emails', 'Live End-of-Week field status'],
  },
  {
    icon: HardHat,
    role: 'Field Crews',
    summary: 'Know exactly what to shoot—and leave site once.',
    benefits: ['Assigned activity & required photos', 'Pre-Departure Check before leaving', 'Uploads that survive weak signal'],
  },
  {
    icon: ClipboardCheck,
    role: 'QA & Close-Out Coordinators',
    summary: 'Review, organize, and deliver COPs in minutes.',
    benefits: ['Folder-by-folder photo review', 'Crew field notes in context', 'Gridded, branded PDF export by day'],
  },
  {
    icon: Receipt,
    role: 'Billing & Operations',
    summary: 'Bill completed work faster and stay on top of subs.',
    benefits: ['Multi-step invoice generator', 'Subcontractor invoice reminders', 'Executive analytics dashboard'],
  },
];

export default function RoleBenefits() {
  return (
    <section id="teams" aria-labelledby="teams-heading" className="relative isolate overflow-hidden bg-sage py-20 sm:py-24">
      <img
        src={BRAND.backgrounds.infraTower}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-right opacity-[0.05] grayscale select-none"
        loading="lazy"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-sage via-sage/65 to-sage" aria-hidden="true" />

      <div className="container-page">
        <SectionHeading
          id="teams-heading"
          eyebrow="Built for Every Role"
          title="Everyone works from the same source of truth"
          description="Role-based dashboards for Admins, Managers, Engineers, and Field Workers—each seeing what they need, nothing they don’t."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map(({ icon: Icon, role, summary, benefits }) => (
            <article
              key={role}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-slate-900">{role}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{summary}</p>
              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                {benefits.map((b) => (
                  <li key={b} className="flex gap-2 text-[13px] text-slate-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
