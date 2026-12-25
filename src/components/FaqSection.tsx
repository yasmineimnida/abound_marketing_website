import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';
import { SITE } from '../config/site';

const FAQS = [
  {
    q: 'Can Abarca replace our FastStone Image Viewer close-out PDF workflow?',
    a: 'Yes—that’s one of the main reasons it exists. Instead of collecting photos and arranging them manually in desktop tools, photos are uploaded directly into the project’s Close-Out folders. You choose a grid preset (1×1 through 4×2, including the standard 2×4 Pre & Post layout) or custom Columns × Rows, pick Fit or Fill framing, preview the full file in the browser, and export a branded PDF in one click.',
  },
  {
    q: 'What happens when crews have poor or no cell reception on-site?',
    a: 'The Android app uses an offline-resilient upload queue. Photos and videos are optimized locally and queued; each attachment can be paused, resumed, or retried, so a dropped connection doesn’t mean lost work or a re-shoot.',
  },
  {
    q: 'Can we customize the Close-Out folder structure per project or client?',
    a: 'Yes. In the Close-Out Project Builder you drag and drop Main Folders, Sub-Folders, and individual photo/video requirements. Custom folders sync to the mobile app immediately—there is no separate publishing step—and exports only render the folders and requirements defined for that project.',
  },
  {
    q: 'Can we export a single day of field work instead of the whole project?',
    a: 'Yes. Export by Day lets you generate a full-project package (All Days) or isolate a Specific Day of field uploads. Every export is recorded in the project’s export history.',
  },
  {
    q: 'How do our field crews get set up on the Android app?',
    a: `An Admin creates the user account and assigns the Field Worker role. Crews sign in on their Android device, are prompted to update their password on first login, and immediately see their assigned activity and required close-out photos. Contact us at ${SITE.contactEmail} for current distribution details.`,
  },
  {
    q: 'How do roles and permissions work?',
    a: 'Abarca uses role-based access control with four roles: Admin, Manager, Engineer, and Field Worker. Each role gets a tailored dashboard and only the capabilities it needs—for example, field workers capture and upload, while managers schedule crews and approve deliverables.',
  },
  {
    q: 'How does the Pre-Departure Check prevent return trips?',
    a: 'Before a crew leaves a site, the app shows a Pre-Departure Check banner listing any required close-out photos or videos that haven’t been captured yet—so gaps are caught on-site instead of after the truck has left.',
  },
  {
    q: 'Does Abarca handle invoicing and subcontractor billing?',
    a: 'Yes. A multi-step Invoice Generator handles calculations and validation, Invoice Reports are tracked across devices, and Subcontractor Invoice Management sends automated email notices and reminders.',
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative isolate overflow-x-clip bg-midnight py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-midnight via-[#072115]/70 to-midnight"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 top-1/2 -z-10 h-[24rem] w-[28rem] -translate-y-1/2 rounded-full bg-brand-400/10 blur-[120px]"
      />
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal variant="left">
          <SectionHeading
            id="faq-heading"
            tone="dark"
            align="left"
            eyebrow="FAQ"
            title={
              <>
                Questions from <span className="text-gradient-vibrant">telecom teams.</span>
              </>
            }
            description="Can’t find what you’re looking for? Schedule a demo and we’ll walk through your exact close-out requirements."
          />
          <a href="#demo" className="mt-6 inline-flex text-sm font-semibold text-brand-400 transition-colors hover:text-gold-300">
            Talk to our team →
          </a>
        </Reveal>

        <Reveal delay={120} variant="right">
          <div className="glass-dark divide-y divide-white/10 overflow-hidden rounded-2xl">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <h3 className="text-base">
                    <button
                      type="button"
                      id={`faq-btn-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className={`flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[15px] font-medium transition-colors sm:px-6 ${
                        isOpen ? 'bg-brand-400/12 text-brand-300' : 'text-white hover:bg-white/5 hover:text-brand-300'
                      }`}
                    >
                      {f.q}
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                          isOpen ? 'rotate-180 bg-brand-400 text-midnight shadow-sm' : 'bg-white/10 text-brand-300'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-btn-${i}`}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-brand-100/80 sm:px-6">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
