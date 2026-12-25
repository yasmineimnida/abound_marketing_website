import { useRef, type PointerEvent } from 'react';
import { CheckCircle2, FileDown, Radio } from 'lucide-react';
import BuilderMockup from '../mockups/BuilderMockup';
import PhoneMockup from '../mockups/PhoneMockup';

/**
 * Interactive 3D multi-plane Hero showcase:
 * - Luminous emerald/gold glass backplate (-28px Z)
 * - Real Abarca Close-Out Builder desktop view (+18px Z)
 * - Floating Android Field Portal (+74px Z)
 * - Two interactive depth telemetry chips (+96px Z)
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
    const rx = (-py * 11).toFixed(2);
    const ry = (px * 13).toFixed(2);

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--stage-rx', `${rx}deg`);
      el.style.setProperty('--stage-ry', `${ry}deg`);
      el.style.setProperty('--gx', `${((px + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${((py + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-opacity', '1');
    });
  };

  const onPointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--stage-rx', '4deg');
    el.style.setProperty('--stage-ry', '-7deg');
    el.style.setProperty('--glare-opacity', '0');
  };

  return (
    <div
      className="relative mx-auto w-full max-w-2xl pb-12 sm:pb-16 lg:pb-8"
      style={{ perspective: '1250px' }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {/* Vibrant luminous emerald + golden-hour aura behind the 3D stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-radial from-brand-400/40 via-gold-400/20 to-transparent blur-3xl"
      />

      <div
        ref={stageRef}
        className="preserve-3d relative transition-transform duration-300 ease-out motion-reduce:transform-none"
        style={{
          ['--stage-rx' as string]: '4deg',
          ['--stage-ry' as string]: '-7deg',
          ['--gx' as string]: '65%',
          ['--gy' as string]: '25%',
          ['--glare-opacity' as string]: '0',
          transform: 'rotateX(var(--stage-rx)) rotateY(var(--stage-ry))',
        }}
      >
        {/* Frosted luminous glass backing plate */}
        <div
          aria-hidden="true"
          className="glass-dark pointer-events-none absolute -inset-3 hidden rounded-[1.45rem] sm:block"
          style={{ transform: 'translateZ(-28px)' }}
        />

        {/* Desktop dashboard plane */}
        <div className="relative" style={{ transform: 'translateZ(20px)' }}>
          <BuilderMockup />
          <span aria-hidden="true" className="tilt-glare tilt-glare-dark rounded-2xl" />
        </div>

        {/* Floating top-left 3D glass callout */}
        <div
          className="glass-dark animate-float-reverse pointer-events-none absolute -left-4 -top-5 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-white shadow-2xl sm:flex motion-reduce:animate-none"
          style={{ transform: 'translateZ(88px)' }}
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-md shadow-brand-500/40">
            <Radio className="h-4 w-4" aria-hidden="true" />
            <span className="animate-signal-ring absolute inset-0 rounded-xl border border-brand-400" />
          </span>
          <div className="leading-tight">
            <p className="text-[11px] font-semibold text-white">Live Mobile Sync</p>
            <p className="text-[10px] text-gold-300">Auto-updates on site</p>
          </div>
        </div>

        {/* Floating bottom-left 3D glass callout */}
        <div
          className="glass-dark animate-float-slow pointer-events-none absolute -bottom-5 left-4 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-white shadow-2xl sm:flex motion-reduce:animate-none"
          style={{ transform: 'translateZ(76px)' }}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-500 text-brand-900 shadow-md shadow-gold-400/35">
            <FileDown className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <p className="text-[11px] font-semibold text-white">1-Click COP PDF</p>
            <p className="text-[10px] text-brand-200">2×4 Pre &amp; Post ready</p>
          </div>
        </div>

        {/* Floating Android app plane (elevated in Z-space) */}
        <div
          className="animate-float-slow absolute -bottom-3 right-0 w-[33%] max-w-[186px] min-w-[122px] sm:-bottom-7 sm:right-2 lg:-bottom-10 lg:-right-4 motion-reduce:animate-none"
          style={{ transform: 'translateZ(74px)' }}
        >
          <PhoneMockup />
          <div className="mt-2 hidden items-center justify-center gap-1 rounded-full bg-brand-500 px-2.5 py-1 text-[10px] font-semibold text-white shadow-lg shadow-brand-500/40 sm:inline-flex">
            <CheckCircle2 className="h-3 w-3 text-gold-300" aria-hidden="true" /> Pre-Departure Active
          </div>
        </div>
      </div>
    </div>
  );
}
