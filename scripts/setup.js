// One command that prepares everything: npm run setup
// Creates the database and its own user, writes .env, and adds the resume's certificates.
// Safe to run again. It keeps your certificates and only replaces the settings.
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { Writable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { hashPassword } from '../lib/password.js';

const DB = 'sabbir_portfolio'; // name of both the database and its user
const HOST = process.env.PGHOST || 'localhost';
const PORT = Number(process.env.PGPORT) || 5432;
const SUPERUSER = process.env.PGUSER || 'postgres';
const ADMIN_EMAIL = 'sabbir.cse3@gmail.com';
const envFile = fileURLToPath(new URL('../.env', import.meta.url));

// Passwords stay off the screen. Git Bash needs stty, because Node sees no terminal there.
const tty = Boolean(process.stdin.isTTY);
const stty = (arg) => spawnSync('stty', [arg], { stdio: ['inherit', 'ignore', 'ignore'] }).status === 0;
const usedStty = !tty && stty('-echo');
const visible = !tty && !usedStty;
process.on('exit', () => usedStty && stty('echo'));

const silent = new Writable({ write: (chunk, encoding, done) => done() });
const input = createInterface({ input: process.stdin, output: silent, terminal: tty });
input.on('SIGINT', () => process.exit(130));
process.on('SIGINT', () => process.exit(130));
const lines = input[Symbol.asyncIterator]();

async function ask(question) {
  process.stdout.write(question);
  const { value, done } = await lines.next();
  process.stdout.write('\n');
  if (done) stop('সেটআপ শেষ হয়নি।');
  return value.replace(/\r$/, '');
}

function stop(message) {
  console.error(`\n${message}`);
  process.exit(1);
}

const connect = async (options) => {
  const client = new pg.Client({ host: HOST, port: PORT, connectionTimeoutMillis: 8000, ...options });
  await client.connect();
  return client;
};
const codeOf = (err) => err.code ?? err.errors?.[0]?.code;

async function connectAsSuperuser() {
  console.log('\nধাপ ১: PostgreSQL ইনস্টল করার সময় যে পাসওয়ার্ড দিয়েছিলেন, সেটা দিন।');
  for (let tries = 3; tries > 0; tries -= 1) {
    const password = await ask('PostgreSQL পাসওয়ার্ড: ');
    try {
      return await connect({ user: SUPERUSER, password, database: 'postgres' });
    } catch (err) {
      if (codeOf(err) !== '28P01' && password) stop(`PostgreSQL-এ ঢোকা যায়নি: ${err.message || codeOf(err)}`);
      console.log(tries > 1 ? 'পাসওয়ার্ড মেলেনি, আবার দিন।' : '');
    }
  }
  return stop('তিনবার মেলেনি। সঠিক পাসওয়ার্ডটা জেনে আবার চালান:  npm run setup');
}

async function chooseAdminPassword() {
  console.log('\nধাপ ২: সাইটের /admin পেজের জন্য নতুন একটা পাসওয়ার্ড ঠিক করুন, কমপক্ষে ১০ অক্ষর।');
  for (;;) {
    const password = await ask('নতুন admin পাসওয়ার্ড: ');
    if (password.length < 10) console.log('ছোট হয়ে গেছে, কমপক্ষে ১০ অক্ষর দিন।');
    else if ((await ask('আরেকবার একই পাসওয়ার্ড: ')) !== password) console.log('দুইবার এক হয়নি, আবার দিন।');
    else return password;
  }
}

console.log(`পোর্টফোলিও সেটআপ।${visible ? '' : ' পাসওয়ার্ড লেখার সময় স্ক্রিনে কিছু দেখাবে না, এটাই স্বাভাবিক।'}`);

// Is PostgreSQL there at all? Any answer other than "refused" means yes.
try {
  await (await connect({ user: SUPERUSER, password: '', database: 'postgres' })).end();
} catch (err) {
  if (['ECONNREFUSED', 'ETIMEDOUT', 'ENOTFOUND'].includes(codeOf(err)) || /timeout/i.test(err.message)) {
    stop(`PostgreSQL পাওয়া যায়নি (${HOST}:${PORT})। ইনস্টল না থাকলে README.md-র ধাপ ১ দেখুন। ইনস্টল থাকলে Windows-এর Services থেকে "postgresql" চালু করুন।`);
  }
}

const admin = await connectAsSuperuser();
const adminPassword = await chooseAdminPassword();
let count;

try {
  // The site gets its own user, so the main PostgreSQL password is never saved in a file.
  const dbPassword = randomBytes(24).toString('hex');
  const role = await admin.query('SELECT 1 FROM pg_roles WHERE rolname = $1', [DB]);
  await admin.query(`${role.rowCount ? 'ALTER' : 'CREATE'} ROLE ${DB} LOGIN PASSWORD '${dbPassword}'`);
  const db = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [DB]);
  if (!db.rowCount) {
    await admin.query(`GRANT ${DB} TO CURRENT_USER`);
    await admin.query(`CREATE DATABASE ${DB} OWNER ${DB}`);
  }
  await admin.end();

  writeFileSync(
    envFile,
    `# Written by "npm run setup". Keep this file private.
DATABASE_URL=postgresql://${DB}:${dbPassword}@${HOST}:${PORT}/${DB}
ADMIN_EMAIL=${ADMIN_EMAIL}
ADMIN_PASSWORD_HASH=${hashPassword(adminPassword)}
JWT_SECRET=${randomBytes(48).toString('hex')}
`,
    { mode: 0o600 },
  );

  // Creates the tables and the first certificates
  process.env.DATABASE_URL = `postgresql://${DB}:${dbPassword}@${HOST}:${PORT}/${DB}`;
  const { closeDb, query } = await import('../lib/db.js');
  const { rows } = await query('SELECT count(*)::int AS n FROM certificates');
  count = rows[0].n;
  await closeDb();
} catch (err) {
  stop(`ডাটাবেজ বানানো যায়নি: ${err.message}`);
}

input.close();
if (visible) process.stdout.write('\x1b[2J\x1b[3J\x1b[H'); // clear passwords that were shown
console.log(`\nডাটাবেজ তৈরি, সার্টিফিকেট আছে ${count}টা।`);
console.log(`
সব তৈরি! এবার সাইট চালান:

  npm run dev

তারপর ব্রাউজারে খুলুন:  http://localhost:3000
লগইন:  http://localhost:3000/admin
ইমেইল:  ${ADMIN_EMAIL}`);

process.exit(0); // the terminal would otherwise keep the command waiting for more input
