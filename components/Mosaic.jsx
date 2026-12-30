import { mainProject } from '@/lib/profile.js';

// One shape for each kind of test, so the groups differ by more than colour. Drawn in a 10 by 10 cell.
const shapes = [
  <rect key="square" x=".6" y=".6" width="8.8" height="8.8" />,
  <circle key="circle" cx="5" cy="5" r="4.4" />,
  <path key="quarter" d="M.6 9.4V.6A8.8 8.8 0 0 1 9.4 9.4Z" />,
  <path key="diamond" d="M5 .3L9.7 5L5 9.7L.3 5Z" />,
  <path key="half" d="M.6 7.2a4.4 4.4 0 0 1 8.8 0Z" />,
  <circle key="ring" cx="5" cy="5" r="3.3" fill="none" stroke="currentColor" strokeWidth="2.2" />,
];

export function Shape({ index, className }) {
  const color = mainProject.runs[index][2];
  return <svg viewBox="0 0 10 10" className={className} style={{ color }} fill="currentColor" aria-hidden="true">{shapes[index]}</svg>;
}

export const totalTests = mainProject.runs.reduce((sum, [, n]) => sum + n, 0);

// Every test in the main project, one shape each, filled column by column.
export default function Mosaic({ rows = 7, className }) {
  const tests = mainProject.runs.flatMap(([, n], kind) => Array(n).fill(kind));
  return (
    <svg
      role="img"
      aria-label={`${totalTests} shapes, one for each test: ${mainProject.runs.map(([name, n]) => `${name} ${n}`).join(', ')}`}
      viewBox={`0 0 ${Math.ceil(tests.length / rows) * 10} ${rows * 10}`}
      className={className}
    >
      {tests.map((kind, i) => (
        <g key={i} transform={`translate(${Math.floor(i / rows) * 10} ${(i % rows) * 10})`}>
          <g className="tile" fill="currentColor" style={{ color: mainProject.runs[kind][2], animationDelay: `${i * 14}ms` }}>{shapes[kind]}</g>
        </g>
      ))}
    </svg>
  );
}
