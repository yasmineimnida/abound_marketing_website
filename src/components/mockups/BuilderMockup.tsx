import { BRAND } from '../../config/site';

/** Hero desktop preview — real Abarca Close-Out Project Builder screenshot. */
export default function BuilderMockup() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl shadow-brand-900/45 ring-1 ring-black/10">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-3.5 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
        <span className="ml-2 truncate rounded-md bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-500 ring-1 ring-slate-200">
          Close-Out Project Builder · Abarca Web
        </span>
      </div>

      <img
        src={BRAND.screenshots.closeoutBuilder}
        alt="Abarca web dashboard showing the Close-Out Project Builder with drag-and-drop main folders, sub-folders, photo requirements, and Uploaded Pictures"
        width={2880}
        height={1800}
        className="block h-auto w-full object-cover"
        fetchPriority="high"
      />
    </div>
  );
}
