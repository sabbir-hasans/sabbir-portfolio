'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// The header takes the colour of the page below it.
const pages = [
  ['/', 'Home', 'on-blue'],
  ['/projects', 'Projects', 'on-orange'],
  ['/experience', 'Experience', 'on-green'],
  ['/certificates', 'Certificates', 'on-rose'],
  ['/contact', 'Contact', 'on-sun'],
];

export default function Header() {
  const path = usePathname();
  const tone = pages.find(([href]) => href === path)?.[2] ?? 'on-blue';
  return (
    <header className={`band ${tone} sticky top-0 z-10 flex flex-wrap items-center justify-between !py-1.5 font-bold sm:min-h-18`}>
      <Link href="/" className="inline-flex min-h-10 items-center text-lg font-extrabold tracking-[-0.02em]">Sabbir Hasan</Link>
      <nav aria-label="Main" className="flex w-full justify-between gap-1 sm:w-auto sm:gap-6 lg:gap-8">
        {pages.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? 'page' : undefined}
            className="inline-flex min-h-11 items-center text-[12.5px] tracking-[-0.01em] decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline aria-[current=page]:decoration-[3px] min-[390px]:text-[14px] sm:text-base sm:tracking-normal"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
