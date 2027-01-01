import { asset } from '../asset.ts';
import type { MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { GUIDES } from '../../content/guides.ts';
import { SILK_PAGES } from '../../content/silks.ts';
import { SOURCES } from '../../content/sources.ts';
import type { GuidePage, SilkPage } from '../../content/types.ts';
import { api, isPreview } from '../api/index.ts';
import { Blocks } from '../components/Blocks.tsx';
import { ProductCard } from '../components/ProductCard.tsx';
import { useLoad } from '../state/useLoad.ts';
import { useTitle } from '../state/useTitle.ts';

const picture = (src: string) => asset(`images/guide/${src}.webp`);

function jump(e: MouseEvent, id: string) {
  e.preventDefault();
  const section = document.getElementById(id);
  section?.scrollIntoView();
  section?.focus({ preventScroll: true });
  if (!isPreview) window.history.replaceState(window.history.state, '', `#${id}`);
}

function Article({ page }: { page: GuidePage }) {
  return (
    <div className="article">
      <nav className="contents" aria-label="On this page">
        <p className="soft">On this page</p>
        <ul>{page.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} onClick={(e) => jump(e, s.id)}>{s.title}</a></li>)}</ul>
      </nav>
      <div className="sections">
        {page.sections.map((s) => <section key={s.id} id={s.id} tabIndex={-1}><h2>{s.title}</h2><Blocks blocks={s.blocks} /></section>)}
        {page.sources && (
          <section className="sources"><h2>Sources</h2><p className="soft">Checked against official sources available in October 2026.</p>
            <ul>{page.sources.map((k) => { const s = SOURCES[k]!; return <li key={k}><a href={s.url}>{s.name}</a><span className="soft">{s.by}</span></li>; })}</ul>
          </section>
        )}
      </div>
    </div>
  );
}

const TILES = Object.fromEntries(SILK_PAGES.map((p) => [p.path, p]));

export function SilkTiles({ pages = Object.values(TILES) }: { pages?: SilkPage[] }) {
  return (
    <div className="silks">
      {pages.map((p) => (
        <Link key={p.path} to={p.path}>
          <img src={picture(p.image.src)} alt="" width="900" height="1150" loading="lazy" />
          <h3>{p.title.replace(/ silk$/, '').replace('Assam cotton', 'Cotton')} {p.assamese && <span lang="as">{p.assamese.split(' ')[0]}</span>}</h3>
          <p className="soft">{p.feel}</p>
          <p>{p.uses}</p>
        </Link>
      ))}
    </div>
  );
}

export function GuideView({ page }: { page: GuidePage }) {
  useTitle(page.title);
  return (
    <main className="page guide">
      <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span></nav>
      <header className="guide-head"><h1>{page.title}</h1><p>{page.intro}</p></header>
      {page.path === '/silks' && <SilkTiles />}
      {page.image && <img className="band" src={picture(page.image.src)} alt={page.image.alt} />}
      <Article page={page} />
      <NextPages path={page.path} />
    </main>
  );
}

export function SilkView({ page }: { page: SilkPage }) {
  useTitle(page.title);
  const { data } = useLoad(() => api.products({ garment: [], silk: [page.shopId], style: [], occasion: [], sort: 'featured' }), page.shopId);
  const others = SILK_PAGES.filter((p) => p !== page);
  return (
    <main className="page guide">
      <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/silks">The silks</Link><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span></nav>
      <div className="silk-head">
        <img src={picture(page.image.src)} alt={page.image.alt} width="900" height="1150" />
        <div>
          <h1>{page.title}</h1>
          {page.assamese && <p lang="as" className="assamese">{page.assamese}</p>}
          <p className="lead">{page.intro}</p>
          <dl>{page.facts.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{t === 'Silkworm' && !d.includes('tasar') ? <em>{d}</em> : d}</dd></div>)}</dl>
        </div>
      </div>
      <Article page={page} />
      {data && data.total > 0 && (
        <section className="more">
          <div className="more-head"><h2>{page.title} in our collections</h2><Link to={`/collections?silk=${page.shopId}`}>See all {data.total}</Link></div>
          <div className="grid four">{data.items.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
      <section className="more"><h2>The other cloths of Assam</h2><SilkTiles pages={others} /></section>
    </main>
  );
}

const BLURB: Record<string, string> = {
  '/silks': 'Muga, Pat, Eri, Oak Tasar and cotton', '/making': 'Silkworm, yarn and loom', '/garments': 'Mekhela Chador, Gamosa and more',
  '/heritage': 'Motifs, colour, Sualkuchi and craft', '/buying-guide': 'Eight questions to ask a seller', '/glossary': 'Terms, and where our facts come from',
};
export function NextPages({ path }: { path?: string }) {
  return (
    <nav className="next" aria-label="More to read"><h2>Read more</h2>
      <div>{GUIDES.filter((g) => g.path !== path).map((g) => <Link key={g.path} to={g.path}><strong>{g.title}</strong><span className="soft">{BLURB[g.path]}</span></Link>)}</div>
    </nav>
  );
}
