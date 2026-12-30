import { fail } from './http.js';

const MAX_FILE = 4 * 1024 * 1024; // some hosts refuse requests much larger than this

// Read the type from the file's first bytes. A file name can lie.
function detectType(b) {
  if (b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return 'image/jpeg';
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') return 'image/webp';
  if (b.toString('latin1', 0, 5) === '%PDF-') return 'application/pdf';
  throw fail(400, 'Upload a JPG, PNG, WebP or PDF file');
}

export async function readForm(request) {
  if (Number(request.headers.get('content-length')) > MAX_FILE + 100_000) throw fail(413, 'The file must be under 4 MB');
  let form;
  try {
    form = await request.formData();
  } catch {
    throw fail(400, 'The form could not be read');
  }
  const upload = form.get('file');
  form.delete('file');
  const file = upload?.size ? Buffer.from(await upload.arrayBuffer()) : null;
  if (file?.length > MAX_FILE) throw fail(413, 'The file must be under 4 MB');
  return { body: Object.fromEntries(form), file: file ? [detectType(file), file] : null };
}
