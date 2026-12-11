import { BehaviorSubject } from "rxjs";
import * as i0 from "@angular/core";
export interface CartItem {
  slug: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
}
export declare class CartService {
  private items;
  count$: BehaviorSubject<number>;
  private loadCart;
  private saveCart;
  private computeCount;
  getItems(): CartItem[];
  addItem(slug: string, name: string, price: number, image?: string): void;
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
  private loadUser;
  getUser(): User | null;
  isLoggedIn(): boolean;
  isAdmin(): boolean;
  login(email: string, _password: string): boolean;
  register(email: string, name: string, _password: string): boolean;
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
//# sourceMappingURL=shared-ui.d.ts.map