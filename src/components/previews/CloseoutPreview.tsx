import { useState } from 'react';
import { Expand, FileDown, FolderTree } from 'lucide-react';
import PreviewFrame from './PreviewFrame';
import ScreenshotLightbox from '../ui/ScreenshotLightbox';
import { BRAND } from '../../config/site';

type View = 'builder' | 'export';

const VIEWS: Record<View, { label: string; src: string; alt: string; caption: string }> = {
  builder: {
    label: 'Folder Builder',
    src: BRAND.screenshots.closeoutBuilder,
    alt: 'Abarca Close-Out Project Builder with drag-and-drop main folders, sub-folders, requirement counts, and uploaded photos',
    caption: 'Drag-and-drop folder hierarchy synced directly to mobile crews.',
  },
  export: {
    label: 'PDF Export Options',
    src: BRAND.screenshots.pdfExportPreview,
    alt: 'Abarca Export Close-Out Package dialog showing PDF layout templates, Fit vs Fill sizing, Export Day selector, and 2×4 photo grid organization',
    caption: 'Choose layout template, Fit/Fill framing, Export Day, and photo grid presets.',
  },
};

export default function CloseoutPreview() {
  const [view, setView] = useState<View>('builder');
  const [zoomed, setZoomed] = useState(false);
  const current = VIEWS[view];

  return (
    <>
      <PreviewFrame
        header={
          <>
            <div role="group" aria-label="Switch Close-Out screen" className="inline-flex rounded-lg bg-white/10 p-0.5">
              <button
                type="button"
                aria-pressed={view === 'builder'}
                onClick={() => setView('builder')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  view === 'builder' ? 'bg-brand-400 text-midnight shadow-sm' : 'text-brand-100/80 hover:text-white'
                }`}
              >
                <FolderTree className="h-3.5 w-3.5" aria-hidden="true" />
                {VIEWS.builder.label}
              </button>
              <button
                type="button"
                aria-pressed={view === 'export'}
                onClick={() => setView('export')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  view === 'export' ? 'bg-brand-400 text-midnight shadow-sm' : 'text-brand-100/80 hover:text-white'
                }`}
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                {VIEWS.export.label}
              </button>
            </div>
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-brand-400/50 hover:text-brand-300"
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
          className="group block w-full overflow-hidden rounded-xl border border-white/15 bg-midnight text-left"
          aria-label={`Inspect ${current.label} full screen`}
        >
          <img
            key={view}
            src={current.src}
            alt={current.alt}
            width={2880}
            height={1800}
            className="block h-auto w-full animate-fade-in transition-transform duration-300 group-hover:scale-[1.01]"
            loading="lazy"
          />
        </button>
        <p className="mt-3 text-xs text-brand-100/80">{current.caption}</p>
      </PreviewFrame>

      <ScreenshotLightbox
        src={zoomed ? current.src : null}
        alt={current.alt}
        caption={current.caption}
        onClose={() => setZoomed(false)}
      />
    </>
  );
}
