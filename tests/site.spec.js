import { expect, test } from '@playwright/test';
import { profile } from '../lib/profile.js';

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
const PDF = Buffer.from('%PDF-1.4\n%%EOF');
const png = { name: 'c.png', mimeType: 'image/png', buffer: PNG };
const pdf = { name: 'cv.pdf', mimeType: 'application/pdf', buffer: PDF };
const valid = { title: 'API test', issuer: 'Tester', description: 'About it' };

const pages = [
  ['Experience', '/experience', 'Professional experience'],
  ['Projects', '/projects', 'Projects'],
  ['Education', '/education', 'Education'],
  ['Certifications', '/certifications', 'Certifications'],
  ['Sabbir Hasan', '/', 'Md. Sabbir Hasan'],
];

async function login(page) {
  await page.goto('/admin');
  await page.getByLabel('Email').fill('admin@example.com');
  await page.getByLabel('Password').fill('test-password-1');
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Manage your site');
}

test('the menu opens every page, and none scrolls sideways @phone', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  for (const [label, path, heading] of pages) {
    const link = page.getByRole('navigation').getByRole('link', { name: label });
    await link.click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    if (path !== '/') await expect(link).toHaveAttribute('aria-current', 'page');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
  expect(errors).toEqual([]);
});

test('the home page shows the newest of each, and links to the rest @phone', async ({ page }) => {
  const main = page.getByRole('main');
  const all = [
    ['See all experience', 'article', 1, 4],
    ['See all projects', 'article', 1, 3],
    ['See all education', 'article', 0, 3],
    ['See all 4 certifications', 'li:has(a[href^="http"])', 2, 4],
  ];
  for (const [button, items, onHome, onPage] of all) {
    await page.goto('/');
    const section = main.locator('section', { has: page.getByRole('link', { name: button }) });
    await expect(section.locator(items)).toHaveCount(onHome);
    await section.getByRole('link', { name: button }).click();
    await expect(page).not.toHaveURL(/\/$/);
    await expect(main.locator(items)).toHaveCount(onPage);
  }
});

test('the timeline opens the job that was clicked @phone', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('region', { name: 'Career timeline' }).getByRole('link', { name: 'Lecturer' }).click();
  await expect(page).toHaveURL('/experience#lecturer');
  await expect(page.getByRole('heading', { name: 'Lecturer' })).toBeInViewport();
});

test('Skills and Contact scroll to their section from any page @phone', async ({ page }) => {
  await page.goto('/projects');
  await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click();
  await expect(page.getByRole('heading', { name: 'Contact' })).toBeInViewport();
  await page.getByRole('navigation').getByRole('link', { name: 'Skills' }).click();
  await expect(page.getByRole('heading', { name: 'Technical skills' })).toBeInViewport();
});

test('addresses from the earlier site still work', async ({ page }) => {
  await page.goto('/certificates');
  await expect(page).toHaveURL('/certifications');
  await page.goto('/contact');
  await expect(page).toHaveURL('/#contact');
});

test('the resume certificates are there from the start', async ({ page }) => {
  await page.goto('/certifications');
  await expect(page.getByRole('main').getByRole('listitem')).toHaveCount(4);
  await expect(page.getByRole('link', { name: /^Verify certificate/ })).toHaveCount(4);
});

test('admin adds, edits and deletes a certificate that visitors can see', async ({ page, browser }) => {
  await login(page);
  await page.getByLabel('Title').fill('ZZ Test');
  await page.getByLabel('Issuer').fill('Tester');
  await page.getByLabel('Description').fill('First text');
  await page.getByLabel('Issued').fill('2026-05');
  await page.getByLabel('Image or PDF').setInputFiles(png);
  await page.getByRole('button', { name: 'Add certificate' }).click();
  await expect(page.getByText('Certificate added')).toBeVisible();
  await expect(page.getByTestId('row')).toHaveCount(5);

  await page.getByRole('button', { name: 'Edit ZZ Test' }).click();
  await expect(page.getByLabel('Title')).toHaveValue('ZZ Test');
  await page.getByLabel('Description').fill('Second text');
  await page.getByRole('button', { name: 'Save changes' }).click();
  await expect(page.getByText('Changes saved')).toBeVisible();

  const visitor = await (await browser.newContext()).newPage();
  await visitor.goto('/certifications');
  await expect(visitor.getByText('Second text')).toBeVisible();
  await expect(visitor.getByText('Tester, May 2026')).toBeVisible();
  await visitor.getByRole('button', { name: 'View image: ZZ Test' }).click();
  await expect(visitor.getByRole('dialog')).toBeVisible();
  await visitor.getByRole('button', { name: 'Close' }).click();
  await expect(visitor.getByRole('dialog')).toBeHidden();

  await page.getByRole('button', { name: 'Delete ZZ Test' }).click();
  await page.getByRole('button', { name: 'Yes, delete' }).click();
  await expect(page.getByTestId('row')).toHaveCount(4);
  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Admin login');
});

test('the photo and resume appear on the home page, and can be removed', async ({ page, browser }) => {
  const visitor = await (await browser.newContext()).newPage();
  await visitor.goto('/');
  await expect(visitor.getByRole('img', { name: 'Md. Sabbir Hasan' })).toHaveCount(0);
  await expect(visitor.getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', profile.resumeUrl);

  await login(page);
  await page.getByLabel('Upload photo').setInputFiles(png);
  await expect(page.getByText('Photo saved')).toBeVisible();
  await page.getByLabel('Upload resume').setInputFiles(pdf);
  await expect(page.getByText('Resume saved')).toBeVisible();

  await visitor.reload();
  const photo = visitor.getByRole('img', { name: 'Md. Sabbir Hasan' });
  await expect(photo).toBeVisible();
  expect(await photo.evaluate((img) => img.decode().then(() => img.naturalWidth))).toBeGreaterThan(0);
  const href = await page.getByRole('region', { name: 'Your resume' }).getByRole('link', { name: 'Open' }).getAttribute('href');
  expect((await visitor.request.get(href)).headers()['content-type']).toBe('application/pdf');

  await page.getByRole('region', { name: 'Your photo' }).getByRole('button', { name: 'Remove' }).click();
  await expect(page.getByText('Removed')).toBeVisible();
  await page.getByRole('region', { name: 'Your resume' }).getByRole('button', { name: 'Remove' }).click();
  await expect(page.getByLabel('Upload resume')).toBeAttached();
  await visitor.reload();
  await expect(photo).toHaveCount(0);
});

test.describe('API', () => {
  test('a visitor cannot change anything', async ({ request }) => {
    const [first] = await (await request.get('/api/certificates')).json();
    const answers = await Promise.all([
      request.post('/api/certificates', { multipart: valid }),
      request.put(`/api/certificates/${first.id}`, { multipart: valid }),
      request.delete(`/api/certificates/${first.id}`),
      request.put('/api/files/photo', { multipart: { file: png } }),
      request.delete('/api/files/resume'),
      request.post('/api/certificates', { multipart: valid, headers: { cookie: 'admin_session=a.b.c' } }),
    ]);
    expect(answers.map((r) => r.status())).toEqual(Array(6).fill(401));
  });

  test('bad input gets a clear answer', async ({ page }) => {
    await login(page);
    const post = (multipart) => page.request.post('/api/certificates', { multipart });
    const cases = [
      [{ ...valid, title: ' ' }, 400, 'Title is required'],
      [{ ...valid, credentialUrl: 'javascript:alert(1)' }, 400, 'http'],
      [{ ...valid, issuedOn: '2026-13' }, 400, 'year and month'],
      [{ ...valid, file: { ...png, buffer: Buffer.from('<script>') } }, 400, 'JPG, PNG'],
      [{ ...valid, file: { ...png, buffer: Buffer.alloc(4 * 1024 * 1024 + 1) } }, 413, 'under 4 MB'],
    ];
    for (const [body, status, message] of cases) {
      const res = await post(body);
      expect(res.status()).toBe(status);
      expect((await res.json()).message).toContain(message);
    }
    expect((await page.request.put('/api/files/photo', { multipart: { file: pdf } })).status()).toBe(400);
    expect((await page.request.put('/api/files/other', { multipart: { file: png } })).status()).toBe(404);
    expect((await page.request.get('/api/certificates/not-an-id/file')).status()).toBe(404);
  });

  // Keep this last: it locks the login for this address.
  test('repeated wrong passwords are blocked', async ({ request }) => {
    const attempt = (password) => request.post('/api/auth', { data: { email: 'admin@example.com', password } });
    for (let i = 0; i < 10; i += 1) expect((await attempt('wrong')).status()).toBe(401);
    expect((await attempt('test-password-1')).status()).toBe(429);
  });
});
