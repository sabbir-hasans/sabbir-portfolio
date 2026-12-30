import CertificateGrid from '@/components/CertificateGrid.jsx';
import PageHead from '@/components/PageHead.jsx';
import { listCertificates } from '@/lib/certificates.js';

export const metadata = { title: 'Certificates' };
export const dynamic = 'force-dynamic'; // always read the latest from the database

export default async function Certificates() {
  let certs = null;
  try {
    certs = await listCertificates();
  } catch (err) {
    console.error('Could not load certificates:', err);
  }
  return (
    <main>
      <PageHead title="Certificates" tone="on-rose">Courses and training I have completed in software testing. Where the issuer has a page for the certificate, you can open it and check.</PageHead>
      <div className="band">
        {!certs && <p role="alert">The certificates cannot be loaded right now. Please try again in a few minutes.</p>}
        {certs?.length === 0 && <p>No certificates have been added yet.</p>}
        {certs?.length > 0 && <CertificateGrid certs={certs} />}
      </div>
    </main>
  );
}
