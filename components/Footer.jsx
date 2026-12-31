'use client';

import { usePathname } from 'next/navigation';
import ContactDetails from './ContactDetails.jsx';

export default function Footer() {
  if (usePathname() === '/contact') return null; // that page already shows the same details
  return (
    <footer id="contact" className="band border-t border-line bg-sheet !py-[clamp(36px,4vw,56px)]">
      <h2 className="h2">Contact</h2>
      <ContactDetails />
    </footer>
  );
}
