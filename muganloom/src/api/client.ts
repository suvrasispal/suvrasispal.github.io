// Everything the screens need from a backend. http.ts talks to the server in /server.
// demo.ts keeps data in this browser, for previews. To use another backend, write a third file.
import type { CartLine, FieldErrors, LoginInput, Product, ProductList, ProductQuery, RegisterInput, User } from '../../shared/types.ts';

export interface ShopApi {
  products(query: ProductQuery): Promise<ProductList>;
  productsByIds(ids: string[]): Promise<Product[]>;
  product(slug: string): Promise<Product>;

  me(): Promise<User | null>;
  register(input: RegisterInput): Promise<User>;
  login(input: LoginInput): Promise<User>;
  logout(): Promise<void>;

  wishlist(): Promise<string[]>;
  save(productId: string): Promise<string[]>;
  unsave(productId: string): Promise<string[]>;

  cart(): Promise<CartLine[]>;
  putCart(lines: CartLine[]): Promise<CartLine[]>;
  mergeCart(guestLines: CartLine[]): Promise<CartLine[]>;
}

export class ApiError extends Error {
  status: number;
  fields: FieldErrors;
  constructor(status: number, message: string, fields: FieldErrors = {}) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

export const messageOf = (error: unknown) =>
  error instanceof ApiError ? error.message : 'Something went wrong. Check your connection and try again.';

