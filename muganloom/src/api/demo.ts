// Preview only. Stands in for the server so the shop can be tried from a single link.
// Accounts live in this browser's storage. Never use this for real customers.
import { seedProducts } from '../../data/products.ts';
import { cleanCart, queryCatalog } from '../../shared/catalog.ts';
import type { CartLine, User } from '../../shared/types.ts';
import { checkLogin, checkRegister } from '../../shared/validation.ts';
import { readJson, writeJson } from '../state/storage.ts';
import { ApiError, type ShopApi } from './client.ts';

interface Account extends User {
  salt: string;
  hash: string;
  wishlist: string[];
  cart: CartLine[];
}
interface Store {
  accounts: Account[];
  session: string | null;
}

const KEY = 'ml-demo:store';
const hex = (bytes: ArrayBuffer | Uint8Array) => [...new Uint8Array(bytes as ArrayBuffer)].map((b) => b.toString(16).padStart(2, '0')).join('');

async function derive(password: string, salt: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(salt), iterations: 210_000 }, key, 256));
}

export function createDemoApi(): ShopApi {
  const load = () => readJson<Store>('local', KEY, { accounts: [], session: null });
  const change = (edit: (store: Store) => void) => {
    const store = load();
    edit(store);
    writeJson('local', KEY, store);
  };
  const publicUser = ({ id, name, email, createdAt }: Account): User => ({ id, name, email, createdAt });
  const mine = (store = load()): Account => {
    const account = store.accounts.find((a) => a.id === store.session);
    if (!account) throw new ApiError(401, 'Sign in to continue.');
    return account;
  };
  const update = (edit: (account: Account) => void): Account => {
    change((store) => edit(mine(store)));
    return mine();
  };
  const fail = (fields: ApiError['fields'], status = 400) => new ApiError(status, 'Check the highlighted fields.', fields);

  return {
    products: async (query) => queryCatalog(seedProducts, query),
    productsByIds: async (ids) => seedProducts.filter((p) => ids.includes(p.id)),
    product: async (slug) => {
      const product = seedProducts.find((p) => p.slug === slug);
      if (!product) throw new ApiError(404, 'We can’t find that product.');
      return product;
    },
    me: async () => {
      const store = load();
      const account = store.accounts.find((a) => a.id === store.session);
      return account ? publicUser(account) : null;
    },
    register: async (input) => {
      const { value, errors } = checkRegister(input);
      if (Object.keys(errors).length) throw fail(errors);
      const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
      const hash = await derive(value.password, salt);
      if (load().accounts.some((a) => a.email === value.email)) throw fail({ email: 'This email already has an account. Sign in instead.' }, 409);
      const account: Account = { id: hex(crypto.getRandomValues(new Uint8Array(8))), name: value.name, email: value.email, createdAt: new Date().toISOString(), salt, hash, wishlist: [], cart: [] };
      change((store) => {
        store.accounts.push(account);
        store.session = account.id;
      });
      return publicUser(account);
    },
    login: async (input) => {
      const { value, errors } = checkLogin(input);
      if (Object.keys(errors).length) throw fail(errors);
      const account = load().accounts.find((a) => a.email === value.email);
      if (!account || (await derive(value.password, account.salt)) !== account.hash) throw new ApiError(401, 'That email and password don’t match an account.');
      change((store) => void (store.session = account.id));
      return publicUser(account);
    },
    logout: async () => change((store) => void (store.session = null)),
    wishlist: async () => mine().wishlist,
    save: async (id) => update((a) => void (a.wishlist = [id, ...a.wishlist.filter((x) => x !== id)])).wishlist,
    unsave: async (id) => update((a) => void (a.wishlist = a.wishlist.filter((x) => x !== id))).wishlist,
    cart: async () => cleanCart(mine().cart, seedProducts),
    putCart: async (lines) => update((a) => void (a.cart = cleanCart(lines, seedProducts))).cart,
    mergeCart: async (lines) => update((a) => void (a.cart = cleanCart([...a.cart, ...lines], seedProducts))).cart,
  };
}
