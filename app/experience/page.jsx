import Job from '@/components/Job.jsx';
import PageHead from '@/components/PageHead.jsx';
import { jobs } from '@/lib/profile.js';

export const metadata = { title: 'Experience' };

export default function Experience() {
  return (
    <main>
      <PageHead title="Professional experience" />
      <div className="band grid gap-[clamp(40px,5vw,64px)] !pt-9">
        {jobs.map((job) => <Job key={job.id} job={job} />)}
      </div>
    </main>
  );
}
