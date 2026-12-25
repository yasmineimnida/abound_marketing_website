import { useEffect } from 'react';
import { X } from 'lucide-react';

interface ScreenshotLightboxProps {
  src: string | null;
  alt: string;
  caption?: string;
  onClose: () => void;
}

export default function ScreenshotLightbox({ src, alt, caption, onClose }: ScreenshotLightboxProps) {
  useEffect(() => {
    if (!src) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || alt}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm animate-fade-in sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full max-w-6xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-size preview"
          className="absolute -top-11 right-0 inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white/25"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          Close
        </button>
        <img
          src={src}
          alt={alt}
          className="max-h-[82dvh] w-auto max-w-full rounded-xl bg-white object-contain shadow-2xl ring-1 ring-white/15"
        />
        {caption && (
          <p className="mt-3 text-center text-xs font-medium text-slate-200 sm:text-sm">{caption}</p>
        )}
      </div>
    </div>
  );
}
