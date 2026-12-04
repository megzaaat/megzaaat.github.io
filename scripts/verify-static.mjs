import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Vinext beta can report a successful build while skipping redirected subpages.
// Fail the Pages build if a recruiter cannot open any of the five documents.
const root = 'dist/client';
const pages = [
  'index.html',
  ...[
    'fashion-frame-ai',
    'dahab-zaman-egypt',
    'skyloov-property-portal',
    'ryalto',
  ].map((slug) => `work/${slug}.html`),
];
for (const page of pages) {
  const path = join(root, page);
  assert.ok(existsSync(path), `Missing static page: ${page}`);
  const html = readFileSync(path, 'utf8');
  assert.equal(
    (html.match(/<h1(?:\s|>)/g) ?? []).length,
    1,
    `${page}: expected one h1`,
  );
  assert.ok(html.includes('Ahmed Magdy Asker'), `${page}: missing identity`);
  assert.ok(
    html.includes('og-full-stack.png'),
    `${page}: missing social image`,
  );
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, ref] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    const url = new URL(
      ref.replaceAll('&amp;', '&'),
      `https://portfolio.test/${page}`,
    );
    if (url.origin !== 'https://portfolio.test') continue;
    const target = join(root, decodeURIComponent(url.pathname));
    assert.ok(existsSync(target), `${page}: missing asset or link ${ref}`);
    if (
      url.hash &&
      (url.pathname === `/${page}` ||
        (page === 'index.html' && url.pathname === '/'))
    ) {
      assert.ok(ids.has(url.hash.slice(1)), `${page}: missing anchor ${ref}`);
    }
  }
}
assert.ok(
  existsSync(join(root, 'Ahmed_Magdy_Asker_CV.pdf')),
  'Missing downloadable CV',
);
assert.ok(
  existsSync(join(root, 'fonts/BarlowCondensed-SemiBold.ttf')),
  'Missing display font',
);
console.log(
  'Static export verified: homepage, four case studies, local links, assets, and anchors.',
);
