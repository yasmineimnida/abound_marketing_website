import { BRAND } from '../../config/site';

/** Hero mobile preview — real Abarca Android Field Operations Portal screenshot. */
export default function PhoneMockup() {
  return (
    <div className="animate-float rounded-[1.85rem] bg-slate-900 p-1.5 shadow-2xl shadow-brand-900/60 ring-1 ring-white/15 motion-reduce:animate-none">
      <div className="overflow-hidden rounded-[1.5rem] bg-white">
        <img
          src={BRAND.screenshots.mobileHomePredeparture}
          alt="Abarca Android crew app showing the Field Operations Portal with the Pre-Departure Check banner, Projects, Assigned Activity, Close-Out Photos, and Site Forms"
          width={780}
          height={1688}
          className="block h-auto w-full"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
