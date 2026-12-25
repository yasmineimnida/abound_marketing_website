import { useEffect } from 'react';
import { X } from 'lucide-react';

interface VideoModalProps {
  open: boolean;
  mp4Src: string;
  webmSrc?: string;
  poster?: string;
  title: string;
  caption?: string;
  onClose: () => void;
}

/** Accessible full-screen cinema modal for watching the full walkthrough or expanded clips. */
export default function VideoModal({ open, mp4Src, webmSrc, poster, title, caption, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-midnight/90 p-4 backdrop-blur-md animate-fade-in sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex w-full items-center justify-between gap-4">
          <p className="truncate text-sm font-semibold text-white">{title}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video player"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-brand-400/60 hover:bg-white/20"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            Close
          </button>
        </div>

        <div className="w-full overflow-hidden rounded-2xl border border-brand-400/35 bg-black shadow-[0_30px_80px_-16px_rgba(0,0,0,0.8)]">
          <video
            key={mp4Src}
            controls
            autoPlay
            playsInline
            poster={poster}
            className="aspect-video w-full bg-black"
          >
            {webmSrc && <source src={webmSrc} type="video/webm" />}
            <source src={mp4Src} type="video/mp4" />
          </video>
        </div>

        {caption && <p className="mt-3 text-center text-xs text-brand-100/80 sm:text-sm">{caption}</p>}
      </div>
    </div>
  );
}
