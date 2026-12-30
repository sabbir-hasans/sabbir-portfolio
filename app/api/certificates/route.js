import { requireAdmin } from '@/lib/auth.js';
import { addCertificate, listCertificates } from '@/lib/certificates.js';
import { handle } from '@/lib/http.js';

export const dynamic = 'force-dynamic';

export const GET = handle(async () => Response.json(await listCertificates()));

export const POST = handle(async (request) => {
  await requireAdmin();
  return Response.json(await addCertificate(request), { status: 201 });
});
