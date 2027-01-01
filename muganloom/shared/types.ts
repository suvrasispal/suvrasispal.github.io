export type CategorySlug = 'mekhela-chador' | 'sarees' | 'stoles' | 'fabrics';
/** What it is woven from. Cotton is here too, so that one filter covers every cloth. */
export type Silk = 'muga' | 'pat' | 'eri' | 'tasar' | 'cotton';
export type Style = 'ready-to-wear';
export type Occasion = 'bihu' | 'bridal' | 'juron' | 'naamghor' | 'raas' | 'puja' | 'honour' | 'everyday';
export type Garment = 'mekhela-chador' | 'saree' | 'stole' | 'dupatta' | 'gamosa' | 'fabric';
export type Sort = 'featured' | 'price-asc' | 'price-desc';

export interface Category {
  slug: CategorySlug;
  name: string;
  assamese?: string;
  intro: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  garment: Garment;
  silk: Silk;
  styles: Style[];
  occasions: Occasion[];
  /** Whole rupees. */
  price: number;
  unit: 'piece' | 'metre';
  /** How many pieces (or metres) can be sold. */
  stock: number;
  colour: string;
  motif: string;
  size: string;
  description: string;
}

export interface ProductQuery {
  category?: CategorySlug;
  garment: Garment[];
  silk: Silk[];
  style: Style[];
  occasion: Occasion[];
  min?: number;
  max?: number;
  sort: Sort;
}

export interface Facets {
  garment: Record<Garment, number>;
  silk: Record<Silk, number>;
  style: Record<Style, number>;
  occasion: Record<Occasion, number>;
}

export interface ProductList {
  items: Product[];
  total: number;
  facets: Facets;
}

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export type FieldErrors = Partial<Record<'name' | 'email' | 'password', string>>;
