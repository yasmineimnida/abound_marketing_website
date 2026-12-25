import { BRAND, SITE } from '../../config/site';

interface LogoProps {
  variant?: 'color' | 'white';
  showByline?: boolean;
  className?: string;
}

export default function Logo({ variant = 'color', showByline = false, className = '' }: LogoProps) {
  const isWhite = variant === 'white';

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={isWhite ? BRAND.logoWhiteSrc : BRAND.logoColorSrc}
        alt={`${SITE.productName} by ${SITE.companyName}`}
        width={isWhite ? 453 : 467}
        height={isWhite ? 154 : 157}
        className="h-9 w-auto object-contain sm:h-10"
      />
      {showByline && (
        <span
          className={`hidden border-l pl-3 text-[10px] font-medium uppercase tracking-[0.14em] sm:inline-block ${
            isWhite ? 'border-white/20 text-brand-200' : 'border-slate-200 text-slate-500'
          }`}
        >
          by {SITE.companyName}
        </span>
      )}
    </span>
  );
}

export function AboundGroupBadge({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2 shadow-sm ring-1 ring-white/15 ${className}`}>
      <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">Platform by</span>
      <img
        src={BRAND.aboundGroupLogoSrc}
        alt={SITE.companyName}
        width={1080}
        height={402}
        className="h-6 w-auto object-contain"
        loading="lazy"
      />
    </span>
  );
}
