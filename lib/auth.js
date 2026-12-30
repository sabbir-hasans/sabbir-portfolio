import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { query } from './db.js';
import { fail } from './http.js';
import { checkPassword } from './password.js';

const COOKIE = 'admin_session';
const HOURS = 12;
const HASH = /^[0-9a-f]{32}\.[0-9a-f]{64}$/;

function settings() {
  const { ADMIN_EMAIL = '', ADMIN_PASSWORD_HASH = '', JWT_SECRET = '' } = process.env;
  if (!ADMIN_EMAIL || !HASH.test(ADMIN_PASSWORD_HASH) || JWT_SECRET.length < 32) {
    throw new Error('Login settings are missing. Run: npm run setup');
  }
  return { email: ADMIN_EMAIL.trim().toLowerCase(), hash: ADMIN_PASSWORD_HASH, secret: JWT_SECRET };
}

export async function isAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return false;
  const { secret } = settings();
  try {
    return jwt.verify(token, secret, { algorithms: ['HS256'] }).role === 'admin';
  } catch {
    return false;
  }
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw fail(401, 'Log in to continue');
}

export async function login(request, email, password) {
  const { email: adminEmail, hash, secret } = settings();
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';

  // 10 wrong tries per visitor, 100 in total, every 15 minutes
  await query("DELETE FROM failed_logins WHERE at < now() - interval '15 minutes'");
  const { rows } = await query(
    'SELECT count(*)::int AS total, count(*) FILTER (WHERE ip = $1)::int AS mine FROM failed_logins',
    [ip],
  );
  if (rows[0].mine >= 10 || rows[0].total >= 100) throw fail(429, 'Too many attempts. Try again in 15 minutes.');

  const passwordOk = checkPassword(String(password).slice(0, 200), hash);
  if (!passwordOk || String(email).trim().toLowerCase() !== adminEmail) {
    await query('INSERT INTO failed_logins (ip) VALUES ($1)', [ip]);
    throw fail(401, 'Wrong email or password');
  }

  const token = jwt.sign({ role: 'admin' }, secret, { expiresIn: `${HOURS}h` });
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: HOURS * 60 * 60,
  });
}

export const logout = async () => (await cookies()).delete(COOKIE);
