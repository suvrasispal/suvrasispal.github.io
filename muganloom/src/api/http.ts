import { toParams } from '../../shared/catalog.ts';
import { ApiError, type ShopApi } from './client.ts';

async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      credentials: 'same-origin',
      headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, 'We can’t reach the shop. Check your connection and try again.');
  }
  if (response.status === 204) return undefined as T;
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(response.status, data?.message ?? 'Something went wrong. Try again.', data?.fields);
  return data as T;
}

const id = encodeURIComponent;

export const createHttpApi = (): ShopApi => ({
  products: (query) => {
    const params = toParams(query);
    if (query.category) params.set('category', query.category);
    return call('GET', `/products?${params}`);
  },
  productsByIds: (ids) => call('GET', `/products/by-id?ids=${ids.map(id).join(',')}`),
  product: (slug) => call('GET', `/products/${id(slug)}`),
  me: () => call('GET', '/auth/me'),
  register: (input) => call('POST', '/auth/register', input),
  login: (input) => call('POST', '/auth/login', input),
  logout: () => call('POST', '/auth/logout'),
  wishlist: () => call('GET', '/wishlist'),
  save: (productId) => call('PUT', `/wishlist/${id(productId)}`),
  unsave: (productId) => call('DELETE', `/wishlist/${id(productId)}`),
  cart: () => call('GET', '/cart'),
  putCart: (lines) => call('PUT', '/cart', { lines }),
  mergeCart: (lines) => call('POST', '/cart/merge', { lines }),
});
