import '@fontsource-variable/schibsted-grotesk/wght.css';
import Footer from '@/components/Footer.jsx';
import Header from '@/components/Header.jsx';
import { profile } from '@/lib/profile.js';
import './globals.css';

const siteUrl = process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name}, Software QA Engineer`, template: `%s, ${profile.name}` },
  description: 'Software QA Engineer: Playwright automation, API testing and manual testing. Projects, experience and certificates.',
  openGraph: { type: 'website', siteName: profile.name },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
