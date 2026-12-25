import { useRef, type PointerEvent, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  lift?: number;
  glare?: 'light' | 'dark' | 'none';
  as?: 'div' | 'article' | 'li';
}

/**
 * GPU-accelerated 3D tilt container with cursor-tracking glass glare.
 * Mutates CSS custom properties directly on the DOM node for 60fps with zero React re-renders.
 */
export default function TiltCard({
  children,
  className = '',
  maxTilt = 7,
  lift = 8,
  glare = 'light',
  as = 'div',
}: TiltCardProps) {
  const ref = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(0);

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.dataset.tilting = 'true';
      el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      el.style.setProperty('--tz', `${lift}px`);
      el.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-opacity', '1');
    });
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(rafRef.current);
    el.dataset.tilting = 'false';
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--tz', '0px');
    el.style.setProperty('--glare-opacity', '0');
  };

  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`tilt-card relative ${className}`}
    >
      {children}
      {glare !== 'none' && (
        <span
          aria-hidden="true"
          className={`tilt-glare ${glare === 'dark' ? 'tilt-glare-dark' : 'tilt-glare-light'}`}
        />
      )}
    </Tag>
  );
}
