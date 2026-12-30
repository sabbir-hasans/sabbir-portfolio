import { login, logout } from '@/lib/auth.js';
import { handle } from '@/lib/http.js';

// POST /api/auth logs in, DELETE /api/auth logs out
export const POST = handle(async (request) => {
  const { email = '', password = '' } = (await request.json().catch(() => null)) ?? {};
  await login(request, email, password);
  return Response.json({ loggedIn: true });
});

export const DELETE = handle(async () => {
  await logout();
  return Response.json({ loggedIn: false });
});
