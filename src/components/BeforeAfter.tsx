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
    <section
      aria-labelledby="switch-heading"
      className="relative isolate overflow-hidden bg-gradient-to-b from-white via-brand-50/75 to-white py-20 sm:py-24"
    >
      {/* Vibrant emerald & golden ambient light blooms behind frosted glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 -z-10 h-80 w-80 rounded-full bg-brand-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 -z-10 h-80 w-80 rounded-full bg-gold-200/55 blur-3xl"
      />

      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="switch-heading"
            eyebrow="Why Teams Switch to Abarca"
            title={
              <>
                From scattered photos to a <span className="text-gradient-emerald">unified field-to-PDF workflow</span>
              </>
            }
            description="Close-out shouldn’t be the slowest part of a telecom build. Abarca replaces the manual hand-offs between field and office."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Before — crisp frosted glass with rose contrast */}
          <Reveal delay={80}>
            <TiltCard maxTilt={5} lift={8} glare="light" className="glass-light h-full rounded-2xl border-slate-200/80 p-6 sm:p-8">
              <div className="flex items-center gap-3 border-b border-slate-200/70 pb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-slate-900">Legacy manual workflow</h3>
              </div>
              <ul className="mt-6 space-y-4">
                {rows.map((r) => (
                  <li key={r.before} className="flex gap-3">
                    <CircleX className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
                    <span className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">{r.before}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </Reveal>

          {/* After — vibrant glowing emerald + golden-hour tower 3D glass card */}
          <Reveal delay={160}>
            <TiltCard
              maxTilt={5}
              lift={12}
              glare="dark"
              className="relative isolate h-full overflow-hidden rounded-2xl border border-brand-400/50 bg-brand-600 p-6 text-white shadow-[0_24px_55px_-16px_rgba(0,166,81,0.45)] sm:p-8"
            >
              <img
                src={BRAND.backgrounds.heroTower}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-right opacity-50 select-none"
                loading="lazy"
              />
              <div
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-brand-600/85 via-brand-700/72 to-brand-900/82 backdrop-blur-[2px]"
                aria-hidden="true"
              />
              <div className="flex items-center gap-3 border-b border-white/20 pb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-gold-400 shadow-[0_0_12px_#f5c451]" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-white">With Abarca</h3>
              </div>
              <ul className="mt-6 space-y-4">
                {rows.map((r) => (
                  <li key={r.after} className="flex gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
                    <span className="text-sm leading-relaxed text-white/95 sm:text-[15px]">{r.after}</span>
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
