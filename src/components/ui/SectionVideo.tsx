import { useEffect, useRef, useState } from 'react';
import { Expand, Pause, Play } from 'lucide-react';

interface SectionVideoProps {
  src: string;
  poster?: string;
  label: string;
  onExpand?: () => void;
}

/**
 * Viewport-aware looping product clip player:
 * Auto-plays silently when visible in the viewport, pauses automatically off-screen,
 * and exposes clean Play/Pause + Expand controls.
 */
export default function SectionVideo({ src, poster, label, onExpand }: SectionVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || pausedByUser) {
      el.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [src, pausedByUser]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      setPausedByUser(false);
      el.play().catch(() => {});
    } else {
      setPausedByUser(true);
      el.pause();
    }
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/15 bg-black">
      <video
        ref={videoRef}
        key={src}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="block aspect-video w-full object-cover"
      />

      <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? `Pause ${label}` : `Play ${label}`}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-midnight/80 text-white backdrop-blur-md transition-colors hover:border-brand-400/60 hover:text-brand-300"
        >
          {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}
        </button>
        {onExpand && (
          <button
            type="button"
            onClick={onExpand}
            aria-label={`Watch ${label} full screen`}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/20 bg-midnight/80 px-2.5 text-[11px] font-semibold text-white backdrop-blur-md transition-colors hover:border-brand-400/60 hover:text-brand-300"
          >
            <Expand className="h-3 w-3" aria-hidden="true" /> Fullscreen
          </button>
        )}
      </div>
    </div>
  );
}
