import { CircleCheck, CircleX } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import TiltCard from './ui/TiltCard';
import Reveal from './ui/Reveal';
import SignalWaves from './ui/SignalWaves';

const rows = [
  {
    before: 'Site photos texted, emailed, and shared across personal phones and drives.',
    after: 'Every photo and video lands in the right Close-Out folder and requirement, tagged by site and day.',
  },
  {
    before: 'Hours spent assembling COP PDFs by hand in FastStone Image Viewer and desktop tools.',
    after: 'One-click, branded Close-Out PDFs with grid presets, Fit/Fill framing, and a full in-browser preview.',
  },
  {
    before: 'Missed shots discovered after the crew leaves—triggering costly return truck rolls.',
    after: 'A Pre-Departure Check on the crew’s phone flags missing required photos before they leave the site.',
  },
  {
    before: 'Weekly crew schedules coordinated across texts, calls, and email threads.',
    after: 'A shared Crew Calendar with automated job emails and an Outlook-ready weekly schedule composer.',
  },
  {
    before: 'Pipeline status, invoices, and subcontractor bills scattered across spreadsheets.',
    after: 'A 9-stage deployment pipeline, invoice generator, and subcontractor billing in one dashboard.',
  },
];

export default function BeforeAfter() {
  return (
    <section aria-labelledby="switch-heading" className="relative bg-white py-20 sm:py-28">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="switch-heading"
            eyebrow="Why Teams Switch to Abarca"
            title={
              <>
                Deliver quality outcomes the first time, <span className="text-gradient-emerald">every time.</span>
              </>
            }
            description="Turbocharge Close-Out Package production, eliminate costly return visits to job sites, and get invoices out sooner."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Before — crisp pure white card */}
          <Reveal delay={80}>
            <TiltCard maxTilt={4.5} lift={8} glare="light" className="h-full rounded-2xl border border-slate-200 bg-slate-50/75 p-7 sm:p-9">
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" aria-hidden="true" />
                <h3 className="text-lg font-bold text-slate-900">Legacy manual workflow</h3>
              </div>
              <ul className="mt-6 space-y-4">
                {rows.map((r) => (
                  <li key={r.before} className="flex gap-3">
                    <CircleX className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" aria-hidden="true" />
                    <span className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">{r.before}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </Reveal>

          {/* After — Pathwave midnight-emerald card with signal waves & electric emerald/gold pop */}
          <Reveal delay={160}>
            <TiltCard
              maxTilt={4.5}
              lift={12}
              glare="dark"
              className="relative isolate h-full overflow-hidden rounded-2xl border border-brand-400/40 bg-midnight p-7 text-white shadow-[0_28px_60px_-18px_rgba(0,208,104,0.3)] sm:p-9"
            >
              <SignalWaves className="absolute inset-x-0 bottom-0 -z-10 h-44 w-full opacity-55" flip />
              <div className="flex items-center gap-3 border-b border-white/15 pb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-400 shadow-[0_0_12px_#00d068]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-white">With Abarca</h3>
              </div>
              <ul className="mt-6 space-y-4">
                {rows.map((r) => (
                  <li key={r.after} className="flex gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" aria-hidden="true" />
                    <span className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">{r.after}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
