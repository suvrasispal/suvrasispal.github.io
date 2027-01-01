// Key facts from each of the 20 sections of the source guide
// ("Assam Silk and High-Quality Textiles, Complete Guide"). If one goes missing from the site, this fails.
import { describe, expect, it } from 'vitest';
import { GUIDES } from '../content/guides.ts';
import { MUGA_CROPS, SILK_PAGES } from '../content/silks.ts';
import { SOURCES } from '../content/sources.ts';

const page = (path: string) => {
  const found = [...GUIDES, ...SILK_PAGES].find((p) => p.path === path);
  if (!found) throw new Error(`No page at ${path}`);
  return JSON.stringify(found).toLowerCase();
};

const FACTS: [section: string, path: string, facts: string[]][] = [
  ['1. Textile heritage', '/heritage', ['agriculture, sericulture, handloom', 'vanya', 'begins with plants and insects']],
  ['1. Terminology note', '/silks', ['a mekhela chador woven from muga silk', 'the prepared thread']],
  ['1. Complete chain', '/making', ['host plant or tree', 'fibre extraction', 'cultural use']],
  ['2. Major fibres', '/silks', ['antheraea assamensis', 'bombyx mori', 'samia ricini', 'oak-associated', 'ginned, spun and woven', 'more limited scale']],
  ['3. Silk biology', '/making', ['45 to 55 days', 'fibroin', 'sericin', 'adult moth']],
  ['4. Muga', '/silks/muga', ['multivoltine', 'semi-domesticated', 'som and soalu', 'soda-ash', 'rice powder', 'in shade', 'bhir', 'cstri', 'bamundi', 'geographical indication']],
  ['5. Pat', '/silks/pat', ['mulberry', 'controlled conditions', 'degumming', 'before or after particular weaving stages']],
  ['5. Pat and Muga', '/silks/muga', ['food plant', 'fine formal and dress silk']],
  ['6. Eri', '/silks/eri', ['endi or indi', 'castor, kesseru', 'open-mouthed', 'takli', 'ambar charka', 'ahimsa', 'registered geographical indication']],
  ['7. Oak Tasar', '/silks/oak-tasar', ['north cachar hills', 'karbi anglong', 'fourth commercially exploited']],
  ['8. Cotton', '/silks/cotton', ['gossypium', 'boll', 'carding', 'humid', 'absorbent']],
  ['9. Reeling and spinning', '/making', ['stifling', 'cooking', 'winding', 'sizing', 'denier', 'bhir, for muga', 'takli, for eri']],
  ['10. Weaving', '/making', ['warp', 'weft', 'shed', 'shuttle', 'computer-aided textile design', 'catd']],
  ['11. Garments', '/garments', ['dhoti', 'kurta', 'chadar', 'silk versions also exist']],
  ['12. Mekhela Chador', '/garments', ['triangular folds', 'secured at the waist', 'golden, luminous, rich', 'finishing and draping']],
  ['13. Gamosa', '/garments', ['gamusa or gamucha', 'felicitate', 'bihu dance', 'white or light ground', 'rectangular cloth']],
  ['14. Motifs and colour', '/heritage', ['floral and vegetal', 'geometric', 'animal and bird', 'cultural and symbolic', 'border language', 'red and white']],
  ['15. Sualkuchi', '/heritage', ['sualkuchi', 'cocoon handlers', 'host-plant growers']],
  ['16. Comparison', '/silks', ['hand feel', 'high relative warmth', 'high golden lustre', 'low to moderate', 'cream or ivory, often matte']],
  ['17. Quality and authenticity', '/buying-guide', ['powerloom', 'jacquard', 'hand reeled', 'natural, synthetic', 'documentation', 'identify the weaver', 'muga look', 'substitute']],
  ['18. Sustainability', '/heritage', ['seed preservation', 'water and energy', 'labour conditions', 'noil', 'small-batch', 'without abandoning traditional construction']],
  ['19. Terminology', '/glossary', ['sericulture', 'silkworm', 'cocoon', 'filament', 'reeling', 'spinning', 'sericin', 'fibroin', 'stifling', 'degumming', 'warp', 'weft', 'sizing', 'handloom', 'mekhela', 'chador or sador', 'gamosa or gamucha', 'vanya silk', 'geographical indication']],
  ['20. Mental model', '/silks', ['golden, reeled and strong', 'fine, reeled and smooth', 'spun, soft and warm', 'breathable and versatile']],
];

describe('source guide', () => {
  it.each(FACTS)('%s is on %s', (_section, path, facts) => {
    const text = page(path);
    expect(facts.filter((f) => !text.includes(f))).toEqual([]);
  });
  it('20. Every official source is listed in the glossary', () => {
    const listed = GUIDES.find((g) => g.path === '/glossary')!.sources!;
    expect([...listed].sort()).toEqual(Object.keys(SOURCES).sort());
  });
  it('4. Muga has its six crops and eleven steps', () => {
    expect(MUGA_CROPS.map((c) => c.name)).toEqual(['Jarua', 'Chotua', 'Jethua', 'Aherua', 'Bhodia', 'Kotia']);
    const steps = SILK_PAGES[0]!.sections.flatMap((s) => s.blocks).flatMap((b) => (b.kind === 'steps' ? b.items : []));
    expect(steps.length).toBe(11);
  });
});
