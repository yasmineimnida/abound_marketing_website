import { useState } from 'react';
import { Expand, Film, Image as ImageIcon } from 'lucide-react';
import PreviewFrame from './PreviewFrame';
import SectionVideo from '../ui/SectionVideo';
import VideoModal from '../ui/VideoModal';
import ScreenshotLightbox from '../ui/ScreenshotLightbox';
import { BRAND } from '../../config/site';

export default function InvoicingPreview() {
  const [view, setView] = useState<'video' | 'shot'>('video');
  const [modalOpen, setModalOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const alt =
    'Abarca Invoice Status Tracker dashboard showing total tracked invoices, sent/paid/overdue summary cards, status filters, and email reminder tracking';
  const caption =
    'Multi-step Invoice Generator, Invoice Status Tracker, and Subcontractor Accounts Payable in one ledger.';

  return (
    <>
      <PreviewFrame
        header={
          <>
            <div role="group" aria-label="Switch Invoicing preview" className="inline-flex rounded-lg bg-white/10 p-0.5">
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
                Tracker View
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
            src={BRAND.videos.clips.invoicing}
            poster={BRAND.screenshots.invoicingDashboard}
            label="Invoice Generator, Tracker, and Subcontractor Billing Demo"
            onExpand={() => setModalOpen(true)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label="Inspect Invoice Status Tracker full screen"
            className="block w-full overflow-hidden rounded-xl border border-white/15 bg-midnight text-left"
          >
            <img
              src={BRAND.screenshots.invoicingDashboard}
              alt={alt}
              width={2880}
              height={1800}
              className="block h-auto w-full"
              loading="lazy"
            />
          </button>
        )}
        <p className="mt-3 text-xs text-brand-100/80">{caption}</p>
      </PreviewFrame>

      <VideoModal
        open={modalOpen}
        mp4Src={BRAND.videos.clips.invoicing}
        poster={BRAND.screenshots.invoicingDashboard}
        title="Invoice Generator, Tracker & Subcontractor Billing"
        caption={caption}
        onClose={() => setModalOpen(false)}
      />

      <ScreenshotLightbox
        src={zoomed ? BRAND.screenshots.invoicingDashboard : null}
        alt={alt}
        caption={caption}
        onClose={() => setZoomed(false)}
      />
    </>
  );
}
