import { asset } from '../asset.ts';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useShop } from '../state/shop.tsx';
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, UserIcon } from './icons.tsx';

export const Logo = () => (
  <Link to="/" className="logo"><img src={asset('brand/logo.svg')} alt="Muga &amp; Loom, home" width="821" height="136" /></Link>
);

export function Header() {
  const { user, saved, count, setCartOpen } = useShop();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="top">
      <div className="top-row">
        <button type="button" className="icon menu-button" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <CloseIcon /> : <MenuIcon />}</button>
        <Logo />
        <nav id="menu" aria-label="Main" className={open ? 'open' : ''}>
          <NavLink to="/silks">The silks</NavLink>
          <NavLink to="/garments">Garments</NavLink>
          <NavLink to="/making">How it is made</NavLink>
          <NavLink to="/heritage">Heritage</NavLink>
          <NavLink to="/buying-guide">Buying guide</NavLink>
          <NavLink to="/collections" className={({ isActive }) => (isActive || /^\/(categories|products)\//.test(pathname) ? 'active' : '')}>Collections</NavLink>
          <NavLink to={user ? '/account' : '/login'} className="menu-only">{user ? 'Your account' : 'Sign in'}</NavLink>
        </nav>
        <div className="tools">
          <Link to={user ? '/account' : '/login'} className="icon account-link" aria-label={user ? 'Your account' : 'Sign in'}><UserIcon /></Link>
          <Link to="/saved" className="icon" aria-label={`Saved for later, ${saved.length}`}><HeartIcon />{saved.length > 0 && <span className="badge" aria-hidden="true">{saved.length}</span>}</Link>
          <button type="button" className="icon" aria-label={`Your bag, ${count}`} onClick={() => setCartOpen(true)}><BagIcon />{count > 0 && <span className="badge" aria-hidden="true">{count}</span>}</button>
        </div>
      </div>
    </header>
  );
}
