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
    'Weekly Project Calendar — Live End-of-Week field status badges, automatic job rollover, and one-click Outlook weekly schedules.';

  return (
    <>
      <PreviewFrame title="Weekly Project Calendar & 9-Stage Pipeline" badge="Live app view">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-600">
            Click any milestone below or expand the live calendar view
          </p>
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-brand-300 hover:text-brand-700"
          >
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            Expand
          </button>
        </div>

        <button
          type="button"
          onClick={() => setZoomed(true)}
          aria-label="Inspect Weekly Project Calendar full screen"
          className="group block w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left"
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

        {/* Interactive 9-stage milestone strip */}
        <div className="mt-4 rounded-xl bg-sage p-3 ring-1 ring-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-900">9-Stage Telecom Pipeline</span>
            <span className="text-slate-500">
              Stage {activeStage + 1} of 9 · <span className="font-semibold text-brand-700">{STAGES[activeStage]}</span>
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
                    className="flex w-full flex-col gap-1 rounded-md p-1 text-left transition-colors hover:bg-white"
                  >
                    <span
                      className={`h-1.5 w-full rounded-full transition-colors ${
                        state === 'done' ? 'bg-brand-600' : state === 'current' ? 'bg-gold-400' : 'bg-slate-200'
                      }`}
                    />
                    <span className={`text-[9px] leading-tight ${state === 'todo' ? 'text-slate-500' : 'font-medium text-slate-800'}`}>
                      {state === 'done' && <Check className="mr-0.5 inline h-2.5 w-2.5 text-brand-600" aria-hidden="true" />}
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
