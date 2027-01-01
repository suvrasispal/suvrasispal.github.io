import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { GUIDES } from '../content/guides.ts';
import { SILK_PAGES } from '../content/silks.ts';
import { SOURCES } from '../content/sources.ts';

const pages = [...GUIDES, ...SILK_PAGES];

describe('guide pages', () => {
  it('have their own addresses, and section ids that do not repeat', () => {
    expect(new Set(pages.map((p) => p.path)).size).toBe(pages.length);
    for (const p of pages) expect(new Set(p.sections.map((s) => s.id)).size, p.path).toBe(p.sections.length);
  });
  it('use pictures and sources that exist, and tables with even rows', () => {
    for (const p of pages) {
      if (p.image) expect(existsSync(`public/images/guide/${p.image.src}.webp`), p.path).toBe(true);
      for (const s of p.sources ?? []) expect(SOURCES[s], s).toBeTruthy();
      for (const b of p.sections.flatMap((s) => s.blocks)) {
        if (b.kind === 'image') expect(existsSync(`public/images/guide/${b.src}.webp`), b.src).toBe(true);
        if (b.kind === 'table') for (const r of b.rows) expect(r.length, r[0]).toBe(b.head.length);
      }
    }
  });
});
