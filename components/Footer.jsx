import { profile } from '@/lib/profile.js';

export default function Footer() {
  return (
    <footer className="band flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-line !py-5">
      <a className="link inline-flex min-h-11 items-center" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="flex gap-6">
        <a className="link inline-flex min-h-11 items-center" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="link inline-flex min-h-11 items-center" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  );
}
