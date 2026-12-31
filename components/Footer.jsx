import { profile } from '@/lib/profile.js';

const plain = (url) => url.replace(/^https:\/\/(www\.)?|\/$/g, '');

export default function Footer() {
  return (
    <footer id="contact" className="band border-t border-line bg-sheet !py-[clamp(36px,4vw,56px)]">
      <h2 className="h2">Contact</h2>
      <p className="mt-3 text-soft">{profile.contact}</p>
      <a className="link mt-4 inline-block text-[clamp(19px,2.2vw,25px)] font-semibold leading-tight tracking-[-0.01em] wrap-anywhere" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="mt-2 flex flex-wrap gap-x-7 gap-y-1">
        {[profile.linkedin, profile.github].map((url) => (
          <a key={url} className="link inline-flex min-h-11 items-center" href={url} target="_blank" rel="noreferrer">{plain(url)}</a>
        ))}
      </div>
    </footer>
  );
}
