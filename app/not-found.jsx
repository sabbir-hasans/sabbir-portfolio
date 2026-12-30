import Link from 'next/link';
import PageHead from '@/components/PageHead.jsx';

export default function NotFound() {
  return (
    <main>
      <PageHead title="Page not found">The link may be old, or the address may have a typo.</PageHead>
      <div className="band"><Link className="btn btn-full" href="/">Go to the home page</Link></div>
    </main>
  );
}
