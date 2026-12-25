import { BRAND } from '../../config/site';

/** Hero desktop preview — real Abarca Close-Out Project Builder screenshot. */
export default function BuilderMockup() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-2xl shadow-black/45 ring-1 ring-white/20">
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
