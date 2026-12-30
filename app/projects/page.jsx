import { Shape, totalTests } from '@/components/Mosaic.jsx';
import PageHead from '@/components/PageHead.jsx';
import { mainProject, projects } from '@/lib/profile.js';

export const metadata = { title: 'Projects' };

function Runs() {
  const max = Math.max(...mainProject.runs.map(([, n]) => n));
  return (
    <figure className="on-blue rounded-3xl p-[clamp(24px,3vw,44px)]">
      <strong className="block text-[clamp(96px,12vw,168px)] font-extrabold leading-[.8] tracking-[-0.06em]">{totalTests}</strong>
      <p className="mb-8 mt-6 text-lg font-bold leading-snug">{mainProject.runsText}</p>
      {mainProject.runs.map(([name, n, color], i) => (
        <div key={name} className="mt-3 grid grid-cols-[14px_88px_minmax(0,1fr)_24px] items-center gap-2.5 text-[15px]">
          <Shape index={i} className="size-3.5" />
          <span>{name}</span>
          <span className="h-4 rounded-full" style={{ width: `${(n / max) * 100}%`, background: color }} />
          <b className="text-right tabular-nums">{n}</b>
        </div>
      ))}
      <figcaption className="mt-8 text-[15px]">{mainProject.note}</figcaption>
    </figure>
  );
}

export default function Projects() {
  return (
    <main>
      <PageHead title="Projects" tone="on-orange">Three test projects of mine. The code for each one is public on GitHub.</PageHead>

      <article className="band grid items-start gap-[clamp(36px,6vw,96px)] md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div>
          <h2 className="h2">{mainProject.title}</h2>
          <p className="mt-5 text-lg">{mainProject.text}</p>
          <p className="mt-3 text-soft">{mainProject.tools}</p>
          <dl className="mb-9 mt-9 space-y-5">
            {mainProject.decisions.map(([what, why]) => (
              <div key={what}><dt className="text-lg font-bold">{what}</dt><dd className="text-soft">{why}</dd></div>
            ))}
          </dl>
          <a className="btn btn-full" href={mainProject.url} target="_blank" rel="noreferrer">View the code</a>
        </div>
        <Runs />
      </article>

      <div className="band grid gap-x-[clamp(36px,6vw,96px)] gap-y-16 bg-tint md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="flex flex-col items-start">
            <h2 className="text-[clamp(26px,2.8vw,36px)] font-extrabold leading-tight tracking-[-0.03em]">{p.title}</h2>
            <p className="mb-5 mt-3 text-lg">{p.text}</p>
            <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="mb-7 mt-5 text-soft">{p.tools}</p>
            <a className="btn mt-auto" href={p.url} target="_blank" rel="noreferrer">View the code</a>
          </article>
        ))}
      </div>
    </main>
  );
}
