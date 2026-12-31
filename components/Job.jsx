import { formatPeriod } from '@/lib/format.js';

export default function Job({ job, as: Title = 'h2' }) {
  return (
    <article id={job.id} className="split">
      <div>
        <Title className="h3">{job.title}</Title>
        <p className="mt-1.5">{job.at}</p>
        <p className="font-medium text-soft">{formatPeriod(job.start, job.end)}</p>
      </div>
      <div>
        {job.about && <p className="mb-3">{job.about}</p>}
        {job.figures && (
          <dl className="mb-6 mt-5 grid grid-cols-2 gap-x-7 gap-y-5 sm:grid-cols-4">
            {job.figures.map(([number, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end border-t-[1.5px] border-ink pt-3">
                <dt className="mt-2 text-[15px] leading-[1.35] text-soft">{label}</dt>
                <dd className="text-[clamp(32px,4.4vw,52px)] font-semibold leading-none tracking-[-0.04em]">{number}</dd>
              </div>
            ))}
          </dl>
        )}
        <ul className="points">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
      </div>
    </article>
  );
}
