import { useState } from 'react';
import { Expand } from 'lucide-react';
import PreviewFrame from './PreviewFrame';
import ScreenshotLightbox from '../ui/ScreenshotLightbox';
import { BRAND } from '../../config/site';

export default function InvoicingPreview() {
  const [zoomed, setZoomed] = useState(false);

  const alt =
    'Abarca Invoice Status Tracker dashboard showing total tracked invoices, sent/paid/overdue summary cards, status filters, and email reminder tracking';
  const caption =
    'Track billing lifecycles, payment settlements, email delivery status, and automated client & subcontractor reminders.';

  return (
    <>
      <PreviewFrame
        header={
          <>
            <span className="text-xs font-semibold text-white">Invoice Status Tracker</span>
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
          aria-label="Inspect Invoice Status Tracker full screen"
          className="group block w-full overflow-hidden rounded-xl border border-white/15 bg-midnight text-left"
        >
          <img
            src={BRAND.screenshots.invoicingDashboard}
            alt={alt}
            width={2880}
            height={1800}
            className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.01]"
            loading="lazy"
          />
        </button>
        <p className="mt-3 text-xs text-brand-100/80">{caption}</p>
      </PreviewFrame>

      <ScreenshotLightbox
        src={zoomed ? BRAND.screenshots.invoicingDashboard : null}
        alt={alt}
        caption={caption}
        onClose={() => setZoomed(false)}
      />
    </>
  );
}
