// Gives each address its own title, description and share card, so that search engines
// and message apps can read them without running the app.
import { COLLECTIONS } from '../content/collections.ts';
import { GUIDES } from '../content/guides.ts';
import { SILK_PAGES } from '../content/silks.ts';
import { CATEGORIES } from '../shared/catalog.ts';
import type { ProductRepository } from './repositories.ts';

interface Page {
  title: string;
  description: string;
  /** Private or empty pages stay out of search results and the sitemap. */
  hidden?: boolean;
}

const HOME: Page = { title: 'Muga & Loom | Silks of Assam', description: 'The silks of Assam: Muga, Pat, Eri, Oak Tasar and cotton. How they are made, how to buy them well, and collections for every occasion.' };
const named = (name: string, description: string): Page => ({ title: `${name} | Muga & Loom`, description });

const FIXED = new Map<string, Page>([
  ['/', HOME],
  ...[...GUIDES, ...SILK_PAGES].map((p): [string, Page] => [p.path, named(p.title, p.intro)]),
  ['/collections', named('Collections', 'Mekhela chadors, sarees, stoles and fabrics, chosen for Bihu, weddings, the Naamghor and other Assamese occasions.')],
  ...COLLECTIONS.map((c): [string, Page] => [`/collections/${c.slug}`, named(`${c.name} collection`, c.text)]),
  ...CATEGORIES.map((c): [string, Page] => [`/categories/${c.slug}`, named(c.name, c.intro)]),
  ...(['/login', '/register', '/account', '/saved'].map((p) => [p, { ...HOME, hidden: true }]) as [string, Page][]),
]);

const MOVED: Record<string, string> = { '/shop': '/collections', '/products': '/collections' };
const escape = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function createPages(template: string, origin: string, products: ProductRepository) {
  const find = async (path: string): Promise<Page | undefined> => {
    const slug = /^\/products\/([a-z0-9-]+)$/.exec(path)?.[1];
    if (!slug) return FIXED.get(path);
    const product = await products.bySlug(slug);
    return product && named(product.name, product.description);
  };
  return {
    async render(path: string): Promise<{ status: number; redirect?: string; html: string }> {
      const clean = path.length > 1 ? path.replace(/\/+$/, '') || '/' : path;
      if (MOVED[clean]) return { status: 301, redirect: MOVED[clean], html: '' };
      const page = await find(clean);
      const { title, description, hidden } = page ?? { ...HOME, title: 'Not found | Muga & Loom', hidden: true };
      const url = origin + clean;
      const head = [
        `<title>${escape(title)}</title>`,
        `<meta name="description" content="${escape(description)}" />`,
        hidden ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${escape(url)}" />`,
        '<meta property="og:site_name" content="Muga &#38; Loom" />',
        '<meta property="og:type" content="website" />',
        `<meta property="og:title" content="${escape(title)}" />`,
        `<meta property="og:description" content="${escape(description)}" />`,
        `<meta property="og:url" content="${escape(url)}" />`,
        `<meta property="og:image" content="${escape(origin)}/brand/share.jpg" />`,
        '<meta name="twitter:card" content="summary_large_image" />',
      ].join('\n    ');
      const html = template.replace(/<title>[\s\S]*?<\/title>/, () => head).replace(/\s*<meta name="(?:claude:search)"[^>]*>/, '').replace(/(<meta name="description"[^>]*>)([\s\S]*)<meta name="description"[^>]*>\s*/, '$1$2');
      return { status: page ? 200 : 404, html };
    },
    async sitemap(): Promise<string> {
      const paths = [...[...FIXED].filter(([, p]) => !p.hidden).map(([path]) => path), ...(await products.all()).map((p) => `/products/${p.slug}`)];
      return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${escape(origin + p)}</loc></url>`).join('\n')}\n</urlset>\n`;
    },
    robots: `User-agent: *\nDisallow: /api/\nSitemap: ${origin}/sitemap.xml\n`,
  };
}
