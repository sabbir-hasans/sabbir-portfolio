'use client';

import { useState } from 'react';

export default function CopyEmail({ email }) {
  const [label, setLabel] = useState('Copy email');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel('Email copied');
    } catch {
      setLabel('Could not copy');
    }
    setTimeout(() => setLabel('Copy email'), 2200);
  };
  return <button type="button" className="btn btn-full" onClick={copy}>{label}</button>;
}
