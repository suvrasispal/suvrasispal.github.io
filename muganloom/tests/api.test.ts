import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { seedProducts } from '../data/products.ts';
import { createApp } from '../server/app.ts';
import { openSqlite } from '../server/sqlite.ts';

const ORIGIN = 'http://shop.test';
const repos = openSqlite(':memory:', seedProducts);
let server: Server;
let base = '';

beforeAll(async () => {
  server = createApp(repos, { origin: ORIGIN, secureCookies: false }).listen(0);
  await new Promise((r) => server.once('listening', r));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;
});
afterAll(() => {
  server.close();
  repos.close();
});

/** One visitor, with a cookie jar of one. */
function visitor() {
  let cookie = '';
  let setCookie = '';
  return {
    get setCookie() { return setCookie; },
    get cookie() { return cookie; },
    async call(method: string, path: string, body?: unknown, headers: Record<string, string> = {}) {
      const res = await fetch(base + path, { method, headers: { origin: ORIGIN, cookie, ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) { setCookie = set; cookie = set.split(';')[0]!; }
      const text = await res.text();
      return { status: res.status, body: text ? JSON.parse(text) : null };
    },
  };
}
const person = (email: string) => ({ name: 'Test Person', email, password: 'a long test phrase' });

describe('accounts', () => {
  it('registers, keeps the session, signs out and signs back in', async () => {
    const v = visitor();
    const made = await v.call('POST', '/auth/register', person('  One@Example.com '));
    expect(made.status).toBe(201);
    expect(made.body.email).toBe('one@example.com');
    expect(JSON.stringify(made.body)).not.toMatch(/hash|password/i);
    expect(v.setCookie).toMatch(/HttpOnly/);
    expect(v.setCookie).toMatch(/SameSite=Lax/);
    expect((await v.call('GET', '/auth/me')).body.email).toBe('one@example.com');
    const old = v.cookie;
    await v.call('POST', '/auth/logout');
    expect((await v.call('GET', '/auth/me', undefined, { cookie: old })).body).toBeNull();
    expect((await v.call('POST', '/auth/login', { email: 'ONE@example.com', password: 'a long test phrase' })).status).toBe(200);
  });
  it('explains bad input field by field', async () => {
    const res = await visitor().call('POST', '/auth/register', { name: ' ', email: 'nope', password: 'short' });
    expect(res.status).toBe(400);
    expect(Object.keys(res.body.fields)).toEqual(['name', 'email', 'password']);
  });
  it('refuses a second account on one email', async () => {
    await visitor().call('POST', '/auth/register', person('twice@example.com'));
    const again = await visitor().call('POST', '/auth/register', person('TWICE@example.com'));
    expect(again.status).toBe(409);
    expect(again.body.fields.email).toBeTruthy();
  });
  it('gives the same answer for a wrong password and an unknown email', async () => {
    await visitor().call('POST', '/auth/register', person('known@example.com'));
    const wrong = await visitor().call('POST', '/auth/login', { email: 'known@example.com', password: 'not the one' });
    const unknown = await visitor().call('POST', '/auth/login', { email: 'unknown@example.com', password: 'not the one' });
    expect(wrong.status).toBe(401);
    expect(unknown).toEqual(wrong);
  });
  it('slows down password guessing', async () => {
    const tries = await Promise.all(Array.from({ length: 12 }, () => visitor().call('POST', '/auth/login', { email: 'guess@example.com', password: 'x' })));
    expect(tries.filter((t) => t.status === 429).length).toBe(4);
  });
  it('turns away changes sent from another site', async () => {
    expect((await visitor().call('POST', '/auth/login', {}, { origin: 'https://evil.example' })).status).toBe(403);
  });
});

describe('saved items and cart', () => {
  it('needs an account', async () => {
    for (const [m, p] of [['GET', '/wishlist'], ['PUT', '/wishlist/mc-01'], ['GET', '/cart'], ['PUT', '/cart']] as const) expect((await visitor().call(m, p)).status).toBe(401);
  });
  it('keeps each person’s saved items apart, newest first, without repeats', async () => {
    const a = visitor(), b = visitor();
    await a.call('POST', '/auth/register', person('a@example.com'));
    await b.call('POST', '/auth/register', person('b@example.com'));
    await a.call('PUT', '/wishlist/mc-01');
    await a.call('PUT', '/wishlist/sa-02');
    expect((await a.call('PUT', '/wishlist/mc-01')).body).toEqual(['sa-02', 'mc-01']);
    expect((await b.call('GET', '/wishlist')).body).toEqual([]);
    expect((await a.call('DELETE', '/wishlist/sa-02')).body).toEqual(['mc-01']);
    expect((await a.call('PUT', '/wishlist/nope')).status).toBe(404);
  });
  it('merges a visitor’s bag into the account and ignores prices from the browser', async () => {
    const v = visitor();
    await v.call('POST', '/auth/register', person('cart@example.com'));
    await v.call('PUT', '/cart', { lines: [{ productId: 'st-01', quantity: 2 }] });
    const merged = await v.call('POST', '/cart/merge', { lines: [{ productId: 'st-01', quantity: 1, price: 1 }, { productId: 'mc-08', quantity: 5 }] });
    expect(merged.body).toEqual([{ productId: 'st-01', quantity: 3 }, { productId: 'mc-08', quantity: 1 }]);
    expect((await v.call('GET', '/cart')).body).toEqual(merged.body);
  });
});

describe('products', () => {
  it('filters a category, and reports what does not exist', async () => {
    const v = visitor();
    const res = await v.call('GET', '/products?category=sarees&silk=eri&max=9000');
    expect(res.body.items.map((p: { slug: string }) => p.slug)).toEqual(['oatmeal-eri-saree']);
    expect((await v.call('GET', '/products?category=shoes')).status).toBe(404);
    expect((await v.call('GET', '/products/nope')).status).toBe(404);
    expect((await v.call('GET', '/products/by-id?ids=mc-01,nope')).body.length).toBe(1);
  });
});
