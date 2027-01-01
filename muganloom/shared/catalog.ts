// Filter rules, used by the server and by the browser. Pure functions only.
import type { CartLine, Category, Facets, Garment, Occasion, Product, ProductList, ProductQuery, Silk, Sort, Style } from './types.ts';

export const CATEGORIES: Category[] = [
  { slug: 'mekhela-chador', name: 'Mekhela Chador', assamese: 'মেখেলা চাদৰ', intro: 'Assam’s two-piece dress: a pleated Mekhela, and a Chador that drapes over it.' },
  { slug: 'sarees', name: 'Sarees', intro: 'Full-length drapes in Muga, Pat and Eri, with woven borders and pallus.' },
  { slug: 'stoles', name: 'Stoles and dupattas', intro: 'Lighter pieces to wear or to give, and the Gamosa.' },
  { slug: 'fabrics', name: 'Fabrics', intro: 'Cloth by the metre, plain or with woven motifs, for your own tailoring.' },
];

export const SILKS: { id: Silk; name: string }[] = [
  { id: 'muga', name: 'Muga' },
  { id: 'pat', name: 'Pat' },
  { id: 'eri', name: 'Eri' },
  { id: 'tasar', name: 'Oak Tasar' },
  { id: 'cotton', name: 'Cotton' },
];
export const STYLES: { id: Style; name: string }[] = [
  { id: 'ready-to-wear', name: 'Ready-to-wear' },
];
/** Names only. The stories behind them are in content/collections.ts. */
export const OCCASIONS: { id: Occasion; name: string }[] = [
  { id: 'bihu', name: 'Bihu' },
  { id: 'bridal', name: 'Bridal' },
  { id: 'juron', name: 'Juron' },
  { id: 'naamghor', name: 'Naamghor' },
  { id: 'raas', name: 'Raas' },
  { id: 'puja', name: 'Puja' },
  { id: 'honour', name: 'Honour and gifting' },
  { id: 'everyday', name: 'Everyday' },
];
export const GARMENTS: { id: Garment; name: string }[] = [
  { id: 'mekhela-chador', name: 'Mekhela Chador' },
  { id: 'saree', name: 'Saree' },
  { id: 'stole', name: 'Stole' },
  { id: 'dupatta', name: 'Dupatta' },
  { id: 'gamosa', name: 'Gamosa' },
  { id: 'fabric', name: 'Fabric' },
];
export const PRICE_TIERS: { name: string; min?: number; max?: number }[] = [
  { name: 'Under ₹5,000', max: 4999 },
  { name: '₹5,000 to ₹14,999', min: 5000, max: 14999 },
  { name: '₹15,000 to ₹29,999', min: 15000, max: 29999 },
  { name: '₹30,000 and over', min: 30000 },
];
export const SORTS: { id: Sort; name: string }[] = [
  { id: 'featured', name: 'Featured' },
  { id: 'price-asc', name: 'Price, low to high' },
  { id: 'price-desc', name: 'Price, high to low' },
];

/** The most of one product a cart can hold, whatever the stock. */
export const MAX_PER_LINE = 10;

export const isCategory = (s: string | undefined): s is Category['slug'] => CATEGORIES.some((c) => c.slug === s);

const list = <T extends string>(params: URLSearchParams, key: string, allowed: { id: T }[]): T[] => {
  const asked = (params.get(key) ?? '').split(',');
  return allowed.map((a) => a.id).filter((id) => asked.includes(id));
};
const amount = (raw: string | null): number | undefined => {
  if (raw === null || !/^\d{1,8}$/.test(raw.trim())) return undefined;
  return Number(raw);
};

/** Reads filters from a query string. Anything unknown is ignored. */
export function parseQuery(params: URLSearchParams, category?: string): ProductQuery {
  const sort = SORTS.find((s) => s.id === params.get('sort'))?.id ?? 'featured';
  let min = amount(params.get('min'));
  let max = amount(params.get('max'));
  if (min !== undefined && max !== undefined && min > max) [min, max] = [max, min];
  return {
    category: isCategory(category) ? category : undefined,
    garment: list(params, 'type', GARMENTS),
    silk: list(params, 'silk', SILKS),
    style: list(params, 'style', STYLES),
    occasion: list(params, 'occasion', OCCASIONS),
    min,
    max,
    sort,
  };
}

/** The reverse of parseQuery. The category is part of the path, so it is left out. */
export function toParams(q: ProductQuery): URLSearchParams {
  const p = new URLSearchParams();
  if (q.garment.length) p.set('type', q.garment.join(','));
  if (q.silk.length) p.set('silk', q.silk.join(','));
  if (q.style.length) p.set('style', q.style.join(','));
  if (q.occasion.length) p.set('occasion', q.occasion.join(','));
  if (q.min !== undefined) p.set('min', String(q.min));
  if (q.max !== undefined) p.set('max', String(q.max));
  if (q.sort !== 'featured') p.set('sort', q.sort);
  return p;
}

type Group = 'garment' | 'silk' | 'style' | 'occasion' | 'price';

function matches(p: Product, q: ProductQuery, skip?: Group): boolean {
  if (q.category && p.category !== q.category) return false;
  if (skip !== 'garment' && q.garment.length && !q.garment.includes(p.garment)) return false;
  if (skip !== 'silk' && q.silk.length && !q.silk.includes(p.silk)) return false;
  if (skip !== 'style' && q.style.length && !q.style.some((s) => p.styles.includes(s))) return false;
  if (skip !== 'occasion' && q.occasion.length && !q.occasion.some((o) => p.occasions.includes(o))) return false;
  if (skip !== 'price') {
    if (q.min !== undefined && p.price < q.min) return false;
    if (q.max !== undefined && p.price > q.max) return false;
  }
  return true;
}

/**
 * Choices inside one group widen the results (Muga or Pat).
 * Choices in different groups narrow them (Muga, and a dupatta, and Bridal).
 * Each count is what you would get by picking that option, given the other groups.
 */
export function queryCatalog(products: Product[], q: ProductQuery): ProductList {
  const items = products.filter((p) => matches(p, q));
  if (q.sort === 'price-asc') items.sort((a, b) => a.price - b.price);
  if (q.sort === 'price-desc') items.sort((a, b) => b.price - a.price);

  const byGarment = products.filter((p) => matches(p, q, 'garment'));
  const bySilk = products.filter((p) => matches(p, q, 'silk'));
  const byStyle = products.filter((p) => matches(p, q, 'style'));
  const byOccasion = products.filter((p) => matches(p, q, 'occasion'));
  const count = <T extends string>(ids: { id: T }[], from: Product[], has: (p: Product, id: T) => boolean) =>
    Object.fromEntries(ids.map(({ id }) => [id, from.filter((p) => has(p, id)).length])) as Record<T, number>;
  const facets: Facets = {
    garment: count(GARMENTS, byGarment, (p, id) => p.garment === id),
    silk: count(SILKS, bySilk, (p, id) => p.silk === id),
    style: count(STYLES, byStyle, (p, id) => p.styles.includes(id)),
    occasion: count(OCCASIONS, byOccasion, (p, id) => p.occasions.includes(id)),
  };
  return { items, total: items.length, facets };
}

export const maxQuantity = (p: Product) => Math.min(p.stock, MAX_PER_LINE);

/** Drops unknown products and keeps every quantity between 1 and what can be sold. */
export function cleanCart(lines: unknown, products: Product[]): CartLine[] {
  if (!Array.isArray(lines)) return [];
  const byId = new Map(products.map((p) => [p.id, p]));
  const totals = new Map<string, number>();
  for (const line of lines) {
    const { productId, quantity } = (line ?? {}) as Partial<CartLine>;
    if (typeof productId !== 'string' || !Number.isInteger(quantity) || quantity! < 1) continue;
    const product = byId.get(productId);
    if (!product || maxQuantity(product) < 1) continue;
    totals.set(productId, Math.min((totals.get(productId) ?? 0) + quantity!, maxQuantity(product)));
  }
  return [...totals].map(([productId, quantity]) => ({ productId, quantity }));
}

export const subtotal = (lines: { product: Product; quantity: number }[]) =>
  lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
export const money = (amount: number) => rupees.format(amount);
