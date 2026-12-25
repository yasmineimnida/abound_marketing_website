import { Camera, FileDown, Settings2, type LucideIcon } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import TiltCard from './ui/TiltCard';
import Reveal from './ui/Reveal';

const steps: { n: string; icon: LucideIcon; title: string; body: string; points: string[] }[] = [
  {
    n: 'Step 1',
    icon: Settings2,
    title: 'Configure & Dispatch',
    body: 'Set up the site in the office before a truck rolls.',
    points: [
      'Place the site on the 9-stage deployment pipeline',
      'Drag-and-drop the Close-Out folder tree & requirements',
      'Assign crews on the calendar with automated emails',
    ],
  },
  {
    n: 'Step 2',
    icon: Camera,
    title: 'Capture & Verify On-Site',
    body: 'Crews work from the Android app—even on weak connections.',
    points: [
      'Shoot required photos & videos per requirement',
      'Scan equipment serials and log crew notes',
      'Clear the Pre-Departure Check before leaving',
    ],
  },
  {
    n: 'Step 3',
    icon: FileDown,
    title: 'Export COP & Invoice',
    body: 'Turn completed field work into deliverables and billing.',
    points: [
      'Preview branded, gridded Close-Out PDFs',
      'Export by Specific Day or the full project',
      'Generate client and subcontractor invoices',
    ],
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-80 w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-50/80 blur-3xl"
      />
      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            id="how-heading"
            eyebrow="How It Works"
            title="From field to client in three steps"
            description="Abarca keeps one continuous record per site—so nothing gets re-typed, re-sent, or re-shot."
          />
        </Reveal>

        <ol className="relative mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
          <div
            className="absolute left-[16%] right-[16%] top-9 hidden h-px bg-gradient-to-r from-brand-200 via-gold-400/70 to-brand-200 lg:block"
            aria-hidden="true"
          />
          {steps.map(({ n, icon: Icon, title, body, points }, idx) => (
            <li key={n} className="relative">
              <Reveal delay={idx * 90} className="h-full">
                <TiltCard
                  maxTilt={6}
                  lift={10}
                  glare="light"
                  className="glass-light h-full rounded-2xl border border-slate-200/80 p-6 sm:p-7"
                >
                  <div className="flex items-center gap-4" style={{ transform: 'translateZ(18px)' }}>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 text-white shadow-lg shadow-brand-700/25">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">{n}</p>
                      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-slate-600">{body}</p>
                  <ul className="mt-4 space-y-2.5 border-t border-slate-200/60 pt-4">
                    {points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm text-slate-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
