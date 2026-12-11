import { Component, signal, OnInit, inject } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, WishlistService, QuoteService, QuoteRequest, money, productImage } from 'shared-ui';

export interface CustomerOrder {
  id: string;
  date: string;
  createdAt?: string;
  status: string;
  total: number;
  product?: string;
  items?: Array<{ name: string; quantity?: number; qty?: number; price?: number; image?: string; slug?: string }>;
  payment?: string;
  discreet?: string;
  trackingNumber?: string;
  location?: string;
  shippingAddress?: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
}

const DEFAULT_ORDERS: CustomerOrder[] = [
  {
    id: 'XY-2026-100001',
    date: '01 Oct 2026',
    status: 'Shipped',
    total: 18500,
    product: '2x Classic Silicone Glide (100ml)',
    items: [{ name: 'Classic Silicone Glide (100ml)', qty: 2, price: 9250, image: 'assets/xyraa-lubricants.jpg' }],
    payment: 'Paid (Card)',
    discreet: '100% Plain Cardboard',
    trackingNumber: 'XY-EXP-88912-NG',
    location: 'Lekki Phase 1, Lagos',
    shippingAddress: { street: '14 Admiralty Way, Lekki Phase 1', city: 'Lagos', state: 'Lagos State', country: 'Nigeria', postalCode: '101233' },
  },
  {
    id: 'XY-2026-100002',
    date: '30 Sept 2026',
    status: 'Confirmed',
    total: 24000,
    product: '1x Ultra-Thin Latex Condoms (12pk)',
    items: [{ name: 'Ultra-Thin Latex Condoms (12pk)', qty: 1, price: 24000, image: 'assets/xyraa-protection.jpg' }],
    payment: 'Paid (Transfer)',
    discreet: '100% Plain Cardboard',
    trackingNumber: 'XY-EXP-77210-NG',
    location: 'Maitama CBD, Abuja',
    shippingAddress: { street: '28 Aguiyi Ironsi Street', city: 'Abuja', state: 'FCT', country: 'Nigeria', postalCode: '900271' },
  },
  {
    id: 'XY-2026-100003',
    date: '29 Sept 2026',
    status: 'Processing',
    total: 12500,
    product: '1x Strawberry Flavoured Silk Glide',
    items: [{ name: 'Strawberry Flavoured Silk Glide', qty: 1, price: 12500, image: 'assets/xyraa-lubricants.jpg' }],
    payment: 'Paid (Card)',
    discreet: '100% Plain Cardboard',
    location: 'Victoria Island, Lagos',
    shippingAddress: { street: '7 Akin Adesola Street', city: 'Lagos', state: 'Lagos State', country: 'Nigeria', postalCode: '101241' },
  },
  {
    id: 'XY-2026-100004',
    date: '28 Sept 2026',
    status: 'Packed',
    total: 31000,
    product: 'Intimate Wellness Gift Set',
    items: [{ name: 'Intimate Wellness Gift Set', qty: 1, price: 31000, image: 'assets/xyraa-wellness.jpg' }],
    payment: 'Paid (Transfer)',
    discreet: '100% Plain Cardboard',
    location: 'GRA Phase 2, Port Harcourt',
  },
  {
    id: 'XY-2026-100005',
    date: '27 Sept 2026',
    status: 'Delivered',
    total: 15500,
    product: 'Organic Water-Based Glide',
    items: [{ name: 'Organic Water-Based Glide', qty: 1, price: 15500, image: 'assets/xyraa-lubricants.jpg' }],
    payment: 'Paid (Card)',
    discreet: '100% Plain Cardboard',
    location: 'Nassarawa GRA, Kano',
  },
];

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './account.component.html',
})
export class AccountComponent implements OnInit {
  auth = inject(AuthService);
  wishlist = inject(WishlistService);
  quoteService = inject(QuoteService);
  route = inject(ActivatedRoute);

  money = money;
  productImage = productImage;

  activeTab = signal('orders');
  orders = signal<CustomerOrder[]>([]);
  quotes = signal<QuoteRequest[]>([]);
  selectedOrder = signal<CustomerOrder | null>(null);
  profileSavedNotice = signal(false);

  profile = {
    name: 'Jane Doe',
    email: 'customer@xyraa.com',
    phone: '+234 801 234 5678',
    company: 'Privé Member Club',
    street: '14 Admiralty Way, Lekki Phase 1',
    city: 'Lagos',
    state: 'Lagos State',
  };

  navItems = [
    { id: 'orders', label: 'My Orders' },
    { id: 'wishlist', label: 'Wishlist' },
    { id: 'quotes', label: 'Quote Requests' },
    { id: 'profile', label: 'Profile' },
    { id: 'settings', label: 'Settings' },
  ];

  notificationPrefs = [
    'Order updates & tracking SMS/Email',
    'Discreet shipping dispatched alerts',
    'New product launches & exclusive formulas',
    'Promotions & wholesale private offers',
    'Journal articles & intimate wellness tips',
  ];

  ngOnInit() {
    this.route.queryParams.subscribe((p) => {
      if (p['tab']) this.activeTab.set(p['tab']);
    });

    const user = this.auth.getUser();
    if (user) {
      this.profile.name = user.name || this.profile.name;
      this.profile.email = user.email || this.profile.email;
    }

    this.loadOrders();
    this.quotes.set(this.quoteService.getQuotes());
  }

  loadOrders() {
    try {
      const stored = localStorage.getItem('xyraa_customer_orders_v1');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.orders.set(parsed);
          return;
        }
      }
    } catch {}
    this.orders.set(DEFAULT_ORDERS);
  }

  openOrderModal(o: CustomerOrder) {
    this.selectedOrder.set(o);
  }

  closeOrderModal() {
    this.selectedOrder.set(null);
  }

  saveProfile() {
    this.profileSavedNotice.set(true);
    setTimeout(() => this.profileSavedNotice.set(false), 2500);
  }
}
