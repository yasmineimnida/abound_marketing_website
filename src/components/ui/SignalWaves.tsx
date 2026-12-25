/**
 * Flowing telecom contour signal wave mesh with continuous luminous data pulses
 * gliding along the signal lines (GPU-friendly stroke-dashoffset, zero mouse-hover dependency).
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
    const opacity = (0.11 + (i / 14) * 0.24).toFixed(2);
    return {
      d: `M -80 ${290 - o} C 260 ${150 + o2}, 520 ${350 - o}, 860 ${210 + o2} S 1340 ${120 + o}, 1680 ${260 - o2}`,
      opacity,
      gold: i % 5 === 0,
      pulse: i === 2 || i === 7 || i === 11,
      slow: i === 7,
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
        <g key={idx}>
          <path
            d={c.d}
            stroke={c.gold ? '#f5c451' : '#00d068'}
            strokeOpacity={c.opacity}
            strokeWidth={c.gold ? '1.35' : '1.05'}
          />
          {c.pulse && (
            <path
              d={c.d}
              stroke={c.gold ? '#fada75' : '#5ef5a8'}
              strokeOpacity="0.85"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="160 1640"
              className={c.slow ? 'animate-wave-flow-slow' : 'animate-wave-flow'}
            />
          )}
        </g>
      ))}
    </svg>
  );
}
