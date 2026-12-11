import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product, money, CATEGORIES, productImage } from 'shared-ui';
import { CartService } from 'shared-ui';
import { WishlistService } from 'shared-ui';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent implements OnInit {
  productService = inject(ProductService);
  cartService = inject(CartService);
  wishlistService = inject(WishlistService);
  route = inject(ActivatedRoute);
  router = inject(Router);

  money = money;
  productImage = productImage;
  categories = CATEGORIES;
  selectedCategory = signal('all');
  searchQuery = signal('');
  sortByValue = 'featured';
  products = signal<Product[]>([]);
  notice = signal('');
  private noticeTimer: any;

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.selectedCategory.set(params['category'] || 'all');
      this.searchQuery.set(params['q'] || '');
      this.sortByValue = params['sort'] || 'featured';
      this.applyFilters();
    });
  }

  categoryLabel(id: string): string {
    return CATEGORIES.find(c => c.id === id)?.label || id;
  }

  applyFilters() {
    let list = this.productService.getByCategory(this.selectedCategory());
    const q = this.searchQuery().toLowerCase().trim();
    if (q) list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.descriptor.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
    if (this.sortByValue === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (this.sortByValue === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (this.sortByValue === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    else if (this.sortByValue === 'bestselling') list = [...list].sort((a, b) => b.reviews - a.reviews);
    else if (this.sortByValue === 'newest') list = [...list].reverse();
    this.products.set(list);
  }

  setCategory(id: string) {
    this.selectedCategory.set(id);
    this.router.navigate(['/shop'], {
      queryParams: { category: id === 'all' ? null : id },
      queryParamsHandling: 'merge'
    });
    this.applyFilters();
  }

  onSortChange() {
    this.applyFilters();
  }

  onSearch(e: Event) {
    this.searchQuery.set((e.target as HTMLInputElement).value);
    this.applyFilters();
  }

  resetFilters() {
    this.selectedCategory.set('all');
    this.searchQuery.set('');
    this.sortByValue = 'featured';
    this.router.navigate(['/shop']);
    this.applyFilters();
  }

  isWished(slug: string) { return this.wishlistService.isInWishlist(slug); }
  toggleWish(p: Product) { this.wishlistService.toggle(p.slug, p.name); }

  addToCart(p: Product) {
    this.cartService.addItem(p.slug, p.name, p.price, this.productImage(p), p.category);
    this.notice.set(`${p.name} added to your bag`);
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => this.notice.set(''), 2200);
  }
}
