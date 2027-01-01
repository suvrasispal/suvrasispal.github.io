import type { ShopApi } from './client.ts';
import { createHttpApi } from './http.ts';

export const isPreview = import.meta.env.MODE === 'preview';
// Loaded on demand, so that real builds carry no sample data and no demo accounts.
export const api: ShopApi = isPreview ? (await import('./demo.ts')).createDemoApi() : createHttpApi();
export { ApiError, messageOf } from './client.ts';
