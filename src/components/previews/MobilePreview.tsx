import { useState } from 'react';
import { Expand } from 'lucide-react';
import PreviewFrame from './PreviewFrame';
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
  const [zoomed, setZoomed] = useState<(typeof SCREENS)[number] | null>(null);

  return (
    <>
      <PreviewFrame header={<span className="text-xs font-semibold text-white">Abarca Android Field Crew App</span>}>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {SCREENS.map((screen) => (
            <div key={screen.id} className="flex flex-col items-center">
              <TiltCard maxTilt={8} lift={12} glare="dark" className="w-full max-w-[235px] rounded-[1.85rem]">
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
