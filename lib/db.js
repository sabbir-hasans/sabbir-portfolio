import pg from 'pg';
import { firstCertificates } from './first-certificates.js';

// Next.js reloads files while you edit. Keeping these on globalThis avoids opening new connections each time.
const store = globalThis;

function getPool() {
  if (!store.dbPool) {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is missing. Run: npm run setup');
    const schema = process.env.DATABASE_SCHEMA; // only the tests use this
    store.dbPool = new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 8000,
      ...(schema && { options: `-c search_path=${schema}` }),
    });
    // A dropped idle connection must not stop the site. The pool opens a new one.
    store.dbPool.on('error', (err) => console.error('Database connection lost:', err.message));
  }
  return store.dbPool;
}

const TABLES = `
  CREATE TABLE certificates (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    title          varchar(160)  NOT NULL CHECK (title <> ''),
    issuer         varchar(100)  NOT NULL CHECK (issuer <> ''),
    description    varchar(2000) NOT NULL CHECK (description <> ''),
    issued_on      varchar(7)    NOT NULL DEFAULT '',  -- '2026-05', or empty
    credential_url text          NOT NULL DEFAULT '',
    file_type      text,
    file_data      bytea,                              -- the image or PDF itself
    created_at     timestamptz   NOT NULL DEFAULT clock_timestamp(),
    updated_at     timestamptz   NOT NULL DEFAULT clock_timestamp(),
    CHECK ((file_type IS NULL) = (file_data IS NULL))
  );
  CREATE TABLE site_files (                            -- your photo and resume
    name       text PRIMARY KEY CHECK (name IN ('photo', 'resume')),
    type       text        NOT NULL,
    data       bytea       NOT NULL,
    updated_at timestamptz NOT NULL DEFAULT clock_timestamp()
  );
  CREATE TABLE failed_logins (
    ip text        NOT NULL,
    at timestamptz NOT NULL DEFAULT now()
  );`;

// The first time the site meets an empty database, it creates the tables and adds the resume's certificates.
async function prepare() {
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    await client.query('SELECT pg_advisory_xact_lock(727274)'); // one at a time
    const { rows } = await client.query("SELECT to_regclass('certificates') AS found");
    if (!rows[0].found) {
      await client.query(TABLES);
      for (const c of firstCertificates) {
        await client.query(
          'INSERT INTO certificates (title, issuer, description, credential_url) VALUES ($1, $2, $3, $4)',
          [c.title, c.issuer, c.description, c.credentialUrl],
        );
      }
    }
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK').catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}

export async function query(text, values) {
  store.dbReady ??= prepare().catch((err) => {
    store.dbReady = undefined; // try again on the next request
    throw err;
  });
  await store.dbReady;
  return getPool().query(text, values);
}

export const closeDb = () => store.dbPool?.end();
