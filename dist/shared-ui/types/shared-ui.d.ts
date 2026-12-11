import { BehaviorSubject } from "rxjs";
import * as i0 from "@angular/core";
export interface CartItem {
  slug: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
  category?: string;
}
export declare class CartService {
  private items;
  count$: BehaviorSubject<number>;
  private loadCart;
  private saveCart;
  private computeCount;
  getItems(): CartItem[];
  addItem(slug: string, name: string, price: number, image?: string, category?: string): void;
  removeItem(slug: string): void;
  updateQty(slug: string, qty: number): void;
  clearCart(): void;
  getTotal(): number;
  getCount(): number;
  static ɵfac: i0.ɵɵFactoryDeclaration<CartService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'customer';
}
export declare class AuthService {
  private user;
  constructor();
  private loadUser;
  getUser(): User | null;
  isLoggedIn(): boolean;
  isAdmin(): boolean;
  login(email: string, _password?: string): boolean;
  register(email: string, name: string, _password?: string): boolean;
  logout(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<AuthService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface Product {
  slug: string;
  name: string;
  descriptor: string;
  category: string;
  price: number;
  original: number;
  badge?: string;
  position?: string;
  inStock: boolean;
  rating: number;
  reviews: number;
  description?: string;
}
export declare const PRODUCTS: Product[];
export declare const CATEGORIES: {
  id: string;
  label: string;
}[];
export declare function money(v: number): string;
export declare function categoryLabel(cat: string): string;
export declare function productImage(product: {
  category?: string;
  image?: string;
  slug?: string;
} | null | undefined): string;
export declare function galleryImages(product: {
  category?: string;
  image?: string;
  slug?: string;
} | null | undefined): string[];
export declare class ProductService {
  getAll(): Product[];
  getByCategory(cat: string): Product[];
  getBySlug(slug: string): Product | undefined;
  search(q: string): Product[];
  getBestSellers(): Product[];
  static ɵfac: i0.ɵɵFactoryDeclaration<ProductService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface WishlistItem {
  slug: string;
  name: string;
}
export declare class WishlistService {
  private items;
  private load;
  private save;
  getItems(): WishlistItem[];
  isInWishlist(slug: string): boolean;
  toggle(slug: string, name: string): void;
  toggleWishlist(slug: string, name: string): void;
  remove(slug: string): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<WishlistService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface JournalArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: number;
  featured?: boolean;
  image?: string;
  content?: string;
  status?: 'Published' | 'Draft';
  views?: number;
}
export declare const ARTICLES: JournalArticle[];
export declare class JournalService {
  getAll(): JournalArticle[];
  getBySlug(slug: string): JournalArticle | undefined;
  getFeatured(): JournalArticle;
  getPublished(): JournalArticle[];
  getByCategory(cat: string): JournalArticle[];
  static ɵfac: i0.ɵɵFactoryDeclaration<JournalService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface QuoteRequest {
  id: string;
  customer: string;
  email: string;
  phone: string;
  company?: string;
  product: string;
  sku: string;
  qty: number | string;
  date: string;
  status: 'Pending' | 'Under Review' | 'Quoted' | 'Closed';
  estimatedValue?: string;
  notes?: string;
  client?: string;
  contactPerson?: string;
  products?: string;
  quantity?: string;
  discreetReq?: string;
  productSlug?: string;
  productImage?: string;
  createdAt: number;
}
export declare const STORAGE_KEY_QUOTES = "xyraa_quote_requests";
export declare const DEFAULT_QUOTE_REQUESTS: QuoteRequest[];
export declare class QuoteService {
  private quotes;
  private loadQuotes;
  getQuotes(): QuoteRequest[];
  saveQuote(data: {
    customer: string;
    company?: string;
    phone: string;
    email: string;
    product: string;
    sku?: string;
    qty: string | number;
    notes?: string;
    productSlug?: string;
    productImage?: string;
  }): QuoteRequest;
  static ɵfac: i0.ɵɵFactoryDeclaration<QuoteService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface OrderItem {
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}
export interface OrderRecord {
  id: string;
  date: string;
  createdAt: string;
  customer: string;
  customerEmail: string;
  customerPhone: string;
  location: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  product: string;
  items: OrderItem[];
  total: number;
  status: 'Confirmed' | 'Processing' | 'Packed' | 'Shipped' | 'In Transit' | 'Delivered' | 'Cancelled';
  discreet: string;
  payment: string;
  trackingNumber?: string;
  notes?: string;
}
export declare const INITIAL_ORDERS: OrderRecord[];
export declare class OrdersService {
  orders: import("@angular/core").WritableSignal<OrderRecord[]>;
  private loadOrders;
  private save;
  getAll(): OrderRecord[];
  getById(id: string): OrderRecord | undefined;
  updateStatus(id: string, status: OrderRecord['status']): void;
  updateTracking(id: string, trackingNumber: string): void;
  createOrder(input: Omit<OrderRecord, 'id' | 'date' | 'createdAt'>): OrderRecord;
  static ɵfac: i0.ɵɵFactoryDeclaration<OrdersService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
//# sourceMappingURL=shared-ui.d.ts.map