import type { ReactNode } from 'react';

/** Clean, consistent elevated container for product screenshots. */
export default function PreviewFrame({
  header,
  children,
}: {
  header?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
      {header && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/80 px-4 py-3">
          {header}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}
