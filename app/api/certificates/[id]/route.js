import { requireAdmin } from '@/lib/auth.js';
import { deleteCertificate, updateCertificate } from '@/lib/certificates.js';
import { handle } from '@/lib/http.js';

export const PUT = handle(async (request, { params }) => {
  await requireAdmin();
  return Response.json(await updateCertificate((await params).id, request));
});

export const DELETE = handle(async (request, { params }) => {
  await requireAdmin();
  await deleteCertificate((await params).id);
  return new Response(null, { status: 204 });
});
