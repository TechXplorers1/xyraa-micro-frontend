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

// projects/auth/src/app/login/login.component.ts
import { Component, signal as signal2, inject } from "@angular/core";
import { RouterLink, Router } from "@angular/router";
import { FormsModule } from "@angular/forms";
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

// projects/auth/src/app/login/login.component.ts
import * as i02 from "@angular/core";
import * as i1 from "@angular/forms";
import * as i2 from "@angular/common";
function LoginComponent_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 17);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(1, "svg", 43);
    i02.\u0275\u0275element(2, "circle", 44)(3, "line", 45)(4, "line", 46);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r0.error(), " ");
  }
}
function LoginComponent_div_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 20)(1, "label", 47);
    i02.\u0275\u0275text(2, "Email address");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "input", 48);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_44_Template_input_ngModelChange_3_listener($event) {
      i02.\u0275\u0275restoreView(_r2);
      const ctx_r0 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r0.form.email, $event) || (ctx_r0.form.email = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r0.form.email);
    i02.\u0275\u0275control();
  }
}
function LoginComponent_div_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 20)(1, "label", 49);
    i02.\u0275\u0275text(2, "Phone number");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "input", 50);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function LoginComponent_div_45_Template_input_ngModelChange_3_listener($event) {
      i02.\u0275\u0275restoreView(_r3);
      const ctx_r0 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r0.form.phone, $event) || (ctx_r0.form.phone = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r0.form.phone);
    i02.\u0275\u0275control();
  }
}
function LoginComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 27);
    i02.\u0275\u0275element(1, "path", 51)(2, "line", 52);
    i02.\u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 27);
    i02.\u0275\u0275element(1, "path", 53)(2, "circle", 54);
    i02.\u0275\u0275elementEnd();
  }
}
function LoginComponent_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "p", 42);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(ctx_r0.demoHint());
  }
}
var LoginComponent = class _LoginComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.router = inject(Router);
    this.form = { email: "", phone: "", password: "" };
    this.authMethod = "email";
    this.error = signal2(
      "",
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal2(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.showPassword = false;
    this.demoHint = signal2(
      "",
      ...ngDevMode ? [{ debugName: "demoHint" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  fillDemo(type) {
    if (type === "admin") {
      this.form.email = "admin@xyraa.ng";
      this.form.password = "demo1234";
      this.demoHint.set('Administrator credentials loaded. Click "Sign in" to access the Admin Dashboard.');
    } else {
      this.form.email = "customer@xyraa.ng";
      this.form.password = "demo1234";
      this.demoHint.set('Customer credentials loaded. Click "Sign in" to access your account.');
    }
    this.error.set("");
  }
  setMethod(method) {
    this.authMethod = method;
    this.error.set("");
  }
  handleSubmit(e) {
    e.preventDefault();
    const identifier = this.authMethod === "email" ? this.form.email.trim() : this.form.phone.trim();
    if (!identifier) {
      this.error.set(`Please enter your ${this.authMethod === "email" ? "email address" : "phone number"}.`);
      return;
    }
    if (!this.form.password) {
      this.error.set("Please enter your password.");
      return;
    }
    this.loading.set(true);
    this.error.set("");
    this.demoHint.set("");
    setTimeout(() => {
      const ok = this.auth.login(identifier, this.form.password);
      if (ok) {
        const user = this.auth.getUser();
        this.router.navigate([user?.role === "admin" ? "/admin" : "/"]);
      } else {
        this.error.set("Invalid credentials. Please try again.");
      }
      this.loading.set(false);
    }, 900);
  }
  static {
    this.\u0275fac = function LoginComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _LoginComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], decls: 81, vars: 14, consts: [[1, "auth-page"], [1, "auth-visual"], ["src", "assets/xyraa-wellness.jpg", "alt", "XYRAA intimate wellness ritual", 1, "auth-visual-image"], [1, "auth-visual-overlay"], [1, "auth-brand-content"], ["routerLink", "/", 1, "auth-brand-logo"], ["src", "assets/xyraa-logo-light.png", "alt", "XYRAA"], [1, "auth-brand-badge"], [1, "auth-trust-list"], [1, "auth-form-col"], [1, "auth-form-wrap"], ["routerLink", "/", 1, "auth-back-link", 2, "display", "inline-flex", "align-items", "center", "gap", "8px", "font-size", "12px", "font-weight", "600", "text-transform", "uppercase", "letter-spacing", ".06em", "color", "var(--muted-foreground)", "margin-bottom", "36px", "text-decoration", "none", "transition", "color .2s ease"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M19 12H5M12 19l-7-7 7-7"], [1, "auth-eyebrow"], [1, "auth-method-toggle"], ["type", "button", 3, "click"], [2, "background", "rgba(220,38,38,.08)", "color", "#dc2626", "border", "1px solid rgba(220,38,38,.2)", "padding", "12px 16px", "border-radius", "6px", "font-size", "13px", "margin-bottom", "16px", "display", "flex", "align-items", "center", "gap", "8px"], [2, "display", "flex", "flex-direction", "column", "gap", "0", 3, "ngSubmit"], ["class", "form-group", 4, "ngIf"], [1, "form-group"], ["for", "login-password"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center"], ["href", "#", 1, "forgot-link"], [2, "position", "relative"], ["id", "login-password", "name", "password", "placeholder", "Your password", "required", "", "autocomplete", "current-password", 2, "padding-right", "46px", 3, "ngModelChange", "type", "ngModel"], ["type", "button", 2, "position", "absolute", "right", "14px", "top", "50%", "transform", "translateY(-50%)", "background", "transparent", "border", "0", "color", "var(--muted-foreground)", "cursor", "pointer", "padding", "0", "display", "flex", "align-items", "center", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "remember-row"], ["type", "checkbox", "checked", ""], ["type", "submit", 1, "auth-submit", 2, "margin-top", "8px", 3, "disabled"], [2, "text-align", "center", "margin-top", "24px", "font-size", "13px", "color", "var(--muted-foreground)"], ["routerLink", "/register", 2, "color", "#5F0819", "font-weight", "700"], [2, "margin-top", "28px", "padding", "16px", "background", "var(--muted)", "border-radius", "6px", "border", "1px solid var(--border)"], [2, "font-size", "11px", "font-weight", "700", "text-transform", "uppercase", "letter-spacing", ".08em", "color", "var(--muted-foreground)", "margin-bottom", "10px"], [2, "display", "flex", "gap", "8px", "flex-wrap", "wrap"], ["type", "button", 1, "demo-btn", 2, "padding", "7px 14px", "border-radius", "4px", "border", "1px solid var(--border)", "background", "var(--card)", "font-size", "12px", "font-weight", "600", "color", "var(--foreground)", "cursor", "pointer", "transition", "all .2s ease", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "13", "height", "13", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 2, "vertical-align", "middle", "margin-right", "4px"], ["cx", "12", "cy", "8", "r", "5"], ["d", "M20 21a8 8 0 0 0-16 0"], ["type", "button", 1, "demo-btn", 2, "padding", "7px 14px", "border-radius", "4px", "border", "1px solid #5F0819", "background", "oklch(0.32 0.135 20 / .06)", "font-size", "12px", "font-weight", "600", "color", "#5F0819", "cursor", "pointer", "transition", "all .2s ease", 3, "click"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], [2, "margin-top", "8px", "font-size", "11px", "color", "#5F0819", "background", "oklch(0.32 0.135 20 / .06)", "padding", "6px 10px", "border-radius", "4px"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["cx", "12", "cy", "12", "r", "10"], ["x1", "12", "x2", "12", "y1", "8", "y2", "12"], ["x1", "12", "x2", "12.01", "y1", "16", "y2", "16"], ["for", "login-email"], ["id", "login-email", "type", "email", "name", "email", "placeholder", "you@example.com", "required", "", "autocomplete", "email", 3, "ngModelChange", "ngModel"], ["for", "login-phone"], ["id", "login-phone", "type", "tel", "name", "phone", "placeholder", "0800 000 0000", "autocomplete", "tel", 3, "ngModelChange", "ngModel"], ["d", "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"], ["x1", "1", "x2", "23", "y1", "1", "y2", "23"], ["d", "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"], ["cx", "12", "cy", "12", "r", "3"]], template: function LoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        i02.\u0275\u0275element(2, "img", 2)(3, "div", 3);
        i02.\u0275\u0275elementStart(4, "div", 4)(5, "a", 5);
        i02.\u0275\u0275element(6, "img", 6);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(7, "span", 7);
        i02.\u0275\u0275text(8, "XYRAA");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(9, "h1");
        i02.\u0275\u0275text(10, "Confidence.");
        i02.\u0275\u0275element(11, "br");
        i02.\u0275\u0275text(12, "Wellness.");
        i02.\u0275\u0275element(13, "br");
        i02.\u0275\u0275elementStart(14, "em");
        i02.\u0275\u0275text(15, "Connection.");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(16, "p");
        i02.\u0275\u0275text(17, "Premium intimate wellness and personal care designed for confidence, comfort and everyday well-being.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(18, "div", 8)(19, "span");
        i02.\u0275\u0275text(20, "\u2713 100% Discreet Delivery");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(21, "span");
        i02.\u0275\u0275text(22, "\u2713 End-to-End Privacy");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(23, "span");
        i02.\u0275\u0275text(24, "\u2713 Crave Lab Formulation");
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275elementStart(25, "div", 9)(26, "div", 10)(27, "a", 11);
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(28, "svg", 12);
        i02.\u0275\u0275element(29, "path", 13);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(30, " Back to store ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(31, "span", 14);
        i02.\u0275\u0275text(32, "WELCOME BACK");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(33, "h2");
        i02.\u0275\u0275text(34, "Sign in to your account");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(35, "p");
        i02.\u0275\u0275text(36, "Access your orders, saved products and account history.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(37, "div", 15)(38, "button", 16);
        i02.\u0275\u0275listener("click", function LoginComponent_Template_button_click_38_listener() {
          return ctx.setMethod("email");
        });
        i02.\u0275\u0275text(39, "Email");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(40, "button", 16);
        i02.\u0275\u0275listener("click", function LoginComponent_Template_button_click_40_listener() {
          return ctx.setMethod("phone");
        });
        i02.\u0275\u0275text(41, "Phone");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275conditionalCreate(42, LoginComponent_Conditional_42_Template, 6, 1, "div", 17);
        i02.\u0275\u0275elementStart(43, "form", 18);
        i02.\u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_43_listener($event) {
          return ctx.handleSubmit($event);
        });
        i02.\u0275\u0275template(44, LoginComponent_div_44_Template, 4, 1, "div", 19)(45, LoginComponent_div_45_Template, 4, 1, "div", 19);
        i02.\u0275\u0275elementStart(46, "div", 20)(47, "label", 21)(48, "span", 22);
        i02.\u0275\u0275text(49, " Password ");
        i02.\u0275\u0275elementStart(50, "a", 23);
        i02.\u0275\u0275text(51, "Forgot password?");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(52, "div", 24)(53, "input", 25);
        i02.\u0275\u0275controlCreate();
        i02.\u0275\u0275twoWayListener("ngModelChange", function LoginComponent_Template_input_ngModelChange_53_listener($event) {
          i02.\u0275\u0275twoWayBindingSet(ctx.form.password, $event) || (ctx.form.password = $event);
          return $event;
        });
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(54, "button", 26);
        i02.\u0275\u0275listener("click", function LoginComponent_Template_button_click_54_listener() {
          return ctx.showPassword = !ctx.showPassword;
        });
        i02.\u0275\u0275conditionalCreate(55, LoginComponent_Conditional_55_Template, 3, 0, "svg", 27)(56, LoginComponent_Conditional_56_Template, 3, 0, "svg", 27);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(57, "label", 28);
        i02.\u0275\u0275element(58, "input", 29);
        i02.\u0275\u0275elementStart(59, "span");
        i02.\u0275\u0275text(60, "Remember me");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(61, "button", 30);
        i02.\u0275\u0275text(62);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(63, "p", 31);
        i02.\u0275\u0275text(64, " Don't have an account? ");
        i02.\u0275\u0275elementStart(65, "a", 32);
        i02.\u0275\u0275text(66, "Create one free");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(67, "div", 33)(68, "p", 34);
        i02.\u0275\u0275text(69, "Quick Demo Access");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(70, "div", 35)(71, "button", 36);
        i02.\u0275\u0275listener("click", function LoginComponent_Template_button_click_71_listener() {
          return ctx.fillDemo("customer");
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(72, "svg", 37);
        i02.\u0275\u0275element(73, "circle", 38)(74, "path", 39);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(75, " Customer Demo ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(76, "button", 40);
        i02.\u0275\u0275listener("click", function LoginComponent_Template_button_click_76_listener() {
          return ctx.fillDemo("admin");
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(77, "svg", 37);
        i02.\u0275\u0275element(78, "path", 41);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(79, " Admin Demo ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275conditionalCreate(80, LoginComponent_Conditional_80_Template, 2, 1, "p", 42);
        i02.\u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(38);
        i02.\u0275\u0275classProp("active", ctx.authMethod === "email");
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275classProp("active", ctx.authMethod === "phone");
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275conditional(ctx.error() ? 42 : -1);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275property("ngIf", ctx.authMethod === "email");
        i02.\u0275\u0275advance();
        i02.\u0275\u0275property("ngIf", ctx.authMethod === "phone");
        i02.\u0275\u0275advance(8);
        i02.\u0275\u0275property("type", ctx.showPassword ? "text" : "password");
        i02.\u0275\u0275twoWayProperty("ngModel", ctx.form.password);
        i02.\u0275\u0275control();
        i02.\u0275\u0275advance();
        i02.\u0275\u0275attribute("aria-label", ctx.showPassword ? "Hide password" : "Show password");
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.showPassword ? 55 : 56);
        i02.\u0275\u0275advance(6);
        i02.\u0275\u0275property("disabled", ctx.loading());
        i02.\u0275\u0275advance();
        i02.\u0275\u0275textInterpolate1(" ", ctx.loading() ? "Signing in\u2026" : "Sign in", " ");
        i02.\u0275\u0275advance(18);
        i02.\u0275\u0275conditional(ctx.demoHint() ? 80 : -1);
      }
    }, dependencies: [RouterLink, FormsModule, i1.\u0275NgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.NgModel, i1.NgForm, CommonModule, i2.NgIf], styles: ["\n.auth-page[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.12fr 1fr;\n  min-height: 100vh;\n  background: var(--%NS%background);\n}\n.auth-visual[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  align-items: flex-end;\n  padding: 64px 7%;\n  color: #FAF7F2;\n  background: #3B040F;\n  min-height: 100vh;\n}\n.auth-visual-image[_ngcontent-%COMP%], \n.auth-visual-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n}\n.auth-visual-image[_ngcontent-%COMP%] {\n  object-fit: cover;\n  opacity: .38;\n}\n.auth-visual-overlay[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      150deg,\n      rgba(26, 8, 16, .88),\n      rgba(95, 8, 25, .94));\n}\n.auth-brand-content[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  max-width: 470px;\n}\n.auth-brand-logo[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 72px;\n}\n.auth-brand-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 150px;\n  height: auto;\n}\n.auth-brand-badge[_ngcontent-%COMP%], \n.auth-eyebrow[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: .18em;\n  text-transform: uppercase;\n}\n.auth-brand-badge[_ngcontent-%COMP%] {\n  color: #E2B29F;\n}\n.auth-brand-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font: 500 clamp(42px, 5vw, 72px)/1.02 var(--%NS%font-display);\n  margin: 18px 0 24px;\n}\n.auth-brand-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  color: #E2B29F;\n}\n.auth-brand-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 400px;\n  color: rgba(255, 255, 255, .76);\n  font-size: 15px;\n  line-height: 1.75;\n}\n.auth-trust-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 18px;\n  margin-top: 54px;\n  color: rgba(255, 255, 255, .8);\n  font-size: 11px;\n  letter-spacing: .04em;\n}\n.auth-form-col[_ngcontent-%COMP%] {\n  background: var(--%NS%card);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 48px 36px;\n  overflow-y: auto;\n}\n.auth-form-wrap[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 440px;\n}\n.auth-form-wrap[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font: 600 34px/1.2 var(--%NS%font-display);\n  color: var(--%NS%foreground);\n  margin: 12px 0 8px;\n}\n.auth-form-wrap[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--%NS%muted-foreground);\n  margin: 0 0 26px;\n}\n.auth-eyebrow[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n}\n.auth-back-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: .08em;\n  text-transform: uppercase;\n  color: var(--%NS%muted-foreground);\n  margin-bottom: 42px;\n}\n.auth-back-link[_ngcontent-%COMP%]:hover, \n.forgot-link[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n}\n.auth-method-toggle[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4px;\n  padding: 4px;\n  background: var(--%NS%muted);\n  border-radius: 4px;\n  margin-bottom: 24px;\n}\n.auth-method-toggle[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  padding: 9px;\n  color: var(--%NS%muted-foreground);\n  font: 700 11px var(--%NS%font-sans);\n  text-transform: uppercase;\n  letter-spacing: .08em;\n  cursor: pointer;\n  border-radius: 3px;\n}\n.auth-method-toggle[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  background: var(--%NS%card);\n  color: var(--%NS%primary);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, .08);\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--%NS%foreground);\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n}\n.forgot-link[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: none;\n  letter-spacing: normal;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  height: 48px;\n  padding: 0 14px;\n  border-radius: 4px;\n  border: 1px solid var(--%NS%border);\n  font-size: 13px;\n  width: 100%;\n  background: var(--%NS%card);\n  color: var(--%NS%foreground);\n  font-family: var(--%NS%font-sans);\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: var(--%NS%primary);\n  outline: 0;\n  box-shadow: 0 0 0 3px rgba(95, 8, 25, .11);\n}\n.remember-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--%NS%muted-foreground);\n  margin: 2px 0 20px;\n}\n.auth-submit[_ngcontent-%COMP%] {\n  height: 50px;\n  background: var(--%NS%primary);\n  color: var(--%NS%primary-foreground);\n  border-radius: 4px;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: .12em;\n  text-transform: uppercase;\n  cursor: pointer;\n  border: 0;\n  width: 100%;\n  transition: .2s;\n}\n.auth-submit[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #4a0614;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 14px rgba(95, 8, 25, .28);\n}\n.auth-submit[_ngcontent-%COMP%]:disabled {\n  opacity: .7;\n  cursor: not-allowed;\n}\n.demo-btn[_ngcontent-%COMP%]:hover {\n  opacity: .92;\n  transform: translateY(-1px);\n}\n@media (max-width: 900px) {\n  .auth-page[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .auth-visual[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .auth-form-col[_ngcontent-%COMP%] {\n    min-height: 100vh;\n    padding: 36px 20px;\n  }\n  .auth-form-wrap[_ngcontent-%COMP%] {\n    max-width: 480px;\n  }\n}\n/*# sourceMappingURL=login.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(LoginComponent, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [RouterLink, FormsModule, CommonModule], template: `<div class="auth-page">
  <div class="auth-visual">
    <img src="assets/xyraa-wellness.jpg" alt="XYRAA intimate wellness ritual" class="auth-visual-image" />
    <div class="auth-visual-overlay"></div>
    <div class="auth-brand-content">
      <a routerLink="/" class="auth-brand-logo"><img src="assets/xyraa-logo-light.png" alt="XYRAA" /></a>
      <span class="auth-brand-badge">XYRAA</span>
      <h1>Confidence.<br />Wellness.<br /><em>Connection.</em></h1>
      <p>Premium intimate wellness and personal care designed for confidence, comfort and everyday well-being.</p>
      <div class="auth-trust-list"><span>\u2713 100% Discreet Delivery</span><span>\u2713 End-to-End Privacy</span><span>\u2713 Crave Lab Formulation</span></div>
    </div>
  </div>

  <!-- Form panel -->
  <div class="auth-form-col">
    <div class="auth-form-wrap">
      <!-- Back home -->
      <a routerLink="/" style="display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--muted-foreground);margin-bottom:36px;text-decoration:none;transition:color .2s ease;" class="auth-back-link">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Back to store
      </a>

      <span class="auth-eyebrow">WELCOME BACK</span>
      <h2>Sign in to your account</h2>
      <p>Access your orders, saved products and account history.</p>

      <div class="auth-method-toggle">
        <button type="button" [class.active]="authMethod === 'email'" (click)="setMethod('email')">Email</button>
        <button type="button" [class.active]="authMethod === 'phone'" (click)="setMethod('phone')">Phone</button>
      </div>

      @if (error()) {
        <div style="background:rgba(220,38,38,.08);color:#dc2626;border:1px solid rgba(220,38,38,.2);padding:12px 16px;border-radius:6px;font-size:13px;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
          {{ error() }}
        </div>
      }

      <form (ngSubmit)="handleSubmit($event)" style="display:flex;flex-direction:column;gap:0;">
        <div class="form-group" *ngIf="authMethod === 'email'">
          <label for="login-email">Email address</label>
          <input id="login-email" type="email" [(ngModel)]="form.email" name="email" placeholder="you&#64;example.com" required autocomplete="email" />
        </div>
        <div class="form-group" *ngIf="authMethod === 'phone'">
          <label for="login-phone">Phone number</label>
          <input id="login-phone" type="tel" [(ngModel)]="form.phone" name="phone" placeholder="0800 000 0000" autocomplete="tel" />
        </div>
        <div class="form-group">
          <label for="login-password">
            <span style="display:flex;justify-content:space-between;align-items:center;">
              Password
              <a href="#" class="forgot-link">Forgot password?</a>
            </span>
          </label>
          <div style="position:relative;">
            <input id="login-password" [type]="showPassword ? 'text' : 'password'" [(ngModel)]="form.password" name="password" placeholder="Your password" required autocomplete="current-password" style="padding-right:46px;" />
            <button type="button" (click)="showPassword = !showPassword" style="position:absolute;right:14px;top:50%;transform:translateY(-50%);background:transparent;border:0;color:var(--muted-foreground);cursor:pointer;padding:0;display:flex;align-items:center;" [attr.aria-label]="showPassword ? 'Hide password' : 'Show password'">
              @if (showPassword) {
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" x2="23" y1="1" y2="23"/></svg>
              } @else {
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              }
            </button>
          </div>
        </div>

        <label class="remember-row"><input type="checkbox" checked /> <span>Remember me</span></label>

        <button type="submit" class="auth-submit" [disabled]="loading()" style="margin-top:8px;">
          {{ loading() ? 'Signing in\u2026' : 'Sign in' }}
        </button>
      </form>

      <p style="text-align:center;margin-top:24px;font-size:13px;color:var(--muted-foreground);">
        Don't have an account? <a routerLink="/register" style="color:#5F0819;font-weight:700;">Create one free</a>
      </p>

      <!-- Demo Credentials -->
      <div style="margin-top:28px;padding:16px;background:var(--muted);border-radius:6px;border:1px solid var(--border);">
        <p style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--muted-foreground);margin-bottom:10px;">Quick Demo Access</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" (click)="fillDemo('customer')" style="padding:7px 14px;border-radius:4px;border:1px solid var(--border);background:var(--card);font-size:12px;font-weight:600;color:var(--foreground);cursor:pointer;transition:all .2s ease;" class="demo-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px;"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>
            Customer Demo
          </button>
          <button type="button" (click)="fillDemo('admin')" style="padding:7px 14px;border-radius:4px;border:1px solid #5F0819;background:oklch(0.32 0.135 20 / .06);font-size:12px;font-weight:600;color:#5F0819;cursor:pointer;transition:all .2s ease;" class="demo-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            Admin Demo
          </button>
        </div>
        @if (demoHint()) {
          <p style="margin-top:8px;font-size:11px;color:#5F0819;background:oklch(0.32 0.135 20 / .06);padding:6px 10px;border-radius:4px;">{{ demoHint() }}</p>
        }
      </div>
    </div>
  </div>
</div>
`, styles: ["/* projects/auth/src/app/login/login.component.css */\n.auth-page {\n  display: grid;\n  grid-template-columns: 1.12fr 1fr;\n  min-height: 100vh;\n  background: var(--background);\n}\n.auth-visual {\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  align-items: flex-end;\n  padding: 64px 7%;\n  color: #FAF7F2;\n  background: #3B040F;\n  min-height: 100vh;\n}\n.auth-visual-image,\n.auth-visual-overlay {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n}\n.auth-visual-image {\n  object-fit: cover;\n  opacity: .38;\n}\n.auth-visual-overlay {\n  background:\n    linear-gradient(\n      150deg,\n      rgba(26, 8, 16, .88),\n      rgba(95, 8, 25, .94));\n}\n.auth-brand-content {\n  position: relative;\n  z-index: 1;\n  max-width: 470px;\n}\n.auth-brand-logo {\n  display: block;\n  margin-bottom: 72px;\n}\n.auth-brand-logo img {\n  width: 150px;\n  height: auto;\n}\n.auth-brand-badge,\n.auth-eyebrow {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: .18em;\n  text-transform: uppercase;\n}\n.auth-brand-badge {\n  color: #E2B29F;\n}\n.auth-brand-content h1 {\n  font: 500 clamp(42px, 5vw, 72px)/1.02 var(--font-display);\n  margin: 18px 0 24px;\n}\n.auth-brand-content h1 em {\n  color: #E2B29F;\n}\n.auth-brand-content p {\n  max-width: 400px;\n  color: rgba(255, 255, 255, .76);\n  font-size: 15px;\n  line-height: 1.75;\n}\n.auth-trust-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 18px;\n  margin-top: 54px;\n  color: rgba(255, 255, 255, .8);\n  font-size: 11px;\n  letter-spacing: .04em;\n}\n.auth-form-col {\n  background: var(--card);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 48px 36px;\n  overflow-y: auto;\n}\n.auth-form-wrap {\n  width: 100%;\n  max-width: 440px;\n}\n.auth-form-wrap h2 {\n  font: 600 34px/1.2 var(--font-display);\n  color: var(--foreground);\n  margin: 12px 0 8px;\n}\n.auth-form-wrap > p {\n  font-size: 14px;\n  color: var(--muted-foreground);\n  margin: 0 0 26px;\n}\n.auth-eyebrow {\n  color: var(--primary);\n}\n.auth-back-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: .08em;\n  text-transform: uppercase;\n  color: var(--muted-foreground);\n  margin-bottom: 42px;\n}\n.auth-back-link:hover,\n.forgot-link {\n  color: var(--primary);\n}\n.auth-method-toggle {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4px;\n  padding: 4px;\n  background: var(--muted);\n  border-radius: 4px;\n  margin-bottom: 24px;\n}\n.auth-method-toggle button {\n  border: 0;\n  background: transparent;\n  padding: 9px;\n  color: var(--muted-foreground);\n  font: 700 11px var(--font-sans);\n  text-transform: uppercase;\n  letter-spacing: .08em;\n  cursor: pointer;\n  border-radius: 3px;\n}\n.auth-method-toggle button.active {\n  background: var(--card);\n  color: var(--primary);\n  box-shadow: 0 1px 4px rgba(0, 0, 0, .08);\n}\n.form-group {\n  margin-bottom: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n}\n.form-group label {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--foreground);\n}\n.form-group label span {\n  display: flex;\n  justify-content: space-between;\n}\n.forgot-link {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: none;\n  letter-spacing: normal;\n}\n.form-group input {\n  height: 48px;\n  padding: 0 14px;\n  border-radius: 4px;\n  border: 1px solid var(--border);\n  font-size: 13px;\n  width: 100%;\n  background: var(--card);\n  color: var(--foreground);\n  font-family: var(--font-sans);\n}\n.form-group input:focus {\n  border-color: var(--primary);\n  outline: 0;\n  box-shadow: 0 0 0 3px rgba(95, 8, 25, .11);\n}\n.remember-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  color: var(--muted-foreground);\n  margin: 2px 0 20px;\n}\n.auth-submit {\n  height: 50px;\n  background: var(--primary);\n  color: var(--primary-foreground);\n  border-radius: 4px;\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: .12em;\n  text-transform: uppercase;\n  cursor: pointer;\n  border: 0;\n  width: 100%;\n  transition: .2s;\n}\n.auth-submit:hover:not(:disabled) {\n  background: #4a0614;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 14px rgba(95, 8, 25, .28);\n}\n.auth-submit:disabled {\n  opacity: .7;\n  cursor: not-allowed;\n}\n.demo-btn:hover {\n  opacity: .92;\n  transform: translateY(-1px);\n}\n@media (max-width: 900px) {\n  .auth-page {\n    grid-template-columns: 1fr;\n  }\n  .auth-visual {\n    display: none;\n  }\n  .auth-form-col {\n    min-height: 100vh;\n    padding: 36px 20px;\n  }\n  .auth-form-wrap {\n    max-width: 480px;\n  }\n}\n/*# sourceMappingURL=login.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent", filePath: "projects/auth/src/app/login/login.component.ts", lineNumber: 14 });
})();

// projects/auth/src/app/register/register.component.ts
import { Component as Component2, signal as signal3, inject as inject2 } from "@angular/core";
import { RouterLink as RouterLink2, Router as Router2 } from "@angular/router";
import { FormsModule as FormsModule2 } from "@angular/forms";
import * as i03 from "@angular/core";
import * as i12 from "@angular/forms";
function RegisterComponent_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 18);
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(1, "svg", 39);
    i03.\u0275\u0275element(2, "circle", 40)(3, "line", 41)(4, "line", 42);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275text(5);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance(5);
    i03.\u0275\u0275textInterpolate1(" ", ctx_r0.error(), " ");
  }
}
var RegisterComponent = class _RegisterComponent {
  constructor() {
    this.auth = inject2(AuthService);
    this.router = inject2(Router2);
    this.form = { firstName: "", lastName: "", email: "", phone: "", password: "", confirm: "", agreed: false };
    this.error = signal3(
      "",
      ...ngDevMode ? [{ debugName: "error" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.loading = signal3(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  handleSubmit(e) {
    e.preventDefault();
    if (!this.form.firstName || !this.form.email) {
      this.error.set("Please fill in all required fields.");
      return;
    }
    if (this.form.password !== this.form.confirm) {
      this.error.set("Passwords do not match.");
      return;
    }
    if (!this.form.agreed) {
      this.error.set("Please accept the Terms of Service to continue.");
      return;
    }
    this.loading.set(true);
    setTimeout(() => {
      const fullName = `${this.form.firstName} ${this.form.lastName}`.trim();
      this.auth.register(this.form.email, fullName, this.form.password);
      this.router.navigate(["/account"]);
      this.loading.set(false);
    }, 900);
  }
  static {
    this.\u0275fac = function RegisterComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _RegisterComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], decls: 79, vars: 10, consts: [[1, "auth-page"], [1, "auth-visual"], ["src", "assets/xyraa-hero.jpg", "alt", "XYRAA wellness collection", 1, "auth-visual-image"], [1, "auth-visual-overlay"], [1, "auth-brand-content"], ["routerLink", "/", 1, "auth-brand-logo"], ["src", "assets/xyraa-logo-light.png", "alt", "XYRAA"], [1, "auth-brand-badge"], [1, "auth-trust-list"], [2, "width", "26px", "height", "26px", "border-radius", "50%", "background", "oklch(1 0 0 / .12)", "display", "flex", "align-items", "center", "justify-content", "center", "flex-shrink", "0"], ["xmlns", "http://www.w3.org/2000/svg", "width", "13", "height", "13", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#FAF7F2", "stroke-width", "2.5"], ["points", "20 6 9 17 4 12"], [1, "auth-form-col"], [1, "auth-form-wrap"], ["routerLink", "/", 1, "auth-back-link", 2, "display", "inline-flex", "align-items", "center", "gap", "8px", "font-size", "12px", "font-weight", "600", "text-transform", "uppercase", "letter-spacing", ".06em", "color", "var(--muted-foreground)", "margin-bottom", "36px", "text-decoration", "none"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M19 12H5M12 19l-7-7 7-7"], [1, "auth-eyebrow"], [2, "background", "rgba(220,38,38,.08)", "color", "#dc2626", "border", "1px solid rgba(220,38,38,.2)", "padding", "12px 16px", "border-radius", "6px", "font-size", "13px", "margin-bottom", "16px", "display", "flex", "align-items", "center", "gap", "8px"], [2, "display", "flex", "flex-direction", "column", "gap", "0", 3, "ngSubmit"], [1, "register-grid"], [1, "form-group"], ["for", "reg-fname"], ["id", "reg-fname", "type", "text", "name", "firstName", "placeholder", "Amara", "required", "", 3, "ngModelChange", "ngModel"], ["for", "reg-lname"], ["id", "reg-lname", "type", "text", "name", "lastName", "placeholder", "Okafor", "required", "", 3, "ngModelChange", "ngModel"], ["for", "reg-email"], ["id", "reg-email", "type", "email", "name", "email", "placeholder", "amara@example.com", "required", "", "autocomplete", "email", 3, "ngModelChange", "ngModel"], ["for", "reg-phone"], ["id", "reg-phone", "type", "tel", "name", "phone", "placeholder", "0800 000 0000", "autocomplete", "tel", 3, "ngModelChange", "ngModel"], ["for", "reg-password"], ["id", "reg-password", "type", "password", "name", "password", "placeholder", "Create a strong password", "required", "", "autocomplete", "new-password", 3, "ngModelChange", "ngModel"], ["for", "reg-confirm"], ["id", "reg-confirm", "type", "password", "name", "confirm", "placeholder", "Repeat your password", "required", "", "autocomplete", "new-password", 3, "ngModelChange", "ngModel"], [2, "display", "flex", "align-items", "flex-start", "gap", "10px", "font-size", "12px", "color", "var(--muted-foreground)", "margin-bottom", "20px", "cursor", "pointer"], ["type", "checkbox", "name", "agreed", "required", "", 2, "margin-top", "2px", "width", "15px", "height", "15px", "accent-color", "#5F0819", "flex-shrink", "0", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "auth-submit", 3, "disabled"], [2, "text-align", "center", "margin-top", "24px", "font-size", "13px", "color", "var(--muted-foreground)"], ["routerLink", "/login", 2, "color", "#5F0819", "font-weight", "700"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["cx", "12", "cy", "12", "r", "10"], ["x1", "12", "x2", "12", "y1", "8", "y2", "12"], ["x1", "12", "x2", "12.01", "y1", "16", "y2", "16"]], template: function RegisterComponent_Template(rf, ctx) {
      if (rf & 1) {
        i03.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
        i03.\u0275\u0275element(2, "img", 2)(3, "div", 3);
        i03.\u0275\u0275elementStart(4, "div", 4)(5, "a", 5);
        i03.\u0275\u0275element(6, "img", 6);
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(7, "span", 7);
        i03.\u0275\u0275text(8, "GET STARTED");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(9, "h1");
        i03.\u0275\u0275text(10, "Wellness that");
        i03.\u0275\u0275element(11, "br");
        i03.\u0275\u0275text(12, "honours you.");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(13, "p");
        i03.\u0275\u0275text(14, "Join thousands of Nigerians who trust XYRAA for premium, discreet intimate wellness.");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(15, "div", 8)(16, "li")(17, "div", 9);
        i03.\u0275\u0275namespaceSVG();
        i03.\u0275\u0275elementStart(18, "svg", 10);
        i03.\u0275\u0275element(19, "polyline", 11);
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275text(20, " Free membership \u2014 no obligations ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275namespaceHTML();
        i03.\u0275\u0275elementStart(21, "li")(22, "div", 9);
        i03.\u0275\u0275namespaceSVG();
        i03.\u0275\u0275elementStart(23, "svg", 10);
        i03.\u0275\u0275element(24, "polyline", 11);
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275text(25, " Order tracking & discreet delivery ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275namespaceHTML();
        i03.\u0275\u0275elementStart(26, "li")(27, "div", 9);
        i03.\u0275\u0275namespaceSVG();
        i03.\u0275\u0275elementStart(28, "svg", 10);
        i03.\u0275\u0275element(29, "polyline", 11);
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275text(30, " Exclusive member pricing ");
        i03.\u0275\u0275elementEnd()()()();
        i03.\u0275\u0275namespaceHTML();
        i03.\u0275\u0275elementStart(31, "div", 12)(32, "div", 13)(33, "a", 14);
        i03.\u0275\u0275namespaceSVG();
        i03.\u0275\u0275elementStart(34, "svg", 15);
        i03.\u0275\u0275element(35, "path", 16);
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275text(36, " Back to store ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275namespaceHTML();
        i03.\u0275\u0275elementStart(37, "span", 17);
        i03.\u0275\u0275text(38, "GET STARTED");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(39, "h2");
        i03.\u0275\u0275text(40, "Create your XYRAA account");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(41, "p");
        i03.\u0275\u0275text(42, "Join XYRAA \u2014 intimate wellness, delivered with dignity.");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275conditionalCreate(43, RegisterComponent_Conditional_43_Template, 6, 1, "div", 18);
        i03.\u0275\u0275elementStart(44, "form", 19);
        i03.\u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_44_listener($event) {
          return ctx.handleSubmit($event);
        });
        i03.\u0275\u0275elementStart(45, "div", 20)(46, "div", 21)(47, "label", 22);
        i03.\u0275\u0275text(48, "First Name");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(49, "input", 23);
        i03.\u0275\u0275controlCreate();
        i03.\u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_49_listener($event) {
          i03.\u0275\u0275twoWayBindingSet(ctx.form.firstName, $event) || (ctx.form.firstName = $event);
          return $event;
        });
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(50, "div", 21)(51, "label", 24);
        i03.\u0275\u0275text(52, "Last Name");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(53, "input", 25);
        i03.\u0275\u0275controlCreate();
        i03.\u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_53_listener($event) {
          i03.\u0275\u0275twoWayBindingSet(ctx.form.lastName, $event) || (ctx.form.lastName = $event);
          return $event;
        });
        i03.\u0275\u0275elementEnd()()();
        i03.\u0275\u0275elementStart(54, "div", 21)(55, "label", 26);
        i03.\u0275\u0275text(56, "Email Address");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(57, "input", 27);
        i03.\u0275\u0275controlCreate();
        i03.\u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_57_listener($event) {
          i03.\u0275\u0275twoWayBindingSet(ctx.form.email, $event) || (ctx.form.email = $event);
          return $event;
        });
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(58, "div", 21)(59, "label", 28);
        i03.\u0275\u0275text(60, "Mobile Number");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(61, "input", 29);
        i03.\u0275\u0275controlCreate();
        i03.\u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_61_listener($event) {
          i03.\u0275\u0275twoWayBindingSet(ctx.form.phone, $event) || (ctx.form.phone = $event);
          return $event;
        });
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(62, "div", 21)(63, "label", 30);
        i03.\u0275\u0275text(64, "Password");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(65, "input", 31);
        i03.\u0275\u0275controlCreate();
        i03.\u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_65_listener($event) {
          i03.\u0275\u0275twoWayBindingSet(ctx.form.password, $event) || (ctx.form.password = $event);
          return $event;
        });
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(66, "div", 21)(67, "label", 32);
        i03.\u0275\u0275text(68, "Confirm Password");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(69, "input", 33);
        i03.\u0275\u0275controlCreate();
        i03.\u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_69_listener($event) {
          i03.\u0275\u0275twoWayBindingSet(ctx.form.confirm, $event) || (ctx.form.confirm = $event);
          return $event;
        });
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(70, "label", 34)(71, "input", 35);
        i03.\u0275\u0275controlCreate();
        i03.\u0275\u0275twoWayListener("ngModelChange", function RegisterComponent_Template_input_ngModelChange_71_listener($event) {
          i03.\u0275\u0275twoWayBindingSet(ctx.form.agreed, $event) || (ctx.form.agreed = $event);
          return $event;
        });
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275text(72, " I agree to XYRAA's Terms of Service and Privacy Policy. All information is kept strictly confidential. ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(73, "button", 36);
        i03.\u0275\u0275text(74);
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(75, "p", 37);
        i03.\u0275\u0275text(76, " Already have an account? ");
        i03.\u0275\u0275elementStart(77, "a", 38);
        i03.\u0275\u0275text(78, "Sign in");
        i03.\u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        i03.\u0275\u0275advance(43);
        i03.\u0275\u0275conditional(ctx.error() ? 43 : -1);
        i03.\u0275\u0275advance(6);
        i03.\u0275\u0275twoWayProperty("ngModel", ctx.form.firstName);
        i03.\u0275\u0275control();
        i03.\u0275\u0275advance(4);
        i03.\u0275\u0275twoWayProperty("ngModel", ctx.form.lastName);
        i03.\u0275\u0275control();
        i03.\u0275\u0275advance(4);
        i03.\u0275\u0275twoWayProperty("ngModel", ctx.form.email);
        i03.\u0275\u0275control();
        i03.\u0275\u0275advance(4);
        i03.\u0275\u0275twoWayProperty("ngModel", ctx.form.phone);
        i03.\u0275\u0275control();
        i03.\u0275\u0275advance(4);
        i03.\u0275\u0275twoWayProperty("ngModel", ctx.form.password);
        i03.\u0275\u0275control();
        i03.\u0275\u0275advance(4);
        i03.\u0275\u0275twoWayProperty("ngModel", ctx.form.confirm);
        i03.\u0275\u0275control();
        i03.\u0275\u0275advance(2);
        i03.\u0275\u0275twoWayProperty("ngModel", ctx.form.agreed);
        i03.\u0275\u0275control();
        i03.\u0275\u0275advance(2);
        i03.\u0275\u0275property("disabled", ctx.loading());
        i03.\u0275\u0275advance();
        i03.\u0275\u0275textInterpolate1(" ", ctx.loading() ? "Creating account\u2026" : "Create free account", " ");
      }
    }, dependencies: [RouterLink2, FormsModule2, i12.\u0275NgNoValidate, i12.DefaultValueAccessor, i12.CheckboxControlValueAccessor, i12.NgControlStatus, i12.NgControlStatusGroup, i12.RequiredValidator, i12.CheckboxRequiredValidator, i12.NgModel, i12.NgForm], styles: ["\n.auth-page[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.15fr 1fr;\n  min-height: 100vh;\n  width: 100%;\n  background: var(--%NS%background);\n}\n.auth-visual-image[_ngcontent-%COMP%], \n.auth-visual-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n}\n.auth-visual-image[_ngcontent-%COMP%] {\n  object-fit: cover;\n  opacity: .34;\n}\n.auth-visual-overlay[_ngcontent-%COMP%] {\n  background:\n    linear-gradient(\n      150deg,\n      rgba(26, 8, 16, .88),\n      rgba(95, 8, 25, .94));\n}\n.auth-brand-content[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  max-width: 470px;\n}\n.auth-brand-logo[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 72px;\n}\n.auth-brand-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 150px;\n  height: auto;\n}\n.auth-brand-badge[_ngcontent-%COMP%], \n.auth-eyebrow[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: .18em;\n  text-transform: uppercase;\n}\n.auth-brand-badge[_ngcontent-%COMP%] {\n  color: #E2B29F;\n}\n.auth-brand-content[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font: 500 clamp(42px, 5vw, 72px)/1.02 var(--%NS%font-display);\n  margin: 18px 0 24px;\n  color: #FAF7F2;\n}\n.auth-brand-content[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 400px;\n  color: rgba(255, 255, 255, .76);\n  font-size: 15px;\n  line-height: 1.75;\n}\n.auth-trust-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  margin-top: 38px;\n  color: rgba(255, 255, 255, .8);\n  font-size: 13px;\n}\n.auth-trust-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.auth-eyebrow[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n}\n.auth-visual[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  padding: 56px 48px;\n  color: #FAF7F2;\n  background: #3B040F;\n}\n.auth-form-col[_ngcontent-%COMP%] {\n  background: var(--%NS%card);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 48px 36px;\n  overflow-y: auto;\n}\n.auth-form-wrap[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 440px;\n  margin: 0 auto;\n}\n.auth-form-wrap[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 32px;\n  font-weight: 600;\n  color: var(--%NS%foreground);\n  margin: 0 0 8px;\n  line-height: 1.2;\n}\n.auth-form-wrap[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--%NS%muted-foreground);\n  margin: 0 0 24px;\n  line-height: 1.5;\n}\n.auth-back-link[_ngcontent-%COMP%]:hover {\n  color: #5F0819 !important;\n}\n.register-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--%NS%foreground);\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  height: 46px;\n  padding: 0 14px;\n  border-radius: 4px;\n  border: 1px solid var(--%NS%border);\n  font-size: 13px;\n  width: 100%;\n  background: var(--%NS%card);\n  color: var(--%NS%foreground);\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n  font-family: var(--%NS%font-sans);\n  box-sizing: border-box;\n}\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus {\n  border-color: #5F0819;\n  outline: none;\n  box-shadow: 0 0 0 2px rgba(95, 8, 25, 0.12);\n}\n.auth-submit[_ngcontent-%COMP%] {\n  height: 48px;\n  background: #5F0819;\n  color: #FAF7F2;\n  border-radius: 4px;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  cursor: pointer;\n  border: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition:\n    background 0.2s,\n    transform 0.15s,\n    box-shadow 0.2s;\n  width: 100%;\n}\n.auth-submit[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: #4a0614;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 14px rgba(95, 8, 25, 0.28);\n}\n.auth-submit[_ngcontent-%COMP%]:disabled {\n  opacity: 0.7;\n  cursor: not-allowed;\n}\n@media (max-width: 900px) {\n  .auth-page[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .auth-visual[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .auth-form-col[_ngcontent-%COMP%] {\n    padding: 36px 20px;\n  }\n}\n/*# sourceMappingURL=register.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(RegisterComponent, [{
    type: Component2,
    args: [{ selector: "app-register", standalone: true, imports: [RouterLink2, FormsModule2], template: `<div class="auth-page">
  <!-- Visual panel -->
  <div class="auth-visual">
    <img src="assets/xyraa-hero.jpg" alt="XYRAA wellness collection" class="auth-visual-image" />
    <div class="auth-visual-overlay"></div>
    <div class="auth-brand-content">
      <a routerLink="/" class="auth-brand-logo"><img src="assets/xyraa-logo-light.png" alt="XYRAA" /></a>
      <span class="auth-brand-badge">GET STARTED</span>
      <h1>Wellness that<br />honours you.</h1>
      <p>Join thousands of Nigerians who trust XYRAA for premium, discreet intimate wellness.</p>
      <div class="auth-trust-list">
        <li>
          <div style="width:26px;height:26px;border-radius:50%;background:oklch(1 0 0 / .12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FAF7F2" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          Free membership \u2014 no obligations
        </li>
        <li>
          <div style="width:26px;height:26px;border-radius:50%;background:oklch(1 0 0 / .12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FAF7F2" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          Order tracking &amp; discreet delivery
        </li>
        <li>
          <div style="width:26px;height:26px;border-radius:50%;background:oklch(1 0 0 / .12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#FAF7F2" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          Exclusive member pricing
        </li>
      </div>
    </div>
  </div>

  <!-- Form panel -->
  <div class="auth-form-col">
    <div class="auth-form-wrap">
      <a routerLink="/" style="display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--muted-foreground);margin-bottom:36px;text-decoration:none;" class="auth-back-link">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        Back to store
      </a>

      <span class="auth-eyebrow">GET STARTED</span>
      <h2>Create your XYRAA account</h2>
      <p>Join XYRAA \u2014 intimate wellness, delivered with dignity.</p>

      @if (error()) {
        <div style="background:rgba(220,38,38,.08);color:#dc2626;border:1px solid rgba(220,38,38,.2);padding:12px 16px;border-radius:6px;font-size:13px;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
          {{ error() }}
        </div>
      }

      <form (ngSubmit)="handleSubmit($event)" style="display:flex;flex-direction:column;gap:0;">
        <div class="register-grid">
          <div class="form-group">
            <label for="reg-fname">First Name</label>
            <input id="reg-fname" type="text" [(ngModel)]="form.firstName" name="firstName" placeholder="Amara" required />
          </div>
          <div class="form-group">
            <label for="reg-lname">Last Name</label>
            <input id="reg-lname" type="text" [(ngModel)]="form.lastName" name="lastName" placeholder="Okafor" required />
          </div>
        </div>
        <div class="form-group">
          <label for="reg-email">Email Address</label>
          <input id="reg-email" type="email" [(ngModel)]="form.email" name="email" placeholder="amara&#64;example.com" required autocomplete="email" />
        </div>
        <div class="form-group">
          <label for="reg-phone">Mobile Number</label>
          <input id="reg-phone" type="tel" [(ngModel)]="form.phone" name="phone" placeholder="0800 000 0000" autocomplete="tel" />
        </div>
        <div class="form-group">
          <label for="reg-password">Password</label>
          <input id="reg-password" type="password" [(ngModel)]="form.password" name="password" placeholder="Create a strong password" required autocomplete="new-password" />
        </div>
        <div class="form-group">
          <label for="reg-confirm">Confirm Password</label>
          <input id="reg-confirm" type="password" [(ngModel)]="form.confirm" name="confirm" placeholder="Repeat your password" required autocomplete="new-password" />
        </div>

        <label style="display:flex;align-items:flex-start;gap:10px;font-size:12px;color:var(--muted-foreground);margin-bottom:20px;cursor:pointer;">
          <input type="checkbox" [(ngModel)]="form.agreed" name="agreed" required style="margin-top:2px;width:15px;height:15px;accent-color:#5F0819;flex-shrink:0;" />
          I agree to XYRAA's Terms of Service and Privacy Policy. All information is kept strictly confidential.
        </label>

        <button type="submit" class="auth-submit" [disabled]="loading()">
          {{ loading() ? 'Creating account\u2026' : 'Create free account' }}
        </button>
      </form>

      <p style="text-align:center;margin-top:24px;font-size:13px;color:var(--muted-foreground);">
        Already have an account? <a routerLink="/login" style="color:#5F0819;font-weight:700;">Sign in</a>
      </p>
    </div>
  </div>
</div>
`, styles: ["/* projects/auth/src/app/register/register.component.css */\n.auth-page {\n  display: grid;\n  grid-template-columns: 1.15fr 1fr;\n  min-height: 100vh;\n  width: 100%;\n  background: var(--background);\n}\n.auth-visual-image,\n.auth-visual-overlay {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n}\n.auth-visual-image {\n  object-fit: cover;\n  opacity: .34;\n}\n.auth-visual-overlay {\n  background:\n    linear-gradient(\n      150deg,\n      rgba(26, 8, 16, .88),\n      rgba(95, 8, 25, .94));\n}\n.auth-brand-content {\n  position: relative;\n  z-index: 1;\n  max-width: 470px;\n}\n.auth-brand-logo {\n  display: block;\n  margin-bottom: 72px;\n}\n.auth-brand-logo img {\n  width: 150px;\n  height: auto;\n}\n.auth-brand-badge,\n.auth-eyebrow {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: .18em;\n  text-transform: uppercase;\n}\n.auth-brand-badge {\n  color: #E2B29F;\n}\n.auth-brand-content h1 {\n  font: 500 clamp(42px, 5vw, 72px)/1.02 var(--font-display);\n  margin: 18px 0 24px;\n  color: #FAF7F2;\n}\n.auth-brand-content p {\n  max-width: 400px;\n  color: rgba(255, 255, 255, .76);\n  font-size: 15px;\n  line-height: 1.75;\n}\n.auth-trust-list {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  margin-top: 38px;\n  color: rgba(255, 255, 255, .8);\n  font-size: 13px;\n}\n.auth-trust-list li {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.auth-eyebrow {\n  color: var(--primary);\n}\n.auth-visual {\n  position: relative;\n  overflow: hidden;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  padding: 56px 48px;\n  color: #FAF7F2;\n  background: #3B040F;\n}\n.auth-form-col {\n  background: var(--card);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 48px 36px;\n  overflow-y: auto;\n}\n.auth-form-wrap {\n  width: 100%;\n  max-width: 440px;\n  margin: 0 auto;\n}\n.auth-form-wrap h2 {\n  font-family: var(--font-display);\n  font-size: 32px;\n  font-weight: 600;\n  color: var(--foreground);\n  margin: 0 0 8px;\n  line-height: 1.2;\n}\n.auth-form-wrap p {\n  font-size: 14px;\n  color: var(--muted-foreground);\n  margin: 0 0 24px;\n  line-height: 1.5;\n}\n.auth-back-link:hover {\n  color: #5F0819 !important;\n}\n.register-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n.form-group {\n  margin-bottom: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.form-group label {\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--foreground);\n}\n.form-group input {\n  height: 46px;\n  padding: 0 14px;\n  border-radius: 4px;\n  border: 1px solid var(--border);\n  font-size: 13px;\n  width: 100%;\n  background: var(--card);\n  color: var(--foreground);\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n  font-family: var(--font-sans);\n  box-sizing: border-box;\n}\n.form-group input:focus {\n  border-color: #5F0819;\n  outline: none;\n  box-shadow: 0 0 0 2px rgba(95, 8, 25, 0.12);\n}\n.auth-submit {\n  height: 48px;\n  background: #5F0819;\n  color: #FAF7F2;\n  border-radius: 4px;\n  font-size: 12px;\n  font-weight: 800;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  cursor: pointer;\n  border: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition:\n    background 0.2s,\n    transform 0.15s,\n    box-shadow 0.2s;\n  width: 100%;\n}\n.auth-submit:hover:not(:disabled) {\n  background: #4a0614;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 14px rgba(95, 8, 25, 0.28);\n}\n.auth-submit:disabled {\n  opacity: 0.7;\n  cursor: not-allowed;\n}\n@media (max-width: 900px) {\n  .auth-page {\n    grid-template-columns: 1fr;\n  }\n  .auth-visual {\n    display: none;\n  }\n  .auth-form-col {\n    padding: 36px 20px;\n  }\n}\n/*# sourceMappingURL=register.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent", filePath: "projects/auth/src/app/register/register.component.ts", lineNumber: 13 });
})();

// projects/auth/src/app/app.routes.ts
var LOGIN_ROUTES = [
  { path: "", component: LoginComponent },
  { path: "login", component: LoginComponent }
];
var REGISTER_ROUTES = [
  { path: "", component: RegisterComponent },
  { path: "register", component: RegisterComponent }
];
var AUTH_ROUTES = [
  { path: "", component: LoginComponent },
  { path: "login", component: LoginComponent },
  { path: "register", component: RegisterComponent }
];
export {
  AUTH_ROUTES,
  LOGIN_ROUTES,
  REGISTER_ROUTES
};
//# sourceMappingURL=Module.js.map
