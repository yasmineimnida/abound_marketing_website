import { Camera, FileDown, Settings2, type LucideIcon } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

const steps: { n: string; icon: LucideIcon; title: string; body: string; points: string[] }[] = [
  {
    n: '01',
    icon: Settings2,
    title: 'Configure & Dispatch',
    body: 'Set up the site in the office before a truck rolls.',
    points: ['Place the site on the 9-stage deployment pipeline', 'Drag-and-drop the Close-Out folder tree & requirements', 'Assign crews on the calendar with automated emails'],
  },
  {
    n: '02',
    icon: Camera,
    title: 'Capture & Verify On-Site',
    body: 'Crews work from the Android app—even on weak connections.',
    points: ['Shoot required photos & videos per requirement', 'Scan equipment serials and log crew notes', 'Clear the Pre-Departure Check before leaving'],
  },
  {
    n: '03',
    icon: FileDown,
    title: 'Export COP & Invoice',
    body: 'Turn completed field work into deliverables and billing.',
    points: ['Preview branded, gridded Close-Out PDFs', 'Export by Specific Day or the full project', 'Generate client and subcontractor invoices'],
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="how-heading"
          eyebrow="How It Works"
          title="From field to client in three steps"
          description="Abarca keeps one continuous record per site—so nothing gets re-typed, re-sent, or re-shot."
        />

        <ol className="relative mt-16 grid gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-brand-200 via-gold-400 to-brand-200 lg:block" aria-hidden="true" />
          {steps.map(({ n, icon: Icon, title, body, points }) => (
            <li key={n} className="relative rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-slate-900/5 sm:p-7">
              <div className="flex items-center gap-4">
                <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/25">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 rounded-full bg-gold-400 px-1.5 py-0.5 text-[10px] font-bold text-brand-900">{n}</span>
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">Step {Number(n)}</p>
                  <h3 className="text-lg font-semibold">{title}</h3>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-600">{body}</p>
              <ul className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                {points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-slate-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
