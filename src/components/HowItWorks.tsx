import { ArrowRight, Camera, FileDown, Settings2, type LucideIcon } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import TiltCard from './ui/TiltCard';
import Reveal from './ui/Reveal';

const steps: {
  n: string;
  icon: LucideIcon;
  title: string;
  body: string;
  points: string[];
  accent: string;
  iconBg: string;
}[] = [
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
    accent: 'from-brand-400 to-brand-500',
    iconBg: 'bg-gradient-to-br from-brand-400 to-brand-500 text-midnight shadow-brand-400/40',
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
    accent: 'from-teal-300 to-brand-400',
    iconBg: 'bg-gradient-to-br from-teal-300 to-brand-400 text-midnight shadow-teal-400/35',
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
    accent: 'from-gold-300 to-gold-500',
    iconBg: 'bg-gradient-to-br from-gold-300 to-gold-500 text-midnight shadow-gold-400/40',
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="relative isolate overflow-x-clip bg-midnight py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-midnight via-[#072216]/75 to-midnight"
      />
      <div
        aria-hidden="true"
        className="animate-aurora pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[24rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-400/14 via-gold-400/10 to-brand-400/14 blur-[120px]"
      />
      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            id="how-heading"
            tone="dark"
            eyebrow="How It Works"
            title={
              <>
                From field to client in <span className="text-gradient-vibrant">three steps.</span>
              </>
            }
            description="Abarca keeps one continuous record per site—so nothing gets re-typed, re-sent, or re-shot."
          />
        </Reveal>

        <ol className="relative mt-14 grid gap-6 lg:grid-cols-3 lg:gap-10">
          {steps.map(({ n, icon: Icon, title, body, points, accent, iconBg }, idx) => (
            <li key={n} className="relative">
              <Reveal delay={idx * 130} variant="scale" className="h-full">
                <TiltCard
                  maxTilt={6}
                  lift={10}
                  glare="dark"
                  className="glass-dark h-full overflow-hidden rounded-2xl p-6 hover:border-brand-400/50 sm:p-7"
                >
                  <span className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${accent}`} aria-hidden="true" />
                  <div className="flex items-center gap-4 pt-1" style={{ transform: 'translateZ(20px)' }}>
                    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-lg ${iconBg}`}>
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-400">{n}</p>
                      <h3 className="text-lg font-bold text-white">{title}</h3>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-brand-100/80">{body}</p>
                  <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                    {points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm text-white/90">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </Reveal>
              {idx < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-brand-400/35 bg-midnight text-brand-400 shadow-[0_0_12px_rgba(0,208,104,0.25)] lg:flex"
                >
                  <ArrowRight className="animate-arrow-nudge h-3.5 w-3.5" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
