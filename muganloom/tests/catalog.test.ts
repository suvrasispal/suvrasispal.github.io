import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { seedProducts } from '../data/products.ts';
import { COLLECTIONS } from '../content/collections.ts';
import { CATEGORIES, cleanCart, MAX_PER_LINE, OCCASIONS, parseQuery, queryCatalog, toParams } from '../shared/catalog.ts';

const run = (search: string, category?: string) => queryCatalog(seedProducts, parseQuery(new URLSearchParams(search), category));

describe('catalogue', () => {
  it('has unique ids and slugs, and both pictures for every product', () => {
    expect(new Set(seedProducts.map((p) => p.id)).size).toBe(seedProducts.length);
    expect(new Set(seedProducts.map((p) => p.slug)).size).toBe(seedProducts.length);
    for (const p of seedProducts) for (const end of ['', '-detail']) expect(existsSync(`public/images/products/${p.slug}${end}.webp`), p.slug + end).toBe(true);
  });
  it('lists only the category asked for', () => {
    for (const c of CATEGORIES) {
      const { items } = run('', c.slug);
      expect(items.length).toBeGreaterThan(0);
      expect(items.every((p) => p.category === c.slug)).toBe(true);
    }
  });
  it('widens inside a group and narrows across groups', () => {
    const muga = run('silk=muga').total;
    const pat = run('silk=pat').total;
    expect(run('silk=muga,pat').total).toBe(muga + pat);
    const both = run('silk=muga&type=dupatta&occasion=bridal').items;
    expect(both.map((p) => p.slug)).toEqual(['grove-muga-dupatta']);
  });
  it('includes both ends of a price range and swaps them if reversed', () => {
    expect(run('min=2400&max=2800', 'stoles').items.map((p) => p.price)).toEqual([2400, 2800, 2800]);
    expect(run('min=2800&max=2400', 'stoles').total).toBe(3);
  });
  it('gives counts that match what picking the option returns', () => {
    const { facets } = run('occasion=bridal&silk=pat', 'mekhela-chador');
    expect(facets.silk.muga).toBe(run('occasion=bridal&silk=muga', 'mekhela-chador').total);
    expect(facets.occasion.juron).toBe(run('occasion=juron&silk=pat', 'mekhela-chador').total);
  });
  it('sorts by price', () => {
    const prices = run('sort=price-asc').items.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
  it('has something in every silk, and in cotton', () => {
    for (const silk of ['muga', 'pat', 'eri', 'tasar', 'cotton']) expect(run(`silk=${silk}`).total, silk).toBeGreaterThan(0);
  });
  it('ignores nonsense and round-trips real filters', () => {
    expect(run('silk=nylon&min=abc&sort=random').total).toBe(seedProducts.length);
    const search = 'silk=muga%2Ceri&occasion=everyday&min=1000&max=9000&sort=price-desc';
    expect(toParams(parseQuery(new URLSearchParams(search))).toString()).toBe(search);
  });
});

describe('collections', () => {
  it('each have a cover and at least four products, and cover every product', () => {
    expect(COLLECTIONS.map((c) => c.slug)).toEqual(OCCASIONS.map((o) => o.id));
    for (const c of COLLECTIONS) {
      const { items } = run(`occasion=${c.slug}`);
      expect(items.length, c.slug).toBeGreaterThan(3);
      expect(items.some((p) => p.slug === c.cover), c.cover).toBe(true);
    }
    expect(seedProducts.every((p) => p.occasions.length > 0)).toBe(true);
  });
  it('can be narrowed by type', () => {
    const sarees = run('occasion=bridal&type=saree').items;
    expect(sarees.length).toBeGreaterThan(0);
    expect(sarees.every((p) => p.garment === 'saree' && p.occasions.includes('bridal'))).toBe(true);
  });
});

describe('cart rules', () => {
  it('joins repeats, caps at stock and drops bad lines', () => {
    const lines = cleanCart([
      { productId: 'mc-01', quantity: 2 }, { productId: 'mc-01', quantity: 2 },
      { productId: 'fa-05', quantity: 99 }, { productId: 'nope', quantity: 1 },
      { productId: 'sa-01', quantity: -1 }, { productId: 'sa-02', quantity: 1.5 }, null,
    ], seedProducts);
    expect(lines).toEqual([{ productId: 'mc-01', quantity: 2 }, { productId: 'fa-05', quantity: MAX_PER_LINE }]);
  });
});
