import Beetle from '@/components/Beetle.jsx';
import CopyEmail from '@/components/CopyEmail.jsx';
import { bugs, profile } from '@/lib/profile.js';

export const metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <main className="band on-sun flex items-center justify-between gap-10">
      <div>
        <h1 className="h1 max-w-[11ch]">Need a tester on your team?</h1>
        <p className="mt-7 max-w-[50ch] text-[clamp(18px,1.6vw,21px)] leading-normal">{profile.contact}</p>
        <a className="link my-8 inline-block text-[clamp(23px,3.6vw,44px)] font-bold leading-tight tracking-[-0.03em]" href={`mailto:${profile.email}`}>{profile.email}</a>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-bold">
          <CopyEmail email={profile.email} />
          <a className="link inline-flex min-h-11 items-center" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="link inline-flex min-h-11 items-center" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
      <Beetle {...bugs[3]} color="var(--color-sun)" className="hidden w-[clamp(220px,30vw,420px)] shrink-0 rotate-12 overflow-visible md:block" />
    </main>
  );
}
