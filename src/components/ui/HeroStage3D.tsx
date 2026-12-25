import { useRef, type PointerEvent } from 'react';
import { Camera, ClipboardCheck, FileDown, ScanBarcode, ShieldCheck } from 'lucide-react';
import { BRAND } from '../../config/site';

const FLOATING_ICONS = [
  { icon: Camera, label: 'Close-Out Photos', offset: 'top-2 left-[8%]', lineH: 'h-16', color: 'from-brand-400 to-brand-500 text-midnight' },
  { icon: ClipboardCheck, label: 'Pre-Departure Check', offset: '-top-3 left-[30%]', lineH: 'h-20', color: 'from-gold-300 to-gold-400 text-midnight' },
  { icon: ScanBarcode, label: 'Serial Scanner', offset: '-top-5 left-[53%]', lineH: 'h-24', color: 'from-brand-400 to-teal-400 text-midnight' },
  { icon: FileDown, label: '1-Click COP PDF', offset: '-top-1 left-[76%]', lineH: 'h-16', color: 'from-gold-300 to-gold-500 text-midnight' },
] as const;

/**
 * Pathwave-inspired 3-card staggered vertical portrait Hero composition in interactive 3D:
 * - Card 1: Vibrant sunlit 5G telecom tower portrait
 * - Card 2 (Center elevated): Interactive Abarca mobile app with glowing floating icon tiles & callout lines
 * - Card 3: Dramatic upward steel tower + live COP export card
 */
export default function HeroStage3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-py * 10).toFixed(2);
    const ry = (px * 12).toFixed(2);

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--stage-rx', `${rx}deg`);
      el.style.setProperty('--stage-ry', `${ry}deg`);
    });
  };

  const onPointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--stage-rx', '2deg');
    el.style.setProperty('--stage-ry', '-5deg');
  };

  return (
    <div
      className="relative mx-auto w-full max-w-2xl pt-6 sm:pt-10"
      style={{ perspective: '1300px' }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {/* Radiant emerald + gold ambient glow behind the 3 staggered cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-radial from-brand-400/35 via-gold-400/18 to-transparent blur-3xl"
      />

      <div
        ref={stageRef}
        className="preserve-3d grid grid-cols-3 items-end gap-3 transition-transform duration-300 ease-out sm:gap-4 motion-reduce:transform-none"
        style={{
          ['--stage-rx' as string]: '2deg',
          ['--stage-ry' as string]: '-5deg',
          transform: 'rotateX(var(--stage-rx)) rotateY(var(--stage-ry))',
        }}
      >
        {/* Card 1 — Vibrant Golden-Hour 5G Tower Portrait */}
        <div
          className="group relative aspect-[9/15] overflow-hidden rounded-3xl border border-white/20 bg-midnight-soft shadow-2xl shadow-black/50"
          style={{ transform: 'translateZ(18px)' }}
        >
          <img
            src={BRAND.backgrounds.heroTower}
            alt="Sunlit 5G telecommunications tower at golden hour"
            className="h-full w-full object-cover object-[76%_50%] transition-transform duration-500 group-hover:scale-105"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/90 via-transparent to-transparent" />
          <div className="absolute inset-x-2.5 bottom-3 rounded-2xl border border-white/15 bg-midnight/65 p-2.5 backdrop-blur-md">
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-400 sm:text-[11px]">9-Stage Pipeline</p>
            <p className="mt-0.5 text-[10px] leading-tight text-white/90 sm:text-xs">NTP to Pole Power Up</p>
          </div>
        </div>

        {/* Card 2 (Center Elevated) — Pathwave-style Mobile App with Floating Glowing Icons & Lines */}
        <div
          className="relative -translate-y-6 sm:-translate-y-10"
          style={{ transform: 'translateZ(62px) translateY(-28px)' }}
        >
          {/* Floating connected glowing feature icon tiles rising above the phone */}
          <div className="pointer-events-none relative h-20 w-full sm:h-24" aria-hidden="true">
            {FLOATING_ICONS.map(({ icon: Icon, offset, lineH, color }, idx) => (
              <div
                key={idx}
                className={`absolute flex flex-col items-center ${offset} ${idx % 2 === 0 ? 'animate-float-slow' : 'animate-float-reverse'} motion-reduce:animate-none`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br shadow-[0_10px_24px_-4px_rgba(0,208,104,0.55)] ring-2 ring-white/80 sm:h-11 sm:w-11 ${color}`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <span className={`w-px bg-gradient-to-b from-brand-300/90 to-transparent ${lineH}`} />
              </div>
            ))}
          </div>

          {/* Crisp Android phone portrait card */}
          <div className="relative overflow-hidden rounded-3xl border-2 border-brand-400/50 bg-slate-950 p-1.5 shadow-[0_28px_60px_-14px_rgba(0,208,104,0.4)]">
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

        {/* Card 3 — Dramatic Steel Tower + Live COP & Sync Overlay */}
        <div
          className="group relative aspect-[9/15] overflow-hidden rounded-3xl border border-white/20 bg-midnight-soft shadow-2xl shadow-black/50"
          style={{ transform: 'translateZ(30px)' }}
        >
          <img
            src={BRAND.backgrounds.infraTower}
            alt="Telecommunications tower antennas and microwave dishes"
            className="h-full w-full object-cover object-[24%_45%] transition-transform duration-500 group-hover:scale-105"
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
