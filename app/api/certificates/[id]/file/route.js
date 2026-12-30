import { getFile } from '@/lib/certificates.js';
import { handle } from '@/lib/http.js';

export const GET = handle(async (request, { params }) => {
  const { type, data } = await getFile((await params).id);
  return new Response(data, { headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=86400' } });
});
