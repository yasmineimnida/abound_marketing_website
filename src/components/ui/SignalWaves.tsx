/**
 * Signature flowing 3D topographic telecom signal wave lines (Pathwave-inspired),
 * colored in Abarca's electric emerald (#00d068) and warm sunset gold (#f5c451).
 */
export default function SignalWaves({
  className = '',
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  const curves = Array.from({ length: 14 }, (_, i) => {
    const o = i * 11;
    const o2 = i * 8;
    const opacity = (0.12 + (i / 14) * 0.28).toFixed(2);
    return {
      d: `M -80 ${290 - o} C 260 ${150 + o2}, 520 ${350 - o}, 860 ${210 + o2} S 1340 ${120 + o}, 1680 ${260 - o2}`,
      opacity,
      gold: i % 5 === 0,
    };
  });

  return (
    <svg
      viewBox="0 0 1600 360"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
    >
      {curves.map((c, idx) => (
        <path
          key={idx}
          d={c.d}
          stroke={c.gold ? '#f5c451' : '#00d068'}
          strokeOpacity={c.opacity}
          strokeWidth={c.gold ? '1.35' : '1.1'}
        />
      ))}
    </svg>
  );
}
