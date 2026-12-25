import type { ReactNode } from 'react';
import TiltCard from '../ui/TiltCard';

/** Frosted glass 3D-tilting container for product screenshots. */
export default function PreviewFrame({
  header,
  children,
}: {
  header?: ReactNode;
  children: ReactNode;
}) {
  return (
    <TiltCard
      maxTilt={3.5}
      lift={6}
      glare="light"
      className="glass-light overflow-hidden rounded-2xl border border-slate-200/80 shadow-xl shadow-brand-900/10"
    >
      {header && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-white/60 px-4 py-3 backdrop-blur-md">
          {header}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </TiltCard>
  );
}
