import PageHead from '@/components/PageHead.jsx';
import Project from '@/components/Project.jsx';
import { projects } from '@/lib/profile.js';

export const metadata = { title: 'Projects' };

export default function Projects() {
  return (
    <main className="bg-sheet">
      <PageHead title="Projects" />
      <div className="band grid gap-9 !pt-9 min-[901px]:grid-cols-3">
        {projects.map((project) => <Project key={project.url} project={project} />)}
      </div>
    </main>
  );
}
