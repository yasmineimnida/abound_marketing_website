import { CircleCheck, CircleX } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import TiltCard from './ui/TiltCard';
import Reveal from './ui/Reveal';
import { BRAND } from '../config/site';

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
    <section aria-labelledby="switch-heading" className="relative isolate overflow-hidden bg-sage py-20 sm:py-24">
      <img
        src={BRAND.backgrounds.infraTower}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-left opacity-[0.12] grayscale select-none"
        loading="lazy"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-sage via-sage/55 to-sage"
        aria-hidden="true"
      />

      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="switch-heading"
            eyebrow="Why Teams Switch to Abarca"
            title="From scattered photos to a unified field-to-PDF workflow"
            description="Close-out shouldn’t be the slowest part of a telecom build. Abarca replaces the manual hand-offs between field and office."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Before — frosted light glass 3D card */}
          <Reveal delay={80}>
            <TiltCard maxTilt={5} lift={6} glare="light" className="glass-light h-full rounded-2xl p-6 sm:p-8">
              <h3 className="border-b border-slate-200/70 pb-4 text-lg font-semibold text-slate-900">
                Legacy manual workflow
              </h3>
              <ul className="mt-6 space-y-4">
                {rows.map((r) => (
                  <li key={r.before} className="flex gap-3">
                    <CircleX className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                    <span className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">{r.before}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </Reveal>

          {/* After — frosted dark emerald glass 3D card with real tower depth */}
          <Reveal delay={160}>
            <TiltCard
              maxTilt={5}
              lift={10}
              glare="dark"
              className="relative isolate h-full overflow-hidden rounded-2xl border border-white/15 bg-brand-900 p-6 text-white shadow-2xl shadow-brand-900/25 sm:p-8"
            >
              <img
                src={BRAND.backgrounds.infraTower}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-40 select-none"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-brand-800/88 via-brand-700/80 to-brand-900/92 backdrop-blur-[2px]"
                aria-hidden="true"
              />
              <h3 className="border-b border-white/15 pb-4 text-lg font-semibold text-white">With Abarca</h3>
              <ul className="mt-6 space-y-4">
                {rows.map((r) => (
                  <li key={r.after} className="flex gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" aria-hidden="true" />
                    <span className="text-sm leading-relaxed text-brand-50 sm:text-[15px]">{r.after}</span>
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
