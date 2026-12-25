import { useState } from 'react';
import { CalendarDays, Download, Expand, History, LayoutGrid, PlayCircle } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import PhotoTile, { type CopPhotoKey } from './ui/PhotoTile';
import ScreenshotLightbox from './ui/ScreenshotLightbox';
import VideoModal from './ui/VideoModal';
import TiltCard from './ui/TiltCard';
import Reveal from './ui/Reveal';
import SignalWaves from './ui/SignalWaves';
import { BRAND } from '../config/site';

const PRESETS = [
  { cols: 2, rows: 2 },
  { cols: 2, rows: 3 },
  { cols: 2, rows: 4 },
  { cols: 3, rows: 3 },
] as const;

const DAYS = [
  { day: 1, label: 'Day 1 · Mon' },
  { day: 2, label: 'Day 2 · Tue' },
  { day: 3, label: 'Day 3 · Wed' },
];

const PHOTOS: { label: string; day: number; photo: CopPhotoKey }[] = [
  { label: 'Foundation Pad — Pour', day: 1, photo: 'foundationPad' },
  { label: 'Anchor Bolts & Ground', day: 1, photo: 'anchorBolts' },
  { label: 'Sector Antenna Mount', day: 1, photo: 'antennaSector' },
  { label: 'RRU & Coax Jumpers', day: 2, photo: 'rruJumpers' },
  { label: 'Monopole Coax Clamps', day: 2, photo: 'mastClamps' },
  { label: 'H-Frame Utility Rack', day: 2, photo: 'compoundRack' },
  { label: 'Tower Elevation — North', day: 2, photo: 'towerOverview' },
  { label: 'Microwave & Rigging', day: 3, photo: 'microwaveArray' },
  { label: 'Sector Panel — Final', day: 3, photo: 'antennaSector' },
  { label: 'Compound Pad — Final', day: 3, photo: 'foundationPad' },
  { label: 'Tower Overview — South', day: 3, photo: 'towerOverview' },
  { label: 'Utility Conduit Check', day: 3, photo: 'compoundRack' },
];

type Scope = 'all' | 'day';
type Template = 'Abound' | 'Client Standard';

function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
  render,
}: {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  render?: (v: T) => string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-xl border border-white/10 bg-midnight/70 p-1">
      {options.map((opt) => {
        const checked = opt === value;
        return (
          <button
            key={String(opt)}
            type="button"
            role="radio"
            aria-checked={checked}
            onClick={() => onChange(opt)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all sm:text-[13px] ${
              checked
                ? 'bg-gradient-to-r from-brand-400 to-brand-500 text-midnight shadow-sm'
                : 'text-brand-100/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            {render ? render(opt) : String(opt)}
          </button>
        );
      })}
    </div>
  );
}

export default function InteractivePdfPreview() {
  const [presetIdx, setPresetIdx] = useState(2);
  const [scope, setScope] = useState<Scope>('all');
  const [day, setDay] = useState(2);
  const [framing, setFraming] = useState<'fit' | 'fill'>('fit');
  const [template, setTemplate] = useState<Template>('Abound');
  const [page, setPage] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [showExportShot, setShowExportShot] = useState(false);
  const [showExportVideo, setShowExportVideo] = useState(false);

  const { cols, rows } = PRESETS[presetIdx];
  const perPage = cols * rows;
  const photos = scope === 'all' ? PHOTOS : PHOTOS.filter((p) => p.day === day);
  const pages = Math.max(1, Math.ceil(photos.length / perPage));
  const current = Math.min(page, pages - 1);
  const visible = photos.slice(current * perPage, current * perPage + perPage);
  const cells = Array.from({ length: perPage }, (_, i) => visible[i]);
  const scopeLabel = scope === 'all' ? 'All Days' : DAYS.find((d) => d.day === day)!.label;
  const isAbound = template === 'Abound';

  const exportDemo = () =>
    setHistory((h) => [`${scopeLabel} · ${cols}×${rows} · ${framing === 'fit' ? 'Fit' : 'Fill'} · ${pages} pg`, ...h].slice(0, 3));

  return (
    <section id="closeout-pdf" aria-labelledby="pdf-heading" className="relative isolate overflow-x-clip bg-midnight py-20 sm:py-28">
      <img
        src={BRAND.backgrounds.heroTower}
        alt=""
        aria-hidden="true"
        className="photo-fade-y pointer-events-none absolute inset-0 -z-30 h-full w-full object-cover object-center opacity-42 select-none"
        loading="lazy"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-midnight via-midnight/68 to-midnight"
        aria-hidden="true"
      />
      <SignalWaves className="wave-fade absolute inset-x-0 bottom-6 -z-10 h-56 w-full opacity-75" flip />
      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            id="pdf-heading"
            tone="dark"
            eyebrow="Automated Close-Out PDF Engine"
            title={
              <>
                Client-ready COP PDFs, <span className="text-gradient-vibrant">laid out your way.</span>
              </>
            }
            description="Pick a photo grid, choose All Days or a Specific Day, and watch the page reorganize live. Preview the full document in-browser before exporting."
          />
        </Reveal>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          {/* Dark frosted glass controls */}
          <Reveal delay={80} variant="left">
            <div className="glass-dark space-y-6 rounded-2xl p-5 sm:p-7">
              <div>
                <p className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-white">
                  <LayoutGrid className="h-4 w-4 text-brand-400" aria-hidden="true" /> Photo grid (Columns × Rows)
                </p>
                <Segmented
                  label="Photo grid preset"
                  options={[0, 1, 2, 3] as const}
                  value={presetIdx as 0 | 1 | 2 | 3}
                  onChange={(v) => {
                    setPresetIdx(v);
                    setPage(0);
                  }}
                  render={(v) => `${PRESETS[v].cols}×${PRESETS[v].rows}`}
                />
                <p className="mt-2 text-xs text-brand-100/70">
                  The full product supports presets from 1×1 through 4×2 plus custom Columns × Rows. 2×4 is the standard Pre &amp; Post layout.
                </p>
              </div>

              <div>
                <p className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-white">
                  <CalendarDays className="h-4 w-4 text-brand-400" aria-hidden="true" /> Export by day
                </p>
                <Segmented
                  label="Export scope"
                  options={['all', 'day'] as const}
                  value={scope}
                  onChange={(v) => {
                    setScope(v);
                    setPage(0);
                  }}
                  render={(v) => (v === 'all' ? 'All Days' : 'Specific Day')}
                />
                {scope === 'day' && (
                  <div className="mt-3 animate-fade-in">
                    <Segmented
                      label="Field upload day"
                      options={[1, 2, 3] as const}
                      value={day as 1 | 2 | 3}
                      onChange={(v) => {
                        setDay(v);
                        setPage(0);
                      }}
                      render={(v) => DAYS[v - 1].label}
                    />
                  </div>
                )}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="mb-2.5 text-sm font-semibold text-white">Photo framing</p>
                  <Segmented
                    label="Photo framing"
                    options={['fit', 'fill'] as const}
                    value={framing}
                    onChange={setFraming}
                    render={(v) => (v === 'fit' ? 'Fit' : 'Fill')}
                  />
                </div>
                <div>
                  <p className="mb-2.5 text-sm font-semibold text-white">Report template</p>
                  <Segmented
                    label="Report template"
                    options={['Abound', 'Client Standard'] as const}
                    value={template}
                    onChange={setTemplate}
                  />
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-4 text-sm sm:grid-cols-4">
                {[
                  ['Scope', scopeLabel],
                  ['Photos', String(photos.length)],
                  ['Grid', `${cols}×${rows}`],
                  ['Pages', String(pages)],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[11px] uppercase tracking-wide text-brand-200/75">{k}</dt>
                    <dd className="mt-0.5 font-semibold text-white">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={exportDemo}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-brand-400 to-brand-500 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-midnight shadow-[0_10px_28px_-6px_rgba(0,208,104,0.5)] transition-colors hover:brightness-110"
                >
                  <Download className="h-4 w-4" aria-hidden="true" /> Export COP (demo)
                </button>
                <button
                  type="button"
                  onClick={() => setShowExportVideo(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-brand-400/40 bg-brand-400/15 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-brand-300 transition-colors hover:bg-brand-400/25"
                >
                  <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" /> Watch Live Export
                </button>
                <button
                  type="button"
                  onClick={() => setShowExportShot(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:border-brand-400/60 hover:bg-white/15"
                >
                  <Expand className="h-3.5 w-3.5" aria-hidden="true" /> Export Dialog
                </button>
              </div>

              {history.length > 0 && (
                <div className="animate-fade-in" aria-live="polite">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-brand-200">
                    <History className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" /> Export history
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {history.map((h, i) => (
                      <li key={h + i} className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs text-white/90">
                        {h} <span className="text-brand-300">· {i === 0 ? 'just now' : 'earlier'}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Reveal>

          {/* Live COP PDF sheet */}
          <Reveal delay={180} variant="right" className="relative mx-auto w-full max-w-[440px]">
            <TiltCard maxTilt={8} lift={12} glare="dark" className="rounded-xl">
              <div
                className="pointer-events-none absolute inset-x-4 -bottom-3 top-3 rounded-xl border border-brand-400/25 bg-brand-900/50 backdrop-blur-sm"
                style={{ transform: 'translateZ(-18px)' }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-x-8 -bottom-5 top-5 rounded-xl border border-brand-400/15 bg-brand-900/35"
                style={{ transform: 'translateZ(-34px)' }}
                aria-hidden="true"
              />
              <figure
                className="relative flex aspect-[8.5/11] flex-col rounded-xl bg-[#eef6f1] p-[5%] shadow-[0_30px_65px_-18px_rgba(0,0,0,0.65)] ring-1 ring-brand-300/35"
                aria-label={`Close-Out PDF page preview: ${scopeLabel}, ${cols} by ${rows} grid, ${framing} framing, page ${current + 1} of ${pages}`}
              >
                {/* Header */}
                <div className={`flex items-center justify-between rounded px-2.5 py-1.5 ${isAbound ? 'bg-brand-600 text-white' : 'bg-midnight-soft text-white'}`}>
                  {isAbound ? (
                    <span className="inline-flex items-center gap-1.5">
                      <img src={BRAND.logoWhiteSrc} alt="Abarca" width={453} height={154} className="h-3.5 w-auto object-contain" />
                      <span className="text-[8px] font-semibold tracking-wide text-brand-100 sm:text-[9px]">· CLOSE-OUT PACKAGE</span>
                    </span>
                  ) : (
                    <span className="text-[9px] font-semibold tracking-wide sm:text-[10px]">CLIENT STANDARD · CLOSE-OUT PACKAGE</span>
                  )}
                  <span className={`text-[8px] sm:text-[9px] ${isAbound ? 'text-gold-300' : 'text-brand-200'}`}>{scopeLabel}</span>
                </div>
                <div className="mt-1.5 grid grid-cols-3 gap-1 border-b border-brand-200 pb-1.5 text-[7px] text-brand-800/80 sm:text-[8px]">
                  <span>
                    Site: <b className="font-semibold text-brand-900">A-102</b>
                  </span>
                  <span>Folder: Equipment Install</span>
                  <span className="text-right">Pre &amp; Post</span>
                </div>

                {/* Grid */}
                <div
                  key={`${presetIdx}-${scope}-${day}-${current}`}
                  className="mt-2 grid min-h-0 flex-1 animate-fade-in gap-1.5"
                  style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}
                >
                  {cells.map((p, i) =>
                    p ? (
                      <div
                        key={p.label}
                        style={{ animationDelay: `${i * 35}ms` }}
                        className="animate-cell-pop flex min-h-0 flex-col overflow-hidden rounded-sm bg-white/95 ring-1 ring-brand-200/80"
                      >
                        <PhotoTile photo={p.photo} alt={p.label} framing={framing} className="min-h-0 flex-1" />
                        <div className="flex items-center justify-between gap-1 bg-brand-50/90 px-1 py-0.5">
                          <span className="truncate text-[6.5px] font-medium text-brand-900 sm:text-[7.5px]">{p.label}</span>
                          <span className="shrink-0 text-[6px] text-brand-700 sm:text-[7px]">D{p.day}</span>
                        </div>
                      </div>
                    ) : (
                      <div key={`empty-${i}`} className="rounded-sm border border-dashed border-brand-300/60" aria-hidden="true" />
                    ),
                  )}
                </div>

                {/* Footer */}
                <div className="mt-2 flex items-center justify-between border-t border-brand-200 pt-1.5 text-[7px] text-brand-800/80 sm:text-[8px]">
                  <span>Generated by Abarca</span>
                  <span>
                    Page {current + 1} of {pages}
                  </span>
                </div>
              </figure>
            </TiltCard>

            {pages > 1 && (
              <div className="relative mt-7 flex items-center justify-center gap-2">
                {Array.from({ length: pages }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPage(i)}
                    aria-label={`View page ${i + 1}`}
                    aria-current={i === current ? 'page' : undefined}
                    className={`h-8 min-w-8 rounded-lg px-2 text-xs font-bold transition-all ${
                      i === current
                        ? 'bg-brand-400 text-midnight shadow-md shadow-brand-400/40'
                        : 'glass-dark text-white hover:border-brand-400/60'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </div>
      <VideoModal
        open={showExportVideo}
        mp4Src={BRAND.videos.clips.copPdfEngine}
        poster={BRAND.screenshots.pdfExportPreview}
        title="Automated Close-Out Package (COP) PDF Engine — Live Demo"
        caption="Select Abound or Client Standard templates, Fit/Fill framing, Export by Day, 2×4 grids, and inspect the full in-browser preview."
        onClose={() => setShowExportVideo(false)}
      />
      <ScreenshotLightbox
        src={showExportShot ? BRAND.screenshots.pdfExportPreview : null}
        alt="Abarca Export Close-Out Package dialog showing PDF layout templates, Fit vs Fill sizing, Export Day selector, and 2×4 photo grid organization"
        caption="Real Abarca Export Close-Out Package dialog — Site Info, PDF Layout, Media Sizing, Export Day, and Photo Organization."
        onClose={() => setShowExportShot(false)}
      />
    </section>
  );
}
