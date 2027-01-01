import { useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { GUIDES } from '../content/guides.ts';
import { SILK_PAGES } from '../content/silks.ts';
import { COLLECTIONS } from '../content/collections.ts';
import { asset } from './asset.ts';
import { isPreview } from './api/index.ts';
import { CartDrawer } from './components/CartDrawer.tsx';
import { Header } from './components/Header.tsx';
import { SavePrompt } from './components/SavePrompt.tsx';
import { AccountPage, AuthPage, SavedPage } from './pages/AccountPages.tsx';
import { CategoryPage, CollectionPage, CollectionsPage } from './pages/CategoryPage.tsx';
import { GuideView, SilkView } from './pages/GuidePages.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { NotFound } from './pages/NotFound.tsx';
import { ProductPage } from './pages/ProductPage.tsx';
import { ShopProvider, useShop } from './state/shop.tsx';

function Notice() {
  const { notice } = useShop();
  return <div role="status" className="notice" data-on={Boolean(notice)}>{notice}</div>;
}

function Footer() {
  return (
    <footer>
      <div>
        <img className="seal" src={asset('brand/seal.svg')} alt="Muga &amp; Loom, Silks of Assam" width="516" height="516" loading="lazy" />
        <p className="soft">The silks, cotton and handloom garments of Assam.</p>
        <p className="soft">Our collections are a sample: products, prices and stock are placeholders, and the pictures are illustrations.{isPreview && ' Accounts and bags in this preview stay in your browser.'}</p>
      </div>
      <nav aria-label="Read"><h2>Read</h2>
        {SILK_PAGES.map((g) => <Link key={g.path} to={g.path}>{g.title}</Link>)}
        {GUIDES.filter((g) => g.path !== '/silks').map((g) => <Link key={g.path} to={g.path}>{g.title}</Link>)}
      </nav>
      <nav aria-label="Shop"><h2>Collections</h2>
        {COLLECTIONS.map((c) => <Link key={c.slug} to={`/collections/${c.slug}`}>{c.name}</Link>)}
        <Link to="/saved">Saved for later</Link>
        <Link to="/account">Your account</Link>
      </nav>
    </footer>
  );
}

export function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // Links such as /garments#gamosa open at that section. Everything else opens at the top.
    const section = hash ? document.getElementById(hash.slice(1)) : null;
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <ShopProvider>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        {GUIDES.map((g) => <Route key={g.path} path={g.path} element={<GuideView page={g} />} />)}
        {SILK_PAGES.map((g) => <Route key={g.path} path={g.path} element={<SilkView key={g.path} page={g} />} />)}
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/collections/:slug" element={<CollectionPage />} />
        <Route path="/products" element={<Navigate to="/collections" replace />} />
        <Route path="/shop" element={<Navigate to="/collections" replace />} />
        <Route path="/categories/:slug" element={<CategoryPage />} />
        <Route path="/products/:slug" element={<ProductPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/saved" element={<SavedPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <CartDrawer />
      <SavePrompt />
      <Notice />
    </ShopProvider>
  );
}
