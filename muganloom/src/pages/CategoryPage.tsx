import { useMemo, useState, type ReactNode } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { COLLECTIONS } from '../../content/collections.ts';
import { CATEGORIES, GARMENTS, money, OCCASIONS, parseQuery, SILKS, SORTS, STYLES, toParams } from '../../shared/catalog.ts';
import type { Occasion, ProductQuery, Sort } from '../../shared/types.ts';
import { api } from '../api/index.ts';
import { asset } from '../asset.ts';
import { CollectionTiles } from '../components/CollectionTiles.tsx';
import { Filters, filterCount } from '../components/Filters.tsx';
import { CloseIcon, FilterIcon } from '../components/icons.tsx';
import { Modal } from '../components/Modal.tsx';
import { ProductCard } from '../components/ProductCard.tsx';
import { useLoad } from '../state/useLoad.ts';
import { useTitle } from '../state/useTitle.ts';
import { NotFound } from './NotFound.tsx';

const Crumbs = ({ name }: { name?: string }) => (
  <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span aria-hidden="true">/</span>
    {name ? <><Link to="/collections">Collections</Link><span aria-hidden="true">/</span><span aria-current="page">{name}</span></> : <span aria-current="page">Collections</span>}
  </nav>
);

/** /collections: every occasion, then every product. */
export function CollectionsPage() {
  useTitle('Collections');
  return (
    <main className="page">
      <Crumbs />
      <div className="listing-head"><h1>Collections</h1><p className="soft">Cloth chosen for the days that matter in Assam, from Bihu mornings to evenings at the Naamghor.</p></div>
      <CollectionTiles />
      <section className="more"><h2>Everything in the collections</h2><Listing /></section>
    </main>
  );
}

/** /collections/:slug: one occasion or tradition. */
export function CollectionPage() {
  const { slug } = useParams();
  const collection = COLLECTIONS.find((c) => c.slug === slug);
  useTitle(collection?.name);
  if (!collection) return <NotFound what="collection" />;
  return (
    <main className="page">
      <Crumbs name={collection.name} />
      <header className="collection-head">
        <img src={asset(`images/products/${collection.cover}-detail.webp`)} alt="" width="800" height="1022" />
        <div>
          <h1>{collection.name}</h1>
          <p lang="as" className="assamese">{collection.assamese}</p>
          <p className="lead">{collection.text}</p>
          <dl>{[...collection.facts, ['We chose', collection.picks] as const].map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          {collection.source && <p className="soft small">Source: <a href={collection.source.url}>{collection.source.name}</a></p>}
        </div>
      </header>
      <Listing key={slug} occasion={collection.slug} />
      <section className="more"><h2>Other occasions</h2><CollectionTiles except={slug} /></section>
    </main>
  );
}

/** /categories/:slug: one kind of garment, across all occasions. */
export function CategoryPage() {
  const { slug } = useParams();
  const category = CATEGORIES.find((c) => c.slug === slug);
  useTitle(category?.name);
  if (!category) return <NotFound />;
  return (
    <main className="page">
      <Crumbs name={category.name} />
      <div className="listing-head"><h1>{category.name}</h1>{category.assamese && <p lang="as" className="assamese">{category.assamese}</p>}<p className="soft">{category.intro}</p></div>
      <Listing key={slug} category={slug} />
    </main>
  );
}

/** Filters and products. Filters live in the address, so they survive a reload and can be shared. */
function Listing({ category, occasion }: { category?: string; occasion?: Occasion }) {
  const [params, setParams] = useSearchParams();
  const [sheet, setSheet] = useState(false);
  const search = params.toString();
  // What the shopper picked. The page's own occasion is added only when asking for products.
  const query = useMemo(() => {
    const q = parseQuery(new URLSearchParams(search), category);
    return occasion ? { ...q, occasion: [] } : q;
  }, [search, category, occasion]);
  const { data, error, loading, retry } = useLoad(() => api.products(occasion ? { ...query, occasion: [occasion] } : query), `${category}/${occasion}?${toParams(query)}`);

  const change = (next: ProductQuery) => setParams(toParams(next), { replace: true, preventScrollReset: true });
  const clear = () => change({ ...query, garment: [], silk: [], style: [], occasion: [], min: undefined, max: undefined });
  const active = filterCount(query);
  const pieces = data ? `${data.total} ${data.total === 1 ? 'piece' : 'pieces'}` : '';
  const filters = <Filters query={query} facets={data?.facets} onChange={change} inCollection={Boolean(occasion)} />;

  const chip = <T extends string>(all: { id: T; name: string }[], picked: T[], off: (rest: T[]) => ProductQuery) =>
    all.filter((o) => picked.includes(o.id)).map((o) => ({ name: o.name, off: off(picked.filter((x) => x !== o.id)) }));
  const chips = [
    ...chip(GARMENTS, query.garment, (garment) => ({ ...query, garment })),
    ...chip(SILKS, query.silk, (silk) => ({ ...query, silk })),
    ...chip(STYLES, query.style, (style) => ({ ...query, style })),
    ...chip(OCCASIONS, query.occasion, (occasions) => ({ ...query, occasion: occasions })),
    ...(query.min !== undefined || query.max !== undefined
      ? [{ name: query.max === undefined ? `From ${money(query.min!)}` : query.min === undefined ? `Up to ${money(query.max)}` : `${money(query.min)} to ${money(query.max)}`, off: { ...query, min: undefined, max: undefined } }]
      : []),
  ];

  const types = GARMENTS.filter((g) => query.garment.includes(g.id) || (data?.facets.garment[g.id] ?? 0) > 0);
  const typePills: ReactNode = (types.length > 1 || query.garment.length > 0) && (
    <div className="types" role="group" aria-label="Type">
      <button type="button" aria-pressed={!query.garment.length} onClick={() => change({ ...query, garment: [] })}>All types</button>
      {types.map((g) => {
        const on = query.garment.includes(g.id);
        return <button type="button" key={g.id} aria-pressed={on} onClick={() => change({ ...query, garment: on ? query.garment.filter((x) => x !== g.id) : [...query.garment, g.id] })}>{g.name} <span>{data?.facets.garment[g.id] ?? 0}</span></button>;
      })}
    </div>
  );

  return (
    <>
      {typePills}
      <div className="listing">
        <aside aria-label="Filters">
          <div className="aside-head"><h2>Filters</h2>{active > 0 && <button type="button" className="link" onClick={clear}>Clear all</button>}</div>
          {filters}
        </aside>
        <section aria-label="Products" aria-busy={loading}>
          <div className="bar">
            <button type="button" className="button quiet filter-button" onClick={() => setSheet(true)}><FilterIcon />Filters{active > 0 && ` (${active})`}</button>
            <p role="status" className="soft">{pieces}</p>
            <label className="sort"><span>Sort</span>
              <select value={query.sort} onChange={(e) => change({ ...query, sort: e.target.value as Sort })}>{SORTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select>
            </label>
          </div>
          {chips.length > 0 && (
            <div className="chips">
              {chips.map((c) => <button type="button" key={c.name} aria-label={`Remove filter ${c.name}`} onClick={() => change(c.off)}>{c.name}<CloseIcon /></button>)}
              <button type="button" className="link" onClick={clear}>Clear all</button>
            </div>
          )}
          {error && <div className="empty"><p>{error}</p><button type="button" className="button" onClick={retry}>Try again</button></div>}
          {data && data.total === 0 && <div className="empty"><p>No pieces match all of these filters. Remove one to see more.</p><button type="button" className="button" onClick={clear}>Clear all filters</button></div>}
          {data && <div className="grid">{data.items.map((p) => <ProductCard key={p.id} product={p} />)}</div>}
        </section>
      </div>
      <Modal open={sheet} onClose={() => setSheet(false)} title="Filters" className="sheet">
        {filters}
        <div className="sheet-foot">
          <button type="button" className="button quiet" onClick={clear} disabled={!active}>Clear all</button>
          <button type="button" className="button" onClick={() => setSheet(false)}>Show {pieces}</button>
        </div>
      </Modal>
    </>
  );
}
