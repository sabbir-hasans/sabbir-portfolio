import { query } from './db.js';
import { fail } from './http.js';
import { readForm } from './uploads.js';

// The two files shown on the home page, and what each one accepts
const ACCEPTS = {
  photo: { test: (type) => type.startsWith('image/'), message: 'Choose a JPG, PNG or WebP photo' },
  resume: { test: (type) => type === 'application/pdf', message: 'The resume must be a PDF' },
};

const rule = (name) => {
  if (!Object.hasOwn(ACCEPTS, name)) throw fail(404, 'Not found');
  return ACCEPTS[name];
};

// Returns { photo, resume } with a link for each file that has been uploaded
export async function fileLinks() {
  const { rows } = await query('SELECT name, updated_at FROM site_files');
  return Object.fromEntries(rows.map((r) => [r.name, `/api/files/${r.name}?v=${r.updated_at.getTime()}`]));
}

export async function getSiteFile(name) {
  rule(name);
  const { rows } = await query('SELECT type, data FROM site_files WHERE name = $1', [name]);
  if (!rows[0]) throw fail(404, 'Not found');
  return rows[0];
}

export async function saveSiteFile(name, request) {
  const { test, message } = rule(name);
  const { file } = await readForm(request);
  if (!file) throw fail(400, 'Choose a file first');
  if (!test(file[0])) throw fail(400, message);
  await query(
    `INSERT INTO site_files (name, type, data) VALUES ($1, $2, $3)
     ON CONFLICT (name) DO UPDATE SET type = $2, data = $3, updated_at = clock_timestamp()`,
    [name, ...file],
  );
}

export async function deleteSiteFile(name) {
  rule(name);
  await query('DELETE FROM site_files WHERE name = $1', [name]);
}
