import { asset } from '../asset.ts';
import { Link } from 'react-router-dom';
import { money, SILKS } from '../../shared/catalog.ts';
import type { Product } from '../../shared/types.ts';
import { useShop } from '../state/shop.tsx';
import { HeartIcon } from './icons.tsx';

export const picture = (product: Product, detail = false) => asset(`images/products/${product.slug}${detail ? '-detail' : ''}.webp`);
export const silkName = (product: Product) => SILKS.find((s) => s.id === product.silk)!.name + (product.silk === 'cotton' ? '' : ' silk');

export function HeartButton({ product, withText = false }: { product: Product; withText?: boolean }) {
  const { isSaved, toggleSaved } = useShop();
  const on = isSaved(product.id);
  return (
    <button type="button" className={withText ? 'button quiet heart' : 'icon heart'} aria-pressed={on} aria-label={`Save ${product.name} for later`} onClick={() => void toggleSaved(product)}>
      <HeartIcon filled={on} />
      {withText && (on ? 'Saved' : 'Save for later')}
    </button>
  );
}

export const Price = ({ product }: { product: Product }) => (
  <>{money(product.price)}{product.unit === 'metre' && <span className="soft"> per metre</span>}</>
);

export function ProductCard({ product }: { product: Product }) {
  const { add } = useShop();
  return (
    <article className="card">
      <Link to={`/products/${product.slug}`} className="card-picture" tabIndex={-1} aria-hidden="true">
        <img src={picture(product)} alt="" width="800" height="1022" loading="lazy" />
      </Link>
      <HeartButton product={product} />
      <h3><Link to={`/products/${product.slug}`}>{product.name}</Link></h3>
      <p className="soft">{silkName(product)}. {product.colour}</p>
      <p className="card-price"><Price product={product} /></p>
      <button type="button" className="link" onClick={() => add(product)} aria-label={`Add ${product.name} to bag`}>Add to bag</button>
    </article>
  );
}
