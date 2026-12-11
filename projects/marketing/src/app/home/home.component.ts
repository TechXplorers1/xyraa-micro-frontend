import { Component, OnInit, OnDestroy, signal, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product, money, productImage } from 'shared-ui';
import { CartService } from 'shared-ui';
import { WishlistService } from 'shared-ui';
import { JournalService, JournalArticle } from 'shared-ui';

const CUSTOMER_STORIES = [
  {
    id: 1,
    headline: 'Confidence you can feel.',
    quote: 'XYRAA makes intimate wellness feel simple, comfortable and completely discreet.',
    name: 'Amara O.',
    location: 'Lagos',
  },
  {
    id: 2,
    headline: 'A new standard for intimate care.',
    quote:
      'The quality and texture are truly exceptional. Gentle on sensitive skin with a natural feel that brings effortless comfort.',
    name: 'Chukwudi E.',
    location: 'Abuja',
  },
  {
    id: 3,
    headline: 'Completely private and reliable.',
    quote:
      'Ordering was effortless and the packaging arrived 100% discreet and tamper-free. The respect for customer privacy is remarkable.',
    name: 'Zainab B.',
    location: 'Port Harcourt',
  },
  {
    id: 4,
    headline: 'Zero irritation, pure comfort.',
    quote:
      'Finding body-safe, NAFDAC-conscious formulas that feel this elevated was a game changer. It feels premium, smooth and natural.',
    name: 'Folake A.',
    location: 'Ibadan',
  },
  {
    id: 5,
    headline: 'Dignified wellness done right.',
    quote:
      'From unboxing to everyday use, XYRAA delivers an elevated experience that redefines personal wellness with elegance and dignity.',
    name: 'Emeka D.',
    location: 'Enugu',
  },
];

const CATEGORIES = [
  { id: 'lubricant', name: 'Personal Lubricants', image: 'assets/cat-lubricants.jpg' },
  { id: 'protection', name: 'Condoms', image: 'assets/cat-condoms.jpg' },
  { id: 'mouthwash', name: 'Mouthwash', image: 'assets/cat-mouthwash.jpg' },
  { id: 'desire', name: 'Desire Collection', image: 'assets/cat-desire.jpg' },
  { id: 'women', name: "Women's Intimate Care", image: 'assets/cat-women.jpg' },
  { id: 'men', name: "Men's Intimate Care", image: 'assets/cat-men.jpg' },
];

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit, OnDestroy {
  productService = inject(ProductService);
  cartService = inject(CartService);
  wishlistService = inject(WishlistService);
  journalService = inject(JournalService);

  categories = CATEGORIES;
  testimonials = CUSTOMER_STORIES;

  // Product groups for each storefront section
  bestSellers = signal<Product[]>([]);
  flashSaleProducts = signal<Product[]>([]);
  newArrivals = signal<Product[]>([]);
  lubricantProducts = signal<Product[]>([]);
  protectionProducts = signal<Product[]>([]);

  // Editorial Journal stories
  featuredArticle = signal<JournalArticle | null>(null);
  topicArticles = signal<JournalArticle[]>([]);

  // Carousel & UI states
  currentTestimonialIdx = signal(0);
  isFading = signal(false);
  isPaused = signal(false);
  cardsVisible = signal(4);
  bestSellerOffset = signal(0);
  notice = signal('');
  newsletterEmail = '';

  private testimonialTimer: any;
  private noticeTimer: any;

  money = money;
  productImage = productImage;

  get testimonial() {
    return this.testimonials[this.currentTestimonialIdx()];
  }

  get maxOffset() {
    return Math.max(0, this.bestSellers().length - this.cardsVisible());
  }

  ngOnInit() {
    const all = this.productService.getAll();
    this.bestSellers.set(this.productService.getBestSellers());
    this.flashSaleProducts.set(all.slice(0, 4));
    this.newArrivals.set(
      all.filter((p) => p.badge === 'New' || p.category === 'protection').slice(0, 4)
    );
    this.lubricantProducts.set(this.productService.getByCategory('lubricant').slice(0, 4));
    this.protectionProducts.set(this.productService.getByCategory('protection').slice(0, 4));

    this.featuredArticle.set(this.journalService.getFeatured());
    this.topicArticles.set(
      this.journalService.getPublished().filter((a) => a.slug !== this.featuredArticle()?.slug).slice(0, 4)
    );

    this.updateCardsVisible();
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', this.onResize);
    }
    this.startTestimonialTimer();
  }

  ngOnDestroy() {
    clearInterval(this.testimonialTimer);
    clearTimeout(this.noticeTimer);
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.onResize);
    }
  }

  private onResize = () => {
    this.updateCardsVisible();
  };

  updateCardsVisible() {
    if (typeof window === 'undefined') return;
    if (window.innerWidth <= 640) this.cardsVisible.set(1);
    else if (window.innerWidth <= 900) this.cardsVisible.set(2);
    else this.cardsVisible.set(4);
  }

  startTestimonialTimer() {
    this.testimonialTimer = setInterval(() => {
      if (!this.isPaused()) {
        this.nextTestimonial();
      }
    }, 4500);
  }

  prevTestimonial() {
    const idx = (this.currentTestimonialIdx() - 1 + this.testimonials.length) % this.testimonials.length;
    this.transitionTo(idx);
  }

  nextTestimonial() {
    const idx = (this.currentTestimonialIdx() + 1) % this.testimonials.length;
    this.transitionTo(idx);
  }

  transitionTo(idx: number) {
    if (this.isFading()) return;
    this.isFading.set(true);
    setTimeout(() => {
      this.currentTestimonialIdx.set(idx);
      this.isFading.set(false);
    }, 240);
  }

  prevBestSeller() {
    this.bestSellerOffset.update((v) => Math.max(0, v - 1));
  }

  nextBestSeller() {
    this.bestSellerOffset.update((v) => Math.min(this.maxOffset, v + 1));
  }

  addToCart(p: Product) {
    this.cartService.addItem(p.slug, p.name, p.price, this.productImage(p), p.category);
    this.notice.set(`${p.name} added to your bag`);
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => this.notice.set(''), 2500);
  }

  isWished(slug: string) {
    return this.wishlistService.isInWishlist(slug);
  }

  toggleWish(p: Product) {
    this.wishlistService.toggle(p.slug, p.name);
  }

  scrollTo(id: string) {
    if (typeof document !== 'undefined') {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  handleNewsletter(e: Event) {
    e.preventDefault();
    if (this.newsletterEmail) {
      this.notice.set('Thank you for joining XYRAA');
      this.newsletterEmail = '';
      clearTimeout(this.noticeTimer);
      this.noticeTimer = setTimeout(() => this.notice.set(''), 3000);
    }
  }
}
