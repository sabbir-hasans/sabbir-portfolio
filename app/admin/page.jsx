import LoginForm from '@/components/LoginForm.jsx';
import LogoutButton from '@/components/LogoutButton.jsx';
import Manager from '@/components/Manager.jsx';
import PageHead from '@/components/PageHead.jsx';
import SiteFiles from '@/components/SiteFiles.jsx';
import { isAdmin } from '@/lib/auth.js';
import { listCertificates } from '@/lib/certificates.js';
import { fileLinks } from '@/lib/site-files.js';

export const metadata = { title: 'Admin', robots: { index: false } };

export default async function Admin() {
  if (!(await isAdmin())) {
    return (
      <main>
        <PageHead title="Admin login" />
        <div className="band"><LoginForm /></div>
      </main>
    );
  }
  const [links, certs] = await Promise.all([fileLinks(), listCertificates()]);
  return (
    <main>
      <PageHead title="Manage your site"><LogoutButton /></PageHead>
      <div className="band">
        <SiteFiles links={links} />
        <Manager certs={certs} />
      </div>
    </main>
  );
}
