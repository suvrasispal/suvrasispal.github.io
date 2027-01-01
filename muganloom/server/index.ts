import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import express from 'express';
import { seedProducts } from '../data/products.ts';
import { createApp } from './app.ts';
import { createPages } from './pages.ts';
import { openSqlite } from './sqlite.ts';

if (existsSync('.env')) process.loadEnvFile('.env');

const production = process.argv.includes('--production');
const port = Number(process.env.PORT ?? 3000);
const origin = new URL(process.env.APP_ORIGIN ?? `http://localhost:${port}`).origin;
const database = resolve(process.env.DATABASE_PATH ?? './shop.db');

mkdirSync(dirname(database), { recursive: true });
const repos = openSqlite(database, seedProducts);
const app = createApp(repos, { origin, secureCookies: origin.startsWith('https://'), trustProxy: process.env.TRUST_PROXY === '1', strictContent: production });

if (production) {
  const dist = resolve('dist');
  if (!existsSync(`${dist}/index.html`)) throw new Error('Run "npm run build" before "npm start".');
  const pages = createPages(readFileSync(`${dist}/index.html`, 'utf8'), origin, repos.products);
  app.get('/robots.txt', (_req, res) => void res.type('text').send(pages.robots));
  app.get('/sitemap.xml', async (_req, res) => void res.type('xml').send(await pages.sitemap()));
  app.use('/assets', express.static(`${dist}/assets`, { immutable: true, maxAge: '1y' }));
  app.use('/assets', (_req, res) => void res.status(404).type('text').send('Not found'));
  app.use(express.static(dist, { index: false, maxAge: '1d' }));
  app.get('/{*path}', async (req, res) => {
    const { status, redirect, html } = await pages.render(req.path);
    if (redirect) return void res.redirect(status, redirect);
    res.status(status).set('Cache-Control', 'no-cache').type('html').send(html);
  });
} else {
  const { createServer } = await import('vite');
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'spa' });
  app.use(vite.middlewares);
}

const server = app.listen(port, () => console.log(`Muga & Loom is running at ${origin} (port ${port})`));
for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.once(signal, () => {
    // Let requests in progress finish, then close the database cleanly.
    server.close(() => {
      repos.close();
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 8000).unref();
  });
}
