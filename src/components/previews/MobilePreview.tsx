import { useState } from 'react';
import { Expand, Film, Smartphone } from 'lucide-react';
import PreviewFrame from './PreviewFrame';
import SectionVideo from '../ui/SectionVideo';
import VideoModal from '../ui/VideoModal';
import ScreenshotLightbox from '../ui/ScreenshotLightbox';
import TiltCard from '../ui/TiltCard';
import { BRAND } from '../../config/site';

const SCREENS = [
  {
    id: 'home',
    title: 'Field Home & Pre-Departure Check',
    src: BRAND.screenshots.mobileHomePredeparture,
    alt: 'Abarca Android Field Operations Portal showing the Ready to leave the site Pre-Departure Check banner, Projects, Assigned Activity, Close-Out Photos, Site Forms, and Notes',
    caption: 'Pre-Departure Check flags missing close-out shots before crews leave a site.',
  },
  {
    id: 'queue',
    title: 'Offline-Resilient Upload Queue',
    src: BRAND.screenshots.mobileUploadQueue,
    alt: 'Abarca Android Upload Queue showing Wi-Fi only video toggle and per-attachment Resume, Pause, Upload Now, and Retry controls',
    caption: 'Per-attachment pause, resume, retry, and Wi-Fi-only video controls for weak signal.',
  },
] as const;

export default function MobilePreview() {
  const [view, setView] = useState<'video' | 'screens'>('video');
  const [modalOpen, setModalOpen] = useState(false);
  const [zoomed, setZoomed] = useState<(typeof SCREENS)[number] | null>(null);

  return (
    <>
      <PreviewFrame
        header={
          <div role="group" aria-label="Switch Mobile App preview" className="inline-flex rounded-lg bg-white/10 p-0.5">
            <button
              type="button"
              aria-pressed={view === 'video'}
              onClick={() => setView('video')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                view === 'video' ? 'bg-brand-400 text-midnight shadow-sm' : 'text-brand-100/80 hover:text-white'
              }`}
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              App Walkthrough
            </button>
            <button
              type="button"
              aria-pressed={view === 'screens'}
              onClick={() => setView('screens')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                view === 'screens' ? 'bg-brand-400 text-midnight shadow-sm' : 'text-brand-100/80 hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              Side-by-Side Screens
            </button>
          </div>
        }
      >
        {view === 'video' ? (
          <>
            <SectionVideo
              src={BRAND.videos.clips.mobileApp}
              poster={BRAND.videos.poster}
              label="Abarca Android Field Crew App Walkthrough"
              onExpand={() => setModalOpen(true)}
            />
            <p className="mt-3 text-xs text-brand-100/80">
              Live mobile walkthrough: Pre-Departure Check, 9-Stage Progress, Site Equipment Forms, and Offline-Resilient Upload Queue.
            </p>
          </>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {SCREENS.map((screen) => (
              <div key={screen.id} className="flex flex-col items-center">
                <TiltCard className="w-full max-w-[235px] rounded-[1.85rem]">
                  <button
                    type="button"
                    onClick={() => setZoomed(screen)}
                    aria-label={`Inspect ${screen.title} full screen`}
                    className="group relative block w-full rounded-[1.85rem] border border-brand-400/35 bg-slate-950 p-1.5 shadow-2xl shadow-black/55"
                  >
                    <div className="overflow-hidden rounded-[1.5rem] bg-midnight">
                      <img
                        src={screen.src}
                        alt={screen.alt}
                        width={780}
                        height={1688}
                        className="block h-auto w-full"
                        loading="lazy"
                      />
                    </div>
                    <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-midnight/85 px-2 py-1 text-[10px] font-medium text-white opacity-0 ring-1 ring-white/20 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                      <Expand className="h-3 w-3" aria-hidden="true" /> Zoom
                    </span>
                  </button>
                </TiltCard>
                <p className="mt-3.5 text-center text-xs font-semibold text-white">{screen.title}</p>
                <p className="mt-0.5 max-w-[240px] text-center text-[11px] leading-relaxed text-brand-100/75">{screen.caption}</p>
              </div>
            ))}
          </div>
        )}
      </PreviewFrame>

      <VideoModal
        open={modalOpen}
        mp4Src={BRAND.videos.clips.mobileApp}
        poster={BRAND.videos.poster}
        title="Abarca Android Field Crew App — On-Site Walkthrough"
        caption="Pre-Departure Check, Close-Out Photos, Site Equipment Forms, and Offline-Resilient Upload Queue."
        onClose={() => setModalOpen(false)}
      />

      <ScreenshotLightbox
        src={zoomed?.src ?? null}
        alt={zoomed?.alt ?? ''}
        caption={zoomed?.caption}
        onClose={() => setZoomed(null)}
      />
    </>
  );
}
