import { useId } from 'react';

const TOP = 48;
const DARK = '#12122b';
const SPOTS = [[-13, 64], [13, 64], [-14, 80], [14, 80], [-7, 93], [7, 93]];

// A flat beetle, drawn from a few settings. See "bugs" in lib/profile.js.
// Place it on a background of the same colour: the pattern is cut out of the dark body.
export default function Beetle({ color, width: w, pattern, feature, className }) {
  const id = useId();
  const bottom = feature === 'round' ? 98 : 108;
  const mid = (TOP + bottom) / 2;
  const wing = `M60 ${TOP}C${60 - w * 1.1} ${TOP - 2} ${60 - w * 1.25} ${mid + 12} 60 ${bottom}C${60 + w * 1.25} ${mid + 12} ${60 + w * 1.1} ${TOP - 2} 60 ${TOP}Z`;
  const [reach, out, up] = feature === 'long' ? [14, 30, 12] : [9, 17, 10];
  const line = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };

  return (
    <svg className={className} viewBox="0 0 120 124" fill={DARK} aria-hidden="true">
      <clipPath id={id}><path d={wing} /></clipPath>
      {[1, -1].map((s) => (
        <g key={s} {...line} stroke={DARK}>
          <path strokeWidth="3.4" d={`M${60 + s * w * 0.6} 56l${s * 17}-9l${s * 7}-11M${60 + s * w * 0.8} 72l${s * 18} 2l${s * 8} 8M${60 + s * w * 0.6} 88l${s * 16} 10l${s * 4} 13`} />
          <path strokeWidth="2.4" d={`M${60 + s * 5} 25q${s * 8}-${reach} ${s * out}-${up}`} />
        </g>
      ))}

      {feature === 'horn' && <path d="M56 23q-3-13 6-19q-1 9 3 19z" />}
      {feature === 'jaws' && <path d="M53 24q-13-9-5-21q0 9 9 15zM67 24q13-9 5-21q0 9-9 15z" />}
      <circle cx="60" cy="28" r="8.5" />
      <ellipse cx="60" cy="42" rx={w * 0.8} ry="11" stroke={color} strokeWidth="2" />
      <path d={wing} />

      <g clipPath={`url(#${id})`}>
        {pattern === 'spots' && SPOTS.map(([x, y]) => <circle key={`${x}${y}`} cx={60 + x} cy={y} r="4.4" fill={color} />)}
        {pattern === 'lines' && [-15, -8, 8, 15].map((x) => (
          <path key={x} d={`M${60 + x} 50Q${60 + x * 1.3} 78 ${60 + x * 0.5} 106`} {...line} stroke={color} strokeWidth="2.2" />
        ))}
        {pattern === 'band' && <path d="M20 62q40 12 80 0v9q-40 12-80 0zM20 84q40 12 80 0v7q-40 12-80 0z" fill={color} />}
        <path d="M60 40V112" stroke={color} strokeWidth="2" />
      </g>
    </svg>
  );
}
