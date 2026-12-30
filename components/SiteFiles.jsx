'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api } from './api.js';
import { shrinkImage } from './shrink-image.js';

const kinds = {
  photo: { title: 'Your photo', hint: 'Shown on the home page. A photo with your face in the upper half works best.', accept: 'image/jpeg,image/png,image/webp' },
  resume: { title: 'Your resume', hint: 'A PDF up to 4 MB. The home page then shows a Resume section where anyone can view or download it.', accept: 'application/pdf' },
};

function FileCard({ name, url }) {
  const { title, hint, accept } = kinds[name];
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState({});

  const run = async (work, done) => {
    setBusy(true);
    setNote({});
    try {
      await work();
      setNote({ text: done });
      router.refresh();
    } catch (err) {
      setNote({ text: err.message, bad: true });
    }
    setBusy(false);
  };

  // Saves as soon as a file is chosen
  const upload = (e) => {
    const input = e.currentTarget;
    const file = input.files[0];
    if (!file) return;
    run(async () => {
      const body = new FormData();
      body.set('file', name === 'photo' ? await shrinkImage(file, 1400, true) : file);
      await api(`/files/${name}`, { method: 'PUT', body });
    }, `${name === 'photo' ? 'Photo' : 'Resume'} saved`).finally(() => { input.value = ''; });
  };

  return (
    <section className="flex items-start gap-5" aria-label={title}>
      {name === 'photo' && url && <img src={url} alt="Your current photo" className="aspect-square w-28 shrink-0 rounded-2xl object-cover object-[50%_25%]" />}
      <div>
        <h2 className="h3">{title}</h2>
        <p className="mb-3 mt-1 text-[14.5px] text-soft">{hint}</p>
        <div className="flex flex-wrap items-center gap-2.5">
          <label className={`btn btn-full cursor-pointer focus-within:outline-3 focus-within:outline-offset-3 focus-within:outline-ink ${busy ? 'opacity-55' : ''}`}>
            {busy ? 'Saving…' : url ? `Change ${name}` : `Upload ${name}`}
            <input type="file" className="sr-only" accept={accept} disabled={busy} onChange={upload} />
          </label>
          {name === 'resume' && url && <a className="btn" href={url} target="_blank" rel="noreferrer">Open</a>}
          {url && <button type="button" className="btn text-danger" disabled={busy} onClick={() => run(() => api(`/files/${name}`, { method: 'DELETE' }), 'Removed')}>Remove</button>}
        </div>
        <p role="status" className={`mt-2 font-bold ${note.bad ? 'text-danger' : ''}`}>{note.text}</p>
      </div>
    </section>
  );
}

export default function SiteFiles({ links }) {
  return (
    <div className="mb-12 grid gap-10 border-b border-line pb-10 md:grid-cols-2">
      <FileCard name="photo" url={links.photo} />
      <FileCard name="resume" url={links.resume} />
    </div>
  );
}
