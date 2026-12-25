import { BRAND } from '../../config/site';

export type CopPhotoKey = keyof typeof BRAND.copPhotos;

interface PhotoTileProps {
  photo: CopPhotoKey;
  alt: string;
  framing?: 'fit' | 'fill';
  className?: string;
}

/** Real telecom site field photo tile supporting Fit (no crop) vs Fill (full bleed). */
export default function PhotoTile({ photo, alt, framing = 'fill', className = '' }: PhotoTileProps) {
  return (
    <div
      className={`relative overflow-hidden ${framing === 'fit' ? 'bg-slate-200/80 p-0.5' : 'bg-slate-200'} ${className}`}
    >
      <img
        src={BRAND.copPhotos[photo]}
        alt={alt}
        width={640}
        height={480}
        loading="lazy"
        className={`h-full w-full ${framing === 'fit' ? 'object-contain' : 'object-cover'}`}
      />
    </div>
  );
}
