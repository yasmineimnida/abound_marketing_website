import { Camera, FileDown, Settings2, type LucideIcon } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';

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
    <section id="how-it-works" aria-labelledby="how-heading" className="bg-white py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          id="how-heading"
          eyebrow="How It Works"
          title="From field to client in three steps"
          description="Abarca keeps one continuous record per site—so nothing gets re-typed, re-sent, or re-shot."
        />

        <ol className="relative mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
          <div
            className="absolute left-[16%] right-[16%] top-9 hidden h-px bg-gradient-to-r from-brand-200 via-brand-300 to-brand-200 lg:block"
            aria-hidden="true"
          />
          {steps.map(({ n, icon: Icon, title, body, points }) => (
            <li
              key={n}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">{n}</p>
                  <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-600">{body}</p>
              <ul className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                {points.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-slate-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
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
