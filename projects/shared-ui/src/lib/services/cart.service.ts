import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface CartItem {
  slug: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
  category?: string;
}

const STORAGE_KEY = 'xyraa_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>(this.loadCart());
  count$ = new BehaviorSubject<number>(this.computeCount());

  private loadCart(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }

  private saveCart(items: CartItem[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    this.count$.next(items.reduce((s, i) => s + i.qty, 0));
  }

  private computeCount() {
    return this.loadCart().reduce((s, i) => s + i.qty, 0);
  }

  getItems() { return this.items(); }

  addItem(slug: string, name: string, price: number, image?: string, category?: string) {
    const current = this.items();
    const idx = current.findIndex((i) => i.slug === slug);
    let updated: CartItem[];
    if (idx > -1) {
      updated = current.map((i, j) => j === idx ? { ...i, qty: i.qty + 1 } : i);
    } else {
      updated = [...current, { slug, name, price, qty: 1, image, category }];
    }
    this.items.set(updated);
    this.saveCart(updated);
  }

  removeItem(slug: string) {
    const updated = this.items().filter((i) => i.slug !== slug);
    this.items.set(updated);
    this.saveCart(updated);
  }

  updateQty(slug: string, qty: number) {
    if (qty <= 0) { this.removeItem(slug); return; }
    const updated = this.items().map((i) => i.slug === slug ? { ...i, qty } : i);
    this.items.set(updated);
    this.saveCart(updated);
  }

  clearCart() {
    this.items.set([]);
    this.saveCart([]);
  }

  getTotal() {
    return this.items().reduce((s, i) => s + i.price * i.qty, 0);
  }

  getCount() { return this.items().reduce((s, i) => s + i.qty, 0); }
}
