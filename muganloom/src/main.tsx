import { StrictMode, useEffect, useRef, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import { isPreview } from './api/index.ts';
import { App } from './App.tsx';
// Fonts are served by the site itself, so pages don't depend on another company's servers.
import '@fontsource/hanken-grotesk/400.css';
import '@fontsource/hanken-grotesk/500.css';
import '@fontsource/hanken-grotesk/600.css';
import '@fontsource/tiro-bangla/400.css';
import './styles.css';

// A preview is one file at a fixed address, so each screen gets a plain #name:
// /categories/sarees is shown as #categories--sarees.
const toHash = (path: string) => (path === '/' ? 'home' : path.slice(1).replaceAll('/', '--'));
const toPath = (hash: string) => (/^#[a-z0-9-]+$/.test(hash) && hash !== '#home' ? `/${hash.slice(1).replaceAll('--', '/')}` : '/');

function HashNames({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const here = useRef(pathname);
  useEffect(() => {
    here.current = pathname;
    if (toPath(window.location.hash) !== pathname) window.location.hash = toHash(pathname);
  }, [pathname]);
  useEffect(() => {
    const follow = () => {
      const path = toPath(window.location.hash);
      if (path !== here.current) navigate(path);
    };
    window.addEventListener('hashchange', follow);
    return () => window.removeEventListener('hashchange', follow);
  }, [navigate]);
  return children;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isPreview ? (
      <MemoryRouter useTransitions={false} initialEntries={[toPath(window.location.hash)]}>
        <HashNames><App /></HashNames>
      </MemoryRouter>
    ) : (
      <BrowserRouter useTransitions={false}><App /></BrowserRouter>
    )}
  </StrictMode>,
);
