// Who is signed in, what they saved, and what is in the bag.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { api, ApiError, messageOf } from '../api/index.ts';
import { maxQuantity, subtotal } from '../../shared/catalog.ts';
import type { CartLine, LoginInput, Product, RegisterInput, User } from '../../shared/types.ts';
import { forget, readJson, writeJson } from './storage.ts';

const GUEST_CART = 'ml:guest-cart';
const PENDING_SAVE = 'ml:pending-save';

export interface FullLine {
  product: Product;
  quantity: number;
}

interface Shop {
  /** undefined while we find out. */
  user: User | null | undefined;
  register(input: RegisterInput): Promise<void>;
  login(input: LoginInput): Promise<void>;
  logout(): Promise<void>;

  saved: string[];
  savedProducts: Product[];
  isSaved(id: string): boolean;
  /** Saves or unsaves. A visitor is asked to sign in, and the piece is saved once they do. */
  toggleSaved(product: Product): Promise<boolean>;

  lines: FullLine[];
  count: number;
  total: number;
  add(product: Product, quantity?: number): void;
  setQuantity(product: Product, quantity: number): void;

  cartOpen: boolean;
  setCartOpen(open: boolean): void;
  /** The piece waiting to be saved, while the sign-in dialog is open. */
  prompt: Product | null;
  closePrompt(): void;

  notice: string;
  say(text: string): void;
}

const Context = createContext<Shop | null>(null);
export function useShop() {
  const shop = useContext(Context);
  if (!shop) throw new Error('useShop needs a ShopProvider');
  return shop;
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(undefined);
  const [saved, setSaved] = useState<string[]>([]);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [known, setKnown] = useState<Record<string, Product>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [prompt, setPrompt] = useState<Product | null>(null);
  const [notice, setNotice] = useState('');
  const timer = useRef<number>(undefined);

  // Kept beside the state, so that quick clicks always start from the latest values.
  const userNow = useRef<User | null>(null);
  const cartNow = useRef<CartLine[]>([]);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const say = useCallback((text: string) => {
    window.clearTimeout(timer.current);
    setNotice(text);
    timer.current = window.setTimeout(() => setNotice(''), 4000);
  }, []);

  const remember = useCallback((products: Product[]) => setKnown((k) => ({ ...k, ...Object.fromEntries(products.map((p) => [p.id, p])) })), []);
  const showCart = useCallback((lines: CartLine[]) => {
    cartNow.current = lines;
    setCart(lines);
  }, []);

  /** Loads the product details for ids we have not seen, and drops ids that no longer exist. */
  const load = useCallback(async (ids: string[]) => {
    if (!ids.length) return new Set<string>();
    const products = await api.productsByIds([...new Set(ids)]);
    remember(products);
    return new Set(products.map((p) => p.id));
  }, [remember]);

  const enterGuest = useCallback(async () => {
    userNow.current = null;
    setSaved([]);
    const lines = readJson<CartLine[]>('local', GUEST_CART, []);
    const exist = await load(lines.map((l) => l.productId));
    showCart(lines.filter((l) => exist.has(l.productId)));
    setUser(null);
  }, [load, showCart]);

  const enterAccount = useCallback(async (account: User) => {
    userNow.current = account;
    const guest = readJson<CartLine[]>('local', GUEST_CART, []);
    const pending = readJson<Product | null>('session', PENDING_SAVE, null);
    const [wishlist, lines] = await Promise.all([
      pending ? api.save(pending.id).catch(() => api.wishlist()) : api.wishlist(),
      guest.length ? api.mergeCart(guest) : api.cart(),
    ]);
    forget('local', GUEST_CART);
    forget('session', PENDING_SAVE);
    await load([...wishlist, ...lines.map((l) => l.productId)]);
    setSaved(wishlist);
    showCart(lines);
    setUser(account);
    setPrompt(null);
    if (pending && wishlist.includes(pending.id)) say(`${pending.name} is saved to your account.`);
  }, [load, say, showCart]);

  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    api
      .me()
      .then((account) => (account ? enterAccount(account) : enterGuest()))
      .catch((error) => {
        setUser(null);
        say(messageOf(error));
      });
  }, [enterAccount, enterGuest, say]);

  // A visitor with two tabs open sees the same bag in both.
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === GUEST_CART && !userNow.current) void enterGuest().catch(() => {});
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [enterGuest]);

  const sessionEnded = useCallback(() => {
    say('You’ve been signed out. Sign in again to continue.');
    void enterGuest().catch(() => {});
  }, [enterGuest, say]);

  const setLines = useCallback((next: CartLine[]) => {
    showCart(next);
    if (!userNow.current) {
      writeJson('local', GUEST_CART, next);
      return;
    }
    // One request at a time, and only the newest bag is sent.
    queue.current = queue.current.then(async () => {
      if (cartNow.current !== next || !userNow.current) return;
      try {
        const stored = await api.putCart(next);
        if (cartNow.current === next) showCart(stored);
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return sessionEnded();
        say(`Your bag wasn’t updated. ${messageOf(error)}`);
        await api.cart().then((stored) => cartNow.current === next && showCart(stored), () => {});
      }
    });
  }, [say, sessionEnded, showCart]);

  const setQuantity = useCallback((product: Product, quantity: number) => {
    remember([product]);
    const amount = Math.min(Math.max(0, Math.trunc(quantity)), maxQuantity(product));
    const lines = cartNow.current;
    const exists = lines.some((l) => l.productId === product.id);
    if (amount === 0) setLines(lines.filter((l) => l.productId !== product.id));
    else if (exists) setLines(lines.map((l) => (l.productId === product.id ? { ...l, quantity: amount } : l)));
    else setLines([...lines, { productId: product.id, quantity: amount }]);
  }, [remember, setLines]);

  const add = useCallback((product: Product, quantity = 1) => {
    const have = cartNow.current.find((l) => l.productId === product.id)?.quantity ?? 0;
    const most = maxQuantity(product);
    if (have + quantity > most) say(have >= most ? `You already have all we can sell of ${product.name}.` : `Only ${most} available, so your bag now has ${most}.`);
    if (have < most) setQuantity(product, have + quantity);
    setCartOpen(true);
  }, [say, setQuantity]);

  const toggleSaved = useCallback(async (product: Product) => {
    if (!userNow.current) {
      writeJson('session', PENDING_SAVE, product);
      setPrompt(product);
      return false;
    }
    remember([product]);
    const was = saved.includes(product.id);
    setSaved((s) => (was ? s.filter((x) => x !== product.id) : [product.id, ...s]));
    try {
      setSaved(await (was ? api.unsave(product.id) : api.save(product.id)));
      say(was ? `${product.name} is no longer saved.` : `${product.name} is saved to your account.`);
      return true;
    } catch (error) {
      setSaved((s) => (was ? [product.id, ...s] : s.filter((x) => x !== product.id)));
      if (error instanceof ApiError && error.status === 401) sessionEnded();
      else say(messageOf(error));
      return false;
    }
  }, [remember, saved, say, sessionEnded]);

  const closePrompt = useCallback(() => {
    forget('session', PENDING_SAVE);
    setPrompt(null);
  }, []);

  const lines = useMemo(() => cart.flatMap((l) => (known[l.productId] ? [{ product: known[l.productId]!, quantity: l.quantity }] : [])), [cart, known]);

  const value: Shop = {
    user,
    register: async (input) => enterAccount(await api.register(input)),
    login: async (input) => enterAccount(await api.login(input)),
    logout: async () => {
      await queue.current;
      await api.logout();
      forget('local', GUEST_CART);
      await enterGuest();
    },
    saved,
    savedProducts: saved.flatMap((id) => known[id] ?? []),
    isSaved: (id) => saved.includes(id),
    toggleSaved,
    lines,
    count: lines.reduce((n, l) => n + l.quantity, 0),
    total: subtotal(lines),
    add,
    setQuantity,
    cartOpen,
    setCartOpen,
    prompt,
    closePrompt,
    notice,
    say,
  };
  return <Context value={value}>{children}</Context>;
}
