import { useState } from 'react';
import { Check, Expand } from 'lucide-react';
import PreviewFrame from './PreviewFrame';
import ScreenshotLightbox from '../ui/ScreenshotLightbox';
import { BRAND } from '../../config/site';

const STAGES = [
  'NTP Acceptance',
  'Site Survey',
  'Schedule for Construction',
  'Hydro Vac & Rebar',
  'Concrete Pouring',
  'Pole Kitting',
  'Equipment Install',
  'Schedule Install',
  'Pole Power Up',
];

export default function PipelinePreview() {
  const [activeStage, setActiveStage] = useState(6);
  const [zoomed, setZoomed] = useState(false);

  const alt =
    'Abarca Weekly Project Calendar displaying scheduled crews, End-of-Week Finished and Not Yet Finish status badges, and a Send via Outlook button';
  const caption =
    'Live End-of-Week field status badges, automatic job rollover, and Outlook-ready weekly schedules.';

  return (
    <>
      <PreviewFrame
        header={
          <>
            <span className="text-xs font-semibold text-white">Weekly Project Calendar</span>
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-brand-400/50 hover:text-brand-300"
            >
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              Expand
            </button>
          </>
        }
      >
        <button
          type="button"
          onClick={() => setZoomed(true)}
          aria-label="Inspect Weekly Project Calendar full screen"
          className="group block w-full overflow-hidden rounded-xl border border-white/15 bg-midnight text-left"
        >
          <img
            src={BRAND.screenshots.deploymentCalendar}
            alt={alt}
            width={2880}
            height={1800}
            className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.01]"
            loading="lazy"
          />
        </button>

        {/* Interactive 9-stage milestone strip in dark glass */}
        <div className="mt-4 rounded-xl border border-white/15 bg-white/[0.05] p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-white">9-Stage Telecom Pipeline</span>
            <span className="text-brand-100/80">
              Stage {activeStage + 1} of 9 · <span className="font-semibold text-brand-400">{STAGES[activeStage]}</span>
            </span>
          </div>
          <ol className="mt-2.5 grid grid-cols-3 gap-1.5 sm:grid-cols-9" aria-label="9-stage telecom deployment milestones">
            {STAGES.map((stage, i) => {
              const state = i < activeStage ? 'done' : i === activeStage ? 'current' : 'todo';
              return (
                <li key={stage}>
                  <button
                    type="button"
                    onClick={() => setActiveStage(i)}
                    aria-current={state === 'current' ? 'step' : undefined}
                    className="flex w-full flex-col gap-1 rounded-md p-1 text-left transition-colors hover:bg-white/10"
                  >
                    <span
                      className={`h-1.5 w-full rounded-full transition-colors ${
                        state === 'done'
                          ? 'bg-brand-400 shadow-[0_0_8px_rgba(0,208,104,0.5)]'
                          : state === 'current'
                            ? 'bg-gold-400 shadow-[0_0_8px_rgba(245,196,81,0.6)]'
                            : 'bg-white/15'
                      }`}
                    />
                    <span className={`text-[9px] leading-tight ${state === 'todo' ? 'text-brand-100/55' : 'font-medium text-white'}`}>
                      {state === 'done' && <Check className="mr-0.5 inline h-2.5 w-2.5 text-brand-400" aria-hidden="true" />}
                      {stage}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </PreviewFrame>

      <ScreenshotLightbox
        src={zoomed ? BRAND.screenshots.deploymentCalendar : null}
        alt={alt}
        caption={caption}
        onClose={() => setZoomed(false)}
      />
    </>
  );
}
