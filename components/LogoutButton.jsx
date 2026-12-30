'use client';

import { useRouter } from 'next/navigation';
import { api } from './api.js';

export default function LogoutButton() {
  const router = useRouter();
  return (
    <button type="button" className="btn" onClick={() => api('/auth', { method: 'DELETE' }).finally(() => router.refresh())}>Log out</button>
  );
}
