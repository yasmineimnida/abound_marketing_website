import { useRef, type PointerEvent } from 'react';
import BuilderMockup from '../mockups/BuilderMockup';
import PhoneMockup from '../mockups/PhoneMockup';

/**
 * Interactive 3D multi-plane stage for the Hero desktop + Android app screenshots.
 * Desktop rests on the primary 3D plane while the Android app floats forward in Z-space
 * for genuine depth parallax on pointer move.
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
    const rx = (-py * 9).toFixed(2);
    const ry = (px * 11).toFixed(2);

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
    el.style.setProperty('--stage-rx', '3deg');
    el.style.setProperty('--stage-ry', '-5deg');
    el.style.setProperty('--glare-opacity', '0');
  };

  return (
    <div
      className="relative mx-auto w-full max-w-2xl pb-12 sm:pb-16 lg:pb-8"
      style={{ perspective: '1300px' }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {/* Subtle emerald/gold ambient glow behind the 3D stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-radial from-brand-500/25 via-gold-400/10 to-transparent blur-3xl"
      />

      <div
        ref={stageRef}
        className="preserve-3d relative transition-transform duration-300 ease-out motion-reduce:transform-none"
        style={{
          ['--stage-rx' as string]: '3deg',
          ['--stage-ry' as string]: '-5deg',
          ['--gx' as string]: '60%',
          ['--gy' as string]: '30%',
          ['--glare-opacity' as string]: '0',
          transform: 'rotateX(var(--stage-rx)) rotateY(var(--stage-ry))',
        }}
      >
        {/* Frosted glass backing plate slightly behind desktop in Z-space */}
        <div
          aria-hidden="true"
          className="glass-dark pointer-events-none absolute -inset-2.5 hidden rounded-[1.35rem] sm:block"
          style={{ transform: 'translateZ(-26px)' }}
        />

        {/* Desktop dashboard plane */}
        <div className="relative" style={{ transform: 'translateZ(18px)' }}>
          <BuilderMockup />
          <span aria-hidden="true" className="tilt-glare tilt-glare-dark rounded-2xl" />
        </div>

        {/* Floating Android app plane (elevated in Z-space) */}
        <div
          className="animate-float-slow absolute -bottom-2 right-0 w-[33%] max-w-[184px] min-w-[122px] sm:-bottom-6 sm:right-2 lg:-bottom-10 lg:-right-4 motion-reduce:animate-none"
          style={{ transform: 'translateZ(68px)' }}
        >
          <PhoneMockup />
        </div>
      </div>
    </div>
  );
}
