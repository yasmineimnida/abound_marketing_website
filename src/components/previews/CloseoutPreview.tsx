import { useState } from 'react';
import { Expand, FileDown, Film, FolderTree, Image as ImageIcon } from 'lucide-react';
import PreviewFrame from './PreviewFrame';
import SectionVideo from '../ui/SectionVideo';
import VideoModal from '../ui/VideoModal';
import ScreenshotLightbox from '../ui/ScreenshotLightbox';
import { BRAND } from '../../config/site';

type View = 'builder-video' | 'export-video' | 'builder-shot';

export default function CloseoutPreview() {
  const [view, setView] = useState<View>('builder-video');
  const [modalOpen, setModalOpen] = useState(false);
  const [shotZoomed, setShotZoomed] = useState(false);

  const isVideo = view !== 'builder-shot';
  const activeVideoSrc = view === 'export-video' ? BRAND.videos.clips.copPdfEngine : BRAND.videos.clips.closeoutBuilder;
  const activePoster = view === 'export-video' ? BRAND.screenshots.pdfExportPreview : BRAND.screenshots.closeoutBuilder;
  const activeTitle =
    view === 'export-video'
      ? 'Export Close-Out Package — Live COP PDF Engine'
      : 'Close-Out Project Builder — Folder Sync & Crew Notes';
  const activeCaption =
    view === 'export-video'
      ? 'Switch templates, Fit/Fill framing, Export Day, and 2×4 grids—then preview the full COP PDF before export.'
      : 'Drag-and-drop folders, add custom folders synced straight to mobile, and review Uploaded Pictures & Crew Notes.';

  return (
    <>
      <PreviewFrame
        header={
          <>
            <div role="group" aria-label="Switch Close-Out preview" className="inline-flex flex-wrap gap-0.5 rounded-lg bg-white/10 p-0.5">
              <button
                type="button"
                aria-pressed={view === 'builder-video'}
                onClick={() => setView('builder-video')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  view === 'builder-video' ? 'bg-brand-400 text-midnight shadow-sm' : 'text-brand-100/80 hover:text-white'
                }`}
              >
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                Builder Video
              </button>
              <button
                type="button"
                aria-pressed={view === 'export-video'}
                onClick={() => setView('export-video')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  view === 'export-video' ? 'bg-brand-400 text-midnight shadow-sm' : 'text-brand-100/80 hover:text-white'
                }`}
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                PDF Export Video
              </button>
              <button
                type="button"
                aria-pressed={view === 'builder-shot'}
                onClick={() => setView('builder-shot')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                  view === 'builder-shot' ? 'bg-brand-400 text-midnight shadow-sm' : 'text-brand-100/80 hover:text-white'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Screenshot
              </button>
            </div>
            {!isVideo && (
              <button
                type="button"
                onClick={() => setShotZoomed(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:border-brand-400/50 hover:text-brand-300"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                Expand
              </button>
            )}
          </>
        }
      >
        {isVideo ? (
          <SectionVideo
            src={activeVideoSrc}
            poster={activePoster}
            label={activeTitle}
            onExpand={() => setModalOpen(true)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setShotZoomed(true)}
            className="block w-full overflow-hidden rounded-xl border border-white/15 bg-midnight text-left"
            aria-label="Inspect Close-Out Builder screenshot full screen"
          >
            <img
              src={BRAND.screenshots.closeoutBuilder}
              alt="Abarca Close-Out Project Builder with drag-and-drop main folders, sub-folders, requirement counts, and uploaded photos"
              width={2880}
              height={1800}
              className="block h-auto w-full animate-fade-in"
              loading="lazy"
            />
          </button>
        )}
        <p className="mt-3 flex items-center gap-1.5 text-xs text-brand-100/80">
          <FolderTree className="h-3.5 w-3.5 shrink-0 text-brand-400" aria-hidden="true" />
          {activeCaption}
        </p>
      </PreviewFrame>

      <VideoModal
        open={modalOpen}
        mp4Src={activeVideoSrc}
        poster={activePoster}
        title={activeTitle}
        caption={activeCaption}
        onClose={() => setModalOpen(false)}
      />

      <ScreenshotLightbox
        src={shotZoomed ? BRAND.screenshots.closeoutBuilder : null}
        alt="Abarca Close-Out Project Builder"
        caption={activeCaption}
        onClose={() => setShotZoomed(false)}
      />
    </>
  );
}
