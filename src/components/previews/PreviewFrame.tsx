import type { ReactNode } from 'react';
import TiltCard from '../ui/TiltCard';

/**
 * Pathwave-inspired sleek Studio Monitor display frame (subtle metallic chin + stand)
 * with interactive 3D glass tilt.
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
      <TiltCard maxTilt={3.5} lift={8} glare="light" className="rounded-2xl">
        <div className="overflow-hidden rounded-2xl border-[3px] border-slate-900 bg-slate-900 shadow-[0_28px_65px_-20px_rgba(5,22,14,0.35)]">
          {header && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5">
              {header}
            </div>
          )}
          <div className="bg-white p-3 sm:p-4">{children}</div>
          {/* Studio monitor metallic chin */}
          <div className="flex h-5 items-center justify-center bg-gradient-to-b from-slate-200 to-slate-300">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
          </div>
        </div>
      </TiltCard>
      {/* Monitor stand */}
      <div className="mx-auto hidden h-5 w-24 bg-gradient-to-b from-slate-300 to-slate-200 sm:block" aria-hidden="true" />
      <div className="mx-auto hidden h-1.5 w-44 rounded-full bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 shadow-sm sm:block" aria-hidden="true" />
    </div>
  );
}
