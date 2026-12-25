import { useState } from 'react';
import { Expand } from 'lucide-react';
import PreviewFrame from './PreviewFrame';
import ScreenshotLightbox from '../ui/ScreenshotLightbox';
import { BRAND } from '../../config/site';

const SCREENS = [
  {
    id: 'home',
    title: 'Field Home & Pre-Departure Check',
    src: BRAND.screenshots.mobileHomePredeparture,
    alt: 'Abarca Android Field Operations Portal showing the Ready to leave the site Pre-Departure Check banner, Projects, Assigned Activity, Close-Out Photos, Site Forms, and Notes',
    caption: 'Field Operations Portal — Pre-Departure Check flags missing shots before crews leave a cell site.',
  },
  {
    id: 'queue',
    title: 'Offline-Resilient Upload Queue',
    src: BRAND.screenshots.mobileUploadQueue,
    alt: 'Abarca Android Upload Queue showing Wi-Fi only video toggle and per-attachment Resume, Pause, Upload Now, and Retry controls',
    caption: 'Upload Queue — Per-attachment pause, resume, retry, and Wi-Fi-only video controls for low-signal sites.',
  },
] as const;

export default function MobilePreview() {
  const [zoomed, setZoomed] = useState<(typeof SCREENS)[number] | null>(null);

  return (
    <>
      <PreviewFrame title="Abarca Android · Field Crew App" badge="Live app views">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {SCREENS.map((screen) => (
            <div key={screen.id} className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => setZoomed(screen)}
                aria-label={`Inspect ${screen.title} full screen`}
                className="group relative w-full max-w-[235px] rounded-[2rem] bg-slate-900 p-1.5 shadow-xl shadow-slate-900/15 ring-1 ring-slate-900/10 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="overflow-hidden rounded-[1.6rem] bg-white">
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    width={780}
                    height={1688}
                    className="block h-auto w-full"
                    loading="lazy"
                  />
                </div>
                <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Expand className="h-3 w-3" aria-hidden="true" /> Zoom
                </span>
              </button>
              <p className="mt-3 text-center text-xs font-semibold text-slate-900">{screen.title}</p>
              <p className="mt-0.5 max-w-[240px] text-center text-[11px] leading-relaxed text-slate-500">{screen.caption}</p>
            </div>
          ))}
        </div>
      </PreviewFrame>

      <ScreenshotLightbox
        src={zoomed?.src ?? null}
        alt={zoomed?.alt ?? ''}
        caption={zoomed?.caption}
        onClose={() => setZoomed(null)}
      />
    </>
  );
}
