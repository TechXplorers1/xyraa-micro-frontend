import { Injectable, signal } from '@angular/core';

export interface WishlistItem { slug: string; name: string; }

@Injectable({ providedIn: 'root' })
export class WishlistService {
  private items = signal<WishlistItem[]>(this.load());

  private load(): WishlistItem[] {
    try { return JSON.parse(localStorage.getItem('xyraa_wishlist') || '[]'); } catch { return []; }
  }
  private save() { localStorage.setItem('xyraa_wishlist', JSON.stringify(this.items())); }

  getItems() { return this.items(); }
  isInWishlist(slug: string) { return this.items().some((i) => i.slug === slug); }
  toggle(slug: string, name: string) {
    if (this.isInWishlist(slug)) {
      this.items.update((arr) => arr.filter((i) => i.slug !== slug));
    } else {
      this.items.update((arr) => [...arr, { slug, name }]);
    }
    this.save();
  }
  toggleWishlist(slug: string, name: string) {
    this.toggle(slug, name);
  }
  remove(slug: string) {
    this.items.update((arr) => arr.filter((i) => i.slug !== slug));
    this.save();
  }
}
