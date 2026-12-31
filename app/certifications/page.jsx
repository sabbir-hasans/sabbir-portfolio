import Certificates from '@/components/Certificates.jsx';
import PageHead from '@/components/PageHead.jsx';
import { listCertificates } from '@/lib/certificates.js';

export const metadata = { title: 'Certifications' };
export const dynamic = 'force-dynamic'; // always read the latest from the database

export default async function Certifications() {
  let certs = null;
  try {
    certs = await listCertificates();
  } catch (err) {
    console.error('Could not load certificates:', err);
  }
  return (
    <main>
      <PageHead title="Certifications" />
      <div className="band !pt-9">
        {!certs && <p role="alert">The certificates cannot be loaded right now. Please try again in a few minutes.</p>}
        {certs?.length === 0 && <p>No certificates have been added yet.</p>}
        {certs?.length > 0 && <Certificates certs={certs} />}
      </div>
    </main>
  );
}
