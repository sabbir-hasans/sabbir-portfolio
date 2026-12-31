'use client';

import { useEffect, useRef, useState } from 'react';
import { formatMonth } from '@/lib/format.js';

export default function Certificates({ certs, as: Title = 'h2' }) {
  const [open, setOpen] = useState(null);
  const viewer = useRef(null);

  useEffect(() => {
    if (open) viewer.current.showModal();
  }, [open]);

  return (
    <>
      <ul>
        {certs.map((cert) => (
          <li key={cert.id} className="flex flex-col gap-x-8 gap-y-2 border-t border-line py-5 sm:flex-row sm:justify-between">
            <div>
              <Title className="h3">{cert.title}</Title>
              <p className="mt-1 text-soft">{[cert.issuer, formatMonth(cert.issuedOn)].filter(Boolean).join(', ')}</p>
              <p className="mt-2 max-w-[70ch] whitespace-pre-line wrap-anywhere">{cert.description}</p>
            </div>
            <div className="flex shrink-0 flex-wrap items-start gap-x-6 font-semibold sm:flex-col sm:items-end">
              {cert.credentialUrl && (
                <a className="link inline-flex min-h-11 items-center" href={cert.credentialUrl} target="_blank" rel="noreferrer" aria-label={`Verify certificate: ${cert.title}`}>Verify certificate</a>
              )}
              {cert.fileType === 'image' && (
                <button type="button" className="link inline-flex min-h-11 items-center" onClick={() => setOpen(cert)} aria-label={`View image: ${cert.title}`}>View image</button>
              )}
              {cert.fileType === 'pdf' && (
                <a className="link inline-flex min-h-11 items-center" href={cert.fileUrl} target="_blank" rel="noreferrer" aria-label={`Open PDF: ${cert.title}`}>Open PDF</a>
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
