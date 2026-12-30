import PageHead from '@/components/PageHead.jsx';
import { jobs } from '@/lib/profile.js';

export const metadata = { title: 'Experience' };

const tiles = ['bg-sun', 'bg-rose', 'bg-sky', 'bg-green'];

export default function Experience() {
  return (
    <main>
      <PageHead title="Experience" tone="on-green">Two years in software testing, after three years of teaching programming.</PageHead>
      <div className="band !py-[clamp(20px,3vw,48px)]">
        {jobs.map((job) => (
          <article key={job.when} className="grid gap-x-[clamp(24px,5vw,72px)] gap-y-6 border-b border-line py-[clamp(36px,5vw,64px)] last:border-0 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            <div>
              <p className="text-soft">{job.when}</p>
              <h2 className="mt-1 text-[clamp(24px,2.4vw,30px)] font-extrabold leading-tight tracking-[-0.025em] text-balance">{job.title}</h2>
              <p className="mt-2">{job.at}</p>
            </div>
            <div>
              {job.figures && (
                <div className="mb-9 grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {job.figures.map(([n, label], i) => (
                    <div key={label} className={`${tiles[i % tiles.length]} flex flex-col justify-between gap-6 rounded-2xl p-4.5 text-[15px] leading-snug text-night`}>
                      <b className="block text-[clamp(38px,4.2vw,54px)] font-extrabold leading-none tracking-[-0.04em]">{n}</b>
                      {label}
                    </div>
                  ))}
                </div>
              )}
              <ul className="points max-w-[68ch]">{job.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
