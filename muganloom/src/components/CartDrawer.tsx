import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { maxQuantity, money } from '../../shared/catalog.ts';
import type { Product } from '../../shared/types.ts';
import { useShop } from '../state/shop.tsx';
import { Modal } from './Modal.tsx';
import { picture, Price } from './ProductCard.tsx';
import { Stepper } from './Stepper.tsx';

export function CartDrawer() {
  const { lines, count, total, setQuantity, cartOpen, setCartOpen, isSaved, toggleSaved, user, notice } = useShop();
  const { pathname } = useLocation();
  useEffect(() => setCartOpen(false), [pathname, setCartOpen]);

  // Signed-in shoppers move the piece out of the bag. Visitors keep it there until they sign in.
  const saveForLater = async (product: Product) => {
    if (isSaved(product.id) || (await toggleSaved(product))) setQuantity(product, 0);
  };

  return (
    <Modal open={cartOpen} onClose={() => setCartOpen(false)} title={count ? `Your bag (${count})` : 'Your bag'} className="drawer">
      {lines.length === 0 ? (
        <div className="empty">
          <p>Your bag is empty.</p>
          <Link className="button" to="/collections" onClick={() => setCartOpen(false)}>See the collections</Link>
        </div>
      ) : (
        <>
          <ul className="lines">
            {lines.map(({ product, quantity }) => (
              <li key={product.id}>
                <img src={picture(product)} alt="" width="88" height="112" />
                <div>
                  <h3><Link to={`/products/${product.slug}`} onClick={() => setCartOpen(false)}>{product.name}</Link></h3>
                  <p className="soft"><Price product={product} /></p>
                  <div className="line-row">
                    <Stepper value={quantity} max={maxQuantity(product)} label={`Quantity of ${product.name}${product.unit === 'metre' ? ', in metres' : ''}`} onChange={(n) => setQuantity(product, n)} />
                    <strong>{money(product.price * quantity)}</strong>
                  </div>
                  <div className="line-links">
                    <button type="button" className="link" onClick={() => void saveForLater(product)}>Save for later</button>
                    <button type="button" className="link" aria-label={`Remove ${product.name}`} onClick={() => setQuantity(product, 0)}>Remove</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="summary">
            {notice && <p className="note">{notice}</p>}
            <p className="line-row total"><span>Subtotal</span><strong>{money(total)}</strong></p>
            <p className="soft">Checkout isn’t open yet. {user ? 'Your bag is kept in your account.' : 'Your bag is kept on this device.'}</p>
            <button type="button" className="button quiet" onClick={() => setCartOpen(false)}>Keep shopping</button>
          </div>
        </>
      )}
    </Modal>
  );
}
