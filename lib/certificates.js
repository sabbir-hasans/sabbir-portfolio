import { query } from './db.js';
import { fail } from './http.js';
import { readForm } from './uploads.js';

// Every column except file_data, so lists stay small.
const COLUMNS = 'id, title, issuer, description, issued_on, credential_url, file_type, updated_at';
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

const toPublic = (row) => ({
  id: row.id,
  title: row.title,
  issuer: row.issuer,
  description: row.description,
  issuedOn: row.issued_on,
  credentialUrl: row.credential_url,
  fileType: row.file_type && (row.file_type === 'application/pdf' ? 'pdf' : 'image'),
  // The version changes on every edit, so browsers never show an old image.
  fileUrl: row.file_type && `/api/certificates/${row.id}/file?v=${row.updated_at.getTime()}`,
});

const isWebUrl = (value) => {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

// Uses the current value for any field the form did not send.
function readFields(body = {}, current = {}) {
  const get = (field, column) => String(body[field] ?? current[column] ?? '').replaceAll('\0', '').trim();
  const fields = {
    title: get('title', 'title'),
    issuer: get('issuer', 'issuer'),
    description: get('description', 'description'),
    issuedOn: get('issuedOn', 'issued_on'),
    credentialUrl: get('credentialUrl', 'credential_url'),
  };
  const problems = [];
  for (const [field, label, max] of [['title', 'Title', 160], ['issuer', 'Issuer', 100], ['description', 'Description', 2000]]) {
    if (!fields[field]) problems.push(`${label} is required`);
    if (fields[field].length > max) problems.push(`${label} must be ${max} characters or fewer`);
  }
  if (fields.issuedOn && !/^\d{4}-(0[1-9]|1[0-2])$/.test(fields.issuedOn)) problems.push('Date must be a year and month');
  if (fields.credentialUrl && !isWebUrl(fields.credentialUrl)) problems.push('Link must start with http:// or https://');
  if (problems.length) throw fail(400, problems.join('. '));
  return Object.values(fields);
}

async function findRow(id, columns = COLUMNS) {
  const { rows } = UUID.test(id)
    ? await query(`SELECT ${columns} FROM certificates WHERE id = $1`, [id])
    : { rows: [] };
  if (!rows[0]) throw fail(404, 'Certificate not found');
  return rows[0];
}

export async function listCertificates() {
  const { rows } = await query(`SELECT ${COLUMNS} FROM certificates ORDER BY issued_on DESC, created_at DESC`);
  return rows.map(toPublic);
}

export async function getFile(id) {
  const row = await findRow(id, 'file_type, file_data');
  if (!row.file_type) throw fail(404, 'This certificate has no file');
  return { type: row.file_type, data: row.file_data };
}

export async function addCertificate(request) {
  const { body, file } = await readForm(request);
  const { rows } = await query(
    `INSERT INTO certificates (title, issuer, description, issued_on, credential_url, file_type, file_data)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING ${COLUMNS}`,
    [...readFields(body), ...(file ?? [null, null])],
  );
  return toPublic(rows[0]);
}

export async function updateCertificate(id, request) {
  const { body, file } = await readForm(request);
  const current = await findRow(id);
  const changeFile = Boolean(file) || body.removeFile === 'true';
  const { rows } = await query(
    `UPDATE certificates SET
       title = $2, issuer = $3, description = $4, issued_on = $5, credential_url = $6,
       file_type = CASE WHEN $7::boolean THEN $8::text ELSE file_type END,
       file_data = CASE WHEN $7::boolean THEN $9::bytea ELSE file_data END,
       updated_at = clock_timestamp()
     WHERE id = $1 RETURNING ${COLUMNS}`,
    [current.id, ...readFields(body, current), changeFile, ...(file ?? [null, null])],
  );
  if (!rows[0]) throw fail(404, 'Certificate not found');
  return toPublic(rows[0]);
}

export async function deleteCertificate(id) {
  const row = await findRow(id, 'id');
  await query('DELETE FROM certificates WHERE id = $1', [row.id]);
}
