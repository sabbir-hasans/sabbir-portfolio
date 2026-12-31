import { FaDownload, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa6';
import Certificates from '@/components/Certificates.jsx';
import Job from '@/components/Job.jsx';
import Project from '@/components/Project.jsx';
import SeeAll from '@/components/SeeAll.jsx';
import Skills from '@/components/Skills.jsx';
import Timeline from '@/components/Timeline.jsx';
import { listCertificates } from '@/lib/certificates.js';
import { education, jobs, profile, projects } from '@/lib/profile.js';
import { fileLinks } from '@/lib/site-files.js';

export const dynamic = 'force-dynamic'; // the photo, resume and certificates come from the database

// Without a database the page still opens, only without the parts stored there.
const load = (work, empty) => work.catch((err) => {
  console.error('Could not read from the database:', err);
  return empty;
});

export default async function Home() {
  const [{ photo, resume }, certs] = await Promise.all([load(fileLinks(), {}), load(listCertificates(), [])]);
  const resumeLink = profile.resumeUrl || resume;
  const [degree, school] = education[0];
  return (
    <main>
      <section className="band">
        <div className="flex items-center justify-between gap-8">
          <div>
            <h1 className="h1">{profile.name}</h1>
            <p className="mt-4 text-[clamp(19px,2.2vw,25px)] font-medium leading-[1.3]">{profile.role}</p>
          </div>
          {photo && <img src={photo} alt={profile.name} className="aspect-square w-[clamp(96px,17vw,200px)] shrink-0 rounded-full border-4 border-sheet object-cover object-[50%_25%]" />}
        </div>
        <div className="mt-5 max-w-[68ch] space-y-3">{profile.about.map((text) => <p key={text}>{text}</p>)}</div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {resumeLink && <a className="btn btn-full btn-icon" href={resumeLink} download={profile.resumeFileName} aria-label="Download resume" title="Download resume"><FaDownload aria-hidden="true" /></a>}
          <a className="btn" href={`mailto:${profile.email}`}><FaEnvelope aria-hidden="true" />{profile.email}</a>
          <a className="btn btn-icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><FaLinkedin aria-hidden="true" /></a>
          <a className="btn btn-icon" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><FaGithub aria-hidden="true" /></a>
        </div>
      </section>

      <Timeline />

      <section className="band">
        <h2 className="h2 mb-9">Current job</h2>
        <Job job={jobs[0]} as="h3" />
        <SeeAll href="/experience" label="See all experience" />
      </section>

      <section className="band bg-sheet">
        <h2 className="h2 mb-9">Latest project</h2>
        <Project project={projects[0]} as="h3" wide />
        <SeeAll href="/projects" label="See all projects" />
      </section>

      <section id="skills" className="band">
        <h2 className="h2 mb-9">Technical skills</h2>
        <Skills />
      </section>

      <section className="band split bg-sheet">
        <h2 className="h2">Education</h2>
        <div>
          <h3 className="h3">{degree}</h3>
          <p className="mt-1.5 text-soft">{school}</p>
          <SeeAll href="/education" label="See all education" />
        </div>
      </section>

      {certs.length > 0 && (
        <section className="band split">
          <h2 className="h2">Certifications</h2>
          <div>
            <Certificates certs={certs.slice(0, 2)} as="h3" />
            <SeeAll href="/certifications" label={certs.length > 2 ? `See all ${certs.length} certifications` : 'See certifications'} />
          </div>
        </section>
      )}
    </main>
  );
}
