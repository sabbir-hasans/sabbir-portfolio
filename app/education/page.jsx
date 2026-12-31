import Facts from '@/components/Facts.jsx';
import PageHead from '@/components/PageHead.jsx';
import { additional, education } from '@/lib/profile.js';

export const metadata = { title: 'Education' };

export default function Education() {
  return (
    <main className="bg-sheet">
      <PageHead title="Education" />
      <div className="band !pt-3">
        {education.map(([title, school]) => (
          <article key={title} className="border-b border-line py-6 last-of-type:border-0">
            <h2 className="h3">{title}</h2>
            <p className="mt-1.5 text-soft">{school}</p>
          </article>
        ))}
        <h2 className="h2 mb-6 mt-6">Additional information</h2>
        <Facts items={additional} />
      </div>
    </main>
  );
}
