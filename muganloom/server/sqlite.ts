import { randomUUID } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { queryCatalog } from '../shared/catalog.ts';
import type { CartLine, Product, User } from '../shared/types.ts';
import type { Repositories, UserRecord } from './repositories.ts';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, position INTEGER NOT NULL, data TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL, created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS wishlist (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  saved_at INTEGER NOT NULL, PRIMARY KEY (user_id, product_id)
);
CREATE TABLE IF NOT EXISTS cart_lines (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL CHECK (quantity > 0), position INTEGER NOT NULL, PRIMARY KEY (user_id, product_id)
);`;

type Row = Record<string, unknown>;
const toUser = (r: Row): User => ({ id: r.id as string, name: r.name as string, email: r.email as string, createdAt: r.created_at as string });

export function openSqlite(path: string, seed: Product[]): Repositories & { close(): void } {
  const db = new DatabaseSync(path);
  db.exec('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;');
  db.exec(SCHEMA);

  const transaction = (work: () => void) => {
    db.exec('BEGIN IMMEDIATE');
    try {
      work();
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  };

  // The seed file wins on every start, so editing data/products.ts is enough for now.
  // Products taken out of it also leave people's saved items and bags.
  const upsert = db.prepare(`INSERT INTO products (id, slug, position, data) VALUES (?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET slug = excluded.slug, position = excluded.position, data = excluded.data`);
  transaction(() => {
    db.prepare(`DELETE FROM products WHERE id NOT IN (${seed.map(() => '?').join(',')})`).run(...seed.map((p) => p.id));
    seed.forEach((p, i) => upsert.run(p.id, p.slug, i, JSON.stringify(p)));
  });

  const parse = (r: Row) => JSON.parse(r.data as string) as Product;
  const all = () => (db.prepare('SELECT data FROM products ORDER BY position').all() as Row[]).map(parse);

  return {
    close: () => db.close(),
    products: {
      all,
      search: (query) => queryCatalog(all(), query),
      bySlug: (slug) => {
        const row = db.prepare('SELECT data FROM products WHERE slug = ?').get(slug) as Row | undefined;
        return row && parse(row);
      },
    },
    users: {
      create: ({ name, email, passwordHash }) => {
        const user: UserRecord = { id: randomUUID(), name, email, passwordHash, createdAt: new Date().toISOString() };
        const done = db
          .prepare('INSERT INTO users (id, name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(email) DO NOTHING')
          .run(user.id, name, email, passwordHash, user.createdAt);
        return Number(done.changes) === 1 ? user : undefined;
      },
      byEmail: (email) => {
        const row = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as Row | undefined;
        return row && { ...toUser(row), passwordHash: row.password_hash as string };
      },
    },
    sessions: {
      create: (tokenHash, userId, expiresAt) => {
        db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(Date.now());
        db.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)').run(tokenHash, userId, expiresAt);
      },
      user: (tokenHash) => {
        const row = db
          .prepare('SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?')
          .get(tokenHash, Date.now()) as Row | undefined;
        return row && toUser(row);
      },
      remove: (tokenHash) => void db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash),
    },
    wishlist: {
      list: (userId) =>
        (db.prepare('SELECT product_id FROM wishlist WHERE user_id = ? ORDER BY saved_at DESC, rowid DESC').all(userId) as Row[]).map((r) => r.product_id as string),
      add: (userId, productId) =>
        void db.prepare('INSERT INTO wishlist (user_id, product_id, saved_at) VALUES (?, ?, ?) ON CONFLICT DO NOTHING').run(userId, productId, Date.now()),
      remove: (userId, productId) => void db.prepare('DELETE FROM wishlist WHERE user_id = ? AND product_id = ?').run(userId, productId),
    },
    cart: {
      get: (userId) =>
        (db.prepare('SELECT product_id, quantity FROM cart_lines WHERE user_id = ? ORDER BY position').all(userId) as Row[]).map(
          (r): CartLine => ({ productId: r.product_id as string, quantity: r.quantity as number }),
        ),
      replace: (userId, lines) =>
        transaction(() => {
          db.prepare('DELETE FROM cart_lines WHERE user_id = ?').run(userId);
          const add = db.prepare('INSERT INTO cart_lines (user_id, product_id, quantity, position) VALUES (?, ?, ?, ?)');
          lines.forEach((l, i) => add.run(userId, l.productId, l.quantity, i));
        }),
    },
  };
}
