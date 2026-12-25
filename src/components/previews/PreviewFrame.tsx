import type { ReactNode } from 'react';

/** Shared frame for interactive feature previews. */
export default function PreviewFrame({ title, badge, children }: { title: string; badge?: string; children: ReactNode }) {
  return (
    <div className="relative">
      <div className="dot-grid-light absolute -inset-4 -z-10 rounded-3xl sm:-inset-6" aria-hidden="true" />
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-300" />
            <span className="ml-2 truncate text-xs font-medium text-slate-600">{title}</span>
          </div>
          {badge && <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-slate-500 ring-1 ring-slate-200">{badge}</span>}
        </div>
        <div className="p-4 sm:p-5">{children}</div>
      </div>
    </div>
  );
}
