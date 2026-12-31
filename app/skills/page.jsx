import PageHead from '@/components/PageHead.jsx';
import Skills from '@/components/Skills.jsx';

export const metadata = { title: 'Skills' };

export default function SkillsPage() {
  return (
    <main>
      <PageHead title="Technical skills" />
      <div className="band"><Skills /></div>
    </main>
  );
}
