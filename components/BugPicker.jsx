'use client';

import { useState } from 'react';
import { bugs } from '@/lib/profile.js';
import Beetle from './Beetle.jsx';

export default function BugPicker() {
  const [picked, setPicked] = useState(3);
  const bug = bugs[picked];
  return (
    <div className="grid gap-x-[clamp(32px,6vw,96px)] gap-y-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div role="group" aria-label="Kinds of bugs. Pick one to see how I catch it." className="grid grid-cols-2 content-between gap-x-4 md:grid-cols-1">
        {bugs.map((b, i) => (
          <button
            key={b.name}
            type="button"
            aria-pressed={i === picked}
            onClick={() => setPicked(i)}
            className="group flex min-h-12 items-center gap-3 text-left text-[17px] font-bold leading-tight tracking-[-0.02em] text-soft transition-colors hover:text-ink aria-pressed:text-ink md:min-h-14 md:text-[28px]"
          >
            <span className="size-3 shrink-0 rounded-full transition-transform group-aria-pressed:scale-150 md:size-3.5" style={{ background: b.color }} />
            {b.name}
          </button>
        ))}
      </div>
      <div className="flex flex-col justify-between gap-6 rounded-3xl p-[clamp(24px,3.4vw,44px)] text-night transition-colors duration-300" style={{ background: bug.color }}>
        <Beetle {...bug} className="w-[clamp(150px,22vw,270px)] self-center overflow-visible" />
        <div aria-live="polite" data-testid="bug-note" className="min-h-40 sm:min-h-28">
          <b className="block text-[clamp(26px,3vw,36px)] font-extrabold leading-tight tracking-[-0.03em]">{bug.name}</b>
          <p className="mt-2 max-w-[52ch] text-lg leading-normal">{bug.how}</p>
        </div>
      </div>
    </div>
  );
}
