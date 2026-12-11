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

// projects/admin-cms/src/app/blog/blog.component.ts
import { Component, signal as signal2, computed, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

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

// projects/admin-cms/src/app/blog/blog.component.ts
import * as i02 from "@angular/core";
import * as i1 from "@angular/forms";
var _forTrack0 = ($index, $item) => $item.slug;
function BlogManagementComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "option", 16);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r1 = ctx.$implicit;
    i02.\u0275\u0275property("value", c_r1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(c_r1);
  }
}
function BlogManagementComponent_For_53_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 34);
    i02.\u0275\u0275text(1, "Featured");
    i02.\u0275\u0275elementEnd();
  }
}
function BlogManagementComponent_For_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "tr", 27)(1, "td", 25)(2, "div", 30);
    i02.\u0275\u0275element(3, "img", 31);
    i02.\u0275\u0275elementStart(4, "div")(5, "div", 32);
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "small", 33);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275conditionalCreate(9, BlogManagementComponent_For_53_Conditional_9_Template, 2, 0, "span", 34);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(10, "td", 35);
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(12, "td", 25)(13, "div", 36);
    i02.\u0275\u0275text(14);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "small", 33);
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(17, "td", 37)(18, "div");
    i02.\u0275\u0275text(19);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "small");
    i02.\u0275\u0275text(21);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(22, "td", 25)(23, "button", 38);
    i02.\u0275\u0275listener("click", function BlogManagementComponent_For_53_Template_button_click_23_listener() {
      const a_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.toggleStatus(a_r3));
    });
    i02.\u0275\u0275text(24);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(25, "td", 26)(26, "div", 39)(27, "button", 40);
    i02.\u0275\u0275listener("click", function BlogManagementComponent_For_53_Template_button_click_27_listener() {
      const a_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.openEditModal(a_r3));
    });
    i02.\u0275\u0275text(28, " Edit ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(29, "button", 41);
    i02.\u0275\u0275listener("click", function BlogManagementComponent_For_53_Template_button_click_29_listener() {
      const a_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.confirmDelete(a_r3));
    });
    i02.\u0275\u0275text(30, " Delete ");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const a_r3 = ctx.$implicit;
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275property("src", a_r3.image)("alt", a_r3.title);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(a_r3.title);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(a_r3.excerpt);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(a_r3.featured ? 9 : -1);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", a_r3.category, " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(a_r3.author);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(a_r3.date);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1("", a_r3.views || 380, " views");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(a_r3.readTime);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("background", a_r3.status === "Published" ? "#dcfce7" : "#fef3c7")("color", a_r3.status === "Published" ? "#15803d" : "#b45309");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", a_r3.status, " ");
  }
}
function BlogManagementComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 28)(1, "div", 42)(2, "div", 43)(3, "h3", 44);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "button", 45);
    i02.\u0275\u0275listener("click", function BlogManagementComponent_Conditional_54_Template_button_click_5_listener() {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.closeModals());
    });
    i02.\u0275\u0275text(6, "\xD7");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "form", 46);
    i02.\u0275\u0275listener("submit", function BlogManagementComponent_Conditional_54_Template_form_submit_7_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      ctx_r3.saveArticle();
      return i02.\u0275\u0275resetView($event.preventDefault());
    });
    i02.\u0275\u0275elementStart(8, "div")(9, "label", 47);
    i02.\u0275\u0275text(10, "Article Headline *");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "input", 48);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function BlogManagementComponent_Conditional_54_Template_input_ngModelChange_11_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.title, $event) || (ctx_r3.formModel.title = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(12, "div", 49)(13, "div")(14, "label", 47);
    i02.\u0275\u0275text(15, "Topic Category");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "select", 50);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function BlogManagementComponent_Conditional_54_Template_select_ngModelChange_16_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.category, $event) || (ctx_r3.formModel.category = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementStart(17, "option", 51);
    i02.\u0275\u0275text(18, "Intimate Wellness");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "option", 52);
    i02.\u0275\u0275text(20, "Body Science");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(21, "option", 53);
    i02.\u0275\u0275text(22, "Modern Intimacy");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(23, "option", 54);
    i02.\u0275\u0275text(24, "Holistic Health");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(25, "div")(26, "label", 47);
    i02.\u0275\u0275text(27, "Author Bylines");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(28, "input", 55);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function BlogManagementComponent_Conditional_54_Template_input_ngModelChange_28_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.author, $event) || (ctx_r3.formModel.author = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(29, "div")(30, "label", 47);
    i02.\u0275\u0275text(31, "Short Excerpt (Summary)");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(32, "input", 56);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function BlogManagementComponent_Conditional_54_Template_input_ngModelChange_32_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.excerpt, $event) || (ctx_r3.formModel.excerpt = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(33, "div")(34, "label", 47);
    i02.\u0275\u0275text(35, "Body Content (Markdown)");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(36, "textarea", 57);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function BlogManagementComponent_Conditional_54_Template_textarea_ngModelChange_36_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.content, $event) || (ctx_r3.formModel.content = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(37, "div", 58)(38, "div", 30)(39, "select", 59);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function BlogManagementComponent_Conditional_54_Template_select_ngModelChange_39_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.status, $event) || (ctx_r3.formModel.status = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementStart(40, "option", 18);
    i02.\u0275\u0275text(41, "Published Live");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(42, "option", 19);
    i02.\u0275\u0275text(43, "Save as Draft");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(44, "div", 60)(45, "button", 61);
    i02.\u0275\u0275listener("click", function BlogManagementComponent_Conditional_54_Template_button_click_45_listener() {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.closeModals());
    });
    i02.\u0275\u0275text(46, " Cancel ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(47, "button", 62);
    i02.\u0275\u0275text(48);
    i02.\u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r3.editingArticle() ? "Edit Article" : "Compose New Article", " ");
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.title);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.category);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(12);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.author);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.excerpt);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.content);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.status);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(9);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r3.editingArticle() ? "Save Changes" : "Publish Story", " ");
  }
}
function BlogManagementComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 29);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", ctx_r3.toastMessage(), " ");
  }
}
var BlogManagementComponent = class _BlogManagementComponent {
  constructor() {
    this.journalService = inject(JournalService);
    this.articlesList = signal2(
      [...this.journalService.getAll()],
      ...ngDevMode ? [{ debugName: "articlesList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searchQuery = signal2(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.categoryFilter = signal2(
      "All",
      ...ngDevMode ? [{ debugName: "categoryFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.statusFilter = signal2(
      "All",
      ...ngDevMode ? [{ debugName: "statusFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // Modals
    this.isAddModalOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "isAddModalOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.editingArticle = signal2(
      null,
      ...ngDevMode ? [{ debugName: "editingArticle" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.articleToDelete = signal2(
      null,
      ...ngDevMode ? [{ debugName: "articleToDelete" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.toastMessage = signal2(
      "",
      ...ngDevMode ? [{ debugName: "toastMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.formModel = {
      slug: "",
      title: "",
      category: "Intimate Wellness",
      author: "Dr. Folake Adebisi",
      date: "10 Oct 2026",
      readTime: 4,
      excerpt: "",
      content: "",
      image: "assets/xyraa-wellness.jpg",
      status: "Published",
      views: 420,
      featured: false
    };
    this.categories = ["All", "Intimate Wellness", "Body Science", "Modern Intimacy", "Holistic Health"];
    this.filteredArticles = computed(
      () => {
        const q = this.searchQuery().toLowerCase().trim();
        const cat = this.categoryFilter();
        const st = this.statusFilter();
        return this.articlesList().filter((a) => {
          const matchesCat = cat === "All" || a.category === cat;
          const matchesSt = st === "All" || a.status === st;
          const matchesQ = !q || a.title.toLowerCase().includes(q) || a.author.toLowerCase().includes(q) || a.category.toLowerCase().includes(q) || a.slug.toLowerCase().includes(q);
          return matchesCat && matchesSt && matchesQ;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredArticles" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  openAddModal() {
    this.formModel = {
      slug: "",
      title: "",
      category: "Intimate Wellness",
      author: "Dr. Folake Adebisi",
      date: (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      readTime: 4,
      excerpt: "",
      content: "",
      image: "assets/xyraa-wellness.jpg",
      status: "Published",
      views: 0,
      featured: false
    };
    this.isAddModalOpen.set(true);
  }
  openEditModal(art) {
    this.editingArticle.set(art);
    this.formModel = __spreadValues({}, art);
  }
  saveArticle() {
    if (!this.formModel.title.trim())
      return;
    if (this.editingArticle()) {
      const slug = this.editingArticle().slug;
      this.articlesList.update((list) => list.map((item) => item.slug === slug ? __spreadValues({}, this.formModel) : item));
      this.editingArticle.set(null);
      this.showToast(`Article "${this.formModel.title}" updated`);
    } else {
      const slug = this.formModel.slug.trim() || this.formModel.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const newArt = __spreadProps(__spreadValues({}, this.formModel), {
        slug
      });
      this.articlesList.update((list) => [newArt, ...list]);
      this.isAddModalOpen.set(false);
      this.showToast(`Article "${newArt.title}" published`);
    }
  }
  toggleStatus(art) {
    const newStatus = art.status === "Published" ? "Draft" : "Published";
    this.articlesList.update((list) => list.map((item) => item.slug === art.slug ? __spreadProps(__spreadValues({}, item), { status: newStatus }) : item));
    this.showToast(`"${art.title}" marked as ${newStatus}`);
  }
  confirmDelete(art) {
    this.articleToDelete.set(art);
  }
  deleteArticle() {
    if (!this.articleToDelete())
      return;
    const title = this.articleToDelete().title;
    this.articlesList.update((list) => list.filter((item) => item.slug !== this.articleToDelete().slug));
    this.articleToDelete.set(null);
    this.showToast(`Article "${title}" removed`);
  }
  closeModals() {
    this.isAddModalOpen.set(false);
    this.editingArticle.set(null);
    this.articleToDelete.set(null);
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => this.toastMessage.set(""), 3e3);
  }
  static {
    this.\u0275fac = function BlogManagementComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _BlogManagementComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _BlogManagementComponent, selectors: [["app-blog-management"]], decls: 56, vars: 6, consts: [[2, "display", "flex", "align-items", "flex-end", "justify-content", "space-between", "margin-bottom", "24px", "gap", "20px", "flex-wrap", "wrap"], [2, "font-size", "11px", "font-weight", "800", "text-transform", "uppercase", "letter-spacing", "0.14em", "color", "#5F0819", "margin-bottom", "4px"], [2, "font-family", "var(--font-display, 'Playfair Display', serif)", "font-size", "26px", "font-weight", "700", "color", "#2C2623", "margin", "0"], [2, "color", "#786E65", "font-size", "13px", "margin", "4px 0 0"], ["type", "button", 2, "background", "#5F0819", "color", "#FAF7F2", "border", "none", "padding", "10px 18px", "border-radius", "6px", "font-size", "12px", "font-weight", "700", "display", "inline-flex", "align-items", "center", "gap", "8px", "cursor", "pointer", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["x1", "12", "y1", "5", "x2", "12", "y2", "19"], ["x1", "5", "y1", "12", "x2", "19", "y2", "12"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "8px", "padding", "14px 18px", "margin-bottom", "20px", "display", "flex", "align-items", "center", "justify-content", "space-between", "gap", "16px", "flex-wrap", "wrap"], [2, "display", "flex", "align-items", "center", "gap", "12px", "flex", "1", "min-width", "280px"], [2, "position", "relative", "flex", "1"], ["type", "text", "placeholder", "Search by title, author, topic...", 2, "width", "100%", "height", "38px", "padding", "0 12px 0 34px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "12px", "outline", "none", 3, "input", "value"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#786E65", "stroke-width", "2", 2, "position", "absolute", "left", "12px", "top", "12px"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], [2, "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "12px", "background", "#FFFFFF", "color", "#2C2623", "cursor", "pointer", 3, "change", "value"], [3, "value"], ["value", "All"], ["value", "Published"], ["value", "Draft"], [2, "font-size", "12px", "font-weight", "700", "color", "#786E65"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "10px", "box-shadow", "0 1px 3px rgba(0,0,0,0.04)", "overflow", "hidden"], [2, "overflow-x", "auto"], [2, "width", "100%", "border-collapse", "collapse", "font-size", "13px", "text-align", "left"], [2, "background", "#FAF7F2", "border-bottom", "1px solid #E6E1DA", "color", "#786E65", "font-size", "11px", "text-transform", "uppercase", "letter-spacing", "0.06em"], [2, "padding", "12px 14px"], [2, "padding", "12px 14px", "text-align", "right"], [2, "border-bottom", "1px solid #F2EEE9"], [2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.55)", "z-index", "999", "display", "flex", "align-items", "center", "justify-content", "center", "padding", "20px"], [2, "position", "fixed", "bottom", "24px", "right", "24px", "background", "#1F1B18", "color", "#FAF7F2", "padding", "12px 20px", "border-radius", "8px", "font-size", "13px", "font-weight", "700", "box-shadow", "0 10px 25px rgba(0,0,0,0.3)", "z-index", "9999", "border-left", "4px solid #5F0819"], [2, "display", "flex", "align-items", "center", "gap", "12px"], [2, "width", "48px", "height", "48px", "object-fit", "cover", "border-radius", "6px", "flex-shrink", "0", 3, "src", "alt"], [2, "font-weight", "700", "color", "#2C2623", "max-width", "380px"], [2, "font-size", "11px", "color", "#786E65"], [2, "font-size", "9px", "font-weight", "800", "background", "#F4ECE7", "color", "#5F0819", "padding", "1px 5px", "border-radius", "3px", "margin-left", "6px"], [2, "padding", "12px 14px", "color", "#786E65", "font-size", "12px", "font-weight", "600"], [2, "font-weight", "600", "color", "#2C2623"], [2, "padding", "12px 14px", "font-size", "12px", "color", "#786E65"], ["type", "button", 2, "border", "none", "padding", "3px 9px", "border-radius", "999px", "font-size", "11px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "display", "inline-flex", "align-items", "center", "gap", "6px"], ["type", "button", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "5px 10px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "color", "#5F0819", "cursor", "pointer", 3, "click"], ["type", "button", 2, "background", "#FFF5F5", "border", "1px solid #FED7D7", "padding", "5px 8px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "color", "#C53030", "cursor", "pointer", 3, "click"], [2, "background", "#FFFFFF", "border-radius", "12px", "max-width", "620px", "width", "100%", "max-height", "90vh", "overflow-y", "auto", "box-shadow", "0 20px 40px rgba(0,0,0,0.3)", "padding", "24px"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "border-bottom", "1px solid #E6E1DA", "padding-bottom", "12px", "margin-bottom", "18px"], [2, "margin", "0", "font-size", "18px", "font-weight", "800", "color", "#2C2623"], ["type", "button", 2, "background", "none", "border", "none", "font-size", "22px", "color", "#786E65", "cursor", "pointer", 3, "click"], [2, "display", "flex", "flex-direction", "column", "gap", "14px", 3, "submit"], [2, "display", "block", "font-size", "12px", "font-weight", "700", "color", "#2C2623", "margin-bottom", "4px"], ["type", "text", "name", "title", "required", "", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "12px"], ["name", "category", 2, "width", "100%", "height", "38px", "padding", "0 10px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", "background", "white", 3, "ngModelChange", "ngModel"], ["value", "Intimate Wellness"], ["value", "Body Science"], ["value", "Modern Intimacy"], ["value", "Holistic Health"], ["type", "text", "name", "author", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "excerpt", "placeholder", "Key takeaway shown on story cards", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["name", "content", "rows", "6", "placeholder", "Article body paragraphs, subheadings, and clinical insights...", 2, "width", "100%", "padding", "10px 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", "resize", "vertical", 3, "ngModelChange", "ngModel"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "border-top", "1px solid #E6E1DA", "padding-top", "16px"], ["name", "status", 2, "height", "36px", "padding", "0 10px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "12px", "background", "white", "font-weight", "700", 3, "ngModelChange", "ngModel"], [2, "display", "flex", "gap", "10px"], ["type", "button", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "8px 16px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "submit", 2, "background", "#5F0819", "color", "#FAF7F2", "border", "none", "padding", "8px 20px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer"]], template: function BlogManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "div")(3, "div", 1);
        i02.\u0275\u0275text(4, " Editorial Publishing ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(5, "h1", 2);
        i02.\u0275\u0275text(6, " The Journal & Articles ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(7, "p", 3);
        i02.\u0275\u0275text(8, " Publish intimate wellness education, clinical guides, author bylines, and homepage story cards. ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(9, "button", 4);
        i02.\u0275\u0275listener("click", function BlogManagementComponent_Template_button_click_9_listener() {
          return ctx.openAddModal();
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(10, "svg", 5);
        i02.\u0275\u0275element(11, "line", 6)(12, "line", 7);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(13, "span");
        i02.\u0275\u0275text(14, "Write New Story");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(15, "div", 8)(16, "div", 9)(17, "div", 10)(18, "input", 11);
        i02.\u0275\u0275listener("input", function BlogManagementComponent_Template_input_input_18_listener($event) {
          return ctx.searchQuery.set($event.target.value);
        });
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(19, "svg", 12);
        i02.\u0275\u0275element(20, "circle", 13)(21, "path", 14);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(22, "select", 15);
        i02.\u0275\u0275listener("change", function BlogManagementComponent_Template_select_change_22_listener($event) {
          return ctx.categoryFilter.set($event.target.value);
        });
        i02.\u0275\u0275repeaterCreate(23, BlogManagementComponent_For_24_Template, 2, 2, "option", 16, i02.\u0275\u0275repeaterTrackByIdentity);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(25, "select", 15);
        i02.\u0275\u0275listener("change", function BlogManagementComponent_Template_select_change_25_listener($event) {
          return ctx.statusFilter.set($event.target.value);
        });
        i02.\u0275\u0275elementStart(26, "option", 17);
        i02.\u0275\u0275text(27, "All Statuses");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(28, "option", 18);
        i02.\u0275\u0275text(29, "Published Only");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(30, "option", 19);
        i02.\u0275\u0275text(31, "Drafts Only");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(32, "div", 20);
        i02.\u0275\u0275text(33);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(34, "div", 21)(35, "div", 22)(36, "table", 23)(37, "thead")(38, "tr", 24)(39, "th", 25);
        i02.\u0275\u0275text(40, "Article Title & Excerpt");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(41, "th", 25);
        i02.\u0275\u0275text(42, "Topic Category");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(43, "th", 25);
        i02.\u0275\u0275text(44, "Author");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(45, "th", 25);
        i02.\u0275\u0275text(46, "Readership");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(47, "th", 25);
        i02.\u0275\u0275text(48, "Status");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(49, "th", 26);
        i02.\u0275\u0275text(50, "Actions");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(51, "tbody");
        i02.\u0275\u0275repeaterCreate(52, BlogManagementComponent_For_53_Template, 31, 15, "tr", 27, _forTrack0);
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275conditionalCreate(54, BlogManagementComponent_Conditional_54_Template, 49, 8, "div", 28);
        i02.\u0275\u0275conditionalCreate(55, BlogManagementComponent_Conditional_55_Template, 2, 1, "div", 29);
        i02.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(18);
        i02.\u0275\u0275property("value", ctx.searchQuery());
        i02.\u0275\u0275advance(4);
        i02.\u0275\u0275property("value", ctx.categoryFilter());
        i02.\u0275\u0275advance();
        i02.\u0275\u0275repeater(ctx.categories);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275property("value", ctx.statusFilter());
        i02.\u0275\u0275advance(8);
        i02.\u0275\u0275textInterpolate1(" Showing ", ctx.filteredArticles().length, " articles ");
        i02.\u0275\u0275advance(19);
        i02.\u0275\u0275repeater(ctx.filteredArticles());
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275conditional(ctx.isAddModalOpen() || ctx.editingArticle() ? 54 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.toastMessage() ? 55 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, i1.\u0275NgNoValidate, i1.NgSelectOption, i1.\u0275NgSelectMultipleOption, i1.DefaultValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.NgModel, i1.NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(BlogManagementComponent, [{
    type: Component,
    args: [{ selector: "app-blog-management", standalone: true, imports: [CommonModule, FormsModule], template: `<div>
  <!-- Header row -->
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:24px;gap:20px;flex-wrap:wrap;">
    <div>
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;">
        Editorial Publishing
      </div>
      <h1 style="font-family:var(--font-display, 'Playfair Display', serif);font-size:26px;font-weight:700;color:#2C2623;margin:0;">
        The Journal & Articles
      </h1>
      <p style="color:#786E65;font-size:13px;margin:4px 0 0;">
        Publish intimate wellness education, clinical guides, author bylines, and homepage story cards.
      </p>
    </div>

    <button
      type="button"
      (click)="openAddModal()"
      style="background:#5F0819;color:#FAF7F2;border:none;padding:10px 18px;border-radius:6px;font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:8px;cursor:pointer;"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      <span>Write New Story</span>
    </button>
  </div>

  <!-- Filters Toolbar -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:8px;padding:14px 18px;margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
    <div style="display:flex;align-items:center;gap:12px;flex:1;min-width:280px;">
      <div style="position:relative;flex:1;">
        <input
          type="text"
          placeholder="Search by title, author, topic..."
          [value]="searchQuery()"
          (input)="searchQuery.set($any($event.target).value)"
          style="width:100%;height:38px;padding:0 12px 0 34px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;outline:none;"
        />
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#786E65" stroke-width="2" style="position:absolute;left:12px;top:12px;">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
      </div>

      <select
        [value]="categoryFilter()"
        (change)="categoryFilter.set($any($event.target).value)"
        style="height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;background:#FFFFFF;color:#2C2623;cursor:pointer;"
      >
        @for (c of categories; track c) {
          <option [value]="c">{{ c }}</option>
        }
      </select>

      <select
        [value]="statusFilter()"
        (change)="statusFilter.set($any($event.target).value)"
        style="height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;background:#FFFFFF;color:#2C2623;cursor:pointer;"
      >
        <option value="All">All Statuses</option>
        <option value="Published">Published Only</option>
        <option value="Draft">Drafts Only</option>
      </select>
    </div>

    <div style="font-size:12px;font-weight:700;color:#786E65;">
      Showing {{ filteredArticles().length }} articles
    </div>
  </div>

  <!-- Articles Table Card -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,0.04);overflow:hidden;">
    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">
        <thead>
          <tr style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#786E65;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">
            <th style="padding:12px 14px;">Article Title & Excerpt</th>
            <th style="padding:12px 14px;">Topic Category</th>
            <th style="padding:12px 14px;">Author</th>
            <th style="padding:12px 14px;">Readership</th>
            <th style="padding:12px 14px;">Status</th>
            <th style="padding:12px 14px;text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (a of filteredArticles(); track a.slug) {
            <tr style="border-bottom:1px solid #F2EEE9;">
              <td style="padding:12px 14px;">
                <div style="display:flex;align-items:center;gap:12px;">
                  <img [src]="a.image" [alt]="a.title" style="width:48px;height:48px;object-fit:cover;border-radius:6px;flex-shrink:0;" />
                  <div>
                    <div style="font-weight:700;color:#2C2623;max-width:380px;">{{ a.title }}</div>
                    <small style="font-size:11px;color:#786E65;">{{ a.excerpt }}</small>
                    @if (a.featured) {
                      <span style="font-size:9px;font-weight:800;background:#F4ECE7;color:#5F0819;padding:1px 5px;border-radius:3px;margin-left:6px;">Featured</span>
                    }
                  </div>
                </div>
              </td>
              <td style="padding:12px 14px;color:#786E65;font-size:12px;font-weight:600;">
                {{ a.category }}
              </td>
              <td style="padding:12px 14px;">
                <div style="font-weight:600;color:#2C2623;">{{ a.author }}</div>
                <small style="font-size:11px;color:#786E65;">{{ a.date }}</small>
              </td>
              <td style="padding:12px 14px;font-size:12px;color:#786E65;">
                <div>{{ a.views || 380 }} views</div>
                <small>{{ a.readTime }}</small>
              </td>
              <td style="padding:12px 14px;">
                <button
                  type="button"
                  (click)="toggleStatus(a)"
                  style="border:none;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;cursor:pointer;"
                  [style.background]="a.status === 'Published' ? '#dcfce7' : '#fef3c7'"
                  [style.color]="a.status === 'Published' ? '#15803d' : '#b45309'"
                >
                  {{ a.status }}
                </button>
              </td>
              <td style="padding:12px 14px;text-align:right;">
                <div style="display:inline-flex;align-items:center;gap:6px;">
                  <button
                    type="button"
                    (click)="openEditModal(a)"
                    style="background:#FAF7F2;border:1px solid #D8D2C9;padding:5px 10px;border-radius:4px;font-size:11px;font-weight:700;color:#5F0819;cursor:pointer;"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    (click)="confirmDelete(a)"
                    style="background:#FFF5F5;border:1px solid #FED7D7;padding:5px 8px;border-radius:4px;font-size:11px;font-weight:700;color:#C53030;cursor:pointer;"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>

  <!-- ADD / EDIT ARTICLE MODAL -->
  @if (isAddModalOpen() || editingArticle()) {
    <div style="position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="background:#FFFFFF;border-radius:12px;max-width:620px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 20px 40px rgba(0,0,0,0.3);padding:24px;">
        <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #E6E1DA;padding-bottom:12px;margin-bottom:18px;">
          <h3 style="margin:0;font-size:18px;font-weight:800;color:#2C2623;">
            {{ editingArticle() ? 'Edit Article' : 'Compose New Article' }}
          </h3>
          <button type="button" (click)="closeModals()" style="background:none;border:none;font-size:22px;color:#786E65;cursor:pointer;">&times;</button>
        </div>

        <form (submit)="saveArticle(); $event.preventDefault();" style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Article Headline *</label>
            <input type="text" [(ngModel)]="formModel.title" name="title" required style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Topic Category</label>
              <select [(ngModel)]="formModel.category" name="category" style="width:100%;height:38px;padding:0 10px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;background:white;">
                <option value="Intimate Wellness">Intimate Wellness</option>
                <option value="Body Science">Body Science</option>
                <option value="Modern Intimacy">Modern Intimacy</option>
                <option value="Holistic Health">Holistic Health</option>
              </select>
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Author Bylines</label>
              <input type="text" [(ngModel)]="formModel.author" name="author" style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
            </div>
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Short Excerpt (Summary)</label>
            <input type="text" [(ngModel)]="formModel.excerpt" name="excerpt" placeholder="Key takeaway shown on story cards" style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Body Content (Markdown)</label>
            <textarea [(ngModel)]="formModel.content" name="content" rows="6" placeholder="Article body paragraphs, subheadings, and clinical insights..." style="width:100%;padding:10px 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;resize:vertical;"></textarea>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid #E6E1DA;padding-top:16px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <select [(ngModel)]="formModel.status" name="status" style="height:36px;padding:0 10px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;background:white;font-weight:700;">
                <option value="Published">Published Live</option>
                <option value="Draft">Save as Draft</option>
              </select>
            </div>

            <div style="display:flex;gap:10px;">
              <button type="button" (click)="closeModals()" style="background:#FAF7F2;border:1px solid #D8D2C9;padding:8px 16px;border-radius:6px;font-weight:700;cursor:pointer;">
                Cancel
              </button>
              <button type="submit" style="background:#5F0819;color:#FAF7F2;border:none;padding:8px 20px;border-radius:6px;font-weight:700;cursor:pointer;">
                {{ editingArticle() ? 'Save Changes' : 'Publish Story' }}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  }

  <!-- TOAST -->
  @if (toastMessage()) {
    <div style="position:fixed;bottom:24px;right:24px;background:#1F1B18;color:#FAF7F2;padding:12px 20px;border-radius:8px;font-size:13px;font-weight:700;box-shadow:0 10px 25px rgba(0,0,0,0.3);z-index:9999;border-left:4px solid #5F0819;">
      {{ toastMessage() }}
    </div>
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(BlogManagementComponent, { className: "BlogManagementComponent", filePath: "projects/admin-cms/src/app/blog/blog.component.ts", lineNumber: 12 });
})();

// projects/admin-cms/src/app/pages/pages.component.ts
import { Component as Component2, signal as signal3, computed as computed2 } from "@angular/core";
import { CommonModule as CommonModule2 } from "@angular/common";
import { FormsModule as FormsModule2 } from "@angular/forms";
import { RouterLink } from "@angular/router";
import * as i03 from "@angular/core";
import * as i12 from "@angular/forms";
var _forTrack02 = ($index, $item) => $item.id;
function PagesManagementComponent_For_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275elementStart(0, "tr", 15)(1, "td", 13)(2, "div", 18);
    i03.\u0275\u0275text(3);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(4, "small", 19);
    i03.\u0275\u0275text(5);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(6, "td", 13)(7, "a", 20);
    i03.\u0275\u0275text(8);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(9, "td", 21);
    i03.\u0275\u0275text(10);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(11, "td", 21);
    i03.\u0275\u0275text(12);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(13, "td", 13)(14, "button", 22);
    i03.\u0275\u0275listener("click", function PagesManagementComponent_For_33_Template_button_click_14_listener() {
      const p_r2 = i03.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r2.toggleStatus(p_r2));
    });
    i03.\u0275\u0275text(15);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(16, "td", 14)(17, "button", 23);
    i03.\u0275\u0275listener("click", function PagesManagementComponent_For_33_Template_button_click_17_listener() {
      const p_r2 = i03.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r2.openEditModal(p_r2));
    });
    i03.\u0275\u0275text(18, " Edit Copy ");
    i03.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r2 = ctx.$implicit;
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(p_r2.title);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(p_r2.description);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275property("routerLink", p_r2.slug);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate1(" ", p_r2.slug, " \u2197 ");
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate1(" ", p_r2.sectionsCount, " Sections ");
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate1(" ", p_r2.lastUpdated, " ");
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275styleProp("background", p_r2.status === "Published" ? "#dcfce7" : "#fef3c7")("color", p_r2.status === "Published" ? "#15803d" : "#b45309");
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate1(" ", p_r2.status, " ");
  }
}
function PagesManagementComponent_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275elementStart(0, "div", 16)(1, "div", 24)(2, "div", 25)(3, "h3", 26);
    i03.\u0275\u0275text(4);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(5, "button", 27);
    i03.\u0275\u0275listener("click", function PagesManagementComponent_Conditional_34_Template_button_click_5_listener() {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r2.closeModal());
    });
    i03.\u0275\u0275text(6, "\xD7");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(7, "form", 28);
    i03.\u0275\u0275listener("submit", function PagesManagementComponent_Conditional_34_Template_form_submit_7_listener($event) {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      ctx_r2.savePage();
      return i03.\u0275\u0275resetView($event.preventDefault());
    });
    i03.\u0275\u0275elementStart(8, "div")(9, "label", 29);
    i03.\u0275\u0275text(10, "Page Title *");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(11, "input", 30);
    i03.\u0275\u0275controlCreate();
    i03.\u0275\u0275twoWayListener("ngModelChange", function PagesManagementComponent_Conditional_34_Template_input_ngModelChange_11_listener($event) {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      i03.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.title, $event) || (ctx_r2.formModel.title = $event);
      return i03.\u0275\u0275resetView($event);
    });
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(12, "div")(13, "label", 29);
    i03.\u0275\u0275text(14, "Hero Section Headline");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(15, "input", 31);
    i03.\u0275\u0275controlCreate();
    i03.\u0275\u0275twoWayListener("ngModelChange", function PagesManagementComponent_Conditional_34_Template_input_ngModelChange_15_listener($event) {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      i03.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.heroHeadline, $event) || (ctx_r2.formModel.heroHeadline = $event);
      return i03.\u0275\u0275resetView($event);
    });
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(16, "div")(17, "label", 29);
    i03.\u0275\u0275text(18, "Hero Subtitle / Description");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(19, "textarea", 32);
    i03.\u0275\u0275controlCreate();
    i03.\u0275\u0275twoWayListener("ngModelChange", function PagesManagementComponent_Conditional_34_Template_textarea_ngModelChange_19_listener($event) {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      i03.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.heroSubtitle, $event) || (ctx_r2.formModel.heroSubtitle = $event);
      return i03.\u0275\u0275resetView($event);
    });
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(20, "div")(21, "label", 29);
    i03.\u0275\u0275text(22, "SEO Meta Description");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(23, "input", 33);
    i03.\u0275\u0275controlCreate();
    i03.\u0275\u0275twoWayListener("ngModelChange", function PagesManagementComponent_Conditional_34_Template_input_ngModelChange_23_listener($event) {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      i03.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.description, $event) || (ctx_r2.formModel.description = $event);
      return i03.\u0275\u0275resetView($event);
    });
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(24, "div", 34)(25, "button", 35);
    i03.\u0275\u0275listener("click", function PagesManagementComponent_Conditional_34_Template_button_click_25_listener() {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r2.closeModal());
    });
    i03.\u0275\u0275text(26, " Cancel ");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(27, "button", 36);
    i03.\u0275\u0275text(28, " Save Page Changes ");
    i03.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275textInterpolate1("Edit Page Content \u2014 ", ctx_r2.editingPage().title);
    i03.\u0275\u0275advance(7);
    i03.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.title);
    i03.\u0275\u0275control();
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.heroHeadline);
    i03.\u0275\u0275control();
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.heroSubtitle);
    i03.\u0275\u0275control();
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.description);
    i03.\u0275\u0275control();
  }
}
function PagesManagementComponent_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 17);
    i03.\u0275\u0275text(1);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate1(" ", ctx_r2.toastMessage(), " ");
  }
}
var PagesManagementComponent = class _PagesManagementComponent {
  constructor() {
    this.pages = signal3(
      [
        {
          id: "home",
          title: "Storefront Homepage",
          slug: "/",
          description: "Primary brand landing page with 14 curated sections, hero silk imagery, and customer favorities.",
          sectionsCount: 14,
          lastUpdated: "15 Oct 2026",
          status: "Published",
          heroHeadline: "Confidence starts with care.",
          heroSubtitle: "Discover premium intimate wellness products designed for comfort, confidence and everyday well-being."
        },
        {
          id: "about",
          title: "About XYRAA",
          slug: "/about",
          description: "Company brand ethos, medical-grade standards, NAFDAC regulatory compliance, and founding philosophy.",
          sectionsCount: 6,
          lastUpdated: "12 Oct 2026",
          status: "Published",
          heroHeadline: "Intimacy without compromise.",
          heroSubtitle: "We believe personal wellness should feel dignified, transparent, and completely natural."
        },
        {
          id: "contact",
          title: "Contact & Concierge",
          slug: "/contact",
          description: "Customer service inquiry portal, discreet WhatsApp concierge, and enterprise partner contact.",
          sectionsCount: 3,
          lastUpdated: "10 Oct 2026",
          status: "Published",
          heroHeadline: "We are here for you.",
          heroSubtitle: "Reach out with total discretion. Our dedicated concierge team replies within minutes."
        },
        {
          id: "partner",
          title: "Partner & Distributors",
          slug: "/partner",
          description: "B2B commercial onboarding portal for pharmaceutical chains, spas, luxury hotels, and regional depots.",
          sectionsCount: 5,
          lastUpdated: "08 Oct 2026",
          status: "Published",
          heroHeadline: "Grow with XYRAA across Nigeria.",
          heroSubtitle: "Wholesale partnership tiers, margin structures, and temperature-controlled logistics fleet."
        },
        {
          id: "quote",
          title: "Request a Quote",
          slug: "/request-a-quote",
          description: "Custom bulk volume request form for commercial retailers, corporate gifting, and medical clinics.",
          sectionsCount: 2,
          lastUpdated: "05 Oct 2026",
          status: "Published",
          heroHeadline: "B2B Volume Pricing & Quotes.",
          heroSubtitle: "Submit your wholesale quantity requirements for an instant verified procurement estimate."
        },
        {
          id: "privacy",
          title: "Privacy & Discretion Policy",
          slug: "/privacy",
          description: "Discreet billing descriptors, encrypted customer data, plain cardboard transit guarantee.",
          sectionsCount: 4,
          lastUpdated: "01 Oct 2026",
          status: "Published",
          heroHeadline: "100% Guaranteed Discretion.",
          heroSubtitle: "Your personal privacy is our absolute priority at every step from checkout to unboxing."
        }
      ],
      ...ngDevMode ? [{ debugName: "pages" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.searchQuery = signal3(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.editingPage = signal3(
      null,
      ...ngDevMode ? [{ debugName: "editingPage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.toastMessage = signal3(
      "",
      ...ngDevMode ? [{ debugName: "toastMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.formModel = __spreadValues({}, this.pages()[0]);
    this.filteredPages = computed2(
      () => {
        const q = this.searchQuery().toLowerCase().trim();
        if (!q)
          return this.pages();
        return this.pages().filter((p) => p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
      },
      ...ngDevMode ? [{ debugName: "filteredPages" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  openEditModal(page) {
    this.editingPage.set(page);
    this.formModel = __spreadValues({}, page);
  }
  savePage() {
    if (!this.editingPage())
      return;
    const id = this.editingPage().id;
    this.pages.update((list) => list.map((p) => p.id === id ? __spreadProps(__spreadValues({}, this.formModel), {
      lastUpdated: (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    }) : p));
    this.showToast(`Page "${this.formModel.title}" updated successfully`);
    this.editingPage.set(null);
  }
  toggleStatus(p) {
    const newStatus = p.status === "Published" ? "Draft" : "Published";
    this.pages.update((list) => list.map((item) => item.id === p.id ? __spreadProps(__spreadValues({}, item), { status: newStatus }) : item));
    this.showToast(`"${p.title}" marked as ${newStatus}`);
  }
  closeModal() {
    this.editingPage.set(null);
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => this.toastMessage.set(""), 3e3);
  }
  static {
    this.\u0275fac = function PagesManagementComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PagesManagementComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _PagesManagementComponent, selectors: [["app-pages-management"]], decls: 36, vars: 3, consts: [[2, "display", "flex", "align-items", "flex-end", "justify-content", "space-between", "margin-bottom", "24px", "gap", "20px", "flex-wrap", "wrap"], [2, "font-size", "11px", "font-weight", "800", "text-transform", "uppercase", "letter-spacing", "0.14em", "color", "#5F0819", "margin-bottom", "4px"], [2, "font-family", "var(--font-display, 'Playfair Display', serif)", "font-size", "26px", "font-weight", "700", "color", "#2C2623", "margin", "0"], [2, "color", "#786E65", "font-size", "13px", "margin", "4px 0 0"], [2, "position", "relative", "width", "280px"], ["type", "text", "placeholder", "Search pages by name or slug...", 2, "width", "100%", "height", "38px", "padding", "0 12px 0 34px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "12px", "outline", "none", 3, "input", "value"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#786E65", "stroke-width", "2", 2, "position", "absolute", "left", "12px", "top", "12px"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "10px", "box-shadow", "0 1px 3px rgba(0,0,0,0.04)", "overflow", "hidden"], [2, "overflow-x", "auto"], [2, "width", "100%", "border-collapse", "collapse", "font-size", "13px", "text-align", "left"], [2, "background", "#FAF7F2", "border-bottom", "1px solid #E6E1DA", "color", "#786E65", "font-size", "11px", "text-transform", "uppercase", "letter-spacing", "0.06em"], [2, "padding", "12px 14px"], [2, "padding", "12px 14px", "text-align", "right"], [2, "border-bottom", "1px solid #F2EEE9"], [2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.55)", "z-index", "999", "display", "flex", "align-items", "center", "justify-content", "center", "padding", "20px"], [2, "position", "fixed", "bottom", "24px", "right", "24px", "background", "#1F1B18", "color", "#FAF7F2", "padding", "12px 20px", "border-radius", "8px", "font-size", "13px", "font-weight", "700", "box-shadow", "0 10px 25px rgba(0,0,0,0.3)", "z-index", "9999", "border-left", "4px solid #5F0819"], [2, "font-weight", "700", "color", "#2C2623"], [2, "font-size", "11px", "color", "#786E65"], ["target", "_blank", 2, "font-family", "monospace", "font-size", "12px", "color", "#5F0819", "font-weight", "700", "text-decoration", "none", 3, "routerLink"], [2, "padding", "12px 14px", "font-size", "12px", "color", "#786E65"], ["type", "button", 2, "border", "none", "padding", "3px 9px", "border-radius", "999px", "font-size", "11px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "button", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "5px 12px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "color", "#5F0819", "cursor", "pointer", 3, "click"], [2, "background", "#FFFFFF", "border-radius", "12px", "max-width", "540px", "width", "100%", "box-shadow", "0 20px 40px rgba(0,0,0,0.3)", "padding", "24px"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "border-bottom", "1px solid #E6E1DA", "padding-bottom", "12px", "margin-bottom", "18px"], [2, "margin", "0", "font-size", "18px", "font-weight", "800", "color", "#2C2623"], ["type", "button", 2, "background", "none", "border", "none", "font-size", "22px", "color", "#786E65", "cursor", "pointer", 3, "click"], [2, "display", "flex", "flex-direction", "column", "gap", "14px", 3, "submit"], [2, "display", "block", "font-size", "12px", "font-weight", "700", "color", "#2C2623", "margin-bottom", "4px"], ["type", "text", "name", "title", "required", "", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "heroHeadline", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["name", "heroSubtitle", "rows", "3", 2, "width", "100%", "padding", "8px 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", "resize", "vertical", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "description", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], [2, "display", "flex", "align-items", "center", "justify-content", "flex-end", "gap", "10px", "border-top", "1px solid #E6E1DA", "padding-top", "16px"], ["type", "button", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "8px 16px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "submit", 2, "background", "#5F0819", "color", "#FAF7F2", "border", "none", "padding", "8px 20px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer"]], template: function PagesManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        i03.\u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "div")(3, "div", 1);
        i03.\u0275\u0275text(4, " Site Content Architecture ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(5, "h1", 2);
        i03.\u0275\u0275text(6, " Store Pages & Content CMS ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(7, "p", 3);
        i03.\u0275\u0275text(8, " Edit landing page copy, marketing value propositions, and legal policies. ");
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(9, "div", 4)(10, "input", 5);
        i03.\u0275\u0275listener("input", function PagesManagementComponent_Template_input_input_10_listener($event) {
          return ctx.searchQuery.set($event.target.value);
        });
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275namespaceSVG();
        i03.\u0275\u0275elementStart(11, "svg", 6);
        i03.\u0275\u0275element(12, "circle", 7)(13, "path", 8);
        i03.\u0275\u0275elementEnd()()();
        i03.\u0275\u0275namespaceHTML();
        i03.\u0275\u0275elementStart(14, "div", 9)(15, "div", 10)(16, "table", 11)(17, "thead")(18, "tr", 12)(19, "th", 13);
        i03.\u0275\u0275text(20, "Page Title & Scope");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(21, "th", 13);
        i03.\u0275\u0275text(22, "Storefront URL");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(23, "th", 13);
        i03.\u0275\u0275text(24, "Layout Sections");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(25, "th", 13);
        i03.\u0275\u0275text(26, "Last Modified");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(27, "th", 13);
        i03.\u0275\u0275text(28, "Status");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(29, "th", 14);
        i03.\u0275\u0275text(30, "Actions");
        i03.\u0275\u0275elementEnd()()();
        i03.\u0275\u0275elementStart(31, "tbody");
        i03.\u0275\u0275repeaterCreate(32, PagesManagementComponent_For_33_Template, 19, 11, "tr", 15, _forTrack02);
        i03.\u0275\u0275elementEnd()()()();
        i03.\u0275\u0275conditionalCreate(34, PagesManagementComponent_Conditional_34_Template, 29, 5, "div", 16);
        i03.\u0275\u0275conditionalCreate(35, PagesManagementComponent_Conditional_35_Template, 2, 1, "div", 17);
        i03.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i03.\u0275\u0275advance(10);
        i03.\u0275\u0275property("value", ctx.searchQuery());
        i03.\u0275\u0275advance(22);
        i03.\u0275\u0275repeater(ctx.filteredPages());
        i03.\u0275\u0275advance(2);
        i03.\u0275\u0275conditional(ctx.editingPage() ? 34 : -1);
        i03.\u0275\u0275advance();
        i03.\u0275\u0275conditional(ctx.toastMessage() ? 35 : -1);
      }
    }, dependencies: [CommonModule2, FormsModule2, i12.\u0275NgNoValidate, i12.DefaultValueAccessor, i12.NgControlStatus, i12.NgControlStatusGroup, i12.RequiredValidator, i12.NgModel, i12.NgForm, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(PagesManagementComponent, [{
    type: Component2,
    args: [{ selector: "app-pages-management", standalone: true, imports: [CommonModule2, FormsModule2, RouterLink], template: `<div>
  <!-- Header row -->
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:24px;gap:20px;flex-wrap:wrap;">
    <div>
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;">
        Site Content Architecture
      </div>
      <h1 style="font-family:var(--font-display, 'Playfair Display', serif);font-size:26px;font-weight:700;color:#2C2623;margin:0;">
        Store Pages & Content CMS
      </h1>
      <p style="color:#786E65;font-size:13px;margin:4px 0 0;">
        Edit landing page copy, marketing value propositions, and legal policies.
      </p>
    </div>

    <!-- Live page search -->
    <div style="position:relative;width:280px;">
      <input
        type="text"
        placeholder="Search pages by name or slug..."
        [value]="searchQuery()"
        (input)="searchQuery.set($any($event.target).value)"
        style="width:100%;height:38px;padding:0 12px 0 34px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;outline:none;"
      />
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#786E65" stroke-width="2" style="position:absolute;left:12px;top:12px;">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    </div>
  </div>

  <!-- Pages Table Card -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,0.04);overflow:hidden;">
    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">
        <thead>
          <tr style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#786E65;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">
            <th style="padding:12px 14px;">Page Title & Scope</th>
            <th style="padding:12px 14px;">Storefront URL</th>
            <th style="padding:12px 14px;">Layout Sections</th>
            <th style="padding:12px 14px;">Last Modified</th>
            <th style="padding:12px 14px;">Status</th>
            <th style="padding:12px 14px;text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (p of filteredPages(); track p.id) {
            <tr style="border-bottom:1px solid #F2EEE9;">
              <td style="padding:12px 14px;">
                <div style="font-weight:700;color:#2C2623;">{{ p.title }}</div>
                <small style="font-size:11px;color:#786E65;">{{ p.description }}</small>
              </td>
              <td style="padding:12px 14px;">
                <a [routerLink]="p.slug" target="_blank" style="font-family:monospace;font-size:12px;color:#5F0819;font-weight:700;text-decoration:none;">
                  {{ p.slug }} \u2197
                </a>
              </td>
              <td style="padding:12px 14px;font-size:12px;color:#786E65;">
                {{ p.sectionsCount }} Sections
              </td>
              <td style="padding:12px 14px;font-size:12px;color:#786E65;">
                {{ p.lastUpdated }}
              </td>
              <td style="padding:12px 14px;">
                <button
                  type="button"
                  (click)="toggleStatus(p)"
                  style="border:none;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;cursor:pointer;"
                  [style.background]="p.status === 'Published' ? '#dcfce7' : '#fef3c7'"
                  [style.color]="p.status === 'Published' ? '#15803d' : '#b45309'"
                >
                  {{ p.status }}
                </button>
              </td>
              <td style="padding:12px 14px;text-align:right;">
                <button
                  type="button"
                  (click)="openEditModal(p)"
                  style="background:#FAF7F2;border:1px solid #D8D2C9;padding:5px 12px;border-radius:4px;font-size:11px;font-weight:700;color:#5F0819;cursor:pointer;"
                >
                  Edit Copy
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>

  <!-- EDIT PAGE MODAL -->
  @if (editingPage()) {
    <div style="position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="background:#FFFFFF;border-radius:12px;max-width:540px;width:100%;box-shadow:0 20px 40px rgba(0,0,0,0.3);padding:24px;">
        <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #E6E1DA;padding-bottom:12px;margin-bottom:18px;">
          <h3 style="margin:0;font-size:18px;font-weight:800;color:#2C2623;">Edit Page Content \u2014 {{ editingPage()!.title }}</h3>
          <button type="button" (click)="closeModal()" style="background:none;border:none;font-size:22px;color:#786E65;cursor:pointer;">&times;</button>
        </div>

        <form (submit)="savePage(); $event.preventDefault();" style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Page Title *</label>
            <input type="text" [(ngModel)]="formModel.title" name="title" required style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Hero Section Headline</label>
            <input type="text" [(ngModel)]="formModel.heroHeadline" name="heroHeadline" style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Hero Subtitle / Description</label>
            <textarea [(ngModel)]="formModel.heroSubtitle" name="heroSubtitle" rows="3" style="width:100%;padding:8px 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;resize:vertical;"></textarea>
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">SEO Meta Description</label>
            <input type="text" [(ngModel)]="formModel.description" name="description" style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
          </div>

          <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;border-top:1px solid #E6E1DA;padding-top:16px;">
            <button type="button" (click)="closeModal()" style="background:#FAF7F2;border:1px solid #D8D2C9;padding:8px 16px;border-radius:6px;font-weight:700;cursor:pointer;">
              Cancel
            </button>
            <button type="submit" style="background:#5F0819;color:#FAF7F2;border:none;padding:8px 20px;border-radius:6px;font-weight:700;cursor:pointer;">
              Save Page Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  }

  <!-- TOAST -->
  @if (toastMessage()) {
    <div style="position:fixed;bottom:24px;right:24px;background:#1F1B18;color:#FAF7F2;padding:12px 20px;border-radius:8px;font-size:13px;font-weight:700;box-shadow:0 10px 25px rgba(0,0,0,0.3);z-index:9999;border-left:4px solid #5F0819;">
      {{ toastMessage() }}
    </div>
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(PagesManagementComponent, { className: "PagesManagementComponent", filePath: "projects/admin-cms/src/app/pages/pages.component.ts", lineNumber: 24 });
})();

// projects/admin-cms/src/app/app.routes.ts
var ADMIN_CMS_ROUTES = [
  { path: "", component: BlogManagementComponent },
  { path: "blog", component: BlogManagementComponent },
  { path: "pages", component: PagesManagementComponent }
];
export {
  ADMIN_CMS_ROUTES
};
//# sourceMappingURL=Module.js.map
