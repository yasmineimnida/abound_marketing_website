import { useState } from 'react';
import { Check, Expand, Film, Image as ImageIcon } from 'lucide-react';
import PreviewFrame from './PreviewFrame';
import SectionVideo from '../ui/SectionVideo';
import VideoModal from '../ui/VideoModal';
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
  const [view, setView] = useState<'video' | 'shot'>('video');
  const [modalOpen, setModalOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const alt =
    'Abarca Weekly Project Calendar displaying scheduled crews, End-of-Week Finished and Not Yet Finish status badges, and a Send via Outlook button';
  const caption =
    'Track every site across 9 standardized telecom stages, manage the Weekly Project Calendar, and send Outlook-ready schedules.';

  return (
    <>
      <PreviewFrame
        header={
          <>
            <div role="group" aria-label="Switch Pipeline preview" className="inline-flex rounded-lg bg-white/10 p-0.5">
              <button
                type="button"
                aria-pressed={view === 'video'}
                onClick={() => setView('video')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  view === 'video' ? 'bg-brand-400 text-midnight shadow-sm' : 'text-brand-100/80 hover:text-white'
                }`}
              >
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                Live Video
              </button>
              <button
                type="button"
                aria-pressed={view === 'shot'}
                onClick={() => setView('shot')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  view === 'shot' ? 'bg-brand-400 text-midnight shadow-sm' : 'text-brand-100/80 hover:text-white'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Calendar View
              </button>
            </div>
            {view === 'shot' && (
              <button
                type="button"
                onClick={() => setZoomed(true)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-brand-400/50 hover:text-brand-300"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                Expand
              </button>
            )}
          </>
        }
      >
        {view === 'video' ? (
          <SectionVideo
            src={BRAND.videos.clips.pipelineCalendar}
            poster={BRAND.screenshots.deploymentCalendar}
            label="9-Stage Pipeline and Weekly Project Calendar Demo"
            onExpand={() => setModalOpen(true)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label="Inspect Weekly Project Calendar full screen"
            className="block w-full overflow-hidden rounded-xl border border-white/15 bg-midnight text-left"
          >
            <img
              src={BRAND.screenshots.deploymentCalendar}
              alt={alt}
              width={2880}
              height={1800}
              className="block h-auto w-full"
              loading="lazy"
            />
          </button>
        )}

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

      <VideoModal
        open={modalOpen}
        mp4Src={BRAND.videos.clips.pipelineCalendar}
        poster={BRAND.screenshots.deploymentCalendar}
        title="9-Stage Pipeline & Weekly Project Calendar"
        caption={caption}
        onClose={() => setModalOpen(false)}
      />

      <ScreenshotLightbox
        src={zoomed ? BRAND.screenshots.deploymentCalendar : null}
        alt={alt}
        caption={caption}
        onClose={() => setZoomed(false)}
      />
    </>
  );
}
