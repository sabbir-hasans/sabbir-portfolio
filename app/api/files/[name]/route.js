import { requireAdmin } from '@/lib/auth.js';
import { handle } from '@/lib/http.js';
import { deleteSiteFile, getSiteFile, saveSiteFile } from '@/lib/site-files.js';

// name is "photo" or "resume"
export const GET = handle(async (request, { params }) => {
  const { type, data } = await getSiteFile((await params).name);
  return new Response(data, { headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=86400' } });
});

export const PUT = handle(async (request, { params }) => {
  await requireAdmin();
  await saveSiteFile((await params).name, request);
  return Response.json({ saved: true });
});

export const DELETE = handle(async (request, { params }) => {
  await requireAdmin();
  await deleteSiteFile((await params).name);
  return new Response(null, { status: 204 });
});
