import Link from 'next/link';
import BugPicker from '@/components/BugPicker.jsx';
import Mosaic, { Shape, totalTests } from '@/components/Mosaic.jsx';
import { fileLinks } from '@/lib/site-files.js';
import { about, education, mainProject, profile, projects, skills, volunteering } from '@/lib/profile.js';

export const dynamic = 'force-dynamic'; // the photo and resume come from the database

// Without a database the page still opens, only without the photo and resume.
const loadFiles = () => fileLinks().catch((err) => {
  console.error('Could not load the photo and resume:', err);
  return {};
});

export default async function Home() {
  const { photo, resume } = await loadFiles();
  return (
    <main>
      <section className="band on-blue grid items-center gap-x-[clamp(32px,6vw,96px)] gap-y-12 !pt-[clamp(32px,5vw,72px)] md:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]">
        <div>
          <h1 className="h1">{profile.name}</h1>
          <p className="mt-6 text-[clamp(20px,2vw,26px)] font-bold leading-snug tracking-[-0.01em]">{profile.role}</p>
          <p className="mt-4 max-w-[54ch] text-lg">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex flex-wrap gap-3">
              {resume && <a className="btn btn-full" href={resume} target="_blank" rel="noreferrer">Resume</a>}
              <Link className={resume ? 'btn' : 'btn btn-full'} href="/projects">See my projects</Link>
            </div>
            <div className="flex gap-6 font-bold">
              <a className="link inline-flex min-h-11 items-center" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="link inline-flex min-h-11 items-center" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
        <figure data-testid={photo ? undefined : 'no-photo'}>
          {photo && <img src={photo} alt={profile.name} className="mb-5 aspect-[5/4] w-full rounded-3xl object-cover object-[50%_25%]" />}
          <Mosaic rows={photo ? 5 : 7} className="w-full" />
          <figcaption className="mt-5">
            <p className="font-bold">{totalTests} tests in my Playwright framework, one shape each</p>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
              {mainProject.runs.map(([name, n], i) => (
                <li key={name} className="flex items-center gap-2"><Shape index={i} className="size-3.5" />{name} {n}</li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </section>

      <section className="band">
        <h2 className="h2 mb-[clamp(28px,4vw,56px)]">Bugs I catch, and how</h2>
        <BugPicker />
      </section>

      <section className="band !pt-0">
        <h2 className="h2 mb-[clamp(20px,3vw,40px)]">Projects</h2>
        <ul className="border-t-2 border-ink">
          {[mainProject, ...projects].map((p) => (
            <li key={p.title} className="border-b border-line">
              <a href={p.url} target="_blank" rel="noreferrer" className="group grid items-baseline gap-x-12 gap-y-1 py-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                <span className="text-[clamp(22px,2.6vw,34px)] font-bold leading-tight tracking-[-0.025em] decoration-[3px] underline-offset-[6px] group-hover:underline">{p.title}</span>
                <span className="text-soft">{p.tools}</span>
              </a>
            </li>
          ))}
        </ul>
        <Link className="btn mt-8" href="/projects">Read about each project</Link>
      </section>

      <section className="band bg-tint">
        <h2 className="h2 mb-[clamp(28px,4vw,56px)]">Skills and tools</h2>
        <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(([name, list]) => (
            <div key={name}>
              <dt className="h3">{name}</dt>
              <dd className="mt-1.5 max-w-[42ch] text-soft">{list}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="band">
        <h2 className="h2 mb-[clamp(28px,4vw,56px)]">About me</h2>
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-3">
          <dl className="space-y-4">
            {about.map(([what, value]) => (
              <div key={what}><dt className="text-soft">{what}</dt><dd className="font-bold">{value}</dd></div>
            ))}
          </dl>
          <div>
            <h3 className="text-soft">Education</h3>
            <p className="h3 mt-1">{education.degree}</p>
            <p className="mt-2 text-soft">{education.school}</p>
          </div>
          <div>
            <h3 className="text-soft">Volunteering</h3>
            <p className="h3 mt-1">{volunteering.title}</p>
            <p className="mt-2 text-soft">{volunteering.text}</p>
          </div>
        </div>
      </section>

      {resume && (
        <section id="resume" aria-labelledby="resume-title" className="band on-sun flex flex-wrap items-end justify-between gap-x-12 gap-y-8 !py-[clamp(48px,6vw,88px)]">
          <div>
            <h2 id="resume-title" className="h2">Resume</h2>
            <p className="mt-4 max-w-[46ch] text-lg">{profile.resumeText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-full" href={resume} download={profile.resumeFileName}>Download resume</a>
            <a className="btn" href={resume} target="_blank" rel="noreferrer">View resume</a>
          </div>
        </section>
      )}
    </main>
  );
}
