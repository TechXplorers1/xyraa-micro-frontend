var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b ||= {})
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));

// projects/admin-analytics/src/app/analytics/analytics.component.ts
import { Component, computed, signal as signal2, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";

// dist/shared-ui/fesm2022/shared-ui.mjs
import * as i0 from "@angular/core";
import { Injectable, signal } from "@angular/core";
import { BehaviorSubject } from "rxjs";
var STORAGE_KEY = "xyraa_cart";
var CartService = class CartService2 {
  constructor() {
    this.items = signal(this.loadCart(), ...ngDevMode ? [{ debugName: "items" }] : (
      /* istanbul ignore next */
      []
    ));
    this.count$ = new BehaviorSubject(this.computeCount());
  }
  loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }
  saveCart(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    this.count$.next(items.reduce((s, i) => s + i.qty, 0));
  }
  computeCount() {
    return this.loadCart().reduce((s, i) => s + i.qty, 0);
  }
  getItems() {
    return this.items();
  }
  addItem(slug, name, price, image, category) {
    const current = this.items();
    const idx = current.findIndex((i) => i.slug === slug);
    let updated;
    if (idx > -1) updated = current.map((i, j) => j === idx ? __spreadProps(__spreadValues({}, i), {
      qty: i.qty + 1
    }) : i);
    else updated = [...current, {
      slug,
      name,
      price,
      qty: 1,
      image,
      category
    }];
    this.items.set(updated);
    this.saveCart(updated);
  }
  removeItem(slug) {
    const updated = this.items().filter((i) => i.slug !== slug);
    this.items.set(updated);
    this.saveCart(updated);
  }
  updateQty(slug, qty) {
    if (qty <= 0) {
      this.removeItem(slug);
      return;
    }
    const updated = this.items().map((i) => i.slug === slug ? __spreadProps(__spreadValues({}, i), {
      qty
    }) : i);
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
  getCount() {
    return this.items().reduce((s, i) => s + i.qty, 0);
  }
  static {
    this.\u0275fac = function CartService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || CartService2)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
      token: CartService2,
      factory: CartService2.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(CartService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var DEMO_CUSTOMER = {
  id: "cust-001",
  email: "customer@xyraa.ng",
  name: "Amara O.",
  role: "customer"
};
var DEMO_ADMIN = {
  id: "admin-001",
  email: "admin@xyraa.ng",
  name: "Admin User",
  role: "admin"
};
var AuthService = class AuthService2 {
  constructor() {
    this.user = signal(this.loadUser(), ...ngDevMode ? [{ debugName: "user" }] : (
      /* istanbul ignore next */
      []
    ));
    if (typeof window !== "undefined") {
      const syncUser = () => {
        const u = this.loadUser();
        this.user.set(u);
      };
      window.addEventListener("storage", syncUser);
      window.addEventListener("xyraa-auth-updated", syncUser);
    }
  }
  loadUser() {
    try {
      const raw = localStorage.getItem("xyraa_authenticated_user") || sessionStorage.getItem("xyraa_authenticated_user") || localStorage.getItem("xyraa_user");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }
  getUser() {
    return this.user();
  }
  isLoggedIn() {
    return this.user() !== null;
  }
  isAdmin() {
    return this.user()?.role === "admin";
  }
  login(email, _password) {
    let u = null;
    const clean = email.trim().toLowerCase();
    if (clean === DEMO_ADMIN.email.toLowerCase() || clean === "admin@xyraa.com") u = DEMO_ADMIN;
    else if (clean === DEMO_CUSTOMER.email.toLowerCase() || clean === "customer@xyraa.com" || clean === "user@nigson.com") u = DEMO_CUSTOMER;
    else u = {
      id: `usr_${Date.now()}`,
      email: clean,
      name: email.split("@")[0],
      role: "customer"
    };
    this.user.set(u);
    try {
      const serialized = JSON.stringify(u);
      localStorage.setItem("xyraa_user", serialized);
      localStorage.setItem("xyraa_authenticated_user", serialized);
      if (typeof window !== "undefined") window.dispatchEvent(new Event("xyraa-auth-updated"));
    } catch (e) {
    }
    return true;
  }
  register(email, name, _password) {
    const u = {
      id: `usr_${Date.now()}`,
      email,
      name,
      role: "customer"
    };
    this.user.set(u);
    try {
      const serialized = JSON.stringify(u);
      localStorage.setItem("xyraa_user", serialized);
      localStorage.setItem("xyraa_authenticated_user", serialized);
      if (typeof window !== "undefined") window.dispatchEvent(new Event("xyraa-auth-updated"));
    } catch (e) {
    }
    return true;
  }
  logout() {
    this.user.set(null);
    try {
      localStorage.removeItem("xyraa_user");
      localStorage.removeItem("xyraa_authenticated_user");
      sessionStorage.removeItem("xyraa_authenticated_user");
      if (typeof window !== "undefined") window.dispatchEvent(new Event("xyraa-auth-updated"));
    } catch (e) {
    }
  }
  static {
    this.\u0275fac = function AuthService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || AuthService2)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
      token: AuthService2,
      factory: AuthService2.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();
var PRODUCTS = [
  {
    slug: "longfire-latex-condoms",
    name: "LongFire Latex Condoms",
    descriptor: "Extended pleasure, ultra-thin latex",
    category: "protection",
    price: 3500,
    original: 4500,
    badge: "Best Seller",
    inStock: true,
    rating: 4.9,
    reviews: 218
  },
  {
    slug: "xyraa-gentle-balancing-feminine-wash",
    name: "Gentle Balancing Feminine Wash",
    descriptor: "pH-balanced botanical formula",
    category: "women",
    price: 4200,
    original: 5e3,
    badge: "Popular",
    inStock: true,
    rating: 4.8,
    reviews: 156
  },
  {
    slug: "sweet-play-latex-condoms",
    name: "Sweet Play Latex Condoms",
    descriptor: "Flavoured ultra-thin latex condoms",
    category: "protection",
    price: 3200,
    original: 4e3,
    inStock: true,
    rating: 4.7,
    reviews: 94
  },
  {
    slug: "xyraa-sensual-massage-body-oil",
    name: "Sensual Massage Body Oil",
    descriptor: "Warm coconut & ylang-ylang blend",
    category: "desire",
    price: 6500,
    original: 8e3,
    badge: "New",
    inStock: true,
    rating: 4.9,
    reviews: 73
  },
  {
    slug: "pure-touch-polyurethane-condoms",
    name: "Pure Touch Polyurethane Condoms",
    descriptor: "Latex-free, ultra-sensitive protection",
    category: "protection",
    price: 4500,
    original: 5500,
    inStock: true,
    rating: 4.8,
    reviews: 62
  },
  {
    slug: "xyraa-personal-lubricant-water-based",
    name: "Personal Lubricant \u2014 Original",
    descriptor: "Water-based, long-lasting comfort",
    category: "lubricant",
    price: 3800,
    original: 4800,
    badge: "Best Seller",
    inStock: true,
    rating: 4.9,
    reviews: 305
  },
  {
    slug: "xyraa-active-cleansing-wash-men",
    name: "Active Cleansing Wash for Men",
    descriptor: "Refreshing botanical intimate care",
    category: "men",
    price: 3500,
    original: 4200,
    inStock: true,
    rating: 4.6,
    reviews: 88
  },
  {
    slug: "xyraa-personal-lubricant-mojito",
    name: "Personal Lubricant \u2014 Mojito",
    descriptor: "Mint & lime flavoured, water-based",
    category: "lubricant",
    price: 4e3,
    original: 5e3,
    badge: "Fan Favourite",
    inStock: true,
    rating: 4.8,
    reviews: 142
  },
  {
    slug: "xyraa-botanical-mouthwash",
    name: "Botanical Mouthwash",
    descriptor: "Fresh breath, herbal infusion",
    category: "mouthwash",
    price: 2800,
    original: 3500,
    inStock: true,
    rating: 4.7,
    reviews: 67
  },
  {
    slug: "xyraa-desire-oil",
    name: "Desire Warming Oil",
    descriptor: "Intimate warming sensation blend",
    category: "desire",
    price: 5500,
    original: 7e3,
    badge: "Premium",
    inStock: true,
    rating: 4.9,
    reviews: 51
  },
  {
    slug: "xyraa-feminine-probiotic-wash",
    name: "Probiotic Feminine Wash",
    descriptor: "Microbiome-friendly daily care",
    category: "women",
    price: 4800,
    original: 6e3,
    inStock: true,
    rating: 4.8,
    reviews: 39
  },
  {
    slug: "xyraa-men-performance-wash",
    name: "Men's Performance Wash",
    descriptor: "Energising cleanse for active men",
    category: "men",
    price: 3800,
    original: 4500,
    inStock: true,
    rating: 4.5,
    reviews: 44
  },
  {
    slug: "xyraa-lubricant-strawberry",
    name: "Personal Lubricant \u2014 Strawberry",
    descriptor: "Sweet strawberry flavour, water-based",
    category: "lubricant",
    price: 4e3,
    original: 5e3,
    inStock: true,
    rating: 4.7,
    reviews: 98
  },
  {
    slug: "xyraa-intimate-wipes",
    name: "Intimate Cleansing Wipes",
    descriptor: "pH-neutral on-the-go freshness",
    category: "women",
    price: 1800,
    original: 2500,
    inStock: true,
    rating: 4.6,
    reviews: 112
  },
  {
    slug: "xyraa-slim-fit-condoms",
    name: "Slim Fit Condoms",
    descriptor: "Precision-fit ultra-sensitive latex",
    category: "protection",
    price: 3500,
    original: 4500,
    inStock: true,
    rating: 4.7,
    reviews: 76
  },
  {
    slug: "xyraa-peppermint-mouthwash",
    name: "Peppermint Mouthwash",
    descriptor: "Cooling peppermint fresh breath formula",
    category: "mouthwash",
    price: 2800,
    original: 3500,
    inStock: true,
    rating: 4.6,
    reviews: 58
  }
];
var ProductService = class ProductService2 {
  getAll() {
    return PRODUCTS;
  }
  getByCategory(cat) {
    return cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);
  }
  getBySlug(slug) {
    return PRODUCTS.find((p) => p.slug === slug);
  }
  search(q) {
    const lower = q.toLowerCase();
    return PRODUCTS.filter((p) => p.name.toLowerCase().includes(lower) || p.descriptor.toLowerCase().includes(lower) || p.category.toLowerCase().includes(lower));
  }
  getBestSellers() {
    return [
      "longfire-latex-condoms",
      "xyraa-gentle-balancing-feminine-wash",
      "sweet-play-latex-condoms",
      "xyraa-sensual-massage-body-oil",
      "pure-touch-polyurethane-condoms",
      "xyraa-personal-lubricant-water-based",
      "xyraa-active-cleansing-wash-men",
      "xyraa-personal-lubricant-mojito"
    ].map((s) => PRODUCTS.find((p) => p.slug === s)).filter(Boolean);
  }
  static {
    this.\u0275fac = function ProductService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || ProductService2)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
      token: ProductService2,
      factory: ProductService2.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(ProductService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var WishlistService = class WishlistService2 {
  constructor() {
    this.items = signal(this.load(), ...ngDevMode ? [{ debugName: "items" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  load() {
    try {
      return JSON.parse(localStorage.getItem("xyraa_wishlist") || "[]");
    } catch (e) {
      return [];
    }
  }
  save() {
    localStorage.setItem("xyraa_wishlist", JSON.stringify(this.items()));
  }
  getItems() {
    return this.items();
  }
  isInWishlist(slug) {
    return this.items().some((i) => i.slug === slug);
  }
  toggle(slug, name) {
    if (this.isInWishlist(slug)) this.items.update((arr) => arr.filter((i) => i.slug !== slug));
    else this.items.update((arr) => [...arr, {
      slug,
      name
    }]);
    this.save();
  }
  toggleWishlist(slug, name) {
    this.toggle(slug, name);
  }
  remove(slug) {
    this.items.update((arr) => arr.filter((i) => i.slug !== slug));
    this.save();
  }
  static {
    this.\u0275fac = function WishlistService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || WishlistService2)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
      token: WishlistService2,
      factory: WishlistService2.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(WishlistService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var ARTICLES = [
  {
    slug: "understanding-intimate-wellness",
    title: "Understanding Intimate Wellness: A Holistic Guide",
    excerpt: "Intimate wellness is more than just physical health \u2014 it encompasses confidence, comfort and connection.",
    category: "Wellness",
    author: "Dr. Amaka Obi",
    date: "2026-09-15",
    readTime: 6,
    featured: true
  },
  {
    slug: "choosing-the-right-lubricant",
    title: "How to Choose the Right Personal Lubricant",
    excerpt: "From water-based to silicone, understanding lubricant types helps you make the best choice for your needs.",
    category: "Education",
    author: "Chioma Adeyemi",
    date: "2026-09-08",
    readTime: 5
  },
  {
    slug: "discreet-delivery-explained",
    title: "How Our Discreet Delivery Works",
    excerpt: "Your privacy matters. Here's exactly how we package and ship your XYRAA orders across Nigeria.",
    category: "Shipping",
    author: "XYRAA Team",
    date: "2026-08-22",
    readTime: 3
  },
  {
    slug: "nafdac-conscious-formulas",
    title: "NAFDAC-Conscious Formulas: What It Means for You",
    excerpt: "All XYRAA products are developed with NAFDAC guidelines in mind \u2014 here's why that matters.",
    category: "Safety",
    author: "Dr. Emeka Nwosu",
    date: "2026-08-10",
    readTime: 4
  },
  {
    slug: "intimate-care-for-men",
    title: "Men's Intimate Care: Breaking the Silence",
    excerpt: "Intimate health for men is just as important as it is for women. Here's how to get started.",
    category: "Men's Health",
    author: "Tobenna Eze",
    date: "2026-07-28",
    readTime: 5
  },
  {
    slug: "ph-balance-and-feminine-care",
    title: "pH Balance and Feminine Care: Everything You Need to Know",
    excerpt: "Maintaining your natural pH balance is essential for intimate wellness. Learn how XYRAA helps.",
    category: "Women's Health",
    author: "Dr. Fatima Bello",
    date: "2026-07-15",
    readTime: 7
  }
];
var JournalService = class JournalService2 {
  getAll() {
    return ARTICLES;
  }
  getBySlug(slug) {
    return ARTICLES.find((a) => a.slug === slug);
  }
  getFeatured() {
    return ARTICLES.find((a) => a.featured) || ARTICLES[0];
  }
  getPublished() {
    return ARTICLES;
  }
  getByCategory(cat) {
    return cat === "all" ? ARTICLES : ARTICLES.filter((a) => a.category === cat);
  }
  static {
    this.\u0275fac = function JournalService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || JournalService2)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
      token: JournalService2,
      factory: JournalService2.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(JournalService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var STORAGE_KEY_QUOTES = "xyraa_quote_requests";
var DEFAULT_QUOTE_REQUESTS = [
  {
    id: "QT-2026-2000",
    customer: "David Okonkwo",
    company: "Apex Retailers Ltd",
    email: "david.okonkwo@mail.com",
    phone: "+234 809 123 4567",
    product: "XYRAA Ultra Thin Latex Condoms",
    sku: "XY-UT-12",
    qty: 50,
    date: "29 Sept 2026",
    status: "Pending",
    estimatedValue: "\u20A62,500,000",
    notes: "Commercial wholesale request for multi-outlet retail pharmacy chain.",
    client: "David Okonkwo",
    contactPerson: "David Okonkwo",
    products: "XYRAA Ultra Thin Latex Condoms (XY-UT-12)",
    quantity: "50 packs",
    discreetReq: "Standard protective retail cartons required.",
    createdAt: Date.now() - 3456e5
  },
  {
    id: "QT-2026-2001",
    customer: "Sarah Adeyemi",
    company: "Wellness Oasis Spa & Lounge",
    email: "sarah.adeyemi@mail.com",
    phone: "+234 803 890 1234",
    product: "XYRAA Silk Touch Water-Based Lubricant",
    sku: "XY-LB-100",
    qty: 100,
    date: "26 Sept 2026",
    status: "Under Review",
    estimatedValue: "\u20A63,800,000",
    notes: "Hospitality amenity & boutique spa gift bundle inquiry.",
    client: "Sarah Adeyemi",
    contactPerson: "Sarah Adeyemi",
    products: "XYRAA Silk Touch Water-Based Lubricant (XY-LB-100)",
    quantity: "100 bottles",
    discreetReq: "Individually wrapped units with brand-embossed gift sleeve.",
    createdAt: Date.now() - 6048e5
  },
  {
    id: "QT-2026-2002",
    customer: "Emeka Nwosu",
    company: "Capital Care Pharmacies",
    email: "emeka.nwosu@mail.com",
    phone: "+234 701 456 7890",
    product: "XYRAA Ribbed & Dotted Stimulating Condoms",
    sku: "XY-RD-12",
    qty: 150,
    date: "23 Sept 2026",
    status: "Quoted",
    estimatedValue: "\u20A65,250,000",
    notes: "Distributor order for airport luxury gadget & wellness stores in Lagos & Abuja.",
    client: "Emeka Nwosu",
    contactPerson: "Emeka Nwosu",
    products: "XYRAA Ribbed & Dotted Stimulating Condoms (XY-RD-12)",
    quantity: "150 units",
    discreetReq: "High-security tamper-evident master cartons.",
    createdAt: Date.now() - 864e6
  },
  {
    id: "QT-2026-2003",
    customer: "Fatima Bello",
    company: "Northern Health Logistics",
    email: "fatima.bello@mail.com",
    phone: "+234 802 123 9988",
    product: "XYRAA Natural Intimate Foam Cleanser",
    sku: "XY-CL-150",
    qty: 200,
    date: "20 Sept 2026",
    status: "Closed",
    estimatedValue: "\u20A61,800,000",
    notes: "Fulfilled and signed off by procurement director.",
    client: "Fatima Bello",
    contactPerson: "Fatima Bello",
    products: "XYRAA Natural Intimate Foam Cleanser (XY-CL-150)",
    quantity: "200 units",
    discreetReq: "Direct delivery to Abuja logistics hub.",
    createdAt: Date.now() - 11232e5
  }
];
var QuoteService = class QuoteService2 {
  constructor() {
    this.quotes = signal(this.loadQuotes(), ...ngDevMode ? [{ debugName: "quotes" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  loadQuotes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_QUOTES);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
    }
    return DEFAULT_QUOTE_REQUESTS;
  }
  getQuotes() {
    return this.quotes();
  }
  saveQuote(data) {
    const list = this.quotes();
    const id = `QT-2026-${2e3 + list.length + 1}`;
    const now = /* @__PURE__ */ new Date();
    const dateFormatted = new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(now);
    const newQuote = {
      id,
      customer: data.customer,
      company: data.company || "",
      email: data.email,
      phone: data.phone,
      product: data.product,
      sku: data.sku || "XY-GEN",
      qty: data.qty,
      date: dateFormatted,
      status: "Pending",
      notes: data.notes || (data.company ? `Company: ${data.company}` : "Standard quote request"),
      client: data.company || data.customer,
      contactPerson: data.customer,
      products: `${data.product}${data.sku ? ` (${data.sku})` : ""}`,
      quantity: typeof data.qty === "number" ? `${data.qty} units` : String(data.qty),
      discreetReq: "Wholesale inquiry submitted via online portal.",
      productSlug: data.productSlug,
      productImage: data.productImage,
      createdAt: Date.now()
    };
    const updated = [newQuote, ...list];
    this.quotes.set(updated);
    try {
      localStorage.setItem(STORAGE_KEY_QUOTES, JSON.stringify(updated));
    } catch (e) {
    }
    return newQuote;
  }
  static {
    this.\u0275fac = function QuoteService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || QuoteService2)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
      token: QuoteService2,
      factory: QuoteService2.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(QuoteService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();
var STORAGE_KEY_ORDERS = "xyraa_customer_orders_v1";
var INITIAL_ORDERS = [
  {
    id: "XY-2026-100001",
    date: "01 Oct 2026",
    createdAt: "2026-10-01T10:14:00Z",
    customer: "Jane Doe",
    customerEmail: "customer@xyraa.com",
    customerPhone: "+234 801 234 5678",
    location: "Lekki Phase 1, Lagos",
    shippingAddress: {
      street: "14 Admiralty Way, Lekki Phase 1",
      city: "Lagos",
      state: "Lagos State",
      country: "Nigeria",
      postalCode: "101233"
    },
    product: "2x Personal Lubricant \u2014 Original (100ml)",
    items: [{
      slug: "xyraa-personal-lubricant-water-based",
      name: "Personal Lubricant \u2014 Original",
      image: "assets/xyraa-lubricants.jpg",
      price: 3800,
      quantity: 2
    }],
    total: 7600,
    status: "Shipped",
    discreet: "100% Plain Cardboard",
    payment: "Paid (Card)",
    trackingNumber: "XY-EXP-88912-NG"
  },
  {
    id: "XY-2026-100002",
    date: "30 Sept 2026",
    createdAt: "2026-09-30T14:32:00Z",
    customer: "Michael Okafor",
    customerEmail: "m.okafor@domain.ng",
    customerPhone: "+234 802 345 6789",
    location: "Maitama CBD, Abuja",
    shippingAddress: {
      street: "28 Aguiyi Ironsi Street",
      city: "Abuja",
      state: "FCT",
      country: "Nigeria",
      postalCode: "900271"
    },
    product: "3x LongFire Latex Condoms (12pk)",
    items: [{
      slug: "longfire-latex-condoms",
      name: "LongFire Latex Condoms",
      image: "assets/xyraa-protection.jpg",
      price: 3500,
      quantity: 3
    }],
    total: 10500,
    status: "Confirmed",
    discreet: "100% Plain Cardboard",
    payment: "Paid (Transfer)",
    trackingNumber: "XY-EXP-77210-NG"
  },
  {
    id: "XY-2026-100003",
    date: "29 Sept 2026",
    createdAt: "2026-09-29T09:45:00Z",
    customer: "Sarah Adeyemi",
    customerEmail: "sarah.a@domain.com",
    customerPhone: "+234 803 890 1234",
    location: "Victoria Island, Lagos",
    shippingAddress: {
      street: "7 Akin Adesola Street",
      city: "Lagos",
      state: "Lagos State",
      country: "Nigeria",
      postalCode: "101241"
    },
    product: "1x Personal Lubricant \u2014 Mojito (100ml)",
    items: [{
      slug: "xyraa-personal-lubricant-mojito",
      name: "Personal Lubricant \u2014 Mojito",
      image: "assets/xyraa-lubricants.jpg",
      price: 4e3,
      quantity: 1
    }],
    total: 4e3,
    status: "Processing",
    discreet: "100% Plain Cardboard",
    payment: "Paid (Card)"
  },
  {
    id: "XY-2026-100004",
    date: "28 Sept 2026",
    createdAt: "2026-09-28T16:20:00Z",
    customer: "David Chukwu",
    customerEmail: "david.c@domain.ng",
    customerPhone: "+234 804 567 8901",
    location: "GRA Phase 2, Port Harcourt",
    shippingAddress: {
      street: "12 Tombia Street, GRA Phase 2",
      city: "Port Harcourt",
      state: "Rivers State",
      country: "Nigeria",
      postalCode: "500272"
    },
    product: "1x Sensual Massage Body Oil",
    items: [{
      slug: "xyraa-sensual-massage-body-oil",
      name: "Sensual Massage Body Oil",
      image: "assets/xyraa-hero.jpg",
      price: 6500,
      quantity: 1
    }],
    total: 6500,
    status: "Packed",
    discreet: "100% Plain Cardboard",
    payment: "Paid (Transfer)"
  },
  {
    id: "XY-2026-100005",
    date: "27 Sept 2026",
    createdAt: "2026-09-27T11:05:00Z",
    customer: "Amaka Eze",
    customerEmail: "amaka.eze@domain.com",
    customerPhone: "+234 805 112 3344",
    location: "Nassarawa GRA, Kano",
    shippingAddress: {
      street: "4 Bompai Road",
      city: "Kano",
      state: "Kano State",
      country: "Nigeria",
      postalCode: "700213"
    },
    product: "2x Gentle Balancing Feminine Wash",
    items: [{
      slug: "xyraa-gentle-balancing-feminine-wash",
      name: "Gentle Balancing Feminine Wash",
      image: "assets/xyraa-wellness.jpg",
      price: 4200,
      quantity: 2
    }],
    total: 8400,
    status: "Delivered",
    discreet: "100% Plain Cardboard",
    payment: "Paid (Card)",
    trackingNumber: "XY-EXP-66190-NG"
  },
  {
    id: "XY-2026-100006",
    date: "26 Sept 2026",
    createdAt: "2026-09-26T15:40:00Z",
    customer: "Chukwudi E.",
    customerEmail: "chukwudi@domain.ng",
    customerPhone: "+234 806 789 0123",
    location: "Wuse 2, Abuja",
    shippingAddress: {
      street: "19 Aminu Kano Crescent",
      city: "Abuja",
      state: "FCT",
      country: "Nigeria",
      postalCode: "900288"
    },
    product: "1x Pure Touch Polyurethane Condoms",
    items: [{
      slug: "pure-touch-polyurethane-condoms",
      name: "Pure Touch Polyurethane Condoms",
      image: "assets/xyraa-protection.jpg",
      price: 4500,
      quantity: 1
    }],
    total: 4500,
    status: "Delivered",
    discreet: "100% Plain Cardboard",
    payment: "Paid (Card)",
    trackingNumber: "XY-EXP-55102-NG"
  }
];
var OrdersService = class OrdersService2 {
  constructor() {
    this.orders = signal(this.loadOrders(), ...ngDevMode ? [{ debugName: "orders" }] : (
      /* istanbul ignore next */
      []
    ));
  }
  loadOrders() {
    if (typeof window === "undefined") return INITIAL_ORDERS;
    try {
      const stored = localStorage.getItem(STORAGE_KEY_ORDERS);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(INITIAL_ORDERS));
    } catch (e) {
    }
    return INITIAL_ORDERS;
  }
  save(list) {
    this.orders.set(list);
    if (typeof window !== "undefined") try {
      localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(list));
    } catch (e) {
    }
  }
  getAll() {
    return this.orders();
  }
  getById(id) {
    return this.orders().find((o) => o.id === id);
  }
  updateStatus(id, status) {
    const updated = this.orders().map((o) => o.id === id ? __spreadProps(__spreadValues({}, o), {
      status
    }) : o);
    this.save(updated);
  }
  updateTracking(id, trackingNumber) {
    const updated = this.orders().map((o) => o.id === id ? __spreadProps(__spreadValues({}, o), {
      trackingNumber
    }) : o);
    this.save(updated);
  }
  createOrder(input) {
    const now = /* @__PURE__ */ new Date();
    const dateFormatted = now.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
    const id = `XY-2026-${1e5 + this.orders().length + 1}`;
    const newOrder = __spreadProps(__spreadValues({}, input), {
      id,
      date: dateFormatted,
      createdAt: now.toISOString()
    });
    this.save([newOrder, ...this.orders()]);
    return newOrder;
  }
  static {
    this.\u0275fac = function OrdersService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || OrdersService2)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ i0.\u0275\u0275defineInjectable({
      token: OrdersService2,
      factory: OrdersService2.\u0275fac,
      providedIn: "root"
    });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(OrdersService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// projects/admin-analytics/src/app/analytics/analytics.component.ts
import * as i02 from "@angular/core";
import * as i1 from "@angular/router";
var _forTrack0 = ($index, $item) => $item.month;
var _forTrack1 = ($index, $item) => $item.name;
var _forTrack2 = ($index, $item) => $item.sku;
var _forTrack3 = ($index, $item) => $item.id;
function AnalyticsDashboardComponent_For_130_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 38)(1, "div", 60);
    i02.\u0275\u0275text(2);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275element(3, "div", 61);
    i02.\u0275\u0275elementStart(4, "span", 62);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r1 = ctx.$implicit;
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" \u20A6", (m_r1.revenue / 1e3).toFixed(0), "k ");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275styleProp("height", m_r1.revenue / ctx_r1.maxMonthlyRev * 100, "%")("background", m_r1.isCurrent ? "#5F0819" : "#8A122B");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(m_r1.month);
  }
}
function AnalyticsDashboardComponent_For_149_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div")(1, "div", 63)(2, "span", 64);
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "span", 65);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "div", 66);
    i02.\u0275\u0275element(7, "div", 67);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r3 = ctx.$implicit;
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(c_r3.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2("", c_r3.percentage, "% \xB7 \u20A6", c_r3.amount);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("width", c_r3.percentage, "%")("background", c_r3.color);
  }
}
function AnalyticsDashboardComponent_For_166_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "a", 56)(1, "div")(2, "h3", 68);
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "p", 69);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "span", 70);
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", item_r4.name, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(item_r4.sku);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275classProp("bg-[#FEF2F2]", item_r4.warning === "critical")("text-[#DC2626]", item_r4.warning === "critical")("border-[#FECACA]", item_r4.warning === "critical")("bg-[#FFFBEB]", item_r4.warning === "low")("text-[#D97706]", item_r4.warning === "low")("border-[#FDE68A]", item_r4.warning === "low")("bg-[#F3F4F6]", item_r4.warning === "normal")("text-[#4B5563]", item_r4.warning === "normal")("border-[#E5E7EB]", item_r4.warning === "normal");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", item_r4.left, " left ");
  }
}
function AnalyticsDashboardComponent_For_172_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "a", 59);
    i02.\u0275\u0275element(1, "span", 71);
    i02.\u0275\u0275elementStart(2, "div")(3, "p", 72);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "p", 73);
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const act_r5 = ctx.$implicit;
    i02.\u0275\u0275property("routerLink", act_r5.link)("title", "Click to view " + act_r5.section);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(" ", act_r5.text, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(act_r5.date);
  }
}
var AnalyticsDashboardComponent = class _AnalyticsDashboardComponent {
  constructor() {
    this.ordersService = inject(OrdersService);
    this.selectedRange = signal2(
      "30d",
      ...ngDevMode ? [{ debugName: "selectedRange" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // Dynamic values connected to shared OrdersService
    this.orders = this.ordersService.orders;
    this.totalPaidOrders = computed(
      () => {
        const list = this.orders().filter((o) => o.status !== "Cancelled");
        return list.length || 11;
      },
      ...ngDevMode ? [{ debugName: "totalPaidOrders" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.totalSales = computed(
      () => {
        const sum = this.orders().filter((o) => o.status !== "Cancelled").reduce((acc, o) => acc + (o.total || 0), 0);
        return sum > 0 ? sum : 816500;
      },
      ...ngDevMode ? [{ debugName: "totalSales" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.averageOrderValue = computed(
      () => {
        const count = this.totalPaidOrders();
        const total = this.totalSales();
        return Math.round(total / (count || 1));
      },
      ...ngDevMode ? [{ debugName: "averageOrderValue" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.quoteRequestsCount = signal2(
      9,
      ...ngDevMode ? [{ debugName: "quoteRequestsCount" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.maxMonthlyRev = 26e5;
    this.monthlyTrend = [
      { month: "Apr", revenue: 112e4, orders: 16 },
      { month: "May", revenue: 145e4, orders: 22 },
      { month: "Jun", revenue: 138e4, orders: 19 },
      { month: "Jul", revenue: 189e4, orders: 27 },
      { month: "Aug", revenue: 215e4, orders: 31 },
      { month: "Sep", revenue: 242e4, orders: 35 },
      { month: "Oct", revenue: 258e4, orders: 38, isCurrent: true }
    ];
    this.categoryShare = [
      { name: "Flavoured Lubricants", percentage: 48, amount: "\u20A6391,920", color: "#5F0819" },
      { name: "Ultra-Thin Condoms", percentage: 32, amount: "\u20A6261,280", color: "#8A122B" },
      { name: "Oral & Intimate Hygiene", percentage: 14, amount: "\u20A6114,310", color: "#B32845" },
      { name: "Luxury Gift Bundles", percentage: 6, amount: "\u20A648,990", color: "#E05A74" }
    ];
    this.stockAlerts = [
      {
        name: "XYRAA Personal Lubricant \u2014 Water Based",
        sku: "XY-LUB-WB-001",
        left: 8,
        warning: "low"
      },
      {
        name: "XYRAA Personal Lubricant \u2014 Strawberry",
        sku: "XY-LUB-ST-002",
        left: 12,
        warning: "normal"
      },
      {
        name: "XYRAA Personal Lubricant \u2014 Banana",
        sku: "XY-LUB-BN-003",
        left: 5,
        warning: "low"
      },
      {
        name: "XYRAA Personal Lubricant \u2014 Mojito",
        sku: "XY-LUB-MJ-004",
        left: 3,
        warning: "critical"
      },
      {
        name: "XYRAA Condoms \u2014 Classic Protection",
        sku: "XY-CON-CL-001",
        left: 18,
        warning: "normal"
      }
    ];
    this.recentActivities = [
      {
        id: "1",
        text: "Order XY-2026-100001 confirmed",
        date: "01 Oct 2026",
        section: "orders",
        link: "/admin/orders"
      },
      {
        id: "2",
        text: "Order XY-2026-100002 shipped via express courier",
        date: "01 Oct 2026",
        section: "orders",
        link: "/admin/orders"
      },
      {
        id: "3",
        text: "New distributor application received from HealthPlus",
        date: "30 Sept 2026",
        section: "distributors",
        link: "/admin/distributors"
      },
      {
        id: "4",
        text: "Quote request submitted for 100 bottles Silk Touch",
        date: "30 Sept 2026",
        section: "quotes",
        link: "/admin/quotes"
      },
      {
        id: "5",
        text: "XYRAA Personal Lubricant \u2014 Strawberry restocked (+50)",
        date: "29 Sept 2026",
        section: "products",
        link: "/admin/products"
      },
      {
        id: "6",
        text: "New customer account created (Jane Doe)",
        date: "29 Sept 2026",
        section: "customers",
        link: "/admin/customers"
      },
      {
        id: "7",
        text: "Blog published: 'A quieter, kinder approach to wellness'",
        date: "28 Sept 2026",
        section: "blog",
        link: "/admin/blog"
      },
      {
        id: "8",
        text: "Order XY-2026-100003 marked as delivered",
        date: "28 Sept 2026",
        section: "orders",
        link: "/admin/orders"
      }
    ];
    if (typeof window !== "undefined") {
      try {
        const rawQuotes = localStorage.getItem("xyraa_quote_requests");
        if (rawQuotes) {
          const parsed = JSON.parse(rawQuotes);
          if (Array.isArray(parsed) && parsed.length > 0) {
            this.quoteRequestsCount.set(parsed.length);
          }
        }
      } catch (e) {
      }
    }
  }
  onRangeChange(event) {
    const val = event.target.value;
    this.selectedRange.set(val);
  }
  static {
    this.\u0275fac = function AnalyticsDashboardComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AnalyticsDashboardComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _AnalyticsDashboardComponent, selectors: [["app-analytics-dashboard"]], decls: 173, vars: 5, consts: [[1, "admin-view-wrap"], [1, "flex", "flex-col", "sm:flex-row", "sm:items-center", "sm:justify-between", "gap-4", "mb-6"], [1, "admin-view-eyebrow"], [1, "text-2xl", "sm:text-3xl", "font-bold", "text-[#111827]", "tracking-tight"], [1, "text-sm", "text-[#6B7280]", "mt-1"], [1, "flex", "items-center", "gap-2"], [1, "relative"], [1, "appearance-none", "bg-white", "border", "border-[#E5E7EB]", "rounded-xl", "px-4", "py-2", "pr-9", "text-xs", "sm:text-sm", "font-semibold", "text-[#374151]", "hover:border-[#D1D5DB]", "focus:outline-none", "focus:border-[#5F0819]", "shadow-2xs", "cursor-pointer", 3, "change", "value"], ["value", "7d"], ["value", "30d"], ["value", "90d"], ["value", "ytd"], [1, "pointer-events-none", "absolute", "right-3", "top-1/2", "-translate-y-1/2", "text-[#6B7280]"], ["routerLink", "/admin/analytics/reports", 1, "border", "border-[#E5E7EB]", "bg-white", "hover:bg-[#FAF8F5]", "hover:border-[#5F0819]", "text-[#111827]", "px-4", "py-2", "rounded-xl", "text-xs", "sm:text-sm", "font-semibold", "shadow-2xs", "transition-colors", "inline-flex", "items-center", "gap-1.5"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-4", "gap-4", "mb-8"], ["routerLink", "/admin/orders", "title", "Click to view Orders", 1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs", "hover:border-[#5F0819]", "hover:shadow-md", "transition-all", "cursor-pointer", "group", "block"], [1, "flex", "items-start", "justify-between"], [1, "text-[11px]", "font-bold", "text-[#6B7280]", "uppercase", "tracking-wider", "block"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#111827]", "mt-2"], [1, "text-xs", "text-[#059669]", "font-medium", "mt-1"], [1, "w-9", "h-9", "rounded-full", "bg-[#FFF1F2]", "text-[#E11D48]", "flex", "items-center", "justify-center", "shrink-0", "group-hover:scale-110", "transition-transform"], ["routerLink", "/admin/customers", "title", "Click to view Customers", 1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs", "hover:border-[#5F0819]", "hover:shadow-md", "transition-all", "cursor-pointer", "group", "block"], [1, "text-xs", "text-[#6B7280]", "mt-1"], ["routerLink", "/admin/products", "title", "Click to view Products", 1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs", "hover:border-[#5F0819]", "hover:shadow-md", "transition-all", "cursor-pointer", "group", "block"], ["routerLink", "/admin/quotes", "title", "Click to view Quote Requests", 1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs", "hover:border-[#5F0819]", "hover:shadow-md", "transition-all", "cursor-pointer", "group", "block"], [1, "text-xs", "text-[#D97706]", "font-medium", "mt-1"], ["routerLink", "/admin/distributors", "title", "Click to view Distributor Applications", 1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs", "hover:border-[#5F0819]", "hover:shadow-md", "transition-all", "cursor-pointer", "group", "block"], ["routerLink", "/admin/contacts", "title", "Click to view Contact Inquiries", 1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs", "hover:border-[#5F0819]", "hover:shadow-md", "transition-all", "cursor-pointer", "group", "block"], ["routerLink", "/admin/products", "title", "Click to view Inventory & Products", 1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs", "hover:border-[#5F0819]", "hover:shadow-md", "transition-all", "cursor-pointer", "group", "block"], [1, "grid", "grid-cols-1", "lg:grid-cols-3", "gap-6", "mb-8"], [1, "lg:col-span-2", "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-6", "shadow-xs"], [1, "flex", "items-center", "justify-between", "mb-6"], [1, "text-lg", "font-bold", "text-[#111827]"], [1, "text-xs", "text-[#6B7280]", "mt-0.5"], [1, "text-right"], [1, "text-xs", "text-[#6B7280]"], [1, "text-base", "font-bold", "text-[#5F0819]"], [1, "h-56", "flex", "items-end", "gap-3", "sm:gap-4", "pt-4", "pb-2", "border-b", "border-[#F3F4F6]"], [1, "flex-1", "flex", "flex-col", "items-center", "gap-2", "group", "h-full", "justify-end"], [1, "flex", "items-center", "justify-between", "mt-4", "text-xs", "text-[#6B7280]"], [1, "flex", "items-center", "gap-4"], [1, "inline-flex", "items-center", "gap-1.5"], [1, "w-3", "h-3", "rounded-xs", "bg-[#5F0819]"], [1, "w-3", "h-3", "rounded-xs", "bg-[#8A122B]"], [1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-6", "shadow-xs", "flex", "flex-col", "justify-between"], [1, "text-lg", "font-bold", "text-[#111827]", "mb-1"], [1, "text-xs", "text-[#6B7280]", "mb-5"], [1, "space-y-4"], [1, "mt-6", "pt-4", "border-t", "border-[#F3F4F6]", "text-xs", "text-[#6B7280]", "flex", "items-center", "justify-between"], ["routerLink", "/admin/categories", 1, "text-[#5F0819]", "font-semibold", "hover:underline"], [1, "grid", "grid-cols-1", "lg:grid-cols-2", "gap-6"], [1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-6", "shadow-xs"], [1, "flex", "items-center", "justify-between", "mb-4"], [1, "text-xl", "font-bold", "text-[#111827]"], ["routerLink", "/admin/products", 1, "text-xs", "font-semibold", "text-[#5F0819]", "hover:underline"], [1, "space-y-3"], ["routerLink", "/admin/products", "title", "Click to view product in catalog", 1, "flex", "items-center", "justify-between", "p-4", "rounded-xl", "border", "border-[#E5E7EB]", "bg-white", "hover:bg-[#FAF8F5]/80", "hover:border-[#5F0819]", "transition-all", "cursor-pointer", "group", "block"], [1, "text-xl", "font-bold", "text-[#111827]", "mb-4"], [1, "divide-y", "divide-[#F3F4F6]"], [1, "flex", "items-start", "gap-3", "py-3", "px-2", "rounded-xl", "hover:bg-[#FAF8F5]/80", "transition-colors", "cursor-pointer", "group", "block", 3, "routerLink", "title"], [1, "text-[10px]", "font-bold", "text-[#6B7280]", "opacity-0", "group-hover:opacity-100", "transition-opacity"], [1, "w-full", "rounded-t-lg", "transition-all", "duration-300", "relative", "group-hover:brightness-110"], [1, "text-xs", "font-semibold", "text-[#4B5563]", "mt-1"], [1, "flex", "items-center", "justify-between", "text-xs", "mb-1.5"], [1, "font-semibold", "text-[#111827]"], [1, "font-bold", "text-[#5F0819]"], [1, "w-full", "h-2", "rounded-full", "bg-[#F3F4F6]", "overflow-hidden"], [1, "h-full", "rounded-full", "transition-all", "duration-500"], [1, "font-semibold", "text-sm", "text-[#111827]", "group-hover:text-[#5F0819]", "transition-colors"], [1, "text-xs", "text-[#9CA3AF]", "mt-0.5", "font-mono"], [1, "text-xs", "font-semibold", "px-3", "py-1", "rounded-full", "border"], [1, "w-2", "h-2", "rounded-full", "bg-red-500", "shrink-0", "mt-1.5", "group-hover:scale-125", "transition-transform"], [1, "text-sm", "font-medium", "text-[#111827]", "group-hover:text-[#5F0819]", "transition-colors", "leading-snug"], [1, "text-xs", "text-[#9CA3AF]", "mt-0.5"]], template: function AnalyticsDashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "span", 2);
        i02.\u0275\u0275text(4, "EXECUTIVE OVERVIEW");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(5, "h1", 3);
        i02.\u0275\u0275text(6, "Business Analytics");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(7, "p", 4);
        i02.\u0275\u0275text(8, " Performance across catalogue, sales velocity and commercial lead generation ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(9, "div", 5)(10, "div", 6)(11, "select", 7);
        i02.\u0275\u0275listener("change", function AnalyticsDashboardComponent_Template_select_change_11_listener($event) {
          return ctx.onRangeChange($event);
        });
        i02.\u0275\u0275elementStart(12, "option", 8);
        i02.\u0275\u0275text(13, "Last 7 Days");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(14, "option", 9);
        i02.\u0275\u0275text(15, "Last 30 Days (Sept - Oct 2026)");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(16, "option", 10);
        i02.\u0275\u0275text(17, "This Quarter (Q3 2026)");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(18, "option", 11);
        i02.\u0275\u0275text(19, "Year to Date (2026)");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(20, "span", 12);
        i02.\u0275\u0275text(21, "\u25BC");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(22, "a", 13)(23, "span");
        i02.\u0275\u0275text(24, "\u{1F4CA}");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(25, " View Detailed Reports ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(26, "div", 14)(27, "a", 15)(28, "div", 16)(29, "div")(30, "span", 17);
        i02.\u0275\u0275text(31, " TOTAL SALES ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(32, "div", 18);
        i02.\u0275\u0275text(33);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(34, "div", 19);
        i02.\u0275\u0275text(35);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(36, "div", 20);
        i02.\u0275\u0275text(37, " \u{1F4C8} ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(38, "a", 15)(39, "div", 16)(40, "div")(41, "span", 17);
        i02.\u0275\u0275text(42, " AVERAGE ORDER VALUE ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(43, "div", 18);
        i02.\u0275\u0275text(44);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(45, "div", 19);
        i02.\u0275\u0275text(46, " \u2191 \u20A65,200 vs last month ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(47, "div", 20);
        i02.\u0275\u0275text(48, " \u{1F6D2} ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(49, "a", 21)(50, "div", 16)(51, "div")(52, "span", 17);
        i02.\u0275\u0275text(53, " TOTAL CUSTOMERS ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(54, "div", 18);
        i02.\u0275\u0275text(55, " 11 ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(56, "div", 22);
        i02.\u0275\u0275text(57, " 4 Priv\xE9 Platinum VIPs ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(58, "div", 20);
        i02.\u0275\u0275text(59, " \u{1F465} ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(60, "a", 23)(61, "div", 16)(62, "div")(63, "span", 17);
        i02.\u0275\u0275text(64, " TOTAL PRODUCTS ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(65, "div", 18);
        i02.\u0275\u0275text(66, " 18 ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(67, "div", 22);
        i02.\u0275\u0275text(68, " 6 categories active ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(69, "div", 20);
        i02.\u0275\u0275text(70, " \u{1F4E6} ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(71, "a", 24)(72, "div", 16)(73, "div")(74, "span", 17);
        i02.\u0275\u0275text(75, " QUOTE REQUESTS ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(76, "div", 18);
        i02.\u0275\u0275text(77);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(78, "div", 25);
        i02.\u0275\u0275text(79, " Wholesale pricing enquiries ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(80, "div", 20);
        i02.\u0275\u0275text(81, " \u{1F4CB} ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(82, "a", 26)(83, "div", 16)(84, "div")(85, "span", 17);
        i02.\u0275\u0275text(86, " DISTRIBUTOR APPLICATIONS ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(87, "div", 18);
        i02.\u0275\u0275text(88, " 10 ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(89, "div", 22);
        i02.\u0275\u0275text(90, " 3 pending review ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(91, "div", 20);
        i02.\u0275\u0275text(92, " \u{1F3E2} ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(93, "a", 27)(94, "div", 16)(95, "div")(96, "span", 17);
        i02.\u0275\u0275text(97, " CONTACT INQUIRIES ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(98, "div", 18);
        i02.\u0275\u0275text(99, " 8 ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(100, "div", 19);
        i02.\u0275\u0275text(101, " 2 new messages today ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(102, "div", 20);
        i02.\u0275\u0275text(103, " \u2709\uFE0F ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(104, "a", 28)(105, "div", 16)(106, "div")(107, "span", 17);
        i02.\u0275\u0275text(108, " INVENTORY UNITS ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(109, "div", 18);
        i02.\u0275\u0275text(110, " 3,176 ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(111, "div", 22);
        i02.\u0275\u0275text(112, " Across Lagos central hub ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(113, "div", 20);
        i02.\u0275\u0275text(114, " \u{1F5C3}\uFE0F ");
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275elementStart(115, "div", 29)(116, "div", 30)(117, "div", 31)(118, "div")(119, "h2", 32);
        i02.\u0275\u0275text(120, "Monthly Sales Performance (2026)");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(121, "p", 33);
        i02.\u0275\u0275text(122, "Gross revenue trajectory through Paystack & bank transfers");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(123, "div", 34)(124, "div", 35);
        i02.\u0275\u0275text(125, "YTD Gross Volume");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(126, "div", 36);
        i02.\u0275\u0275text(127, "\u20A614,845,000");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(128, "div", 37);
        i02.\u0275\u0275repeaterCreate(129, AnalyticsDashboardComponent_For_130_Template, 6, 6, "div", 38, _forTrack0);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(131, "div", 39)(132, "div", 40)(133, "span", 41);
        i02.\u0275\u0275element(134, "span", 42);
        i02.\u0275\u0275text(135, " Current Month (Oct) ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(136, "span", 41);
        i02.\u0275\u0275element(137, "span", 43);
        i02.\u0275\u0275text(138, " Past Months ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(139, "span");
        i02.\u0275\u0275text(140, "Consistently outperforming retail benchmarks by +18.4%");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(141, "div", 44)(142, "div")(143, "h2", 45);
        i02.\u0275\u0275text(144, "Sales by Category");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(145, "p", 46);
        i02.\u0275\u0275text(146, "Product mix revenue distribution");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(147, "div", 47);
        i02.\u0275\u0275repeaterCreate(148, AnalyticsDashboardComponent_For_149_Template, 8, 7, "div", null, _forTrack1);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(150, "div", 48)(151, "span");
        i02.\u0275\u0275text(152, "Top category: ");
        i02.\u0275\u0275elementStart(153, "strong");
        i02.\u0275\u0275text(154, "Flavoured Lubricants");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(155, "a", 49);
        i02.\u0275\u0275text(156, "Categories \u2192");
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275elementStart(157, "div", 50)(158, "div", 51)(159, "div", 52)(160, "h2", 53);
        i02.\u0275\u0275text(161, "Stock Alerts");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(162, "a", 54);
        i02.\u0275\u0275text(163, " Manage Catalogue \u2192 ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(164, "div", 55);
        i02.\u0275\u0275repeaterCreate(165, AnalyticsDashboardComponent_For_166_Template, 8, 21, "a", 56, _forTrack2);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(167, "div", 51)(168, "h2", 57);
        i02.\u0275\u0275text(169, "Recent Activity");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(170, "div", 58);
        i02.\u0275\u0275repeaterCreate(171, AnalyticsDashboardComponent_For_172_Template, 7, 4, "a", 59, _forTrack3);
        i02.\u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(11);
        i02.\u0275\u0275property("value", ctx.selectedRange());
        i02.\u0275\u0275advance(22);
        i02.\u0275\u0275textInterpolate1(" \u20A6", ctx.totalSales().toLocaleString(), " ");
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275textInterpolate1(" \u2191 14.8% vs previous period \xB7 ", ctx.totalPaidOrders(), " paid orders ");
        i02.\u0275\u0275advance(9);
        i02.\u0275\u0275textInterpolate1(" \u20A6", ctx.averageOrderValue().toLocaleString(), " ");
        i02.\u0275\u0275advance(33);
        i02.\u0275\u0275textInterpolate1(" ", ctx.quoteRequestsCount(), " ");
        i02.\u0275\u0275advance(52);
        i02.\u0275\u0275repeater(ctx.monthlyTrend);
        i02.\u0275\u0275advance(19);
        i02.\u0275\u0275repeater(ctx.categoryShare);
        i02.\u0275\u0275advance(17);
        i02.\u0275\u0275repeater(ctx.stockAlerts);
        i02.\u0275\u0275advance(6);
        i02.\u0275\u0275repeater(ctx.recentActivities);
      }
    }, dependencies: [CommonModule, RouterModule, i1.RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(AnalyticsDashboardComponent, [{
    type: Component,
    args: [{ selector: "app-analytics-dashboard", standalone: true, imports: [CommonModule, RouterModule], template: `<div class="admin-view-wrap">
  <!-- Header -->
  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
    <div>
      <span class="admin-view-eyebrow">EXECUTIVE OVERVIEW</span>
      <h1 class="text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">Business Analytics</h1>
      <p class="text-sm text-[#6B7280] mt-1">
        Performance across catalogue, sales velocity and commercial lead generation
      </p>
    </div>

    <!-- Time Range Selector -->
    <div class="flex items-center gap-2">
      <div class="relative">
        <select
          [value]="selectedRange()"
          (change)="onRangeChange($event)"
          class="appearance-none bg-white border border-[#E5E7EB] rounded-xl px-4 py-2 pr-9 text-xs sm:text-sm font-semibold text-[#374151] hover:border-[#D1D5DB] focus:outline-none focus:border-[#5F0819] shadow-2xs cursor-pointer"
        >
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days (Sept - Oct 2026)</option>
          <option value="90d">This Quarter (Q3 2026)</option>
          <option value="ytd">Year to Date (2026)</option>
        </select>
        <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]">\u25BC</span>
      </div>

      <a
        routerLink="/admin/analytics/reports"
        class="border border-[#E5E7EB] bg-white hover:bg-[#FAF8F5] hover:border-[#5F0819] text-[#111827] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-2xs transition-colors inline-flex items-center gap-1.5"
      >
        <span>\u{1F4CA}</span> View Detailed Reports
      </a>
    </div>
  </div>

  <!-- 8 Clickable KPI Cards -->
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    <!-- 1. Total Sales -->
    <a
      routerLink="/admin/orders"
      class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:border-[#5F0819] hover:shadow-md transition-all cursor-pointer group block"
      title="Click to view Orders"
    >
      <div class="flex items-start justify-between">
        <div>
          <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block">
            TOTAL SALES
          </span>
          <div class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-2">
            \u20A6{{ totalSales().toLocaleString() }}
          </div>
          <div class="text-xs text-[#059669] font-medium mt-1">
            \u2191 14.8% vs previous period \xB7 {{ totalPaidOrders() }} paid orders
          </div>
        </div>
        <div class="w-9 h-9 rounded-full bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          \u{1F4C8}
        </div>
      </div>
    </a>

    <!-- 2. Average Order Value -->
    <a
      routerLink="/admin/orders"
      class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:border-[#5F0819] hover:shadow-md transition-all cursor-pointer group block"
      title="Click to view Orders"
    >
      <div class="flex items-start justify-between">
        <div>
          <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block">
            AVERAGE ORDER VALUE
          </span>
          <div class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-2">
            \u20A6{{ averageOrderValue().toLocaleString() }}
          </div>
          <div class="text-xs text-[#059669] font-medium mt-1">
            \u2191 \u20A65,200 vs last month
          </div>
        </div>
        <div class="w-9 h-9 rounded-full bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          \u{1F6D2}
        </div>
      </div>
    </a>

    <!-- 3. Total Customers -->
    <a
      routerLink="/admin/customers"
      class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:border-[#5F0819] hover:shadow-md transition-all cursor-pointer group block"
      title="Click to view Customers"
    >
      <div class="flex items-start justify-between">
        <div>
          <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block">
            TOTAL CUSTOMERS
          </span>
          <div class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-2">
            11
          </div>
          <div class="text-xs text-[#6B7280] mt-1">
            4 Priv\xE9 Platinum VIPs
          </div>
        </div>
        <div class="w-9 h-9 rounded-full bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          \u{1F465}
        </div>
      </div>
    </a>

    <!-- 4. Total Products -->
    <a
      routerLink="/admin/products"
      class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:border-[#5F0819] hover:shadow-md transition-all cursor-pointer group block"
      title="Click to view Products"
    >
      <div class="flex items-start justify-between">
        <div>
          <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block">
            TOTAL PRODUCTS
          </span>
          <div class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-2">
            18
          </div>
          <div class="text-xs text-[#6B7280] mt-1">
            6 categories active
          </div>
        </div>
        <div class="w-9 h-9 rounded-full bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          \u{1F4E6}
        </div>
      </div>
    </a>

    <!-- 5. Quote Requests -->
    <a
      routerLink="/admin/quotes"
      class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:border-[#5F0819] hover:shadow-md transition-all cursor-pointer group block"
      title="Click to view Quote Requests"
    >
      <div class="flex items-start justify-between">
        <div>
          <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block">
            QUOTE REQUESTS
          </span>
          <div class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-2">
            {{ quoteRequestsCount() }}
          </div>
          <div class="text-xs text-[#D97706] font-medium mt-1">
            Wholesale pricing enquiries
          </div>
        </div>
        <div class="w-9 h-9 rounded-full bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          \u{1F4CB}
        </div>
      </div>
    </a>

    <!-- 6. Distributor Applications -->
    <a
      routerLink="/admin/distributors"
      class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:border-[#5F0819] hover:shadow-md transition-all cursor-pointer group block"
      title="Click to view Distributor Applications"
    >
      <div class="flex items-start justify-between">
        <div>
          <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block">
            DISTRIBUTOR APPLICATIONS
          </span>
          <div class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-2">
            10
          </div>
          <div class="text-xs text-[#6B7280] mt-1">
            3 pending review
          </div>
        </div>
        <div class="w-9 h-9 rounded-full bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          \u{1F3E2}
        </div>
      </div>
    </a>

    <!-- 7. Contact Inquiries -->
    <a
      routerLink="/admin/contacts"
      class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:border-[#5F0819] hover:shadow-md transition-all cursor-pointer group block"
      title="Click to view Contact Inquiries"
    >
      <div class="flex items-start justify-between">
        <div>
          <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block">
            CONTACT INQUIRIES
          </span>
          <div class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-2">
            8
          </div>
          <div class="text-xs text-[#059669] font-medium mt-1">
            2 new messages today
          </div>
        </div>
        <div class="w-9 h-9 rounded-full bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          \u2709\uFE0F
        </div>
      </div>
    </a>

    <!-- 8. Inventory Units -->
    <a
      routerLink="/admin/products"
      class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:border-[#5F0819] hover:shadow-md transition-all cursor-pointer group block"
      title="Click to view Inventory & Products"
    >
      <div class="flex items-start justify-between">
        <div>
          <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block">
            INVENTORY UNITS
          </span>
          <div class="text-2xl sm:text-3xl font-extrabold text-[#111827] mt-2">
            3,176
          </div>
          <div class="text-xs text-[#6B7280] mt-1">
            Across Lagos central hub
          </div>
        </div>
        <div class="w-9 h-9 rounded-full bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
          \u{1F5C3}\uFE0F
        </div>
      </div>
    </a>
  </div>

  <!-- Monthly Revenue Trend & Category Breakdown -->
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
    <!-- Left 2 Cols: Monthly Bar Chart -->
    <div class="lg:col-span-2 bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-xs">
      <div class="flex items-center justify-between mb-6">
        <div>
          <h2 class="text-lg font-bold text-[#111827]">Monthly Sales Performance (2026)</h2>
          <p class="text-xs text-[#6B7280] mt-0.5">Gross revenue trajectory through Paystack & bank transfers</p>
        </div>
        <div class="text-right">
          <div class="text-xs text-[#6B7280]">YTD Gross Volume</div>
          <div class="text-base font-bold text-[#5F0819]">\u20A614,845,000</div>
        </div>
      </div>

      <!-- Bar Chart Visualization -->
      <div class="h-56 flex items-end gap-3 sm:gap-4 pt-4 pb-2 border-b border-[#F3F4F6]">
        @for (m of monthlyTrend; track m.month) {
          <div class="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
            <div class="text-[10px] font-bold text-[#6B7280] opacity-0 group-hover:opacity-100 transition-opacity">
              \u20A6{{ (m.revenue / 1000).toFixed(0) }}k
            </div>
            <div
              class="w-full rounded-t-lg transition-all duration-300 relative group-hover:brightness-110"
              [style.height.%]="(m.revenue / maxMonthlyRev) * 100"
              [style.background]="m.isCurrent ? '#5F0819' : '#8A122B'"
            ></div>
            <span class="text-xs font-semibold text-[#4B5563] mt-1">{{ m.month }}</span>
          </div>
        }
      </div>

      <div class="flex items-center justify-between mt-4 text-xs text-[#6B7280]">
        <div class="flex items-center gap-4">
          <span class="inline-flex items-center gap-1.5">
            <span class="w-3 h-3 rounded-xs bg-[#5F0819]"></span> Current Month (Oct)
          </span>
          <span class="inline-flex items-center gap-1.5">
            <span class="w-3 h-3 rounded-xs bg-[#8A122B]"></span> Past Months
          </span>
        </div>
        <span>Consistently outperforming retail benchmarks by +18.4%</span>
      </div>
    </div>

    <!-- Right 1 Col: Category Sales Share -->
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-xs flex flex-col justify-between">
      <div>
        <h2 class="text-lg font-bold text-[#111827] mb-1">Sales by Category</h2>
        <p class="text-xs text-[#6B7280] mb-5">Product mix revenue distribution</p>

        <div class="space-y-4">
          @for (c of categoryShare; track c.name) {
            <div>
              <div class="flex items-center justify-between text-xs mb-1.5">
                <span class="font-semibold text-[#111827]">{{ c.name }}</span>
                <span class="font-bold text-[#5F0819]">{{ c.percentage }}% \xB7 \u20A6{{ c.amount }}</span>
              </div>
              <div class="w-full h-2 rounded-full bg-[#F3F4F6] overflow-hidden">
                <div
                  class="h-full rounded-full transition-all duration-500"
                  [style.width.%]="c.percentage"
                  [style.background]="c.color"
                ></div>
              </div>
            </div>
          }
        </div>
      </div>

      <div class="mt-6 pt-4 border-t border-[#F3F4F6] text-xs text-[#6B7280] flex items-center justify-between">
        <span>Top category: <strong>Flavoured Lubricants</strong></span>
        <a routerLink="/admin/categories" class="text-[#5F0819] font-semibold hover:underline">Categories \u2192</a>
      </div>
    </div>
  </div>

  <!-- Bottom 2 Columns: Stock Alerts & Recent Activity -->
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <!-- Left: Stock Alerts -->
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-xs">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-xl font-bold text-[#111827]">Stock Alerts</h2>
        <a routerLink="/admin/products" class="text-xs font-semibold text-[#5F0819] hover:underline">
          Manage Catalogue \u2192
        </a>
      </div>

      <div class="space-y-3">
        @for (item of stockAlerts; track item.sku) {
          <a
            routerLink="/admin/products"
            class="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#FAF8F5]/80 hover:border-[#5F0819] transition-all cursor-pointer group block"
            title="Click to view product in catalog"
          >
            <div>
              <h3 class="font-semibold text-sm text-[#111827] group-hover:text-[#5F0819] transition-colors">
                {{ item.name }}
              </h3>
              <p class="text-xs text-[#9CA3AF] mt-0.5 font-mono">{{ item.sku }}</p>
            </div>
            <span
              class="text-xs font-semibold px-3 py-1 rounded-full border"
              [class.bg-[#FEF2F2]]="item.warning === 'critical'"
              [class.text-[#DC2626]]="item.warning === 'critical'"
              [class.border-[#FECACA]]="item.warning === 'critical'"
              [class.bg-[#FFFBEB]]="item.warning === 'low'"
              [class.text-[#D97706]]="item.warning === 'low'"
              [class.border-[#FDE68A]]="item.warning === 'low'"
              [class.bg-[#F3F4F6]]="item.warning === 'normal'"
              [class.text-[#4B5563]]="item.warning === 'normal'"
              [class.border-[#E5E7EB]]="item.warning === 'normal'"
            >
              {{ item.left }} left
            </span>
          </a>
        }
      </div>
    </div>

    <!-- Right: Recent Activity -->
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-6 shadow-xs">
      <h2 class="text-xl font-bold text-[#111827] mb-4">Recent Activity</h2>
      <div class="divide-y divide-[#F3F4F6]">
        @for (act of recentActivities; track act.id) {
          <a
            [routerLink]="act.link"
            class="flex items-start gap-3 py-3 px-2 rounded-xl hover:bg-[#FAF8F5]/80 transition-colors cursor-pointer group block"
            [title]="'Click to view ' + act.section"
          >
            <span class="w-2 h-2 rounded-full bg-red-500 shrink-0 mt-1.5 group-hover:scale-125 transition-transform"></span>
            <div>
              <p class="text-sm font-medium text-[#111827] group-hover:text-[#5F0819] transition-colors leading-snug">
                {{ act.text }}
              </p>
              <p class="text-xs text-[#9CA3AF] mt-0.5">{{ act.date }}</p>
            </div>
          </a>
        }
      </div>
    </div>
  </div>
</div>
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(AnalyticsDashboardComponent, { className: "AnalyticsDashboardComponent", filePath: "projects/admin-analytics/src/app/analytics/analytics.component.ts", lineNumber: 34 });
})();

// projects/admin-analytics/src/app/reports/reports.component.ts
import { Component as Component2, signal as signal3 } from "@angular/core";
import { CommonModule as CommonModule2 } from "@angular/common";
import { RouterModule as RouterModule2 } from "@angular/router";
import * as i03 from "@angular/core";
var _forTrack02 = ($index, $item) => $item.rank;
function ReportsComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275domElementStart(0, "div", 8)(1, "span");
    i03.\u0275\u0275text(2);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(3, "button", 37);
    i03.\u0275\u0275domListener("click", function ReportsComponent_Conditional_18_Template_button_click_3_listener() {
      i03.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r1.toastMessage.set(""));
    });
    i03.\u0275\u0275text(4, "\u2715");
    i03.\u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(ctx_r1.toastMessage());
  }
}
function ReportsComponent_For_75_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275domElementStart(0, "tr", 27)(1, "td", 38);
    i03.\u0275\u0275text(2);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(3, "td", 39)(4, "strong", 40);
    i03.\u0275\u0275text(5);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(6, "span", 41);
    i03.\u0275\u0275text(7);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(8, "td", 42);
    i03.\u0275\u0275text(9);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(10, "td", 43);
    i03.\u0275\u0275text(11);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(12, "td", 44);
    i03.\u0275\u0275text(13);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(14, "td", 39)(15, "span", 45);
    i03.\u0275\u0275text(16);
    i03.\u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const r_r3 = ctx.$implicit;
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(r_r3.rank);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(r_r3.name);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(r_r3.sku);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(r_r3.cat);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(r_r3.sold);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate1("\u20A6", r_r3.rev.toLocaleString());
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate1(" ", r_r3.sat, " ");
  }
}
var ReportsComponent = class _ReportsComponent {
  constructor() {
    this.toastMessage = signal3(
      "",
      ...ngDevMode ? [{ debugName: "toastMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.topSkus = [
      {
        rank: "#1",
        name: "XYRAA Personal Lubricant \u2014 Strawberry (200ml)",
        sku: "XY-LUB-ST-002",
        cat: "Lubricants",
        sold: "640 units",
        rev: 576e4,
        sat: "99.2%"
      },
      {
        rank: "#2",
        name: "XYRAA Ultra-Thin Condoms (12-pack)",
        sku: "XY-CON-TH-002",
        cat: "Protection",
        sold: "520 units",
        rev: 442e4,
        sat: "98.8%"
      },
      {
        rank: "#3",
        name: "XYRAA Classic Silicone Glide (100ml)",
        sku: "XY-LUB-SG-005",
        cat: "Lubricants",
        sold: "310 units",
        rev: 3565e3,
        sat: "99.5%"
      },
      {
        rank: "#4",
        name: "XYRAA Intimate Fresh Mouthwash (250ml)",
        sku: "XY-ORL-MW-001",
        cat: "Oral Care",
        sold: "180 units",
        rev: 1105e3,
        sat: "97.4%"
      }
    ];
  }
  exportSummaryCsv() {
    const headers = ["Rank", "Product Name", "SKU", "Category", "Units Sold", "Gross Revenue (NGN)", "Satisfaction"];
    const rows = this.topSkus.map((s) => [
      s.rank,
      `"${s.name}"`,
      s.sku,
      s.cat,
      s.sold,
      s.rev,
      s.sat
    ]);
    this.downloadCsv("xyraa-sales-performance-summary.csv", [headers.join(","), ...rows.map((r) => r.join(","))].join("\n"));
    this.showToast("Sales summary CSV exported successfully!");
  }
  exportInventoryCsv() {
    const csvContent = [
      "SKU,Product Name,Category,Warehouse Bin,Available Units,Minimum Threshold,Status",
      "XY-LUB-WB-001,XYRAA Water Based Lubricant 100ml,Lubricants,BIN-A12,8,20,Low Stock",
      "XY-LUB-ST-002,XYRAA Strawberry Lubricant 200ml,Lubricants,BIN-A14,12,15,Normal",
      "XY-LUB-BN-003,XYRAA Banana Lubricant 100ml,Lubricants,BIN-A15,5,15,Low Stock",
      "XY-LUB-MJ-004,XYRAA Mojito Lubricant 100ml,Lubricants,BIN-A16,3,10,Critical",
      "XY-CON-CL-001,XYRAA Classic Protection Condoms,Protection,BIN-B04,18,25,Normal",
      "XY-CON-TH-002,XYRAA Ultra-Thin Condoms 12pk,Protection,BIN-B05,42,20,Healthy"
    ].join("\n");
    this.downloadCsv("xyraa-inventory-batch-audit.csv", csvContent);
    this.showToast("Inventory Batch Audit CSV exported successfully!");
  }
  exportVatCsv() {
    const csvContent = [
      "Period,Gross Invoiced (NGN),Taxable Subtotal (NGN),VAT Rate,VAT Amount Withheld (NGN),FIRS Status",
      "Jan 2026,1840000,1711628,7.5%,128372,Remitted",
      "Feb 2026,2150000,2000000,7.5%,150000,Remitted",
      "Mar 2026,2420000,2251163,7.5%,168837,Remitted",
      "Apr 2026,2290000,2130233,7.5%,159767,Remitted",
      "May 2026,2750000,2558140,7.5%,191860,Remitted",
      "Jun 2026,3450000,3209302,7.5%,240698,Remitted"
    ].join("\n");
    this.downloadCsv("xyraa-vat-compliance-ledger.csv", csvContent);
    this.showToast("VAT Compliance Ledger CSV exported successfully!");
  }
  exportWholesaleCsv() {
    const csvContent = [
      "Partner Name,Territory,Account Type,Monthly Order Volume (NGN),CAC Number,Status",
      "HealthPlus Pharmacy Chain,Lagos & South-West,Retail Pharmacy Chain,18500000,RC-482910,Active",
      "MedCare Distribution Hub,Port Harcourt & Niger Delta,Regional Wholesale Depot,24000000,RC-192843,Active",
      "CarePoint Retailers Ltd,Ibadan & Oyo State,Supermarket & Wellness Stores,7500000,RC-671294,Active",
      "Priv\xE9 Luxury Supply Concierge,Abuja & Diplomatic Zone,Hospitality Bulk,19000000,RC-992140,Active",
      "Sunrise Distributions,Enugu & South-East,Direct Wholesale Depot,14000000,RC-449182,Active"
    ].join("\n");
    this.downloadCsv("xyraa-wholesale-distribution-report.csv", csvContent);
    this.showToast("Wholesale Distribution Report CSV exported successfully!");
  }
  downloadPdfSummary() {
    this.showToast("Compiling PDF summary... Print dialog ready.");
    if (typeof window !== "undefined") {
      setTimeout(() => window.print(), 300);
    }
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => {
      this.toastMessage.set("");
    }, 4e3);
  }
  downloadCsv(filename, content) {
    if (typeof window === "undefined")
      return;
    const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
  static {
    this.\u0275fac = function ReportsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReportsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _ReportsComponent, selectors: [["app-analytics-reports"]], decls: 119, vars: 1, consts: [[1, "admin-view-wrap"], [1, "admin-view-header", "flex", "flex-col", "sm:flex-row", "sm:items-center", "sm:justify-between", "gap-4"], [1, "admin-view-eyebrow"], [1, "admin-view-title"], [1, "admin-view-sub"], [1, "flex", "items-center", "gap-2"], ["type", "button", 1, "admin-action-primary-btn", "bg-[#5F0819]", "hover:bg-[#430612]", "text-white", "px-5", "py-2.5", "rounded-xl", "font-semibold", "text-xs", "sm:text-sm", "shadow-sm", "inline-flex", "items-center", "gap-2", "cursor-pointer", "transition-colors", 3, "click"], ["type", "button", 1, "border", "border-[#E5E7EB]", "bg-white", "hover:bg-[#FAF8F5]", "text-[#111827]", "px-4", "py-2.5", "rounded-xl", "text-xs", "sm:text-sm", "font-semibold", "shadow-2xs", "transition-colors", "inline-flex", "items-center", "gap-1.5", "cursor-pointer", 3, "click"], [1, "mb-6", "p-4", "rounded-xl", "bg-emerald-50", "border", "border-emerald-200", "text-emerald-800", "text-sm", "font-medium", "flex", "items-center", "justify-between", "animate-in", "fade-in"], [1, "grid", "grid-cols-2", "lg:grid-cols-4", "gap-4", "mb-8"], [1, "bg-white", "rounded-2xl", "border", "border-[#E5E7EB]", "p-5", "shadow-xs"], [1, "text-[11px]", "font-bold", "text-[#6B7280]", "uppercase", "tracking-wider", "block", "mb-1"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#111827]"], [1, "text-xs", "text-[#059669]", "font-medium", "mt-1", "block"], [1, "text-xs", "text-[#6B7280]", "mt-1", "block"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#059669]"], [1, "text-2xl", "sm:text-3xl", "font-extrabold", "text-[#5F0819]"], [1, "admin-card", "bg-white", "border", "border-[#E5E7EB]", "rounded-2xl", "p-6", "shadow-xs", "mb-8"], [1, "admin-card-header", "flex", "items-center", "justify-between", "mb-4"], [1, "admin-card-title", "text-lg", "font-bold", "text-[#111827]"], [1, "text-xs", "text-[#6B7280]", "mt-0.5"], [1, "text-xs", "font-semibold", "px-3", "py-1", "rounded-full", "bg-[#FAF7F2]", "border", "border-[#E6E1DA]", "text-[#5F0819]"], [1, "admin-table-wrap", "overflow-x-auto"], [1, "admin-table", "w-full", "text-left"], [1, "border-b", "border-[#F3F4F6]", "text-[11px]", "font-bold", "uppercase", "text-[#6B7280]", "tracking-wider"], [1, "py-3", "px-4"], [1, "divide-y", "divide-[#F3F4F6]", "text-sm"], [1, "hover:bg-[#FAF8F5]/60", "transition-colors"], [1, "admin-card", "bg-white", "border", "border-[#E5E7EB]", "rounded-2xl", "p-6", "shadow-xs"], [1, "mb-4"], [1, "text-lg", "font-bold", "text-[#111827]"], [1, "grid", "grid-cols-1", "md:grid-cols-3", "gap-4"], [1, "p-5", "rounded-xl", "border", "border-[#E5E7EB]", "bg-[#FAF8F5]/40", "flex", "flex-col", "justify-between", "hover:border-[#5F0819]", "transition-all"], [1, "text-2xl", "mb-2"], [1, "font-bold", "text-sm", "text-[#111827]"], [1, "text-xs", "text-[#6B7280]", "mt-1"], ["type", "button", 1, "mt-4", "border", "border-[#E5E7EB]", "bg-white", "hover:bg-[#5F0819]", "hover:text-white", "text-xs", "font-semibold", "px-4", "py-2", "rounded-lg", "transition-colors", "inline-flex", "items-center", "justify-center", "gap-1.5", "shadow-2xs", 3, "click"], ["type", "button", 1, "text-emerald-600", "hover:text-emerald-900", "font-bold", 3, "click"], [1, "py-4", "px-4", "font-bold", "text-[#5F0819]"], [1, "py-4", "px-4"], [1, "text-[#111827]", "block"], [1, "text-xs", "text-[#9CA3AF]", "font-mono"], [1, "py-4", "px-4", "text-[#4B5563]"], [1, "py-4", "px-4", "font-semibold", "text-[#111827]"], [1, "py-4", "px-4", "font-bold", "text-[#111827]"], [1, "admin-status-badge", "is-success", "text-xs", "font-semibold", "px-2.5", "py-1", "rounded-full", "bg-[#ECFDF5]", "text-[#059669]", "border", "border-[#A7F3D0]"]], template: function ReportsComponent_Template(rf, ctx) {
      if (rf & 1) {
        i03.\u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "span", 2);
        i03.\u0275\u0275text(4, "BUSINESS ANALYTICS");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(5, "h1", 3);
        i03.\u0275\u0275text(6, "Sales & Growth Reports");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(7, "p", 4);
        i03.\u0275\u0275text(8, " Monthly intimate wellness volume, top SKUs and customer retention metrics. ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(9, "div", 5)(10, "button", 6);
        i03.\u0275\u0275domListener("click", function ReportsComponent_Template_button_click_10_listener() {
          return ctx.exportSummaryCsv();
        });
        i03.\u0275\u0275domElementStart(11, "span");
        i03.\u0275\u0275text(12, "\u{1F4E5}");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275text(13, " Download CSV Summary ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(14, "button", 7);
        i03.\u0275\u0275domListener("click", function ReportsComponent_Template_button_click_14_listener() {
          return ctx.downloadPdfSummary();
        });
        i03.\u0275\u0275domElementStart(15, "span");
        i03.\u0275\u0275text(16, "\u{1F4C4}");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275text(17, " Download PDF ");
        i03.\u0275\u0275domElementEnd()()();
        i03.\u0275\u0275conditionalCreate(18, ReportsComponent_Conditional_18_Template, 5, 1, "div", 8);
        i03.\u0275\u0275domElementStart(19, "div", 9)(20, "div", 10)(21, "span", 11);
        i03.\u0275\u0275text(22, " GROSS REVENUE (YTD) ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(23, "div", 12);
        i03.\u0275\u0275text(24, " \u20A614,850,000 ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(25, "span", 13);
        i03.\u0275\u0275text(26, " \u2191 28.4% YoY growth ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(27, "div", 10)(28, "span", 11);
        i03.\u0275\u0275text(29, " AVERAGE NET MARGIN ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(30, "div", 12);
        i03.\u0275\u0275text(31, " 38.2% ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(32, "span", 14);
        i03.\u0275\u0275text(33, " Direct-to-consumer & wholesale ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(34, "div", 10)(35, "span", 11);
        i03.\u0275\u0275text(36, " RETURN / REFUND RATE ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(37, "div", 15);
        i03.\u0275\u0275text(38, " 0.34% ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(39, "span", 14);
        i03.\u0275\u0275text(40, " Well below industry avg (2.1%) ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(41, "div", 10)(42, "span", 11);
        i03.\u0275\u0275text(43, " CUSTOMER SATISFACTION ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(44, "div", 16);
        i03.\u0275\u0275text(45, " 98.9% ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(46, "span", 14);
        i03.\u0275\u0275text(47, " Based on 42 verified reviews ");
        i03.\u0275\u0275domElementEnd()()();
        i03.\u0275\u0275domElementStart(48, "div", 17)(49, "div", 18)(50, "div")(51, "h2", 19);
        i03.\u0275\u0275text(52, "Top Selling Wellness SKUs (March \u2013 October 2026)");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(53, "p", 20);
        i03.\u0275\u0275text(54, "Highest gross volume products across online store and luxury boutique stockists");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(55, "span", 21);
        i03.\u0275\u0275text(56, " Live Catalogue Data ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(57, "div", 22)(58, "table", 23)(59, "thead")(60, "tr", 24)(61, "th", 25);
        i03.\u0275\u0275text(62, "Rank");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(63, "th", 25);
        i03.\u0275\u0275text(64, "Product");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(65, "th", 25);
        i03.\u0275\u0275text(66, "Category");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(67, "th", 25);
        i03.\u0275\u0275text(68, "Units Sold");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(69, "th", 25);
        i03.\u0275\u0275text(70, "Gross Revenue");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(71, "th", 25);
        i03.\u0275\u0275text(72, "Satisfaction");
        i03.\u0275\u0275domElementEnd()()();
        i03.\u0275\u0275domElementStart(73, "tbody", 26);
        i03.\u0275\u0275repeaterCreate(74, ReportsComponent_For_75_Template, 17, 7, "tr", 27, _forTrack02);
        i03.\u0275\u0275domElementEnd()()()();
        i03.\u0275\u0275domElementStart(76, "div", 28)(77, "div", 29)(78, "h2", 30);
        i03.\u0275\u0275text(79, "Exportable Accounting & Inventory Templates");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(80, "p", 20);
        i03.\u0275\u0275text(81, "Click any operational ledger below to generate an immediate verified CSV export");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(82, "div", 31)(83, "div", 32)(84, "div")(85, "div", 33);
        i03.\u0275\u0275text(86, "\u{1F4CB}");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(87, "h3", 34);
        i03.\u0275\u0275text(88, "Inventory Batch & Stock Audit");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(89, "p", 35);
        i03.\u0275\u0275text(90, " Current stock counts, expiration dates, safety seals, and reorder levels across warehouse bins. ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(91, "button", 36);
        i03.\u0275\u0275domListener("click", function ReportsComponent_Template_button_click_91_listener() {
          return ctx.exportInventoryCsv();
        });
        i03.\u0275\u0275domElementStart(92, "span");
        i03.\u0275\u0275text(93, "\u{1F4E5}");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275text(94, " Export Audit CSV ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(95, "div", 32)(96, "div")(97, "div", 33);
        i03.\u0275\u0275text(98, "\u{1F3DB}\uFE0F");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(99, "h3", 34);
        i03.\u0275\u0275text(100, "Tax & 7.5% VAT Compliance");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(101, "p", 35);
        i03.\u0275\u0275text(102, " Reconciled Federal Inland Revenue Service (FIRS) monthly VAT withholdings and taxable sales receipts. ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(103, "button", 36);
        i03.\u0275\u0275domListener("click", function ReportsComponent_Template_button_click_103_listener() {
          return ctx.exportVatCsv();
        });
        i03.\u0275\u0275domElementStart(104, "span");
        i03.\u0275\u0275text(105, "\u{1F4E5}");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275text(106, " Export VAT Ledger CSV ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(107, "div", 32)(108, "div")(109, "div", 33);
        i03.\u0275\u0275text(110, "\u{1F69A}");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(111, "h3", 34);
        i03.\u0275\u0275text(112, "Regional Wholesale Distribution");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(113, "p", 35);
        i03.\u0275\u0275text(114, " Territorial performance metrics across Lagos, Abuja, Port Harcourt, and Kano distributor depots. ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(115, "button", 36);
        i03.\u0275\u0275domListener("click", function ReportsComponent_Template_button_click_115_listener() {
          return ctx.exportWholesaleCsv();
        });
        i03.\u0275\u0275domElementStart(116, "span");
        i03.\u0275\u0275text(117, "\u{1F4E5}");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275text(118, " Export Wholesale CSV ");
        i03.\u0275\u0275domElementEnd()()()()();
      }
      if (rf & 2) {
        i03.\u0275\u0275advance(18);
        i03.\u0275\u0275conditional(ctx.toastMessage() ? 18 : -1);
        i03.\u0275\u0275advance(56);
        i03.\u0275\u0275repeater(ctx.topSkus);
      }
    }, dependencies: [CommonModule2, RouterModule2], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(ReportsComponent, [{
    type: Component2,
    args: [{ selector: "app-analytics-reports", standalone: true, imports: [CommonModule2, RouterModule2], template: `<div class="admin-view-wrap">
  <!-- Header -->
  <div class="admin-view-header flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <div>
      <span class="admin-view-eyebrow">BUSINESS ANALYTICS</span>
      <h1 class="admin-view-title">Sales & Growth Reports</h1>
      <p class="admin-view-sub">
        Monthly intimate wellness volume, top SKUs and customer retention metrics.
      </p>
    </div>
    <div class="flex items-center gap-2">
      <button
        type="button"
        (click)="exportSummaryCsv()"
        class="admin-action-primary-btn bg-[#5F0819] hover:bg-[#430612] text-white px-5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm shadow-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
      >
        <span>\u{1F4E5}</span> Download CSV Summary
      </button>
      <button
        type="button"
        (click)="downloadPdfSummary()"
        class="border border-[#E5E7EB] bg-white hover:bg-[#FAF8F5] text-[#111827] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-2xs transition-colors inline-flex items-center gap-1.5 cursor-pointer"
      >
        <span>\u{1F4C4}</span> Download PDF
      </button>
    </div>
  </div>

  @if (toastMessage()) {
    <div class="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex items-center justify-between animate-in fade-in">
      <span>{{ toastMessage() }}</span>
      <button type="button" (click)="toastMessage.set('')" class="text-emerald-600 hover:text-emerald-900 font-bold">\u2715</button>
    </div>
  }

  <!-- 4 Key Performance Metrics -->
  <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-1">
        GROSS REVENUE (YTD)
      </span>
      <div class="text-2xl sm:text-3xl font-extrabold text-[#111827]">
        \u20A614,850,000
      </div>
      <span class="text-xs text-[#059669] font-medium mt-1 block">
        \u2191 28.4% YoY growth
      </span>
    </div>

    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-1">
        AVERAGE NET MARGIN
      </span>
      <div class="text-2xl sm:text-3xl font-extrabold text-[#111827]">
        38.2%
      </div>
      <span class="text-xs text-[#6B7280] mt-1 block">
        Direct-to-consumer & wholesale
      </span>
    </div>

    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-1">
        RETURN / REFUND RATE
      </span>
      <div class="text-2xl sm:text-3xl font-extrabold text-[#059669]">
        0.34%
      </div>
      <span class="text-xs text-[#6B7280] mt-1 block">
        Well below industry avg (2.1%)
      </span>
    </div>

    <div class="bg-white rounded-2xl border border-[#E5E7EB] p-5 shadow-xs">
      <span class="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider block mb-1">
        CUSTOMER SATISFACTION
      </span>
      <div class="text-2xl sm:text-3xl font-extrabold text-[#5F0819]">
        98.9%
      </div>
      <span class="text-xs text-[#6B7280] mt-1 block">
        Based on 42 verified reviews
      </span>
    </div>
  </div>

  <!-- Top Selling Wellness SKUs Card -->
  <div class="admin-card bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs mb-8">
    <div class="admin-card-header flex items-center justify-between mb-4">
      <div>
        <h2 class="admin-card-title text-lg font-bold text-[#111827]">Top Selling Wellness SKUs (March \u2013 October 2026)</h2>
        <p class="text-xs text-[#6B7280] mt-0.5">Highest gross volume products across online store and luxury boutique stockists</p>
      </div>
      <span class="text-xs font-semibold px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#E6E1DA] text-[#5F0819]">
        Live Catalogue Data
      </span>
    </div>

    <div class="admin-table-wrap overflow-x-auto">
      <table class="admin-table w-full text-left">
        <thead>
          <tr class="border-b border-[#F3F4F6] text-[11px] font-bold uppercase text-[#6B7280] tracking-wider">
            <th class="py-3 px-4">Rank</th>
            <th class="py-3 px-4">Product</th>
            <th class="py-3 px-4">Category</th>
            <th class="py-3 px-4">Units Sold</th>
            <th class="py-3 px-4">Gross Revenue</th>
            <th class="py-3 px-4">Satisfaction</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F3F4F6] text-sm">
          @for (r of topSkus; track r.rank) {
            <tr class="hover:bg-[#FAF8F5]/60 transition-colors">
              <td class="py-4 px-4 font-bold text-[#5F0819]">{{ r.rank }}</td>
              <td class="py-4 px-4">
                <strong class="text-[#111827] block">{{ r.name }}</strong>
                <span class="text-xs text-[#9CA3AF] font-mono">{{ r.sku }}</span>
              </td>
              <td class="py-4 px-4 text-[#4B5563]">{{ r.cat }}</td>
              <td class="py-4 px-4 font-semibold text-[#111827]">{{ r.sold }}</td>
              <td class="py-4 px-4 font-bold text-[#111827]">\u20A6{{ r.rev.toLocaleString() }}</td>
              <td class="py-4 px-4">
                <span class="admin-status-badge is-success text-xs font-semibold px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                  {{ r.sat }}
                </span>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>

  <!-- Operational Report Templates -->
  <div class="admin-card bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
    <div class="mb-4">
      <h2 class="text-lg font-bold text-[#111827]">Exportable Accounting & Inventory Templates</h2>
      <p class="text-xs text-[#6B7280] mt-0.5">Click any operational ledger below to generate an immediate verified CSV export</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="p-5 rounded-xl border border-[#E5E7EB] bg-[#FAF8F5]/40 flex flex-col justify-between hover:border-[#5F0819] transition-all">
        <div>
          <div class="text-2xl mb-2">\u{1F4CB}</div>
          <h3 class="font-bold text-sm text-[#111827]">Inventory Batch & Stock Audit</h3>
          <p class="text-xs text-[#6B7280] mt-1">
            Current stock counts, expiration dates, safety seals, and reorder levels across warehouse bins.
          </p>
        </div>
        <button
          type="button"
          (click)="exportInventoryCsv()"
          class="mt-4 border border-[#E5E7EB] bg-white hover:bg-[#5F0819] hover:text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 shadow-2xs"
        >
          <span>\u{1F4E5}</span> Export Audit CSV
        </button>
      </div>

      <div class="p-5 rounded-xl border border-[#E5E7EB] bg-[#FAF8F5]/40 flex flex-col justify-between hover:border-[#5F0819] transition-all">
        <div>
          <div class="text-2xl mb-2">\u{1F3DB}\uFE0F</div>
          <h3 class="font-bold text-sm text-[#111827]">Tax & 7.5% VAT Compliance</h3>
          <p class="text-xs text-[#6B7280] mt-1">
            Reconciled Federal Inland Revenue Service (FIRS) monthly VAT withholdings and taxable sales receipts.
          </p>
        </div>
        <button
          type="button"
          (click)="exportVatCsv()"
          class="mt-4 border border-[#E5E7EB] bg-white hover:bg-[#5F0819] hover:text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 shadow-2xs"
        >
          <span>\u{1F4E5}</span> Export VAT Ledger CSV
        </button>
      </div>

      <div class="p-5 rounded-xl border border-[#E5E7EB] bg-[#FAF8F5]/40 flex flex-col justify-between hover:border-[#5F0819] transition-all">
        <div>
          <div class="text-2xl mb-2">\u{1F69A}</div>
          <h3 class="font-bold text-sm text-[#111827]">Regional Wholesale Distribution</h3>
          <p class="text-xs text-[#6B7280] mt-1">
            Territorial performance metrics across Lagos, Abuja, Port Harcourt, and Kano distributor depots.
          </p>
        </div>
        <button
          type="button"
          (click)="exportWholesaleCsv()"
          class="mt-4 border border-[#E5E7EB] bg-white hover:bg-[#5F0819] hover:text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5 shadow-2xs"
        >
          <span>\u{1F4E5}</span> Export Wholesale CSV
        </button>
      </div>
    </div>
  </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(ReportsComponent, { className: "ReportsComponent", filePath: "projects/admin-analytics/src/app/reports/reports.component.ts", lineNumber: 21 });
})();

// projects/admin-analytics/src/app/app.routes.ts
var ADMIN_ANALYTICS_ROUTES = [
  { path: "", component: AnalyticsDashboardComponent },
  { path: "analytics", component: AnalyticsDashboardComponent },
  { path: "reports", component: ReportsComponent }
];
export {
  ADMIN_ANALYTICS_ROUTES
};
//# sourceMappingURL=Module.js.map
