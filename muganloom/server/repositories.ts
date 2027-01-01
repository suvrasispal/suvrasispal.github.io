// The rest of the server only knows these interfaces. To move to Postgres, a CMS
// or a shop platform, write new classes with the same methods and pass them to createApp.
import type { CartLine, Product, ProductList, ProductQuery, User } from '../shared/types.ts';

export interface UserRecord extends User {
  passwordHash: string;
}

type Awaitable<T> = T | Promise<T>;

export interface ProductRepository {
  all(): Awaitable<Product[]>;
  search(query: ProductQuery): Awaitable<ProductList>;
  bySlug(slug: string): Awaitable<Product | undefined>;
}

export interface UserRepository {
  /** Returns undefined when the email is already registered. */
  create(input: { name: string; email: string; passwordHash: string }): Awaitable<UserRecord | undefined>;
  byEmail(email: string): Awaitable<UserRecord | undefined>;
}

export interface SessionRepository {
  create(tokenHash: string, userId: string, expiresAt: number): Awaitable<void>;
  user(tokenHash: string): Awaitable<User | undefined>;
  remove(tokenHash: string): Awaitable<void>;
}

export interface WishlistRepository {
  list(userId: string): Awaitable<string[]>;
  add(userId: string, productId: string): Awaitable<void>;
  remove(userId: string, productId: string): Awaitable<void>;
}

export interface CartRepository {
  get(userId: string): Awaitable<CartLine[]>;
  replace(userId: string, lines: CartLine[]): Awaitable<void>;
}

export interface Repositories {
  products: ProductRepository;
  users: UserRepository;
  sessions: SessionRepository;
  wishlist: WishlistRepository;
  cart: CartRepository;
}
