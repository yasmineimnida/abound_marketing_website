/**
 * Stylised, illustrative "site photo" used inside coded product mockups.
 * Pure SVG (no gradients/ids) so many instances can render safely.
 */
export type SceneKind = 'tower' | 'cabinet' | 'meter' | 'foundation' | 'serial';

interface PhotoTileProps {
  scene?: SceneKind;
  framing?: 'fit' | 'fill';
  className?: string;
  title?: string;
}

function Scene({ scene }: { scene: SceneKind }) {
  switch (scene) {
    case 'tower':
      return (
        <>
          <rect width="40" height="30" fill="#cfe3ee" />
          <rect y="22" width="40" height="8" fill="#93b08f" />
          <path d="M20 5 V22" stroke="#475569" strokeWidth="1.4" />
          <rect x="16.5" y="6" width="2" height="5" rx="0.4" fill="#64748b" />
          <rect x="21.5" y="6" width="2" height="5" rx="0.4" fill="#64748b" />
          <path d="M17 13 H23" stroke="#475569" strokeWidth="0.8" />
          <circle cx="32" cy="7" r="2.4" fill="#f8d98a" />
        </>
      );
    case 'cabinet':
      return (
        <>
          <rect width="40" height="30" fill="#dbe4e9" />
          <rect y="23" width="40" height="7" fill="#a8ab92" />
          <rect x="13" y="9" width="14" height="15" rx="1" fill="#94a3b8" />
          <path d="M20 9.5 V23.5" stroke="#64748b" strokeWidth="0.6" />
          <rect x="15" y="12" width="3.5" height="1.2" fill="#e2e8f0" />
          <circle cx="24.5" cy="17" r="0.8" fill="#334155" />
        </>
      );
    case 'meter':
      return (
        <>
          <rect width="40" height="30" fill="#e8e3d6" />
          <rect x="13" y="5" width="14" height="20" rx="1.5" fill="#cbd5e1" />
          <circle cx="20" cy="13" r="4.6" fill="#f1f5f9" stroke="#64748b" strokeWidth="0.8" />
          <path d="M20 13 L22.4 11" stroke="#00622f" strokeWidth="0.8" strokeLinecap="round" />
          <rect x="16" y="20" width="8" height="2" rx="0.5" fill="#94a3b8" />
        </>
      );
    case 'foundation':
      return (
        <>
          <rect width="40" height="30" fill="#c9b99c" />
          <rect x="9" y="7" width="22" height="16" fill="#a39073" />
          {[12, 16, 20, 24, 28].map((x) => (
            <path key={`v${x}`} d={`M${x} 7 V23`} stroke="#7c5d3a" strokeWidth="0.7" />
          ))}
          {[10, 14, 18, 22].map((y) => (
            <path key={`h${y}`} d={`M9 ${y} H31`} stroke="#7c5d3a" strokeWidth="0.7" />
          ))}
        </>
      );
    case 'serial':
      return (
        <>
          <rect width="40" height="30" fill="#d9dee3" />
          <rect x="8" y="8" width="24" height="14" rx="1" fill="#f8fafc" stroke="#94a3b8" strokeWidth="0.5" />
          {[11, 12.2, 13, 14.6, 15.4, 17, 18.6, 19.4, 21, 22.2, 23.8, 25, 26.4, 27.6].map((x) => (
            <path key={x} d={`M${x} 11 V17`} stroke="#0f172a" strokeWidth="0.55" />
          ))}
          <rect x="11" y="18.5" width="12" height="1.2" fill="#94a3b8" />
        </>
      );
  }
}

export default function PhotoTile({ scene = 'tower', framing = 'fill', className = '', title }: PhotoTileProps) {
  return (
    <div className={`relative overflow-hidden ${framing === 'fit' ? 'bg-slate-100' : 'bg-slate-200'} ${className}`} title={title}>
      <svg
        viewBox="0 0 40 30"
        preserveAspectRatio={framing === 'fit' ? 'xMidYMid meet' : 'xMidYMid slice'}
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <Scene scene={scene} />
      </svg>
    </div>
  );
}
