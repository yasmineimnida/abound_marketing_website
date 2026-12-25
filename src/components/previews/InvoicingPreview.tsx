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
    'Invoice Status Tracker — Monitor billing lifecycles, payment settlements, email delivery status, and automated client & subcontractor reminders.';

  return (
    <>
      <PreviewFrame title="Invoice Status Tracker & Billing" badge="Live app view">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-600">
            Invoice Generator, Invoice Tracker, Subcontractor Billing &amp; Reports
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
          aria-label="Inspect Invoice Status Tracker full screen"
          className="group block w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50 text-left"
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
        <p className="mt-3 text-xs text-slate-500">{caption}</p>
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
