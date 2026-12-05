import { test } from 'node:test';
import assert from 'node:assert/strict';
const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const paths = [
  '/',
  '/services',
  '/services/web-development',
  '/services/software-development',
  '/services/mobile-app-development',
  '/work',
  '/work/orbit-workspace',
  '/work/forma-finance',
  '/work/aura-commerce',
  '/work/nexus-operations',
  '/work/atlas-portal',
  '/technologies',
  '/about',
  '/insights',
  '/insights/from-idea-to-build-ready',
  '/insights/choosing-your-mobile-approach',
  '/insights/building-for-the-next-chapter',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
];
test('all 20 authored pages resolve with unique titles and valid internal links', async () => {
  const titles = await Promise.all(
    paths.map(async (path) => {
      const response = await fetch(base + path);
      assert.equal(response.status, 200, path);
      const html = await response.text();
      const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
      assert.ok(title, 'Missing page title: ' + path);
      assert.equal(
        (html.match(/<h1[ >]/g) || []).length,
        1,
        path + ' must have one primary heading',
      );
      const links = Array.from(html.matchAll(/href="(\/[^"#?]*)/g), (m) => m[1]);
      for (const link of links) {
        if (
          link.startsWith('/_next/') ||
          link.startsWith('/brand/') ||
          link.startsWith('/opengraph-image')
        )
          continue;
        assert.ok(paths.includes(link), path + ' has unresolved link: ' + link);
      }
      assert.doesNotMatch(html, /Lorem ipsum/i);
      return title;
    }),
  );
  assert.equal(new Set(titles).size, paths.length);
});
test('unknown routes return a custom 404', async () => {
  const response = await fetch(base + '/not-a-real-page');
  assert.equal(response.status, 404);
  assert.match(await response.text(), /Possibility is/);
});
test('preview indexing is disabled and sitemap is available', async () => {
  const robots = await fetch(base + '/robots.txt');
  assert.equal(robots.status, 200);
  assert.match(await robots.text(), /Disallow: \//);
  const sitemap = await fetch(base + '/sitemap.xml');
  assert.equal(sitemap.status, 200);
  assert.match(await sitemap.text(), /<urlset/);
});
test('social image is a real PNG and security headers are present', async () => {
  const image = await fetch(base + '/opengraph-image');
  assert.equal(image.status, 200);
  assert.match(image.headers.get('content-type'), /image\/png/);
  const home = await fetch(base);
  assert.equal(home.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(home.headers.get('x-frame-options'), 'DENY');
});
