import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/index.ts';
import { CATEGORIES, maxQuantity } from '../../shared/catalog.ts';
import type { Product } from '../../shared/types.ts';
import { HeartButton, picture, Price, ProductCard, silkName } from '../components/ProductCard.tsx';
import { Stepper } from '../components/Stepper.tsx';
import { useShop } from '../state/shop.tsx';
import { useLoad } from '../state/useLoad.ts';
import { useTitle } from '../state/useTitle.ts';
import { COLLECTIONS } from '../../content/collections.ts';
import { SILK_PAGES } from '../../content/silks.ts';
import { NotFound } from './NotFound.tsx';

export function ProductPage() {
  const { slug = '' } = useParams();
  const { data, error, missing, loading, retry } = useLoad(() => api.product(slug), slug);
  useTitle(loading ? undefined : data?.name);
  if (missing) return <NotFound what="product" />;
  if (error) return <main className="page empty"><p>{error}</p><button type="button" className="button" onClick={retry}>Try again</button></main>;
  if (!data || loading) return <main className="page" aria-busy="true" />;
  return <Details key={data.id} product={data} />;
}

function Details({ product }: { product: Product }) {
  const { add } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [detail, setDetail] = useState(false);
  const most = maxQuantity(product);
  const category = CATEGORIES.find((c) => c.slug === product.category)!;
  const guide = SILK_PAGES.find((g) => g.shopId === product.silk);
  const first = COLLECTIONS.find((c) => c.slug === product.occasions[0])!;
  const metres = product.unit === 'metre';
  const related = useLoad(() => api.products({ category: product.category, garment: [], silk: [], style: [], occasion: [], sort: 'featured' }), product.category);
  const others = related.data?.items.filter((p) => p.id !== product.id).sort((a, b) => Number(b.silk === product.silk) - Number(a.silk === product.silk)).slice(0, 4);

  return (
    <main className="page">
      <nav className="crumbs" aria-label="Breadcrumb"><Link to="/collections">Collections</Link><span aria-hidden="true">/</span><Link to={`/collections/${first.slug}`}>{first.name}</Link></nav>
      <div className="product">
        <div className="gallery">
          <img src={picture(product, detail)} alt={detail ? `Close view of the weave of ${product.name}` : `${product.name}, ${product.colour.toLowerCase()}`} width="800" height="1022" />
          <div className="thumbs">
            {[false, true].map((d) => (
              <button type="button" key={String(d)} aria-pressed={detail === d} aria-label={d ? 'Show close view' : 'Show full drape'} onClick={() => setDetail(d)}><img src={picture(product, d)} alt="" width="80" height="102" /></button>
            ))}
          </div>
        </div>
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="price"><Price product={product} /></p>
          <p>{product.description}</p>
          {most > 0 ? (
            <>
              <div className="buy">
                <Stepper value={quantity} max={most} label={metres ? 'Metres' : 'Quantity'} onChange={setQuantity} />
                {metres && <span className="soft">{quantity === 1 ? 'metre' : 'metres'}</span>}
                <button type="button" className="button" onClick={() => add(product, quantity)}>Add to bag</button>
              </div>
              {product.stock <= 3 && <p className="soft">Only {product.stock} in stock.</p>}
            </>
          ) : <p>This piece has sold out. Save it to find it again.</p>}
          <HeartButton product={product} withText />
          <dl>
            <div><dt>Material</dt><dd>{silkName(product)}</dd></div>
            <div><dt>Colour</dt><dd>{product.colour}</dd></div>
            <div><dt>Motif</dt><dd>{product.motif}</dd></div>
            <div><dt>Size</dt><dd>{product.size}</dd></div>
            <div><dt>Made for</dt><dd className="links">{COLLECTIONS.filter((c) => product.occasions.includes(c.slug)).map((c) => <Link key={c.slug} to={`/collections/${c.slug}`}>{c.name}</Link>)}</dd></div>
          </dl>
          {guide && <p className="soft">{guide.intro} <Link to={guide.path}>Read about {guide.title}</Link></p>}
        </div>
      </div>
      {others && others.length > 0 && <section className="more"><h2>More in {category.name}</h2><div className="grid four">{others.map((p) => <ProductCard key={p.id} product={p} />)}</div></section>}
    </main>
  );
}
