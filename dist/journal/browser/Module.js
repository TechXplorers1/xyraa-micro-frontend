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

// projects/journal/src/app/journal-list/journal-list.component.ts
import { Component, signal as signal2, inject, computed } from "@angular/core";
import { RouterLink } from "@angular/router";
import { CommonModule } from "@angular/common";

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
    category: "Personal Wellness",
    author: "Dr. Amaka Obi",
    date: "2026-09-15",
    readTime: 6,
    featured: true,
    image: "assets/xyraa-wellness.jpg"
  },
  {
    slug: "choosing-the-right-lubricant",
    title: "How to Choose the Right Personal Lubricant",
    excerpt: "From water-based to silicone, understanding lubricant types helps you make the best choice for your needs.",
    category: "Product Guides",
    author: "Chioma Adeyemi",
    date: "2026-09-08",
    readTime: 5,
    image: "assets/xyraa-lubricants.jpg"
  },
  {
    slug: "discreet-delivery-explained",
    title: "How Our Discreet Delivery Works",
    excerpt: "Your privacy matters. Here's exactly how we package and ship your XYRAA orders across Nigeria.",
    category: "Personal Wellness",
    author: "XYRAA Team",
    date: "2026-08-22",
    readTime: 3,
    image: "assets/xyraa-protection.jpg"
  },
  {
    slug: "nafdac-conscious-formulas",
    title: "NAFDAC-Conscious Formulas: What It Means for You",
    excerpt: "All XYRAA products are developed with NAFDAC guidelines in mind \u2014 here's why that matters.",
    category: "Expert Articles",
    author: "Dr. Emeka Nwosu",
    date: "2026-08-10",
    readTime: 4,
    image: "assets/cat-men.jpg"
  },
  {
    slug: "intimate-care-for-men",
    title: "Men's Intimate Care: Breaking the Silence",
    excerpt: "Intimate health for men is just as important as it is for women. Here's how to get started.",
    category: "Personal Wellness",
    author: "Tobenna Eze",
    date: "2026-07-28",
    readTime: 5,
    image: "assets/cat-desire.jpg"
  },
  {
    slug: "ph-balance-and-feminine-care",
    title: "pH Balance and Feminine Care: Everything You Need to Know",
    excerpt: "Maintaining your natural pH balance is essential for intimate wellness. Learn how XYRAA helps.",
    category: "Personal Hygiene",
    author: "Dr. Fatima Bello",
    date: "2026-07-15",
    readTime: 7,
    image: "assets/cat-women.jpg"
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

// projects/journal/src/app/journal-list/journal-list.component.ts
import * as i02 from "@angular/core";
var _c0 = (a0) => ["/journal", a0];
var _forTrack0 = ($index, $item) => $item.slug;
function JournalListComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 11)(1, "div", 26)(2, "span", 27);
    i02.\u0275\u0275text(3, "Featured article");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "h2");
    i02.\u0275\u0275text(5, "Editor's Pick");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "a", 28)(7, "div", 29);
    i02.\u0275\u0275element(8, "img", 30);
    i02.\u0275\u0275elementStart(9, "span", 31);
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(11, "div", 32)(12, "div", 33)(13, "span");
    i02.\u0275\u0275text(14);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "span");
    i02.\u0275\u0275text(16, "\xB7");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(17, "span");
    i02.\u0275\u0275text(18);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(19, "h2", 34);
    i02.\u0275\u0275text(20);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(21, "p", 35);
    i02.\u0275\u0275text(22);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(23, "div", 36)(24, "div", 37)(25, "div", 38);
    i02.\u0275\u0275text(26);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(27, "div")(28, "span", 39);
    i02.\u0275\u0275text(29);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(30, "span", 40);
    i02.\u0275\u0275text(31, "Wellness contributor");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(32, "span", 41);
    i02.\u0275\u0275text(33, " Read article ");
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(34, "svg", 42);
    i02.\u0275\u0275element(35, "path", 43)(36, "path", 44);
    i02.\u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(10, _c0, ctx_r0.featured().slug));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("src", ctx_r0.featured().image || "assets/xyraa-wellness.jpg")("alt", ctx_r0.featured().title);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r0.featured().category);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r0.formatDate(ctx_r0.featured().date));
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1("", ctx_r0.featured().readTime, " min read");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r0.featured().title);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r0.featured().excerpt);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r0.featured().author.charAt(0), " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r0.featured().author);
  }
}
function JournalListComponent_For_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 45);
    i02.\u0275\u0275listener("click", function JournalListComponent_For_29_Template_button_click_0_listener() {
      const cat_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r0.setCategory(cat_r3));
    });
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r3 = ctx.$implicit;
    const ctx_r0 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275classProp("is-active", ctx_r0.activeCategory() === cat_r3);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(cat_r3);
  }
}
function JournalListComponent_Conditional_35_For_2_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "a", 46)(1, "div", 47);
    i02.\u0275\u0275element(2, "img", 48);
    i02.\u0275\u0275elementStart(3, "span", 49);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(5, "div", 50)(6, "div", 51)(7, "span");
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "span");
    i02.\u0275\u0275text(10, "\xB7");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "span");
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(13, "h3", 52);
    i02.\u0275\u0275text(14);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "p", 53);
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(17, "div", 54)(18, "span", 55);
    i02.\u0275\u0275text(19);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "span", 56);
    i02.\u0275\u0275text(21, " Read ");
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(22, "svg", 42);
    i02.\u0275\u0275element(23, "path", 43)(24, "path", 44);
    i02.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const a_r4 = ctx.$implicit;
    const ctx_r0 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(9, _c0, a_r4.slug));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("src", a_r4.image || "assets/xyraa-wellness.jpg")("alt", a_r4.title);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(a_r4.category);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r0.formatDate(a_r4.date));
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1("", a_r4.readTime, " min read");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(a_r4.title);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(a_r4.excerpt);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1("By ", a_r4.author);
  }
}
function JournalListComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 21);
    i02.\u0275\u0275repeaterCreate(1, JournalListComponent_Conditional_35_For_2_Template, 25, 11, "a", 46, _forTrack0);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275repeater(ctx_r0.visibleArticles());
  }
}
function JournalListComponent_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 22)(1, "p", 57);
    i02.\u0275\u0275text(2, "No articles found");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "p", 58);
    i02.\u0275\u0275text(4, "Try a different category or search term.");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "button", 59);
    i02.\u0275\u0275listener("click", function JournalListComponent_Conditional_36_Template_button_click_5_listener() {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r0 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r0.resetFilters());
    });
    i02.\u0275\u0275text(6, "Clear filters");
    i02.\u0275\u0275elementEnd()();
  }
}
var JournalListComponent = class _JournalListComponent {
  constructor() {
    this.journalService = inject(JournalService);
    this.allArticles = signal2(
      [],
      ...ngDevMode ? [{ debugName: "allArticles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.featured = signal2(
      null,
      ...ngDevMode ? [{ debugName: "featured" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeCategory = signal2(
      "All Articles",
      ...ngDevMode ? [{ debugName: "activeCategory" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searchQ = signal2(
      "",
      ...ngDevMode ? [{ debugName: "searchQ" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categoryOptions = ["All Articles", "Personal Wellness", "Personal Hygiene", "Safe Intimacy", "Product Guides", "Relationship Wellness", "Expert Articles"];
    this.visibleArticles = computed(
      () => {
        let list = this.allArticles().filter((a) => a.slug !== this.featured()?.slug);
        if (this.activeCategory() !== "All Articles") {
          list = list.filter((a) => a.category === this.activeCategory());
        }
        const q = this.searchQ().trim().toLowerCase();
        if (q) {
          list = list.filter((a) => a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.category.toLowerCase().includes(q));
        }
        return list;
      },
      ...ngDevMode ? [{ debugName: "visibleArticles" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.allArticles.set(this.journalService.getPublished());
    this.featured.set(this.journalService.getFeatured());
  }
  setCategory(cat) {
    this.activeCategory.set(cat);
    this.searchQ.set("");
  }
  onSearch(e) {
    this.searchQ.set(e.target.value);
    this.activeCategory.set("All Articles");
  }
  resetFilters() {
    this.activeCategory.set("All Articles");
    this.searchQ.set("");
  }
  formatDate(d) {
    return new Date(d).toLocaleDateString("en-NG", { year: "numeric", month: "long", day: "numeric" });
  }
  static {
    this.\u0275fac = function JournalListComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _JournalListComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _JournalListComponent, selectors: [["app-journal-list"]], decls: 54, vars: 3, consts: [[1, "journal-page-main"], [1, "journal-editorial-hero"], [1, "wrap", "journal-editorial-hero-grid"], [1, "journal-editorial-copy"], [1, "eyebrow"], [1, "journal-hero-subtitle"], [1, "journal-hero-description"], [1, "journal-hero-trust"], [1, "journal-editorial-media"], ["src", "assets/xyraa-wellness.jpg", "alt", "A calm XYRAA wellness ritual"], [1, "wrap", 2, "padding-block", "50px 80px"], [1, "journal-featured-section"], [1, "journal-filter-section"], [1, "journal-filter-bar"], [1, "journal-category-pills"], ["type", "button", 1, "journal-filter-pill", 3, "is-active"], [2, "position", "relative", "min-width", "220px"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 2, "position", "absolute", "left", "12px", "top", "50%", "transform", "translateY(-50%)", "color", "var(--muted-foreground)", "pointer-events", "none"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], ["type", "search", "placeholder", "Search articles...", 2, "width", "100%", "height", "40px", "padding", "8px 14px 8px 36px", "border-radius", "9999px", "border", "1px solid var(--border)", "background", "var(--card)", "font-size", "12px", "color", "var(--foreground)", "outline", "none", "transition", "border-color .2s ease", "font-family", "var(--font-sans)", 3, "input", "value"], [1, "journal-cards-grid"], [1, "journal-empty-state"], [1, "journal-mission-strip"], [1, "journal-mission-box"], [1, "journal-mission-badges"], [1, "journal-section-header"], [2, "font-size", "11px", "font-weight", "700", "text-transform", "uppercase", "letter-spacing", ".12em", "color", "var(--xyraa-gold,#C4973A)"], [1, "journal-featured-card", 3, "routerLink"], [1, "journal-featured-media"], ["loading", "lazy", 1, "journal-featured-image", 3, "src", "alt"], [1, "journal-category-badge"], [1, "journal-featured-content"], [1, "journal-article-meta-row"], [1, "journal-featured-title"], [1, "journal-featured-excerpt"], [1, "journal-author-row"], [2, "display", "flex", "align-items", "center", "gap", "10px"], [2, "width", "34px", "height", "34px", "border-radius", "50%", "background", "#5F0819", "color", "#FAF7F2", "display", "flex", "align-items", "center", "justify-content", "center", "font-size", "12px", "font-weight", "700"], [2, "display", "block", "font-size", "13px", "font-weight", "600", "color", "var(--foreground)"], [2, "font-size", "11px", "color", "var(--muted-foreground)"], [1, "journal-read-link"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "journal-arrow-icon"], ["d", "M7 17 17 7"], ["d", "M7 7h10v10"], ["type", "button", 1, "journal-filter-pill", 3, "click"], [1, "journal-card", 3, "routerLink"], [1, "journal-card-media"], ["loading", "lazy", 1, "journal-card-image", 3, "src", "alt"], [1, "journal-card-category-badge"], [1, "journal-card-body"], [1, "journal-card-meta"], [1, "journal-card-title"], [1, "journal-card-excerpt"], [1, "journal-card-footer"], [1, "journal-card-author"], [1, "journal-card-cta"], [2, "font-size", "16px", "font-weight", "600", "margin-bottom", "6px"], [2, "font-size", "13px", "color", "var(--muted-foreground)", "margin-bottom", "16px"], ["type", "button", 1, "journal-reset-btn", 3, "click"]], template: function JournalListComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "span", 4);
        i02.\u0275\u0275text(5, "Wellness insights");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(6, "h1");
        i02.\u0275\u0275text(7, "The XYRAA Journal");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(8, "p", 5);
        i02.\u0275\u0275text(9, "A considered space for intimate wellness, personal care and living with confidence.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(10, "p", 6);
        i02.\u0275\u0275text(11, "Expert perspectives, practical guides and honest conversations designed to help you feel informed, comfortable and fully yourself.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(12, "div", 7)(13, "span");
        i02.\u0275\u0275text(14, "\u2713 Evidence-led");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(15, "span");
        i02.\u0275\u0275text(16, "\u2713 Expert authored");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(17, "span");
        i02.\u0275\u0275text(18, "\u2713 Private by design");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(19, "div", 8);
        i02.\u0275\u0275element(20, "img", 9);
        i02.\u0275\u0275elementStart(21, "span");
        i02.\u0275\u0275text(22, "Thoughtful care, beautifully considered.");
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275elementStart(23, "div", 10);
        i02.\u0275\u0275conditionalCreate(24, JournalListComponent_Conditional_24_Template, 37, 12, "div", 11);
        i02.\u0275\u0275elementStart(25, "div", 12)(26, "div", 13)(27, "div", 14);
        i02.\u0275\u0275repeaterCreate(28, JournalListComponent_For_29_Template, 2, 3, "button", 15, i02.\u0275\u0275repeaterTrackByIdentity);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(30, "div", 16);
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(31, "svg", 17);
        i02.\u0275\u0275element(32, "circle", 18)(33, "path", 19);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(34, "input", 20);
        i02.\u0275\u0275listener("input", function JournalListComponent_Template_input_input_34_listener($event) {
          return ctx.onSearch($event);
        });
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275conditionalCreate(35, JournalListComponent_Conditional_35_Template, 3, 0, "div", 21)(36, JournalListComponent_Conditional_36_Template, 7, 0, "div", 22);
        i02.\u0275\u0275elementStart(37, "div", 23)(38, "div", 24)(39, "span", 4);
        i02.\u0275\u0275text(40, "Our editorial promise");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(41, "h3");
        i02.\u0275\u0275text(42, "Education rooted in care.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(43, "p");
        i02.\u0275\u0275text(44, "Every article published in the XYRAA Journal is written by healthcare professionals and wellness educators \u2014 because your well-being deserves expert guidance.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(45, "div", 25)(46, "span");
        i02.\u0275\u0275text(47, "Expert authored");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(48, "span");
        i02.\u0275\u0275text(49, "Evidence-based");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(50, "span");
        i02.\u0275\u0275text(51, "Culturally informed");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(52, "span");
        i02.\u0275\u0275text(53, "Privacy-centred");
        i02.\u0275\u0275elementEnd()()()()()();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(24);
        i02.\u0275\u0275conditional(ctx.featured() ? 24 : -1);
        i02.\u0275\u0275advance(4);
        i02.\u0275\u0275repeater(ctx.categoryOptions);
        i02.\u0275\u0275advance(6);
        i02.\u0275\u0275property("value", ctx.searchQ());
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.visibleArticles().length > 0 ? 35 : 36);
      }
    }, dependencies: [RouterLink, CommonModule], styles: ["\n.journal-editorial-hero[_ngcontent-%COMP%] {\n  background: var(--%NS%card);\n  border-bottom: 1px solid var(--%NS%border);\n}\n.journal-editorial-hero-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 64px;\n  align-items: center;\n  padding-block: 64px;\n}\n.journal-editorial-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font: 500 clamp(42px, 5vw, 66px)/1.02 var(--%NS%font-display);\n  margin: 14px 0 18px;\n  color: var(--%NS%foreground);\n}\n.journal-hero-subtitle[_ngcontent-%COMP%] {\n  font: italic 500 22px/1.35 var(--%NS%font-display);\n  max-width: 540px;\n  margin-bottom: 16px;\n  color: var(--%NS%primary);\n}\n.journal-hero-description[_ngcontent-%COMP%] {\n  max-width: 560px;\n  color: var(--%NS%muted-foreground);\n  font-size: 15px;\n  line-height: 1.75;\n}\n.journal-hero-trust[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 20px;\n  flex-wrap: wrap;\n  margin-top: 30px;\n  color: var(--%NS%foreground);\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: .04em;\n  text-transform: uppercase;\n}\n.journal-hero-trust[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-letter {\n  color: var(--%NS%primary);\n}\n.journal-editorial-media[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 360px;\n  overflow: hidden;\n  border-radius: var(--%NS%radius);\n  background: var(--%NS%muted);\n}\n.journal-editorial-media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  min-height: 360px;\n  object-fit: cover;\n  display: block;\n}\n.journal-editorial-media[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 18px;\n  bottom: 18px;\n  background: var(--%NS%background);\n  padding: 10px 14px;\n  font: italic 15px var(--%NS%font-display);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, .08);\n}\n@media (max-width: 800px) {\n  .journal-editorial-hero-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 34px;\n    padding-block: 48px;\n  }\n  .journal-editorial-media[_ngcontent-%COMP%] {\n    min-height: 280px;\n  }\n  .journal-editorial-media[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    min-height: 280px;\n  }\n  .journal-hero-trust[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n}\n/*# sourceMappingURL=journal-list.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(JournalListComponent, [{
    type: Component,
    args: [{ selector: "app-journal-list", standalone: true, imports: [RouterLink, CommonModule], template: `<div class="journal-page-main">

  <!-- Hero -->
  <div class="journal-editorial-hero">
    <div class="wrap journal-editorial-hero-grid">
      <div class="journal-editorial-copy">
        <span class="eyebrow">Wellness insights</span>
        <h1>The XYRAA Journal</h1>
        <p class="journal-hero-subtitle">A considered space for intimate wellness, personal care and living with confidence.</p>
        <p class="journal-hero-description">Expert perspectives, practical guides and honest conversations designed to help you feel informed, comfortable and fully yourself.</p>
        <div class="journal-hero-trust">
          <span>\u2713 Evidence-led</span><span>\u2713 Expert authored</span><span>\u2713 Private by design</span>
        </div>
      </div>
      <div class="journal-editorial-media">
        <img src="assets/xyraa-wellness.jpg" alt="A calm XYRAA wellness ritual" />
        <span>Thoughtful care, beautifully considered.</span>
      </div>
    </div>
  </div>

  <div class="wrap" style="padding-block:50px 80px;">

    <!-- Featured Article -->
    @if (featured()) {
      <div class="journal-featured-section">
        <div class="journal-section-header">
          <span style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--xyraa-gold,#C4973A);">Featured article</span>
          <h2>Editor's Pick</h2>
        </div>
        <a [routerLink]="['/journal', featured()!.slug]" class="journal-featured-card">
          <div class="journal-featured-media">
            <img [src]="featured()!.image || 'assets/xyraa-wellness.jpg'" [alt]="featured()!.title" class="journal-featured-image" loading="lazy" />
            <span class="journal-category-badge">{{ featured()!.category }}</span>
          </div>
          <div class="journal-featured-content">
            <div class="journal-article-meta-row">
              <span>{{ formatDate(featured()!.date) }}</span>
              <span>\xB7</span>
              <span>{{ featured()!.readTime }} min read</span>
            </div>
            <h2 class="journal-featured-title">{{ featured()!.title }}</h2>
            <p class="journal-featured-excerpt">{{ featured()!.excerpt }}</p>
            <div class="journal-author-row">
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:34px;height:34px;border-radius:50%;background:#5F0819;color:#FAF7F2;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;">
                  {{ featured()!.author.charAt(0) }}
                </div>
                <div>
                  <span style="display:block;font-size:13px;font-weight:600;color:var(--foreground);">{{ featured()!.author }}</span>
                  <span style="font-size:11px;color:var(--muted-foreground);">Wellness contributor</span>
                </div>
              </div>
              <span class="journal-read-link">
                Read article
                <svg xmlns="http://www.w3.org/2000/svg" class="journal-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
              </span>
            </div>
          </div>
        </a>
      </div>
    }

    <!-- Filter + Search -->
    <div class="journal-filter-section">
      <div class="journal-filter-bar">
        <div class="journal-category-pills">
          @for (cat of categoryOptions; track cat) {
            <button
              type="button"
              class="journal-filter-pill"
              [class.is-active]="activeCategory() === cat"
              (click)="setCategory(cat)"
            >{{ cat }}</button>
          }
        </div>
        <div style="position:relative;min-width:220px;">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--muted-foreground);pointer-events:none;"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input
            type="search"
            [value]="searchQ()"
            (input)="onSearch($event)"
            placeholder="Search articles..."
            style="width:100%;height:40px;padding:8px 14px 8px 36px;border-radius:9999px;border:1px solid var(--border);background:var(--card);font-size:12px;color:var(--foreground);outline:none;transition:border-color .2s ease;font-family:var(--font-sans);"
          />
        </div>
      </div>
    </div>

    <!-- Article Cards Grid -->
    @if (visibleArticles().length > 0) {
      <div class="journal-cards-grid">
        @for (a of visibleArticles(); track a.slug) {
          <a [routerLink]="['/journal', a.slug]" class="journal-card">
            <div class="journal-card-media">
              <img [src]="a.image || 'assets/xyraa-wellness.jpg'" [alt]="a.title" class="journal-card-image" loading="lazy" />
              <span class="journal-card-category-badge">{{ a.category }}</span>
            </div>
            <div class="journal-card-body">
              <div class="journal-card-meta">
                <span>{{ formatDate(a.date) }}</span>
                <span>\xB7</span>
                <span>{{ a.readTime }} min read</span>
              </div>
              <h3 class="journal-card-title">{{ a.title }}</h3>
              <p class="journal-card-excerpt">{{ a.excerpt }}</p>
              <div class="journal-card-footer">
                <span class="journal-card-author">By {{ a.author }}</span>
                <span class="journal-card-cta">
                  Read
                  <svg xmlns="http://www.w3.org/2000/svg" class="journal-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
                </span>
              </div>
            </div>
          </a>
        }
      </div>
    } @else {
      <div class="journal-empty-state">
        <p style="font-size:16px;font-weight:600;margin-bottom:6px;">No articles found</p>
        <p style="font-size:13px;color:var(--muted-foreground);margin-bottom:16px;">Try a different category or search term.</p>
        <button type="button" class="journal-reset-btn" (click)="resetFilters()">Clear filters</button>
      </div>
    }

    <!-- Mission Box -->
    <div class="journal-mission-strip">
      <div class="journal-mission-box">
        <span class="eyebrow">Our editorial promise</span>
        <h3>Education rooted in care.</h3>
        <p>Every article published in the XYRAA Journal is written by healthcare professionals and wellness educators \u2014 because your well-being deserves expert guidance.</p>
        <div class="journal-mission-badges">
          <span>Expert authored</span>
          <span>Evidence-based</span>
          <span>Culturally informed</span>
          <span>Privacy-centred</span>
        </div>
      </div>
    </div>
  </div>
</div>
`, styles: ["/* projects/journal/src/app/journal-list/journal-list.component.css */\n.journal-editorial-hero {\n  background: var(--card);\n  border-bottom: 1px solid var(--border);\n}\n.journal-editorial-hero-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 64px;\n  align-items: center;\n  padding-block: 64px;\n}\n.journal-editorial-copy h1 {\n  font: 500 clamp(42px, 5vw, 66px)/1.02 var(--font-display);\n  margin: 14px 0 18px;\n  color: var(--foreground);\n}\n.journal-hero-subtitle {\n  font: italic 500 22px/1.35 var(--font-display);\n  max-width: 540px;\n  margin-bottom: 16px;\n  color: var(--primary);\n}\n.journal-hero-description {\n  max-width: 560px;\n  color: var(--muted-foreground);\n  font-size: 15px;\n  line-height: 1.75;\n}\n.journal-hero-trust {\n  display: flex;\n  gap: 20px;\n  flex-wrap: wrap;\n  margin-top: 30px;\n  color: var(--foreground);\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: .04em;\n  text-transform: uppercase;\n}\n.journal-hero-trust span:first-letter {\n  color: var(--primary);\n}\n.journal-editorial-media {\n  position: relative;\n  min-height: 360px;\n  overflow: hidden;\n  border-radius: var(--radius);\n  background: var(--muted);\n}\n.journal-editorial-media img {\n  width: 100%;\n  height: 100%;\n  min-height: 360px;\n  object-fit: cover;\n  display: block;\n}\n.journal-editorial-media span {\n  position: absolute;\n  right: 18px;\n  bottom: 18px;\n  background: var(--background);\n  padding: 10px 14px;\n  font: italic 15px var(--font-display);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, .08);\n}\n@media (max-width: 800px) {\n  .journal-editorial-hero-grid {\n    grid-template-columns: 1fr;\n    gap: 34px;\n    padding-block: 48px;\n  }\n  .journal-editorial-media {\n    min-height: 280px;\n  }\n  .journal-editorial-media img {\n    min-height: 280px;\n  }\n  .journal-hero-trust {\n    gap: 12px;\n  }\n}\n/*# sourceMappingURL=journal-list.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(JournalListComponent, { className: "JournalListComponent", filePath: "projects/journal/src/app/journal-list/journal-list.component.ts", lineNumber: 13 });
})();

// projects/journal/src/app/journal-detail/journal-detail.component.ts
import { Component as Component2, signal as signal3, inject as inject2 } from "@angular/core";
import { ActivatedRoute, RouterLink as RouterLink2 } from "@angular/router";
import * as i03 from "@angular/core";
function JournalDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 0)(1, "nav", 2)(2, "a", 3);
    i03.\u0275\u0275text(3, "\u2190 Back to Journal");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(4, "span", 4);
    i03.\u0275\u0275text(5);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(6, "h1", 5);
    i03.\u0275\u0275text(7);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(8, "div", 6)(9, "span", 7);
    i03.\u0275\u0275text(10);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(11, "span");
    i03.\u0275\u0275text(12, "\xB7");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(13, "span");
    i03.\u0275\u0275text(14);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(15, "span");
    i03.\u0275\u0275text(16, "\xB7");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(17, "span");
    i03.\u0275\u0275text(18);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(19, "div", 8);
    i03.\u0275\u0275element(20, "img", 9);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(21, "div", 10)(22, "p", 11);
    i03.\u0275\u0275text(23);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(24, "p", 12);
    i03.\u0275\u0275text(25, "Intimate wellness is a vital but often overlooked aspect of overall health. At XYRAA, we believe that every person deserves access to premium, safe, and effective products that support their wellbeing with dignity and discretion.");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(26, "h2", 13);
    i03.\u0275\u0275text(27, "Understanding Your Needs");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(28, "p", 12);
    i03.\u0275\u0275text(29, "Every individual's wellness journey is unique. Our products are formulated with body-safe, NAFDAC-conscious ingredients that work with your body's natural chemistry \u2014 not against it.");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(30, "p", 12);
    i03.\u0275\u0275text(31, "From pH-balanced feminine care to premium lubricants and protective options, the XYRAA range has been carefully curated to meet the diverse needs of our customers across Nigeria.");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(32, "div", 14)(33, "p", 15);
    i03.\u0275\u0275text(34, '"Confidence starts with care \u2014 and care starts with choosing products you can trust."');
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(35, "p", 16);
    i03.\u0275\u0275text(36, "\u2014 The XYRAA Team");
    i03.\u0275\u0275elementEnd()()();
    i03.\u0275\u0275elementStart(37, "div", 17)(38, "a", 18);
    i03.\u0275\u0275text(39, "\u2190 All Articles");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(40, "a", 19);
    i03.\u0275\u0275text(41, "Shop XYRAA");
    i03.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const a_r1 = ctx;
    const ctx_r1 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance(5);
    i03.\u0275\u0275textInterpolate(a_r1.category);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(a_r1.title);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(a_r1.author);
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275textInterpolate(ctx_r1.formatDate(a_r1.date));
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275textInterpolate1("", a_r1.readTime, " min read");
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275property("src", a_r1.image || "assets/xyraa-wellness.jpg")("alt", a_r1.title);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(a_r1.excerpt);
  }
}
function JournalDetailComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 1)(1, "h3");
    i03.\u0275\u0275text(2, "Article not found");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(3, "a", 20);
    i03.\u0275\u0275text(4, "Back to Journal");
    i03.\u0275\u0275elementEnd()();
  }
}
var JournalDetailComponent = class _JournalDetailComponent {
  constructor() {
    this.journalService = inject2(JournalService);
    this.route = inject2(ActivatedRoute);
    this.article = signal3(
      null,
      ...ngDevMode ? [{ debugName: "article" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.route.paramMap.subscribe((p) => {
      this.article.set(this.journalService.getBySlug(p.get("slug") || "") || null);
    });
  }
  formatDate(d) {
    return new Date(d).toLocaleDateString("en-NG", { year: "numeric", month: "long", day: "numeric" });
  }
  static {
    this.\u0275fac = function JournalDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _JournalDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _JournalDetailComponent, selectors: [["app-journal-detail"]], decls: 3, vars: 1, consts: [[1, "wrap", 2, "max-width", "760px", "margin", "0 auto", "padding", "3rem 1.5rem"], [1, "wrap", "empty-state", 2, "padding", "4rem 0", "text-align", "center"], [2, "font-size", "0.8rem", "color", "var(--muted-foreground)", "margin-bottom", "2rem"], ["routerLink", "/journal", 2, "color", "inherit", "text-decoration", "none"], [1, "badge", "badge-neutral", 2, "margin-bottom", "1rem", "display", "inline-block"], [2, "font-family", "var(--font-display)", "font-size", "clamp(1.75rem,4vw,2.5rem)", "font-weight", "600", "line-height", "1.2", "margin-bottom", "1rem"], [2, "display", "flex", "align-items", "center", "gap", "1rem", "font-size", "0.82rem", "color", "var(--muted-foreground)", "margin-bottom", "2rem", "padding-bottom", "2rem", "border-bottom", "1px solid var(--border)"], [2, "font-weight", "600", "color", "var(--foreground)"], [2, "height", "360px", "border-radius", "12px", "overflow", "hidden", "margin-bottom", "2.5rem", "background", "var(--muted)", "border", "1px solid var(--border)"], [2, "width", "100%", "height", "100%", "object-fit", "cover", "display", "block", 3, "src", "alt"], [1, "article-body"], [2, "font-size", "1.1rem", "font-weight", "500", "line-height", "1.8", "margin-bottom", "1.5rem", "color", "var(--foreground)"], [2, "color", "var(--muted-foreground)", "line-height", "1.9", "margin-bottom", "1.5rem"], [2, "font-family", "var(--font-display)", "font-size", "1.5rem", "font-weight", "600", "margin", "2rem 0 1rem"], [2, "background", "oklch(0.32 0.135 20)", "color", "white", "border-radius", "var(--radius)", "padding", "2rem", "margin", "2rem 0"], [2, "font-family", "var(--font-display)", "font-style", "italic", "font-size", "1.2rem", "line-height", "1.6"], [2, "font-size", "0.82rem", "margin-top", "0.75rem", "opacity", "0.7"], [2, "margin-top", "3rem", "padding-top", "2rem", "border-top", "1px solid var(--border)", "display", "flex", "justify-content", "space-between", "align-items", "center", "flex-wrap", "wrap", "gap", "1rem"], ["routerLink", "/journal", 1, "btn", "btn-ghost"], ["routerLink", "/shop", 1, "btn", "btn-primary"], ["routerLink", "/journal", 1, "btn", "btn-primary", 2, "margin-top", "1rem"]], template: function JournalDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        i03.\u0275\u0275elementStart(0, "div");
        i03.\u0275\u0275conditionalCreate(1, JournalDetailComponent_Conditional_1_Template, 42, 8, "div", 0)(2, JournalDetailComponent_Conditional_2_Template, 5, 0, "div", 1);
        i03.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        i03.\u0275\u0275advance();
        i03.\u0275\u0275conditional((tmp_0_0 = ctx.article()) ? 1 : 2, tmp_0_0);
      }
    }, dependencies: [RouterLink2], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(JournalDetailComponent, [{
    type: Component2,
    args: [{ selector: "app-journal-detail", standalone: true, imports: [RouterLink2], template: `<div>
  @if (article(); as a) {
    <div class="wrap" style="max-width:760px;margin:0 auto;padding:3rem 1.5rem;">
      <nav style="font-size:0.8rem;color:var(--muted-foreground);margin-bottom:2rem;">
        <a routerLink="/journal" style="color:inherit;text-decoration:none;">\u2190 Back to Journal</a>
      </nav>
      <span class="badge badge-neutral" style="margin-bottom:1rem;display:inline-block;">{{ a.category }}</span>
      <h1 style="font-family:var(--font-display);font-size:clamp(1.75rem,4vw,2.5rem);font-weight:600;line-height:1.2;margin-bottom:1rem;">{{ a.title }}</h1>
      <div style="display:flex;align-items:center;gap:1rem;font-size:0.82rem;color:var(--muted-foreground);margin-bottom:2rem;padding-bottom:2rem;border-bottom:1px solid var(--border);">
        <span style="font-weight:600;color:var(--foreground);">{{ a.author }}</span>
        <span>\xB7</span>
        <span>{{ formatDate(a.date) }}</span>
        <span>\xB7</span>
        <span>{{ a.readTime }} min read</span>
      </div>
      <div style="height:360px;border-radius:12px;overflow:hidden;margin-bottom:2.5rem;background:var(--muted);border:1px solid var(--border);">
        <img [src]="a.image || 'assets/xyraa-wellness.jpg'" [alt]="a.title" style="width:100%;height:100%;object-fit:cover;display:block;" />
      </div>
      <div class="article-body">
        <p style="font-size:1.1rem;font-weight:500;line-height:1.8;margin-bottom:1.5rem;color:var(--foreground);">{{ a.excerpt }}</p>
        <p style="color:var(--muted-foreground);line-height:1.9;margin-bottom:1.5rem;">Intimate wellness is a vital but often overlooked aspect of overall health. At XYRAA, we believe that every person deserves access to premium, safe, and effective products that support their wellbeing with dignity and discretion.</p>
        <h2 style="font-family:var(--font-display);font-size:1.5rem;font-weight:600;margin:2rem 0 1rem;">Understanding Your Needs</h2>
        <p style="color:var(--muted-foreground);line-height:1.9;margin-bottom:1.5rem;">Every individual's wellness journey is unique. Our products are formulated with body-safe, NAFDAC-conscious ingredients that work with your body's natural chemistry \u2014 not against it.</p>
        <p style="color:var(--muted-foreground);line-height:1.9;margin-bottom:1.5rem;">From pH-balanced feminine care to premium lubricants and protective options, the XYRAA range has been carefully curated to meet the diverse needs of our customers across Nigeria.</p>
        <div style="background:oklch(0.32 0.135 20);color:white;border-radius:var(--radius);padding:2rem;margin:2rem 0;">
          <p style="font-family:var(--font-display);font-style:italic;font-size:1.2rem;line-height:1.6;">"Confidence starts with care \u2014 and care starts with choosing products you can trust."</p>
          <p style="font-size:0.82rem;margin-top:0.75rem;opacity:0.7;">\u2014 The XYRAA Team</p>
        </div>
      </div>
      <div style="margin-top:3rem;padding-top:2rem;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
        <a routerLink="/journal" class="btn btn-ghost">\u2190 All Articles</a>
        <a routerLink="/shop" class="btn btn-primary">Shop XYRAA</a>
      </div>
    </div>
  } @else {
    <div class="wrap empty-state" style="padding:4rem 0;text-align:center;"><h3>Article not found</h3><a routerLink="/journal" class="btn btn-primary" style="margin-top:1rem;">Back to Journal</a></div>
  }
</div>\r
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(JournalDetailComponent, { className: "JournalDetailComponent", filePath: "projects/journal/src/app/journal-detail/journal-detail.component.ts", lineNumber: 11 });
})();

// projects/journal/src/app/app.routes.ts
var JOURNAL_ROUTES = [
  { path: "", component: JournalListComponent },
  { path: ":slug", component: JournalDetailComponent },
  { path: "journal", component: JournalListComponent },
  { path: "journal/:slug", component: JournalDetailComponent }
];
export {
  JOURNAL_ROUTES
};
//# sourceMappingURL=Module.js.map
