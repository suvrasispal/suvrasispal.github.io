import express, { type NextFunction, type Request, type Response } from 'express';
import { cleanCart, isCategory, parseQuery } from '../shared/catalog.ts';
import type { User } from '../shared/types.ts';
import { checkLogin, checkRegister } from '../shared/validation.ts';
import { hashPassword, hashToken, Limiter, newToken, verifyPassword } from './auth.ts';
import type { Repositories, UserRecord } from './repositories.ts';

const COOKIE = 'ml_session';
const SESSION_MS = 30 * 24 * 60 * 60 * 1000;

export interface AppOptions {
  /** Changes are only accepted from pages on this address. */
  origin: string;
  secureCookies: boolean;
  trustProxy?: boolean;
  /** Only allow the site's own scripts, styles and pictures. Off in development, where Vite needs more. */
  strictContent?: boolean;
}

const publicUser = ({ id, name, email, createdAt }: User | UserRecord): User => ({ id, name, email, createdAt });

export function createApp(repos: Repositories, options: AppOptions) {
  const app = express();
  app.disable('x-powered-by');
  // Error pages never show file paths or code to visitors.
  if (options.strictContent) app.set('env', 'production');
  if (options.trustProxy) app.set('trust proxy', 1);

  app.use((_req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      ...(options.secureCookies && { 'Strict-Transport-Security': 'max-age=31536000' }),
      ...(options.strictContent && {
        'Content-Security-Policy': "default-src 'self'; img-src 'self' data:; font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
      }),
    });
    next();
  });
  app.get('/healthz', async (_req, res) => {
    await repos.products.all();
    res.type('text').send('ok');
  });

  const api = express.Router();
  app.use('/api', api);
  api.use((_req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  // Browsers send Origin with every change. A different site's page is turned away.
  api.use((req, res, next) => {
    const origin = req.get('origin');
    if (!['GET', 'HEAD'].includes(req.method) && origin && origin !== options.origin) {
      res.status(403).json({ message: 'This request came from another site.' });
      return;
    }
    next();
  });
  api.use(express.json({ limit: '20kb' }));

  const tokenFrom = (req: Request) =>
    (req.get('cookie') ?? '').split(';').map((c) => c.trim().split('=')).find(([k]) => k === COOKIE)?.[1];
  const cookieOptions = { httpOnly: true, sameSite: 'lax' as const, secure: options.secureCookies, path: '/' };
  const currentUser = async (req: Request) => {
    const token = tokenFrom(req);
    return token ? repos.sessions.user(hashToken(token)) : undefined;
  };
  const signIn = async (req: Request, res: Response, user: User) => {
    const old = tokenFrom(req);
    if (old) await repos.sessions.remove(hashToken(old));
    const token = newToken();
    await repos.sessions.create(hashToken(token), user.id, Date.now() + SESSION_MS);
    res.cookie(COOKIE, token, { ...cookieOptions, maxAge: SESSION_MS });
  };
  const requireUser = async (req: Request, res: Response, next: NextFunction) => {
    const user = await currentUser(req);
    if (!user) {
      res.status(401).json({ message: 'Sign in to continue.' });
      return;
    }
    res.locals.user = user;
    next();
  };
  const userId = (res: Response) => (res.locals.user as User).id;

  // Products
  api.get('/products', async (req, res) => {
    const params = new URL(req.originalUrl, 'http://local').searchParams;
    const category = params.get('category') ?? undefined;
    if (category && !isCategory(category)) {
      res.status(404).json({ message: 'There is no such category.' });
      return;
    }
    res.json(await repos.products.search(parseQuery(params, category)));
  });
  api.get('/products/by-id', async (req, res) => {
    const ids = String(req.query.ids ?? '').split(',').slice(0, 200);
    res.json((await repos.products.all()).filter((p) => ids.includes(p.id)));
  });
  api.get('/products/:slug', async (req, res) => {
    const product = await repos.products.bySlug(req.params.slug);
    if (!product) {
      res.status(404).json({ message: 'We can’t find that product.' });
      return;
    }
    res.json(product);
  });

  // Accounts
  const perAccount = new Limiter(8, 15 * 60 * 1000);
  const perAddress = new Limiter(40, 15 * 60 * 1000);
  const registrations = new Limiter(20, 60 * 60 * 1000);
  const tooMany = (res: Response) => res.status(429).json({ message: 'Too many tries. Wait 15 minutes, then try again.' });

  api.post('/auth/register', async (req, res) => {
    const { value, errors } = checkRegister(req.body ?? {});
    if (Object.keys(errors).length) {
      res.status(400).json({ message: 'Check the highlighted fields.', fields: errors });
      return;
    }
    const address = req.ip ?? '';
    if (registrations.blocked(address)) {
      res.status(429).json({ message: 'Too many new accounts from here. Try again in an hour.' });
      return;
    }
    registrations.hit(address);
    const user = await repos.users.create({ name: value.name, email: value.email, passwordHash: await hashPassword(value.password) });
    if (!user) {
      res.status(409).json({ message: 'Check the highlighted fields.', fields: { email: 'This email already has an account. Sign in instead.' } });
      return;
    }
    await signIn(req, res, user);
    res.status(201).json(publicUser(user));
  });

  api.post('/auth/login', async (req, res) => {
    const { value, errors } = checkLogin(req.body ?? {});
    if (Object.keys(errors).length) {
      res.status(400).json({ message: 'Check the highlighted fields.', fields: errors });
      return;
    }
    const address = req.ip ?? '';
    const account = `${address}|${value.email}`;
    if (perAccount.blocked(account) || perAddress.blocked(address)) {
      tooMany(res);
      return;
    }
    // Counted before the slow check, so that many tries at once can't slip past.
    perAccount.hit(account);
    perAddress.hit(address);
    const user = await repos.users.byEmail(value.email);
    if (!(await verifyPassword(value.password, user?.passwordHash)) || !user) {
      res.status(401).json({ message: 'That email and password don’t match an account.' });
      return;
    }
    perAccount.clear(account);
    await signIn(req, res, user);
    res.json(publicUser(user));
  });

  api.post('/auth/logout', async (req, res) => {
    const token = tokenFrom(req);
    if (token) await repos.sessions.remove(hashToken(token));
    res.clearCookie(COOKIE, cookieOptions);
    res.status(204).end();
  });
  api.get('/auth/me', async (req, res) => {
    res.json((await currentUser(req)) ?? null);
  });

  // Saved items
  api.get('/wishlist', requireUser, async (_req, res) => {
    res.json(await repos.wishlist.list(userId(res)));
  });
  api.put('/wishlist/:productId', requireUser, async (req, res) => {
    const id = String(req.params.productId);
    if (!(await repos.products.all()).some((p) => p.id === id)) {
      res.status(404).json({ message: 'We can’t find that product.' });
      return;
    }
    await repos.wishlist.add(userId(res), id);
    res.json(await repos.wishlist.list(userId(res)));
  });
  api.delete('/wishlist/:productId', requireUser, async (req, res) => {
    await repos.wishlist.remove(userId(res), String(req.params.productId));
    res.json(await repos.wishlist.list(userId(res)));
  });

  // Cart. Only ids and quantities are accepted: prices always come from the catalogue.
  api.get('/cart', requireUser, async (_req, res) => {
    res.json(cleanCart(await repos.cart.get(userId(res)), await repos.products.all()));
  });
  api.put('/cart', requireUser, async (req, res) => {
    const lines = cleanCart(req.body?.lines, await repos.products.all());
    await repos.cart.replace(userId(res), lines);
    res.json(lines);
  });
  api.post('/cart/merge', requireUser, async (req, res) => {
    const guest = Array.isArray(req.body?.lines) ? req.body.lines : [];
    const lines = cleanCart([...(await repos.cart.get(userId(res))), ...guest], await repos.products.all());
    await repos.cart.replace(userId(res), lines);
    res.json(lines);
  });

  api.use((_req, res) => {
    res.status(404).json({ message: 'Not found.' });
  });
  api.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const status = (error as { status?: number }).status;
    if (status && status >= 400 && status < 500) {
      res.status(status).json({ message: 'We couldn’t read that request.' });
      return;
    }
    console.error(error);
    res.status(500).json({ message: 'Something went wrong on our side. Try again.' });
  });
  return app;
}
