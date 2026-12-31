'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { profile } from '@/lib/profile.js';

const links = [
  ['/experience', 'Experience'],
  ['/projects', 'Projects'],
  ['/#skills', 'Skills'],
  ['/education', 'Education'],
  ['/certifications', 'Certifications'],
  ['#contact', 'Contact'], // the footer, which is on every page
];

const item = 'inline-flex min-h-12 shrink-0 items-center hover:underline underline-offset-4';

export default function Header() {
  const path = usePathname();
  return (
    <header className="band sticky top-0 z-10 bg-ink !py-0 text-[15px] text-paper">
      {/* On a phone the menu scrolls sideways */}
      <nav aria-label="Main" className="flex gap-6 overflow-x-auto [scrollbar-width:none]">
        <Link href="/" className={`${item} mr-auto font-semibold`}>{profile.shortName}</Link>
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? 'page' : undefined}
            className={`${item} aria-[current=page]:shadow-[inset_0_-3px_var(--color-mark)]`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
