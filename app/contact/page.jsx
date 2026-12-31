import ContactDetails from '@/components/ContactDetails.jsx';
import PageHead from '@/components/PageHead.jsx';

export const metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <main className="bg-sheet">
      <PageHead title="Contact" />
      <div className="band !pt-3"><ContactDetails /></div>
    </main>
  );
}
