import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { seedProducts } from '../data/products.ts';
import { createPages } from '../server/pages.ts';
import { openSqlite } from '../server/sqlite.ts';

const repos = openSqlite(':memory:', seedProducts);
const pages = createPages(readFileSync('index.html', 'utf8'), 'https://shop.test', repos.products);

describe('page details for search and sharing', () => {
  it('gives each page one title, one description and its own address', async () => {
    const { status, html } = await pages.render('/silks/muga/');
    expect(status).toBe(200);
    expect(html.match(/<title>/g)).toHaveLength(1);
    expect(html.match(/name="description"/g)).toHaveLength(1);
    expect(html).toContain('<title>Muga silk | Muga &#38; Loom</title>');
    expect(html).toContain('href="https://shop.test/silks/muga"');
  });
  it('knows products, and answers 404 for what does not exist', async () => {
    expect((await pages.render('/products/bihu-gamosa')).html).toContain('Bihu Gamosa');
    for (const path of ['/products/nope', '/collections/nope', '/nope']) expect((await pages.render(path)).status, path).toBe(404);
  });
  it('sends old addresses on, and keeps private pages out of search', async () => {
    expect(await pages.render('/products')).toMatchObject({ status: 301, redirect: '/collections' });
    expect((await pages.render('/account')).html).toContain('noindex');
    const map = await pages.sitemap();
    expect(map).toContain('/collections/naamghor');
    expect(map).not.toContain('/account');
  });
});
