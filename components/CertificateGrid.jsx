'use client';

import { useEffect, useRef, useState } from 'react';
import { formatMonth } from '@/lib/format.js';
import { bugs } from '@/lib/profile.js';
import Beetle from './Beetle.jsx';

const frame = 'grid aspect-[7/5] w-full place-items-center overflow-hidden border-b border-line text-[17px] focus-visible:-outline-offset-4 font-bold text-night';

function Preview({ cert, index, onOpen }) {
  if (cert.fileType === 'image') {
    return (
      <button type="button" className={`${frame} group !cursor-zoom-in bg-white`} onClick={() => onOpen(cert)} aria-label={`Enlarge ${cert.title}`}>
        <img src={cert.fileUrl} alt="" loading="lazy" className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]" />
      </button>
    );
  }
  if (cert.fileType === 'pdf') {
    return <a className={`${frame} underline underline-offset-4`} style={{ background: bugs[index % bugs.length].color }} href={cert.fileUrl} target="_blank" rel="noreferrer">Open the PDF</a>;
  }
  const bug = bugs[index % bugs.length];
  return <div className={frame} style={{ background: bug.color }}><Beetle {...bug} className="w-[46%] overflow-visible" /></div>;
}

export default function CertificateGrid({ certs }) {
  const [open, setOpen] = useState(null);
  const viewer = useRef(null);

  useEffect(() => {
    if (open) viewer.current.showModal();
  }, [open]);

  return (
    <>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-7">
        {certs.map((cert, i) => (
          <li key={cert.id} className="flex flex-col overflow-hidden rounded-3xl border border-line bg-paper">
            <Preview cert={cert} index={i} onOpen={setOpen} />
            <div className="flex grow flex-col items-start p-6">
              <h2 className="h3">{cert.title}</h2>
              <p className="mt-1 text-soft">{[cert.issuer, formatMonth(cert.issuedOn)].filter(Boolean).join(', ')}</p>
              <p className="mb-4 mt-2.5 whitespace-pre-line wrap-anywhere">{cert.description}</p>
              {cert.credentialUrl && (
                <a className="link mt-auto font-bold" href={cert.credentialUrl} target="_blank" rel="noreferrer">Verify certificate</a>
              )}
            </div>
          </li>
        ))}
      </ul>
      <dialog ref={viewer} onClose={() => setOpen(null)} aria-label={open?.title} className="m-auto max-h-[92vh] max-w-[94vw] bg-white text-night backdrop:bg-night/85">
        <form method="dialog" className="flex justify-end p-2"><button className="btn">Close</button></form>
        {open && <img src={open.fileUrl} alt={open.title} className="mx-auto max-h-[calc(92vh-62px)] max-w-full" />}
      </dialog>
    </>
  );
}
