import Link from 'next/link';

// A diagonal arrow at the bottom right of a home page section. It opens the full page.
export default function SeeAll({ href, label }) {
  return (
    <div className="mt-4 flex justify-end">
      <Link href={href} aria-label={label} title={label} className="group -mr-2 inline-grid size-12 place-items-center">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 19L19 5M8 5h11v11" />
        </svg>
      </Link>
    </div>
  );
}
