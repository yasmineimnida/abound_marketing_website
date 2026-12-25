import { Camera, ClipboardCheck, FileDown, ScanBarcode, ShieldCheck } from 'lucide-react';
import { BRAND } from '../../config/site';

const FLOATING_ICONS = [
  { icon: Camera, offset: 'top-2 left-[8%]', lineH: 'h-16', color: 'from-brand-400 to-brand-500 text-midnight' },
  { icon: ClipboardCheck, offset: '-top-3 left-[30%]', lineH: 'h-20', color: 'from-gold-300 to-gold-400 text-midnight' },
  { icon: ScanBarcode, offset: '-top-5 left-[53%]', lineH: 'h-24', color: 'from-brand-400 to-teal-400 text-midnight' },
  { icon: FileDown, offset: '-top-1 left-[76%]', lineH: 'h-16', color: 'from-gold-300 to-gold-500 text-midnight' },
] as const;

/**
 * Calm, steady 3-card staggered vertical portrait Hero composition (no mouse-following tilt).
 */
export default function HeroStage3D() {
  return (
    <div className="relative mx-auto w-full max-w-2xl pt-6 sm:pt-10">
      <div
        aria-hidden="true"
        className="animate-aurora-alt pointer-events-none absolute -inset-6 -z-10 rounded-full bg-radial from-brand-400/32 via-gold-400/16 to-transparent blur-3xl"
      />

      <div className="grid grid-cols-3 items-end gap-3 sm:gap-4">
        {/* Card 1 — Vibrant Golden-Hour 5G Tower Portrait */}
        <div
          style={{ animationDelay: '160ms' }}
          className="animate-panel-enter relative aspect-[9/15] overflow-hidden rounded-3xl border border-white/20 bg-midnight-soft shadow-2xl shadow-black/50"
        >
          <img
            src={BRAND.backgrounds.heroTower}
            alt="Sunlit 5G telecommunications tower at golden hour"
            className="h-full w-full object-cover object-[76%_50%]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent to-transparent" />
          <div className="absolute inset-x-2.5 bottom-3 rounded-2xl border border-white/15 bg-midnight/65 p-2.5 backdrop-blur-md">
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-400 sm:text-[11px]">9-Stage Pipeline</p>
            <p className="mt-0.5 text-[10px] leading-tight text-white/90 sm:text-xs">NTP to Pole Power Up</p>
          </div>
        </div>

        {/* Card 2 (Center Elevated) — Mobile App with Connected Feature Icons */}
        <div style={{ animationDelay: '260ms' }} className="animate-panel-enter relative -translate-y-6 sm:-translate-y-10">
          <div className="pointer-events-none relative h-20 w-full sm:h-24" aria-hidden="true">
            {FLOATING_ICONS.map(({ icon: Icon, offset, lineH, color }, idx) => (
              <div
                key={idx}
                className={`absolute flex flex-col items-center ${offset} ${idx % 2 === 0 ? 'animate-float-slow' : 'animate-float-reverse'} motion-reduce:animate-none`}
              >
                <span
                  className={`relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br shadow-[0_10px_24px_-4px_rgba(0,208,104,0.5)] ring-2 ring-white/80 sm:h-11 sm:w-11 ${color}`}
                >
                  {idx === 0 && (
                    <span className="animate-signal-ring absolute inset-0 rounded-xl border border-brand-400" />
                  )}
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <span className={`w-px bg-gradient-to-b from-brand-300/90 to-transparent ${lineH}`} />
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-3xl border-2 border-brand-400/50 bg-slate-950 p-1.5 shadow-[0_28px_60px_-14px_rgba(0,208,104,0.35)]">
            <div className="overflow-hidden rounded-[1.25rem] bg-white">
              <img
                src={BRAND.screenshots.mobileHomePredeparture}
                alt="Abarca Android Field Operations Portal with Pre-Departure Check and Close-Out Photos"
                width={780}
                height={1688}
                className="block h-auto w-full"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        {/* Card 3 — Steel Tower + Live COP Export Preview */}
        <div
          style={{ animationDelay: '360ms' }}
          className="animate-panel-enter relative aspect-[9/15] overflow-hidden rounded-3xl border border-white/20 bg-midnight-soft shadow-2xl shadow-black/50"
        >
          <img
            src={BRAND.backgrounds.infraTower}
            alt="Telecommunications tower antennas and microwave dishes"
            className="h-full w-full object-cover object-[24%_45%]"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/95 via-brand-800/35 to-transparent" />
          <div className="absolute inset-x-2.5 bottom-3 space-y-2">
            <div className="overflow-hidden rounded-xl border border-white/20 bg-white shadow-lg">
              <img
                src={BRAND.screenshots.pdfExportPreview}
                alt="Abarca 1-Click Close-Out Package PDF export options"
                width={2880}
                height={1800}
                className="block h-auto w-full"
              />
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-midnight/75 px-2.5 py-2 backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
              <span className="truncate text-[10px] font-semibold text-white sm:text-[11px]">1-Click COP PDF</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
