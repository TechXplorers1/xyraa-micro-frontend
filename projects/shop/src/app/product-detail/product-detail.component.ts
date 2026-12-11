import { Component, OnInit, signal, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService, Product, money, PRODUCTS, productImage, galleryImages, categoryLabel } from 'shared-ui';
import { CartService } from 'shared-ui';
import { WishlistService } from 'shared-ui';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent implements OnInit {
  productService = inject(ProductService);
  cartService = inject(CartService);
  wishlistService = inject(WishlistService);
  route = inject(ActivatedRoute);

  money = money;
  categoryLabel = categoryLabel;
  productImage = productImage;
  encodeURIComponent = encodeURIComponent;

  product = signal<Product | null>(null);
  selectedImage = signal<string>('');
  gallery = signal<string[]>([]);
  activeTab = signal<'details' | 'description' | 'features' | 'benefits'>('details');

  qty = signal(1);
  notice = signal('');
  relatedProducts = signal<Product[]>([]);
  private noticeTimer: any;

  features = [
    'NAFDAC-conscious formulation',
    'Body-safe medical-grade ingredients',
    'Dermatologically tested & balanced',
    'Discreet unmarked plain packaging',
    'Manufactured to international ISO standards',
  ];

  trustBadges = [
    { icon: 'truck', label: 'Discreet Delivery' },
    { icon: 'shield', label: 'Secure Payment' },
    { icon: 'star', label: 'Premium Quality' },
  ];

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') || '';
      const p = this.productService.getBySlug(slug) || null;
      this.product.set(p);
      if (p) {
        const imgs = galleryImages(p);
        this.gallery.set(imgs);
        this.selectedImage.set(imgs[0]);
        this.relatedProducts.set(
          PRODUCTS.filter(rp => rp.category === p.category && rp.slug !== p.slug).slice(0, 4)
        );
      }
    });
  }

  setImage(img: string) {
    this.selectedImage.set(img);
  }

  setTab(tab: 'details' | 'description' | 'features' | 'benefits') {
    this.activeTab.set(tab);
  }

  increaseQty() {
    this.qty.update(v => v + 1);
  }

  decreaseQty() {
    this.qty.update(v => Math.max(1, v - 1));
  }

  addToCart() {
    const p = this.product();
    if (!p) return;
    for (let i = 0; i < this.qty(); i++) {
      this.cartService.addItem(p.slug, p.name, p.price, this.productImage(p), p.category);
    }
    this.notice.set(`${this.qty()} × ${p.name} added to cart`);
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => this.notice.set(''), 2200);
  }

  isWished() {
    return this.wishlistService.isInWishlist(this.product()?.slug || '');
  }

  toggleWish() {
    const p = this.product();
    if (p) this.wishlistService.toggle(p.slug, p.name);
  }
}
