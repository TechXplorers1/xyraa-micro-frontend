import {
  Component, signal, OnInit, OnDestroy, HostListener,
  inject, ElementRef, ViewChild
} from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../core/cart.service';
import { AuthService, ProductService, Product, money, productImage } from 'shared-ui';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit, OnDestroy {
  cartService = inject(CartService);
  authService = inject(AuthService);
  productService = inject(ProductService);
  router = inject(Router);

  @ViewChild('searchWrap') searchWrapRef!: ElementRef;

  // Header state
  isAtTop = signal(true);
  navVisible = signal(true);
  mobileMenuOpen = signal(false);
  userMenuOpen = signal(false);
  showBackToTop = signal(false);

  // Search state
  searchQuery = signal('');
  searchOpen = signal(false);
  searchResults = signal<Product[]>([]);

  // Cart count derived from service
  cartCount = signal(0);
  money = money;
  productImage = productImage;

  private prevScrollY = 0;
  private cartSub: any;

  ngOnInit() {
    this.cartSub = this.cartService.count$.subscribe(c => this.cartCount.set(c));
    this.handleScrollUpdate();
  }

  ngOnDestroy() {
    this.cartSub?.unsubscribe();
  }

  @HostListener('window:scroll')
  onScroll() {
    this.handleScrollUpdate();
  }

  private handleScrollUpdate() {
    const currentY = window.scrollY;
    const atTop = currentY <= 10;
    this.isAtTop.set(atTop);
    this.showBackToTop.set(currentY > 150);

    if (atTop) {
      this.navVisible.set(true);
    } else {
      const delta = currentY - this.prevScrollY;
      if (delta > 6) this.navVisible.set(false);
      else if (delta < -6) this.navVisible.set(true);
    }
    this.prevScrollY = currentY;
  }

  @HostListener('document:mousedown', ['$event'])
  onDocumentClick(e: MouseEvent) {
    // Close search if clicking outside
    if (this.searchWrapRef && !this.searchWrapRef.nativeElement.contains(e.target)) {
      this.searchOpen.set(false);
    }
    // Close user menu on outside click
    const target = e.target as Element;
    if (!target.closest('.header-account-wrap')) {
      this.userMenuOpen.set(false);
    }
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMenus() {
    this.mobileMenuOpen.set(false);
    this.userMenuOpen.set(false);
  }

  logout() {
    this.authService.logout();
    this.closeMenus();
    this.router.navigate(['/login']);
  }

  // Search handlers
  onSearchInput(e: Event) {
    const val = (e.target as HTMLInputElement).value;
    this.searchQuery.set(val);
    this.searchOpen.set(true);
    if (val.trim()) {
      this.searchResults.set(this.productService.search(val.trim()));
    } else {
      this.searchResults.set([]);
    }
  }

  onSearchFocus() {
    if (this.searchQuery().trim()) this.searchOpen.set(true);
  }

  onSearchKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') this.handleSearch(e);
    if (e.key === 'Escape') this.searchOpen.set(false);
  }

  handleSearch(e: Event) {
    e?.preventDefault?.();
    const q = this.searchQuery().trim();
    this.searchOpen.set(false);
    if (q) {
      this.router.navigate(['/shop'], { queryParams: { q } });
    } else {
      this.router.navigate(['/shop']);
    }
  }

  clearSearch() {
    this.searchQuery.set('');
    this.searchOpen.set(false);
    this.searchResults.set([]);
  }

  handleWholesaleClick(e: MouseEvent) {
    if (window.location.pathname === '/' || window.location.pathname === '') {
      const el = document.getElementById('wholesale');
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
    this.closeMenus();
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
