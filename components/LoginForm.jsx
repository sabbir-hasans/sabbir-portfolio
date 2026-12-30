'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api } from './api.js';
import Field from './Field.jsx';

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setError('');
    try {
      await api('/auth', { method: 'POST', body: JSON.stringify({ email, password }) });
      router.refresh();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form method="post" className="grid max-w-md gap-4.5" onSubmit={submit}>
      <Field label="Email"><input className="input" name="email" type="email" autoComplete="username" required /></Field>
      <Field label="Password"><input className="input" name="password" type="password" autoComplete="current-password" required /></Field>
      {error && <p role="alert" className="font-bold text-danger">{error}</p>}
      <div><button className="btn btn-full" disabled={busy}>Log in</button></div>
    </form>
  );
}
