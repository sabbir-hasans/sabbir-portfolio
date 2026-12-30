'use client';

import PageHead from '@/components/PageHead.jsx';

export default function ErrorPage() {
  return (
    <main>
      <PageHead title="This page cannot open right now">The database may be off. Please try again in a few minutes.</PageHead>
      <div className="band"><button type="button" className="btn btn-full" onClick={() => location.reload()}>Try again</button></div>
    </main>
  );
}
