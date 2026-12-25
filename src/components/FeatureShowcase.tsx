import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { CalendarDays, Check, FolderTree, Receipt, Smartphone, type LucideIcon } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import CloseoutPreview from './previews/CloseoutPreview';
import MobilePreview from './previews/MobilePreview';
import PipelinePreview from './previews/PipelinePreview';
import InvoicingPreview from './previews/InvoicingPreview';

interface Tab {
  id: string;
  label: string;
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
  Preview: () => React.JSX.Element;
}

const TABS: Tab[] = [
  {
    id: 'closeout',
    label: 'Close-Out Builder & PDF Export',
    icon: FolderTree,
    title: 'Build the close-out structure once. Export client-ready COPs in one click.',
    description:
      'Define exactly what each site needs, assign it to the right crew members, and turn field uploads into branded Close-Out Package PDFs.',
    bullets: [
      'Drag-and-drop Main Folders, Sub-Folders, and photo requirements',
      'Custom folders auto-sync to the mobile app—no manual publishing step',
      'Assign field workers to individual photo and video requirements',
      'Review Crew Field Notes & Uploaded Pictures in one workspace',
      'Branded cover & report templates (e.g. KGI & Abound) with saved Site Info',
      'Export All Days or a Specific Day, with tracked export history',
    ],
    Preview: CloseoutPreview,
  },
  {
    id: 'mobile',
    label: 'Field Crew Mobile App',
    icon: Smartphone,
    title: 'An Android app built for cell sites, not cubicles.',
    description:
      'Role-tailored home dashboards for Field Workers and Project Managers, designed for gloves-on use and weak signal.',
    bullets: [
      'Pre-Departure Check banner verifies required close-out photos before leaving site',
      'Offline-resilient mass photo & video upload queue with local image optimization',
      'Per-attachment pause, resume, and retry for low-signal job sites',
      'Built-in barcode & equipment serial number scanner',
      'Site Equipment Forms, Crew Notes, and Assigned Activity',
      'End-of-Week work status reporting synced live to the office calendar',
    ],
    Preview: MobilePreview,
  },
  {
    id: 'pipeline',
    label: 'Deployment Pipeline & Calendar',
    icon: CalendarDays,
    title: 'Every site, every milestone, every crew—on one timeline.',
    description: 'Track sites through a standardized 9-stage telecom deployment pipeline and schedule crews without the text-message chaos.',
    bullets: [
      'NTP Acceptance → Site Survey → Schedule for Construction → Hydro Vac & Rebar',
      'Concrete Pouring → Pole Kitting → Equipment Install → Schedule Install → Pole Power Up',
      'Interactive Crew Calendar with automated job assignment emails',
      'Live End-of-Week field status badges from the crew app',
      'Outlook-ready Weekly Schedule Email Composer',
    ],
    Preview: PipelinePreview,
  },
  {
    id: 'invoicing',
    label: 'Invoicing & Subcontractors',
    icon: Receipt,
    title: 'Close the loop from completed work to billed work.',
    description: 'Generate client invoices, manage subcontractor billing, and keep leadership informed with real-time analytics.',
    bullets: [
      'Multi-step Invoice Generator with automated calculations & validation',
      'Cross-device Invoice Reports tracking',
      'Subcontractor Invoice Management with automated email notices & reminders',
      'Executive dashboard: project pipeline, pending approvals, invoice overview',
    ],
    Preview: InvoicingPreview,
  },
];

export default function FeatureShowcase() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  // Navbar "Mobile App" link → open the mobile tab and scroll here.
  const handleHash = useCallback(() => {
    if (window.location.hash === '#mobile-app') {
      setActive(1);
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const t = window.setTimeout(handleHash, 50);
    window.addEventListener('hashchange', handleHash);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('hashchange', handleHash);
    };
  }, [handleHash]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next: number;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (active + 1) % TABS.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (active - 1 + TABS.length) % TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = TABS.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const tab = TABS[active];
  const Preview = tab.Preview;

  return (
    <section
      id="features"
      ref={sectionRef}
      aria-labelledby="features-heading"
      className="relative overflow-hidden bg-gradient-to-br from-white via-brand-50/40 to-gold-100/35 py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-brand-200/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-gold-200/50 blur-3xl"
      />
      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            id="features-heading"
            eyebrow="Platform"
            title={
              <>
                One platform for the office, the field, and <span className="text-gradient-emerald">the close-out</span>
              </>
            }
            description="Explore the four core workspaces your teams use every day. Switch views or click any screen to inspect full-size."
          />
        </Reveal>

        <div
          role="tablist"
          aria-label="Platform features"
          onKeyDown={onKeyDown}
          className="glass-light mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-1.5 rounded-2xl border border-brand-200/70 p-1.5 lg:grid-cols-4"
        >
          {TABS.map((t, i) => {
            const Icon = t.icon;
            const selected = i === active;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${t.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2.5 rounded-xl px-3 py-3 text-left text-[13px] font-semibold leading-snug transition-all duration-200 sm:text-sm ${
                  selected
                    ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/30'
                    : 'text-slate-600 hover:bg-brand-50/80 hover:text-brand-700'
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    selected ? 'bg-white/20 text-gold-300 ring-1 ring-white/25' : 'bg-brand-50 text-brand-600 ring-1 ring-brand-100'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                {t.label}
              </button>
            );
          })}
        </div>

        <div
          key={tab.id}
          id={`panel-${tab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${tab.id}`}
          tabIndex={0}
          className="mt-12 grid animate-fade-in items-start gap-10 rounded-2xl lg:grid-cols-[0.9fr_1.1fr] lg:gap-14"
        >
          <div className="lg:pt-4">
            <h3 className="text-2xl font-semibold tracking-tight text-balance sm:text-[1.7rem]">{tab.title}</h3>
            <p className="mt-4 leading-relaxed text-slate-600">{tab.description}</p>
            <ul className="mt-7 space-y-3.5">
              {tab.bullets.map((b) => (
                <li key={b} className="flex gap-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-xs">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <Preview />
          </div>
        </div>
      </div>
    </section>
  );
}
