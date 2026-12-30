'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { formatMonth } from '@/lib/format.js';
import { api } from './api.js';
import Field from './Field.jsx';
import { shrinkImage } from './shrink-image.js';

function Editor({ cert, onSaved, onCancel }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    setBusy(true);
    setError('');
    try {
      body.set('file', await shrinkImage(body.get('file'), 2000));
      await api(cert ? `/certificates/${cert.id}` : '/certificates', { method: cert ? 'PUT' : 'POST', body });
      onSaved(cert ? 'Changes saved' : 'Certificate added');
    } catch (err) {
      setError(err.status === 401 ? 'Your login has expired. Reload the page and log in again.' : err.message);
      setBusy(false);
    }
  };

  return (
    <form method="post" className="grid gap-4.5" onSubmit={submit}>
      <h2 className="text-[28px] font-extrabold leading-tight">{cert ? 'Edit certificate' : 'Add a certificate'}</h2>
      <Field label="Title"><input className="input" name="title" defaultValue={cert?.title} maxLength={160} required /></Field>
      <Field label="Issuer" hint="For example Udemy or Ostad"><input className="input" name="issuer" defaultValue={cert?.issuer} maxLength={100} required /></Field>
      <Field label="Description" hint="What the course covered and what you learned">
        <textarea className="input min-h-32" name="description" defaultValue={cert?.description} maxLength={2000} required />
      </Field>
      <Field label="Issued (optional)" hint="Year and month, such as 2026-05">
        <input className="input" name="issuedOn" defaultValue={cert?.issuedOn} pattern="\d{4}-(0[1-9]|1[0-2])" placeholder="YYYY-MM" inputMode="numeric" />
      </Field>
      <Field label="Verification link (optional)">
        <input className="input" name="credentialUrl" type="url" defaultValue={cert?.credentialUrl} placeholder="https://" />
      </Field>
      <Field label={cert?.fileUrl ? 'Replace the image or PDF (optional)' : 'Image or PDF (optional)'} hint="JPG, PNG, WebP or PDF, up to 4 MB">
        <input className="input" name="file" type="file" accept="image/jpeg,image/png,image/webp,application/pdf" />
      </Field>
      {cert?.fileUrl && (
        <label className="flex min-h-11 items-center gap-2.5"><input className="size-5" type="checkbox" name="removeFile" value="true" /> Remove the current file</label>
      )}
      {error && <p role="alert" className="font-bold text-danger">{error}</p>}
      <div className="flex flex-wrap gap-2.5">
        <button className="btn btn-full" disabled={busy}>{busy ? 'Saving…' : cert ? 'Save changes' : 'Add certificate'}</button>
        {cert && <button className="btn" type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}

export default function Manager({ certs }) {
  const router = useRouter();
  const [editing, setEditing] = useState(null);
  const [formKey, setFormKey] = useState(0);
  const [confirming, setConfirming] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const edit = (cert) => {
    setEditing(cert);
    setFormKey((k) => k + 1); // a new key gives the form fresh values
    setMessage('');
    setError('');
    window.scrollTo(0, 0);
  };

  const done = (text) => {
    edit(null);
    setConfirming(null);
    setMessage(text);
    router.refresh(); // loads the new list from the database
  };

  const remove = (id) =>
    api(`/certificates/${id}`, { method: 'DELETE' }).then(() => done('Certificate deleted'), (err) => setError(err.message));

  return (
    <div className="grid items-start gap-[clamp(32px,5vw,72px)] md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <Editor key={formKey} cert={editing} onSaved={done} onCancel={() => edit(null)} />
      <div>
        <h2 className="text-[28px] font-extrabold leading-tight">Your certificates ({certs.length})</h2>
        <p role="status" className="font-bold">{message}</p>
        {error && <p role="alert" className="font-bold text-danger">{error}</p>}
        <ul className="mt-5 border-t-2 border-ink">
          {certs.map((cert) => (
            <li key={cert.id} data-testid="row" className="grid gap-2.5 border-b border-line py-4">
              <div>
                <b className="block text-lg leading-snug">{cert.title}</b>
                <span className="text-[14.5px] text-soft">
                  {[cert.issuer, formatMonth(cert.issuedOn), cert.fileType ? `${cert.fileType === 'pdf' ? 'PDF' : 'Image'} attached` : 'No file yet'].filter(Boolean).join(', ')}
                </span>
              </div>
              {confirming === cert.id ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <span>Delete this certificate for good?</span>
                  <button className="btn text-danger" type="button" onClick={() => remove(cert.id)}>Yes, delete</button>
                  <button className="btn" type="button" onClick={() => setConfirming(null)}>Keep</button>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2.5">
                  <button className="btn" type="button" aria-label={`Edit ${cert.title}`} onClick={() => edit(cert)}>Edit</button>
                  <button className="btn text-danger" type="button" aria-label={`Delete ${cert.title}`} onClick={() => setConfirming(cert.id)}>Delete</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
