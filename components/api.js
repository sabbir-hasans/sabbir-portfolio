// Calls the site's own API and turns every failure into a readable message.
export async function api(path, options) {
  let res;
  try {
    res = await fetch(`/api${path}`, options);
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.');
  }
  if (res.ok) return;
  const body = await res.json().catch(() => null);
  throw Object.assign(new Error(body?.message ?? 'The server is not answering. Try again soon.'), { status: res.status });
}
