import type { ReactNode } from 'react';
import TiltCard from '../ui/TiltCard';

/**
 * Sleek dark-emerald frosted Studio Display Monitor frame with interactive 3D tilt.
 */
export default function PreviewFrame({
  header,
  children,
}: {
  header?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <TiltCard maxTilt={3.5} lift={8} glare="dark" className="rounded-2xl">
        <div className="overflow-hidden rounded-2xl border border-brand-300/25 bg-[#061c12] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.75)] ring-1 ring-white/10">
          {header && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-3 backdrop-blur-md">
              {header}
            </div>
          )}
          <div className="p-3.5 sm:p-4">{children}</div>
          {/* Dark anodized monitor chin */}
          <div className="flex h-5 items-center justify-center border-t border-white/10 bg-gradient-to-b from-[#0b2a1b] to-[#04140c]">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400 shadow-[0_0_8px_#00d068]" aria-hidden="true" />
          </div>
        </div>
      </TiltCard>
      {/* Monitor stand */}
      <div className="mx-auto hidden h-5 w-24 bg-gradient-to-b from-emerald-950 to-brand-900/80 ring-1 ring-white/10 sm:block" aria-hidden="true" />
      <div className="mx-auto hidden h-1.5 w-44 rounded-full bg-gradient-to-r from-brand-900 via-brand-400/50 to-brand-900 shadow-lg sm:block" aria-hidden="true" />
    </div>
  );
}
