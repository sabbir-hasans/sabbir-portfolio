import Link from 'next/link';
import { formatPeriod } from '@/lib/format.js';
import { jobs } from '@/lib/profile.js';
import { buildTimeline } from '@/lib/timeline.js';

// Each job is a bar on a scale of years. A click opens that job on the Experience page.
export default function Timeline() {
  const { bars, years, quarters } = buildTimeline(jobs);
  return (
    <section aria-label="Career timeline" className="band border-t-[1.5px] border-ink bg-sheet !pb-0 !pt-7">
      <div className="relative pb-5">
        {years.map(({ year, left }) => <span key={year} className="absolute inset-y-0 w-px bg-line" style={{ left: `${left}%` }} />)}
        {bars.map((job) => {
          // The label of a job in the second half ends where its bar ends, so it never leaves the page.
          const late = job.left > 50;
          return (
            <Link
              key={job.id}
              href={`/experience#${job.id}`}
              className={`relative mb-3 block text-[15px] leading-[1.3] hover:underline ${late ? 'text-right' : ''}`}
              style={late ? { paddingRight: `${100 - job.right}%` } : { paddingLeft: `${job.left}%` }}
            >
              <b className="block font-semibold">{job.label}</b>
              <span className="block text-soft">{formatPeriod(job.start, job.end)}</span>
              <span className="mt-1.5 block h-3.5" />
              <span className={`absolute bottom-0 h-3.5 ${job.end ? 'bg-ink' : 'bg-mark'}`} style={{ left: `${job.left}%`, width: `${job.width}%` }} />
            </Link>
          );
        })}
      </div>
      <div aria-hidden="true" className="relative h-[46px] border-t-[1.5px] border-ink text-sm tabular-nums">
        {quarters.map((left) => <span key={left} className="absolute top-0 h-2.5 w-px bg-soft" style={{ left: `${left}%` }} />)}
        {years.map(({ year, left }) => (
          <span key={year} className="absolute top-0 h-5 border-l-[1.5px] border-ink pl-[7px] pt-4" style={{ left: `${left}%` }}>
            {left < 94 && year}
          </span>
        ))}
      </div>
    </section>
  );
}
