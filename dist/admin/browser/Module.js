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

// projects/admin/src/app/layout/admin-shell.component.ts
import { Component, signal as signal2, computed, inject } from "@angular/core";
import { Router, NavigationEnd, RouterLink } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { filter } from "rxjs/operators";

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
function money(v) {
  return "\u20A6" + v.toLocaleString("en-NG");
}
function categoryLabel(cat) {
  switch (cat) {
    case "lubricant":
      return "Personal Lubricants";
    case "protection":
      return "Condoms & Protection";
    case "women":
      return "Women's Intimate Care";
    case "men":
      return "Men's Intimate Care";
    case "desire":
      return "Desire Collection";
    case "mouthwash":
      return "Botanical Mouthwash";
    default:
      return "Intimate Wellness";
  }
}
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

// projects/admin/src/app/layout/admin-shell.component.ts
import * as i02 from "@angular/core";
import * as i1 from "@angular/forms";
var _c0 = () => ["categories", "payments", "promotions", "reports", "settings", "customers", "distributors", "wholesale"];
var _c1 = () => ["All", "Confirmed", "Processing", "Packed", "Shipped", "Delivered", "Cancelled"];
var _c2 = () => ["All", "Pending", "Approved"];
var _c3 = () => [1, 2, 3, 4, 5];
var _c4 = () => ["7d", "30d", "90d", "All Time"];
var _c5 = () => ["Dashboard Overview", "Products", "Orders", "Pages", "Reviews", "Blog Posts", "Distributor Applications", "Quote Requests", "Contact Inquiries", "Business Analytics", "Admin Users", "Roles & Permissions"];
var _c6 = () => ["Confirmed", "Processing", "Packed", "Shipped", "Delivered", "Cancelled"];
var _forTrack0 = ($index, $item) => $item.title;
var _forTrack1 = ($index, $item) => $item.id;
var _forTrack2 = ($index, $item) => $item.slug;
function AdminShellComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 31)(1, "div", 57)(2, "strong");
    i02.\u0275\u0275text(3, "Notifications");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "span", 58);
    i02.\u0275\u0275text(5, "3 Unread");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "div", 59)(7, "div", 60);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(8, "svg", 61);
    i02.\u0275\u0275element(9, "path", 62)(10, "path", 63)(11, "path", 64)(12, "path", 65);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(13, "div")(14, "p", 66);
    i02.\u0275\u0275text(15, "New Wholesale Inquiry");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "small", 67);
    i02.\u0275\u0275text(17, "MedPlus Pharmacy chain requested 1,000 units.");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(18, "div", 60);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(19, "svg", 61);
    i02.\u0275\u0275element(20, "path", 68)(21, "path", 69)(22, "path", 70);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(23, "div")(24, "p", 66);
    i02.\u0275\u0275text(25, "Order #XY-2026-965918");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(26, "small", 67);
    i02.\u0275\u0275text(27, "\u20A69,000 paid via Paystack (Discreet delivery requested).");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(28, "div", 60);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(29, "svg", 71);
    i02.\u0275\u0275element(30, "path", 72)(31, "line", 73)(32, "line", 74);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(33, "div")(34, "p", 66);
    i02.\u0275\u0275text(35, "Inventory Alert");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(36, "small", 67);
    i02.\u0275\u0275text(37, "XYRAA Flavoured Lubricant below 25 units.");
    i02.\u0275\u0275elementEnd()()()()();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "rect", 81)(2, "rect", 82)(3, "rect", 83)(4, "rect", 84);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "path", 85)(2, "path", 86)(3, "path", 87)(4, "path", 88);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "path", 68)(2, "path", 69)(3, "path", 70);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "path", 89)(2, "path", 90)(3, "path", 91)(4, "path", 92)(5, "path", 93);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "polygon", 94);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "path", 95)(2, "path", 96);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "path", 89)(2, "path", 90)(3, "path", 97);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "rect", 98)(2, "path", 99)(3, "path", 100)(4, "path", 101)(5, "path", 102)(6, "path", 103);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "rect", 104)(2, "path", 105);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "polyline", 106)(2, "polyline", 107);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "path", 108)(2, "circle", 109)(3, "line", 110)(4, "line", 111);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 79);
    i02.\u0275\u0275element(1, "path", 112)(2, "path", 113);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_For_56_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 77);
    i02.\u0275\u0275listener("click", function AdminShellComponent_For_56_For_3_Template_button_click_0_listener() {
      const item_r2 = i02.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick(item_r2.id));
    });
    i02.\u0275\u0275elementStart(1, "span", 78);
    i02.\u0275\u0275conditionalCreate(2, AdminShellComponent_For_56_For_3_Conditional_2_Template, 5, 0, "svg", 79);
    i02.\u0275\u0275conditionalCreate(3, AdminShellComponent_For_56_For_3_Conditional_3_Template, 5, 0, "svg", 79);
    i02.\u0275\u0275conditionalCreate(4, AdminShellComponent_For_56_For_3_Conditional_4_Template, 4, 0, "svg", 79);
    i02.\u0275\u0275conditionalCreate(5, AdminShellComponent_For_56_For_3_Conditional_5_Template, 6, 0, "svg", 79);
    i02.\u0275\u0275conditionalCreate(6, AdminShellComponent_For_56_For_3_Conditional_6_Template, 2, 0, "svg", 79);
    i02.\u0275\u0275conditionalCreate(7, AdminShellComponent_For_56_For_3_Conditional_7_Template, 3, 0, "svg", 79);
    i02.\u0275\u0275conditionalCreate(8, AdminShellComponent_For_56_For_3_Conditional_8_Template, 4, 0, "svg", 79);
    i02.\u0275\u0275conditionalCreate(9, AdminShellComponent_For_56_For_3_Conditional_9_Template, 7, 0, "svg", 79);
    i02.\u0275\u0275conditionalCreate(10, AdminShellComponent_For_56_For_3_Conditional_10_Template, 3, 0, "svg", 79);
    i02.\u0275\u0275conditionalCreate(11, AdminShellComponent_For_56_For_3_Conditional_11_Template, 3, 0, "svg", 79);
    i02.\u0275\u0275conditionalCreate(12, AdminShellComponent_For_56_For_3_Conditional_12_Template, 5, 0, "svg", 79);
    i02.\u0275\u0275conditionalCreate(13, AdminShellComponent_For_56_For_3_Conditional_13_Template, 3, 0, "svg", 79);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "span", 80);
    i02.\u0275\u0275text(15);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275classProp("is-active", ctx_r2.activeSection() === item_r2.id);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275conditional(item_r2.id === "overview" ? 2 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r2.id === "products" ? 3 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r2.id === "orders" ? 4 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r2.id === "pages" ? 5 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r2.id === "reviews" ? 6 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r2.id === "blog" ? 7 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r2.id === "distributor-applications" ? 8 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r2.id === "quote-requests" ? 9 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r2.id === "contact-inquiries" ? 10 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r2.id === "business-analytics" ? 11 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r2.id === "users" ? 12 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r2.id === "roles-permissions" ? 13 : -1);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(item_r2.label);
  }
}
function AdminShellComponent_For_56_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 75);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275repeaterCreate(2, AdminShellComponent_For_56_For_3_Template, 16, 15, "button", 76, _forTrack1);
  }
  if (rf & 2) {
    const group_r4 = ctx.$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(group_r4.title);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275repeater(group_r4.items);
  }
}
function AdminShellComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 114);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_70_Template_div_click_0_listener() {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.mobileSidebarOpen.set(false));
    });
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_Conditional_72_For_134_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 162);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_For_134_Template_div_click_0_listener() {
      i02.\u0275\u0275restoreView(_r7);
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("orders"));
    });
    i02.\u0275\u0275elementStart(1, "div")(2, "div", 163);
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "div", 164);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "div", 165)(7, "span", 166);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "span", 167);
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ord_r8 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", ord_r8.id, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2(" ", ord_r8.customer, " \xB7 ", ord_r8.date, " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r2.money(ord_r8.total), " ");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275styleProp("background", ord_r8.status === "Confirmed" ? "rgba(59,4,15,0.08)" : ord_r8.status === "Shipped" ? "rgba(95,8,25,0.12)" : ord_r8.status === "Processing" ? "rgba(197,168,128,0.2)" : "rgba(226,178,159,0.3)")("color", ord_r8.status === "Processing" ? "#8f6a3b" : "#5F0819");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", ord_r8.status, " ");
  }
}
function AdminShellComponent_Conditional_72_For_156_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 168);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_For_156_Template_div_click_0_listener() {
      const act_r10 = i02.\u0275\u0275restoreView(_r9).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick(act_r10.section));
    });
    i02.\u0275\u0275element(1, "span", 169);
    i02.\u0275\u0275elementStart(2, "div")(3, "p", 170);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "span", 171);
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const act_r10 = ctx.$implicit;
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(" ", act_r10.title, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", act_r10.date, " ");
  }
}
function AdminShellComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 115)(2, "div")(3, "h1", 116);
    i02.\u0275\u0275text(4, " Dashboard ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "p", 117);
    i02.\u0275\u0275text(6, " Overview of the Nigson Products business ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "div", 118)(8, "button", 119);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_button_click_8_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("business-analytics"));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(9, "svg", 50);
    i02.\u0275\u0275element(10, "path", 120)(11, "polyline", 121)(12, "line", 122);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(13, " Export Report ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(14, "button", 123);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_button_click_14_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      ctx_r2.handleNavClick("products");
      return i02.\u0275\u0275resetView(ctx_r2.openEditProductModal());
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(15, "svg", 50);
    i02.\u0275\u0275element(16, "line", 124)(17, "line", 125);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(18, " Add Product ");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(19, "div", 126)(20, "div", 127);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_div_click_20_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("products"));
    });
    i02.\u0275\u0275elementStart(21, "div", 128)(22, "span", 129);
    i02.\u0275\u0275text(23, "TOTAL PRODUCTS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(24, "div", 130);
    i02.\u0275\u0275text(25, "18");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(26, "div", 131);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(27, "svg", 132);
    i02.\u0275\u0275element(28, "path", 85)(29, "path", 86)(30, "path", 87)(31, "path", 88);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(32, "div", 127);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_div_click_32_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("orders"));
    });
    i02.\u0275\u0275elementStart(33, "div", 128)(34, "span", 129);
    i02.\u0275\u0275text(35, "TOTAL CUSTOMERS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(36, "div", 130);
    i02.\u0275\u0275text(37, "11");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(38, "div", 131);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(39, "svg", 132);
    i02.\u0275\u0275element(40, "path", 108)(41, "circle", 109)(42, "path", 133)(43, "path", 134);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(44, "div", 127);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_div_click_44_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("orders"));
    });
    i02.\u0275\u0275elementStart(45, "div", 128)(46, "span", 129);
    i02.\u0275\u0275text(47, "TOTAL ORDERS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(48, "div", 130);
    i02.\u0275\u0275text(49, "12");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(50, "div", 131);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(51, "svg", 132);
    i02.\u0275\u0275element(52, "circle", 135)(53, "circle", 136)(54, "path", 137);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(55, "div", 127);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_div_click_55_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("products"));
    });
    i02.\u0275\u0275elementStart(56, "div", 128)(57, "span", 129);
    i02.\u0275\u0275text(58, "INVENTORY UNITS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(59, "div", 130);
    i02.\u0275\u0275text(60, "3,176");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(61, "div", 131);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(62, "svg", 132);
    i02.\u0275\u0275element(63, "path", 138)(64, "path", 139);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(65, "div", 127);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_div_click_65_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("distributor-applications"));
    });
    i02.\u0275\u0275elementStart(66, "div", 128)(67, "span", 129);
    i02.\u0275\u0275text(68, "DISTRIBUTOR APPLICATIONS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(69, "div")(70, "div", 130);
    i02.\u0275\u0275text(71, "10");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(72, "div", 140);
    i02.\u0275\u0275text(73, "3 pending");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(74, "div", 131);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(75, "svg", 132);
    i02.\u0275\u0275element(76, "path", 141)(77, "path", 142)(78, "rect", 143);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(79, "div", 127);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_div_click_79_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("quote-requests"));
    });
    i02.\u0275\u0275elementStart(80, "div", 128)(81, "span", 129);
    i02.\u0275\u0275text(82, "QUOTE REQUESTS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(83, "div")(84, "div", 130);
    i02.\u0275\u0275text(85, "4");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(86, "div", 140);
    i02.\u0275\u0275text(87, "1 pending");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(88, "div", 131);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(89, "svg", 132);
    i02.\u0275\u0275element(90, "rect", 98)(91, "path", 99)(92, "path", 100)(93, "path", 101)(94, "path", 102)(95, "path", 103);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(96, "div", 127);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_div_click_96_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("contact-inquiries"));
    });
    i02.\u0275\u0275elementStart(97, "div", 128)(98, "span", 129);
    i02.\u0275\u0275text(99, "CONTACT INQUIRIES");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(100, "div")(101, "div", 130);
    i02.\u0275\u0275text(102, "8");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(103, "div", 140);
    i02.\u0275\u0275text(104, "3 new");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(105, "div", 131);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(106, "svg", 132);
    i02.\u0275\u0275element(107, "rect", 104)(108, "path", 105);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(109, "div", 127);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_div_click_109_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("business-analytics"));
    });
    i02.\u0275\u0275elementStart(110, "div", 128)(111, "span", 129);
    i02.\u0275\u0275text(112, "SALES (ALL TIME)");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(113, "div", 144);
    i02.\u0275\u0275text(114, "\u20A6816,500");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(115, "div", 131);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(116, "svg", 132);
    i02.\u0275\u0275element(117, "polyline", 106)(118, "polyline", 107);
    i02.\u0275\u0275elementEnd()()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(119, "div", 145)(120, "div", 146)(121, "div")(122, "div", 147)(123, "div")(124, "h2", 148);
    i02.\u0275\u0275text(125, " Recent Customer Orders ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(126, "span", 149);
    i02.\u0275\u0275text(127, " Real-time storefront checkout queue & fulfillment ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(128, "button", 150);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_button_click_128_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("orders"));
    });
    i02.\u0275\u0275text(129, " View all ");
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(130, "svg", 50);
    i02.\u0275\u0275element(131, "path", 151);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(132, "div", 152);
    i02.\u0275\u0275repeaterCreate(133, AdminShellComponent_Conditional_72_For_134_Template, 11, 9, "div", 153, _forTrack1);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(135, "div", 154)(136, "div", 155);
    i02.\u0275\u0275element(137, "span", 156);
    i02.\u0275\u0275elementStart(138, "span");
    i02.\u0275\u0275text(139, "Discreet packaging protocol active");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(140, "span");
    i02.\u0275\u0275text(141, "6 active orders");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(142, "div", 146)(143, "div")(144, "div", 147)(145, "div")(146, "h2", 148);
    i02.\u0275\u0275text(147, " Recent Activity ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(148, "span", 149);
    i02.\u0275\u0275text(149, " Live operations log across store, B2B & logistics ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(150, "div", 157);
    i02.\u0275\u0275element(151, "span", 158);
    i02.\u0275\u0275elementStart(152, "span");
    i02.\u0275\u0275text(153, "Live Feed");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(154, "div", 159);
    i02.\u0275\u0275repeaterCreate(155, AdminShellComponent_Conditional_72_For_156_Template, 7, 2, "div", 160, _forTrack1);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(157, "div", 154)(158, "span");
    i02.\u0275\u0275text(159, "Encrypted operational activity feed");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(160, "button", 161);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_72_Template_button_click_160_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleNavClick("business-analytics"));
    });
    i02.\u0275\u0275text(161, " View Reports \u2192 ");
    i02.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(133);
    i02.\u0275\u0275repeater(ctx_r2.overviewRecentOrders());
    i02.\u0275\u0275advance(22);
    i02.\u0275\u0275repeater(ctx_r2.overviewActivities());
  }
}
function AdminShellComponent_Conditional_73_For_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 190);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_73_For_18_Template_button_click_0_listener() {
      const st_r13 = i02.\u0275\u0275restoreView(_r12).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.ordersStatusFilter.set(st_r13));
    });
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const st_r13 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275styleProp("background", ctx_r2.ordersStatusFilter() === st_r13 ? "#5F0819" : "transparent")("color", ctx_r2.ordersStatusFilter() === st_r13 ? "#FFFFFF" : "#4A4440");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", st_r13, " ");
  }
}
function AdminShellComponent_Conditional_73_For_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "tr", 189)(1, "td", 191)(2, "strong", 192);
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "span", 193);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "td", 191)(7, "strong", 194);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "span", 195);
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(11, "td", 196);
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(13, "td", 191)(14, "div", 197);
    i02.\u0275\u0275text(15);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "span", 195);
    i02.\u0275\u0275text(17);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(18, "td", 198);
    i02.\u0275\u0275text(19);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "td", 191)(21, "span", 199);
    i02.\u0275\u0275text(22);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(23, "span", 200);
    i02.\u0275\u0275text(24);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(25, "td", 201)(26, "button", 202);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_73_For_45_Template_button_click_26_listener() {
      const ord_r15 = i02.\u0275\u0275restoreView(_r14).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.openDispatchModal(ord_r15));
    });
    i02.\u0275\u0275text(27, " Manage & Dispatch ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ord_r15 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ord_r15.id);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ord_r15.date);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ord_r15.customer);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ord_r15.customerEmail || "customer@xyraa.com");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", ord_r15.location, " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ord_r15.product || "Personal Lubricant \u2014 Original (100ml)");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1("1 SKU(s) \xB7 ", ord_r15.payment || "Paid (Card)");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r2.money(ord_r15.total), " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("background", ord_r15.status === "Delivered" ? "#dcfce7" : ord_r15.status === "Shipped" || ord_r15.status === "In Transit" ? "#e0e7ff" : ord_r15.status === "Confirmed" ? "#fee2e2" : "#fef3c7")("color", ord_r15.status === "Delivered" ? "#15803d" : ord_r15.status === "Shipped" || ord_r15.status === "In Transit" ? "#4338ca" : ord_r15.status === "Confirmed" ? "#b91c1c" : "#b45309");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", ord_r15.status, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", ord_r15.trackingNumber || "XY-EXP-" + ord_r15.id.slice(-5) + "-NG", " ");
  }
}
function AdminShellComponent_Conditional_73_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 172)(2, "div")(3, "span", 173);
    i02.\u0275\u0275text(4, " FULFILLMENT & OPERATIONS ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "h1", 174);
    i02.\u0275\u0275text(6, " Customer Orders ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "p", 175);
    i02.\u0275\u0275text(8, " Track real-time orders, dispatch tracking, customer shipping details, and order lifecycle. ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(9, "button", 176);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_73_Template_button_click_9_listener() {
      i02.\u0275\u0275restoreView(_r11);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.showToast("Exporting Customer Orders (CSV)..."));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(10, "svg", 50);
    i02.\u0275\u0275element(11, "path", 120)(12, "polyline", 121)(13, "line", 122);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(14, " Export Orders (CSV) ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(15, "div", 177)(16, "div", 178);
    i02.\u0275\u0275repeaterCreate(17, AdminShellComponent_Conditional_73_For_18_Template, 2, 5, "button", 179, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "div", 180);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(20, "svg", 181);
    i02.\u0275\u0275element(21, "circle", 16)(22, "path", 17);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(23, "input", 182);
    i02.\u0275\u0275listener("input", function AdminShellComponent_Conditional_73_Template_input_input_23_listener($event) {
      i02.\u0275\u0275restoreView(_r11);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.ordersSearch.set($event.target.value));
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(24, "div", 183)(25, "div", 184)(26, "table", 185)(27, "thead")(28, "tr", 186)(29, "th", 187);
    i02.\u0275\u0275text(30, "ORDER ID & DATE");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(31, "th", 187);
    i02.\u0275\u0275text(32, "CUSTOMER INFO");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(33, "th", 187);
    i02.\u0275\u0275text(34, "DESTINATION HUB");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(35, "th", 187);
    i02.\u0275\u0275text(36, "ITEMS OVERVIEW");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(37, "th", 187);
    i02.\u0275\u0275text(38, "ORDER TOTAL");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(39, "th", 187);
    i02.\u0275\u0275text(40, "FULFILLMENT");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(41, "th", 188);
    i02.\u0275\u0275text(42, "ACTIONS");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(43, "tbody");
    i02.\u0275\u0275repeaterCreate(44, AdminShellComponent_Conditional_73_For_45_Template, 28, 14, "tr", 189, _forTrack1);
    i02.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(17);
    i02.\u0275\u0275repeater(i02.\u0275\u0275pureFunction0(1, _c1));
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275property("value", ctx_r2.ordersSearch());
    i02.\u0275\u0275advance(21);
    i02.\u0275\u0275repeater(ctx_r2.filteredOrders());
  }
}
function AdminShellComponent_Conditional_74_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "section", 54)(1, "div", 203)(2, "div")(3, "span", 204);
    i02.\u0275\u0275text(4, "ADMINISTRATION");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "h1");
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "p");
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(9, "button", 205);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_74_Template_button_click_9_listener() {
      i02.\u0275\u0275restoreView(_r16);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.showToast("Section ready for management"));
    });
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(11, "div", 206)(12, "article")(13, "span", 207);
    i02.\u0275\u0275text(14, "\u2726");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "strong");
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(17, "b");
    i02.\u0275\u0275text(18);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "small");
    i02.\u0275\u0275text(20, "Current store data is synchronized.");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(21, "article")(22, "span", 207);
    i02.\u0275\u0275text(23, "\u2197");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(24, "strong");
    i02.\u0275\u0275text(25);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(26, "b");
    i02.\u0275\u0275text(27);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(28, "small");
    i02.\u0275\u0275text(29, "Review the latest activity and updates.");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(30, "article")(31, "span", 207);
    i02.\u0275\u0275text(32, "\u2713");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(33, "strong");
    i02.\u0275\u0275text(34, "Operational status");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(35, "b");
    i02.\u0275\u0275text(36, "Healthy");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(37, "small");
    i02.\u0275\u0275text(38, "Discreet fulfillment and secure checkout are active.");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(39, "div", 208)(40, "div", 209)(41, "strong");
    i02.\u0275\u0275text(42, "Recent activity");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(43, "span");
    i02.\u0275\u0275text(44, "Updated just now");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(45, "p");
    i02.\u0275\u0275text(46, "No additional records require attention at this time.");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate(ctx_r2.activeSection() === "categories" ? "Product Categories" : ctx_r2.activeSection() === "payments" ? "Payments" : ctx_r2.activeSection() === "promotions" ? "Promotions" : ctx_r2.activeSection() === "reports" ? "Reports" : ctx_r2.activeSection() === "settings" ? "Settings" : ctx_r2.activeSection() === "customers" ? "Customers" : ctx_r2.activeSection() === "distributors" ? "Distributors" : "Wholesale");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1("Manage ", ctx_r2.activeSection() === "settings" ? "store configuration and administrator preferences" : "XYRAA commerce operations and customer records", " from the admin portal.");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r2.activeSection() === "reports" ? "Export report" : "Create new");
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate(ctx_r2.activeSection() === "payments" ? "Payment health" : "Active records");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r2.activeSection() === "categories" ? "6" : ctx_r2.activeSection() === "customers" ? "248" : ctx_r2.activeSection() === "distributors" ? "18" : "24");
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275textInterpolate(ctx_r2.activeSection() === "reports" ? "Revenue overview" : "Pending actions");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r2.activeSection() === "settings" ? "12" : "8");
  }
}
function AdminShellComponent_Conditional_75_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 218);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_75_For_20_Template_button_click_0_listener() {
      const cat_r19 = i02.\u0275\u0275restoreView(_r18).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.productCategoryFilter.set(cat_r19));
    });
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const cat_r19 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275styleProp("background", ctx_r2.productCategoryFilter() === cat_r19 ? "#5F0819" : "#FFFFFF")("color", ctx_r2.productCategoryFilter() === cat_r19 ? "#FFFFFF" : "#4A4440");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", cat_r19, " ");
  }
}
function AdminShellComponent_Conditional_75_For_49_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275element(0, "img", 220);
  }
  if (rf & 2) {
    const p_r21 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275property("src", p_r21.images[0])("alt", p_r21.name);
  }
}
function AdminShellComponent_Conditional_75_For_49_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 221);
    i02.\u0275\u0275text(1, "XYR");
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_Conditional_75_For_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "tr", 217)(1, "td", 191)(2, "div", 165)(3, "div", 219);
    i02.\u0275\u0275conditionalCreate(4, AdminShellComponent_Conditional_75_For_49_Conditional_4_Template, 1, 2, "img", 220)(5, AdminShellComponent_Conditional_75_For_49_Conditional_5_Template, 2, 0, "span", 221);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "div")(7, "strong", 222);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "small", 223);
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd()()()();
    i02.\u0275\u0275elementStart(11, "td", 224);
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(13, "td", 225);
    i02.\u0275\u0275text(14);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "td", 226);
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(17, "td", 191)(18, "span", 227);
    i02.\u0275\u0275text(19);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(20, "td", 228);
    i02.\u0275\u0275text(21);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(22, "td", 191)(23, "span", 229);
    i02.\u0275\u0275text(24);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(25, "td", 201)(26, "div", 230)(27, "button", 231);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_75_For_49_Template_button_click_27_listener() {
      const p_r21 = i02.\u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.openEditProductModal(p_r21));
    });
    i02.\u0275\u0275text(28, " Edit ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(29, "button", 232);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_75_For_49_Template_button_click_29_listener() {
      const p_r21 = i02.\u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.openViewProductModal(p_r21));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(30, "svg", 233);
    i02.\u0275\u0275element(31, "path", 234)(32, "circle", 235);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(33, "button", 236);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_75_For_49_Template_button_click_33_listener() {
      const p_r21 = i02.\u0275\u0275restoreView(_r20).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.deleteProduct(p_r21.slug));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(34, "svg", 233);
    i02.\u0275\u0275element(35, "path", 69)(36, "path", 237)(37, "path", 238);
    i02.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const p_r21 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275conditional(p_r21.images && p_r21.images[0] ? 4 : 5);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(p_r21.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2("", p_r21.size || "Standard Size", " \xB7 Brand: ", p_r21.brand || "XYRAA");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r2.categoryLabel(p_r21.category), " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", p_r21.sku || "XYR-" + p_r21.slug.slice(0, 6).toUpperCase(), " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r2.money(p_r21.price), " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("color", p_r21.inStock === false || p_r21.stockCount === 0 ? "#dc2626" : "#15803d");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", p_r21.inStock === false || p_r21.stockCount === 0 ? "Out of stock" : (p_r21.stockCount || 96) + " units", " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", p_r21.salesCount || 840, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("background", p_r21.inStock === false ? "#fee2e2" : "#dcfce7")("color", p_r21.inStock === false ? "#991b1b" : "#166534");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", p_r21.inStock === false ? "Out of Stock" : "Active", " ");
  }
}
function AdminShellComponent_Conditional_75_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 172)(2, "div")(3, "span", 173);
    i02.\u0275\u0275text(4, " CATALOG INVENTORY ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "h1", 174);
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "p", 175);
    i02.\u0275\u0275text(8, " Manage prices, stock levels, variants and formulas across the XYRAA collection. ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(9, "div", 210)(10, "button", 211);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_75_Template_button_click_10_listener() {
      i02.\u0275\u0275restoreView(_r17);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.showToast("Exporting Product Catalog..."));
    });
    i02.\u0275\u0275text(11, " Export Catalog ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(12, "button", 212);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_75_Template_button_click_12_listener() {
      i02.\u0275\u0275restoreView(_r17);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.openEditProductModal());
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(13, "svg", 50);
    i02.\u0275\u0275element(14, "line", 124)(15, "line", 125);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(16, " + Add New Product ");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(17, "div", 177)(18, "div", 213);
    i02.\u0275\u0275repeaterCreate(19, AdminShellComponent_Conditional_75_For_20_Template, 2, 5, "button", 214, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(21, "div", 215)(22, "input", 216);
    i02.\u0275\u0275listener("input", function AdminShellComponent_Conditional_75_Template_input_input_22_listener($event) {
      i02.\u0275\u0275restoreView(_r17);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.productSearch.set($event.target.value));
    });
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(23, "svg", 181);
    i02.\u0275\u0275element(24, "circle", 16)(25, "path", 17);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(26, "div", 183)(27, "div", 184)(28, "table", 185)(29, "thead")(30, "tr", 186)(31, "th", 187);
    i02.\u0275\u0275text(32, "PRODUCT");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(33, "th", 187);
    i02.\u0275\u0275text(34, "CATEGORY");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(35, "th", 187);
    i02.\u0275\u0275text(36, "SKU");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(37, "th", 187);
    i02.\u0275\u0275text(38, "PRICE");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(39, "th", 187);
    i02.\u0275\u0275text(40, "STOCK");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(41, "th", 187);
    i02.\u0275\u0275text(42, "SALES");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(43, "th", 187);
    i02.\u0275\u0275text(44, "STATUS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(45, "th", 188);
    i02.\u0275\u0275text(46, "ACTION");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(47, "tbody");
    i02.\u0275\u0275repeaterCreate(48, AdminShellComponent_Conditional_75_For_49_Template, 38, 16, "tr", 217, _forTrack2);
    i02.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate1(" Products (", ctx_r2.productsList().length, ") ");
    i02.\u0275\u0275advance(13);
    i02.\u0275\u0275repeater(ctx_r2.productCategories);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275property("value", ctx_r2.productSearch());
    i02.\u0275\u0275advance(26);
    i02.\u0275\u0275repeater(ctx_r2.filteredProducts());
  }
}
function AdminShellComponent_Conditional_76_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 241)(1, "div")(2, "div", 242)(3, "div", 243);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(4, "svg", 244);
    i02.\u0275\u0275element(5, "path", 89)(6, "path", 90);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(7, "span", 245);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(9, "h3", 246);
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "code", 247);
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(13, "div", 248);
    i02.\u0275\u0275text(14);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(15, "div", 249)(16, "button", 250);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_76_For_10_Template_button_click_16_listener() {
      const pg_r23 = i02.\u0275\u0275restoreView(_r22).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      ctx_r2.selectedPageForEdit.set(pg_r23);
      return i02.\u0275\u0275resetView(ctx_r2.showToast("Editing content for " + pg_r23.title));
    });
    i02.\u0275\u0275text(17, " Edit Page ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(18, "a", 251);
    i02.\u0275\u0275text(19, " View Live ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const pg_r23 = ctx.$implicit;
    i02.\u0275\u0275advance(8);
    i02.\u0275\u0275textInterpolate1(" ", pg_r23.status, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(pg_r23.title);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", pg_r23.slug, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2(" Last modified: ", pg_r23.lastModified, " \xB7 ", pg_r23.sectionsCount, " content blocks ");
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275property("routerLink", pg_r23.slug);
  }
}
function AdminShellComponent_Conditional_76_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 239)(2, "span", 173);
    i02.\u0275\u0275text(3, " CONTENT SYSTEM ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "h1", 174);
    i02.\u0275\u0275text(5, " Store Pages CMS ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "p", 175);
    i02.\u0275\u0275text(7, " Manage marketing copies, SEO titles, and layout blocks across store pages. ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "div", 240);
    i02.\u0275\u0275repeaterCreate(9, AdminShellComponent_Conditional_76_For_10_Template, 20, 6, "div", 241, _forTrack1);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(9);
    i02.\u0275\u0275repeater(ctx_r2.filteredPages());
  }
}
function AdminShellComponent_Conditional_77_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 255);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_77_For_10_Template_button_click_0_listener() {
      const f_r25 = i02.\u0275\u0275restoreView(_r24).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.reviewsFilter.set(f_r25));
    });
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r25 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275styleProp("background", ctx_r2.reviewsFilter() === f_r25 ? "#5F0819" : "#FFFFFF")("color", ctx_r2.reviewsFilter() === f_r25 ? "#FFFFFF" : "#4A4440");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", f_r25, " ");
  }
}
function AdminShellComponent_Conditional_77_For_13_For_10_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 261);
    i02.\u0275\u0275element(1, "polygon", 94);
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_Conditional_77_For_13_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 268);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_77_For_13_Conditional_19_Template_button_click_0_listener() {
      i02.\u0275\u0275restoreView(_r27);
      const rev_r28 = i02.\u0275\u0275nextContext().$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.approveReview(rev_r28.id));
    });
    i02.\u0275\u0275text(1, " Approve Review ");
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_Conditional_77_For_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 254)(1, "div", 256)(2, "div")(3, "strong", 257);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "span", 258);
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "div", 259)(8, "div", 260);
    i02.\u0275\u0275repeaterCreate(9, AdminShellComponent_Conditional_77_For_13_For_10_Template, 2, 0, "svg", 261, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "span", 262);
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(13, "p", 263);
    i02.\u0275\u0275text(14);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "div", 264)(16, "span");
    i02.\u0275\u0275text(17);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(18, "div", 265);
    i02.\u0275\u0275conditionalCreate(19, AdminShellComponent_Conditional_77_For_13_Conditional_19_Template, 2, 0, "button", 266);
    i02.\u0275\u0275elementStart(20, "button", 267);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_77_For_13_Template_button_click_20_listener() {
      const rev_r28 = i02.\u0275\u0275restoreView(_r26).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.deleteReview(rev_r28.id));
    });
    i02.\u0275\u0275text(21, " Delete ");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const rev_r28 = ctx.$implicit;
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(rev_r28.customer);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1("on ", rev_r28.product);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275repeater(i02.\u0275\u0275pureFunction0(10, _c3));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("background", rev_r28.status === "Approved" ? "#dcfce7" : "#fef3c7")("color", rev_r28.status === "Approved" ? "#166534" : "#b45309");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", rev_r28.status, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(' "', rev_r28.comment, '" ');
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1("Verified Purchase \xB7 ", rev_r28.date);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275conditional(rev_r28.status === "Pending" ? 19 : -1);
  }
}
function AdminShellComponent_Conditional_77_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 239)(2, "span", 173);
    i02.\u0275\u0275text(3, " CUSTOMER FEEDBACK ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "h1", 174);
    i02.\u0275\u0275text(5, " Product Reviews & Ratings ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "p", 175);
    i02.\u0275\u0275text(7, " Moderate customer reviews, verify discreet buyer badges, and monitor satisfaction. ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "div", 252);
    i02.\u0275\u0275repeaterCreate(9, AdminShellComponent_Conditional_77_For_10_Template, 2, 5, "button", 253, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "div", 159);
    i02.\u0275\u0275repeaterCreate(12, AdminShellComponent_Conditional_77_For_13_Template, 22, 11, "div", 254, _forTrack1);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(9);
    i02.\u0275\u0275repeater(i02.\u0275\u0275pureFunction0(0, _c2));
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275repeater(ctx_r2.filteredReviews());
  }
}
function AdminShellComponent_Conditional_78_For_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "tr", 217)(1, "td", 191)(2, "strong", 222);
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "span", 195);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "td", 228);
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(8, "td", 191)(9, "span", 269);
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(11, "td", 270);
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(13, "td", 191)(14, "span", 271);
    i02.\u0275\u0275text(15);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(16, "td", 201)(17, "div", 230)(18, "button", 231);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_78_For_32_Template_button_click_18_listener() {
      const art_r31 = i02.\u0275\u0275restoreView(_r30).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.openArticleModal(art_r31));
    });
    i02.\u0275\u0275text(19, " Edit ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "button", 272);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_78_For_32_Template_button_click_20_listener() {
      const art_r31 = i02.\u0275\u0275restoreView(_r30).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.deleteArticle(art_r31.slug));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(21, "svg", 233);
    i02.\u0275\u0275element(22, "path", 69)(23, "path", 237);
    i02.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const art_r31 = ctx.$implicit;
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(art_r31.title);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1("", art_r31.excerpt ? art_r31.excerpt.slice(0, 70) : "", "...");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", art_r31.author || "Dr. Folake Adebisi", " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", art_r31.category, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", art_r31.readTime || "4 min read", " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", art_r31.status || "Published", " ");
  }
}
function AdminShellComponent_Conditional_78_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 172)(2, "div")(3, "span", 173);
    i02.\u0275\u0275text(4, " EDITORIAL PUBLISHING ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "h1", 174);
    i02.\u0275\u0275text(6, " The Journal / Blog CMS ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "p", 175);
    i02.\u0275\u0275text(8, " Educative sexual wellness editorial, medical guides, and intimacy insights. ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(9, "button", 212);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_78_Template_button_click_9_listener() {
      i02.\u0275\u0275restoreView(_r29);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.openArticleModal());
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(10, "svg", 50);
    i02.\u0275\u0275element(11, "line", 124)(12, "line", 125);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(13, " + Write New Article ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(14, "div", 183)(15, "table", 185)(16, "thead")(17, "tr", 186)(18, "th", 187);
    i02.\u0275\u0275text(19, "ARTICLE TITLE");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "th", 187);
    i02.\u0275\u0275text(21, "AUTHOR");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(22, "th", 187);
    i02.\u0275\u0275text(23, "CATEGORY");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(24, "th", 187);
    i02.\u0275\u0275text(25, "READ TIME");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(26, "th", 187);
    i02.\u0275\u0275text(27, "STATUS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(28, "th", 188);
    i02.\u0275\u0275text(29, "ACTION");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(30, "tbody");
    i02.\u0275\u0275repeaterCreate(31, AdminShellComponent_Conditional_78_For_32_Template, 24, 6, "tr", 217, _forTrack2);
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(31);
    i02.\u0275\u0275repeater(ctx_r2.filteredArticles());
  }
}
function AdminShellComponent_Conditional_79_For_50_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 283);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_79_For_50_Conditional_22_Template_button_click_0_listener() {
      i02.\u0275\u0275restoreView(_r35);
      const app_r34 = i02.\u0275\u0275nextContext().$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.approveApplication(app_r34));
    });
    i02.\u0275\u0275text(1, " Approve ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(2, "button", 272);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_79_For_50_Conditional_22_Template_button_click_2_listener() {
      i02.\u0275\u0275restoreView(_r35);
      const app_r34 = i02.\u0275\u0275nextContext().$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.rejectApplication(app_r34));
    });
    i02.\u0275\u0275text(3, " Reject ");
    i02.\u0275\u0275elementEnd();
  }
}
function AdminShellComponent_Conditional_79_For_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "tr", 217)(1, "td", 191)(2, "strong", 222);
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "span", 195);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "td", 191)(7, "strong", 282);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "span", 195);
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(11, "td", 228);
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(13, "td", 226);
    i02.\u0275\u0275text(14);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "td", 191)(16, "span", 229);
    i02.\u0275\u0275text(17);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(18, "td", 201)(19, "div", 230)(20, "button", 231);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_79_For_50_Template_button_click_20_listener() {
      const app_r34 = i02.\u0275\u0275restoreView(_r33).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.openApplicationModal(app_r34));
    });
    i02.\u0275\u0275text(21, " Details ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275conditionalCreate(22, AdminShellComponent_Conditional_79_For_50_Conditional_22_Template, 4, 0);
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const app_r34 = ctx.$implicit;
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(app_r34.company);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2("", app_r34.applicant, " \xB7 ", app_r34.phone);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(app_r34.location);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(app_r34.territory);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", app_r34.category, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", app_r34.monthlyVolume, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("background", app_r34.status === "Approved" ? "#dcfce7" : app_r34.status === "Rejected" ? "#fee2e2" : "#fef3c7")("color", app_r34.status === "Approved" ? "#166534" : app_r34.status === "Rejected" ? "#991b1b" : "#b45309");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", app_r34.status, " ");
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275conditional(app_r34.status === "Pending" ? 22 : -1);
  }
}
function AdminShellComponent_Conditional_79_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 239)(2, "h1", 174);
    i02.\u0275\u0275text(3, " Distributor Applications ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "p", 175);
    i02.\u0275\u0275text(5, " Distributor and wholesaler partnership requests ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "div", 273)(7, "div", 274)(8, "span", 275);
    i02.\u0275\u0275text(9, "TOTAL APPLICATIONS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(10, "span", 276);
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(12, "div", 274)(13, "span", 275);
    i02.\u0275\u0275text(14, "PENDING");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "span", 277);
    i02.\u0275\u0275text(16, "3");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(17, "div", 274)(18, "span", 275);
    i02.\u0275\u0275text(19, "APPROVED");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "span", 278);
    i02.\u0275\u0275text(21);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(22, "div", 274)(23, "span", 275);
    i02.\u0275\u0275text(24, "REJECTED");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(25, "span", 279);
    i02.\u0275\u0275text(26, "1");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(27, "div", 280)(28, "button", 281);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_79_Template_button_click_28_listener() {
      i02.\u0275\u0275restoreView(_r32);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.partnerTab.set("distributors"));
    });
    i02.\u0275\u0275text(29, " Distributors ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(30, "button", 281);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_79_Template_button_click_30_listener() {
      i02.\u0275\u0275restoreView(_r32);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.partnerTab.set("wholesalers"));
    });
    i02.\u0275\u0275text(31, " Wholesalers ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(32, "div", 183)(33, "table", 185)(34, "thead")(35, "tr", 186)(36, "th", 187);
    i02.\u0275\u0275text(37, "COMPANY / APPLICANT");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(38, "th", 187);
    i02.\u0275\u0275text(39, "TERRITORY & LOCATION");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(40, "th", 187);
    i02.\u0275\u0275text(41, "CATEGORY");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(42, "th", 187);
    i02.\u0275\u0275text(43, "MONTHLY VOLUME");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(44, "th", 187);
    i02.\u0275\u0275text(45, "STATUS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(46, "th", 188);
    i02.\u0275\u0275text(47, "ACTION");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(48, "tbody");
    i02.\u0275\u0275repeaterCreate(49, AdminShellComponent_Conditional_79_For_50_Template, 23, 13, "tr", 217, _forTrack1);
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(11);
    i02.\u0275\u0275textInterpolate(ctx_r2.currentPartnersList().length);
    i02.\u0275\u0275advance(10);
    i02.\u0275\u0275textInterpolate(ctx_r2.partnerTab() === "distributors" ? 4 : 2);
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275styleProp("background", ctx_r2.partnerTab() === "distributors" ? "#5F0819" : "#FFFFFF")("color", ctx_r2.partnerTab() === "distributors" ? "#FFFFFF" : "#4A4440");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("background", ctx_r2.partnerTab() === "wholesalers" ? "#5F0819" : "#FFFFFF")("color", ctx_r2.partnerTab() === "wholesalers" ? "#FFFFFF" : "#4A4440");
    i02.\u0275\u0275advance(19);
    i02.\u0275\u0275repeater(ctx_r2.filteredPartnerApplications());
  }
}
function AdminShellComponent_Conditional_80_For_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "tr", 217)(1, "td", 284);
    i02.\u0275\u0275text(2);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "td", 191)(4, "strong", 194);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "span", 195);
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "td", 285);
    i02.\u0275\u0275text(9);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(10, "td", 226);
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(12, "td", 228);
    i02.\u0275\u0275text(13);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "td", 191)(15, "span", 229);
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(17, "td", 201)(18, "button", 286);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_80_For_26_Template_button_click_18_listener() {
      const q_r37 = i02.\u0275\u0275restoreView(_r36).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.openQuoteModal(q_r37));
    });
    i02.\u0275\u0275text(19, " Review & Quote ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const q_r37 = ctx.$implicit;
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", q_r37.id, " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(q_r37.company || q_r37.customer);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2("", q_r37.email, " \xB7 ", q_r37.phone);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", q_r37.product || "Personal Lubricant \u2014 Original", " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", q_r37.qty ? q_r37.qty + " units" : "500 units", " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", q_r37.notes || "Lagos State", " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("background", q_r37.status === "Quoted" ? "#dcfce7" : q_r37.status === "Closed" ? "#f3f4f6" : "#fef3c7")("color", q_r37.status === "Quoted" ? "#166534" : q_r37.status === "Closed" ? "#374151" : "#b45309");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", q_r37.status || "Pending", " ");
  }
}
function AdminShellComponent_Conditional_80_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 239)(2, "h1", 174);
    i02.\u0275\u0275text(3, " Quote Requests ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "p", 175);
    i02.\u0275\u0275text(5, " B2B institutional, clinic, and pharmacy quotation management. ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "div", 183)(7, "table", 185)(8, "thead")(9, "tr", 186)(10, "th", 187);
    i02.\u0275\u0275text(11, "QUOTE ID");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(12, "th", 187);
    i02.\u0275\u0275text(13, "ORGANIZATION / BUYER");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "th", 187);
    i02.\u0275\u0275text(15, "PRODUCT REQUESTED");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "th", 187);
    i02.\u0275\u0275text(17, "VOLUME");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(18, "th", 187);
    i02.\u0275\u0275text(19, "LOCATION");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "th", 187);
    i02.\u0275\u0275text(21, "STATUS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(22, "th", 188);
    i02.\u0275\u0275text(23, "ACTION");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(24, "tbody");
    i02.\u0275\u0275repeaterCreate(25, AdminShellComponent_Conditional_80_For_26_Template, 20, 12, "tr", 217, _forTrack1);
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(25);
    i02.\u0275\u0275repeater(ctx_r2.filteredQuotes());
  }
}
function AdminShellComponent_Conditional_81_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 254)(1, "div", 287)(2, "div")(3, "span", 288);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "h3", 289);
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "span", 149);
    i02.\u0275\u0275text(8, "From: ");
    i02.\u0275\u0275elementStart(9, "strong");
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(12, "span", 290);
    i02.\u0275\u0275text(13);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(14, "p", 291);
    i02.\u0275\u0275text(15);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "div", 292)(17, "button", 293);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_81_For_8_Template_button_click_17_listener() {
      const inq_r39 = i02.\u0275\u0275restoreView(_r38).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.openReplyModal(inq_r39));
    });
    i02.\u0275\u0275text(18, " Reply Message ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "button", 294);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_81_For_8_Template_button_click_19_listener() {
      const inq_r39 = i02.\u0275\u0275restoreView(_r38).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.deleteInquiry(inq_r39.id));
    });
    i02.\u0275\u0275text(20, " Delete ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const inq_r39 = ctx.$implicit;
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(" ", inq_r39.category, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(inq_r39.subject);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(inq_r39.customer);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate3(" (", inq_r39.email, " \xB7 ", inq_r39.phone, ") \xB7 ", inq_r39.date);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275styleProp("background", inq_r39.status === "Resolved" ? "#dcfce7" : inq_r39.status === "In Progress" ? "#e0e7ff" : "#fee2e2")("color", inq_r39.status === "Resolved" ? "#166534" : inq_r39.status === "In Progress" ? "#3730a3" : "#991b1b");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", inq_r39.status, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(' "', inq_r39.message, '" ');
  }
}
function AdminShellComponent_Conditional_81_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 239)(2, "h1", 174);
    i02.\u0275\u0275text(3, " Contact Inquiries ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "p", 175);
    i02.\u0275\u0275text(5, " Customer support inquiries, retailer messages, and partnership questions. ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "div", 152);
    i02.\u0275\u0275repeaterCreate(7, AdminShellComponent_Conditional_81_For_8_Template, 21, 12, "div", 254, _forTrack1);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275repeater(ctx_r2.filteredInquiries());
  }
}
function AdminShellComponent_Conditional_82_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r40 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 315);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_82_For_9_Template_button_click_0_listener() {
      const r_r41 = i02.\u0275\u0275restoreView(_r40).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.analyticsRange.set(r_r41));
    });
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r41 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275styleProp("background", ctx_r2.analyticsRange() === r_r41 ? "#5F0819" : "transparent")("color", ctx_r2.analyticsRange() === r_r41 ? "#FFFFFF" : "#4A4440");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", r_r41, " ");
  }
}
function AdminShellComponent_Conditional_82_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 172)(2, "div")(3, "h1", 174);
    i02.\u0275\u0275text(4, " Business Analytics ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "p", 175);
    i02.\u0275\u0275text(6, " XYRAA nationwide operational performance, sales velocity, and discreet delivery analytics. ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "div", 295);
    i02.\u0275\u0275repeaterCreate(8, AdminShellComponent_Conditional_82_For_9_Template, 2, 5, "button", 296, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(10, "div", 297)(11, "div", 298)(12, "span", 299);
    i02.\u0275\u0275text(13, "GROSS REVENUE");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "span", 300);
    i02.\u0275\u0275text(15, "\u20A614,850,000");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "span", 301);
    i02.\u0275\u0275text(17, "+22.4% vs last period");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(18, "div", 298)(19, "span", 299);
    i02.\u0275\u0275text(20, "TOTAL COMPLETED ORDERS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(21, "span", 300);
    i02.\u0275\u0275text(22, "382");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(23, "span", 301);
    i02.\u0275\u0275text(24, "+16.1% vs last period");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(25, "div", 298)(26, "span", 299);
    i02.\u0275\u0275text(27, "AVERAGE ORDER VALUE");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(28, "span", 300);
    i02.\u0275\u0275text(29, "\u20A638,874");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(30, "span", 301);
    i02.\u0275\u0275text(31, "+5.8%");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(32, "div", 298)(33, "span", 299);
    i02.\u0275\u0275text(34, "REPEAT BUYER RATE");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(35, "span", 300);
    i02.\u0275\u0275text(36, "42.6%");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(37, "span", 301);
    i02.\u0275\u0275text(38, "+3.1%");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(39, "div", 302)(40, "div", 303)(41, "h3", 304);
    i02.\u0275\u0275text(42, "Regional Distribution");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(43, "div", 159)(44, "div")(45, "div", 305)(46, "span");
    i02.\u0275\u0275text(47, "Lagos Hub (Victoria Island, Lekki, Ikeja)");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(48, "span");
    i02.\u0275\u0275text(49, "\u20A68,613,000 (58%)");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(50, "div", 306);
    i02.\u0275\u0275element(51, "div", 307);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(52, "div")(53, "div", 305)(54, "span");
    i02.\u0275\u0275text(55, "Abuja Central & FCT");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(56, "span");
    i02.\u0275\u0275text(57, "\u20A63,267,000 (22%)");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(58, "div", 306);
    i02.\u0275\u0275element(59, "div", 308);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(60, "div")(61, "div", 305)(62, "span");
    i02.\u0275\u0275text(63, "Port Harcourt & Niger Delta");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(64, "span");
    i02.\u0275\u0275text(65, "\u20A61,782,000 (12%)");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(66, "div", 306);
    i02.\u0275\u0275element(67, "div", 309);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(68, "div")(69, "div", 305)(70, "span");
    i02.\u0275\u0275text(71, "Kano & Northern Hub");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(72, "span");
    i02.\u0275\u0275text(73, "\u20A6742,500 (5%)");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(74, "div", 306);
    i02.\u0275\u0275element(75, "div", 310);
    i02.\u0275\u0275elementEnd()()()();
    i02.\u0275\u0275elementStart(76, "div", 303)(77, "h3", 304);
    i02.\u0275\u0275text(78, "Discreet Logistics Protocol Health ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(79, "div", 159)(80, "div", 311)(81, "div")(82, "strong", 312);
    i02.\u0275\u0275text(83, "On-Time Hub Dispatch");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(84, "span", 195);
    i02.\u0275\u0275text(85, "Orders packaged & assigned to rider");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(86, "span", 313);
    i02.\u0275\u0275text(87, "98.4%");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(88, "div", 311)(89, "div")(90, "strong", 312);
    i02.\u0275\u0275text(91, "Zero Tamper Breach");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(92, "span", 195);
    i02.\u0275\u0275text(93, "Unmarked tamper-evident seals intact");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(94, "span", 313);
    i02.\u0275\u0275text(95, "100%");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(96, "div", 311)(97, "div")(98, "strong", 312);
    i02.\u0275\u0275text(99, "Average Fulfillment Velocity");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(100, "span", 195);
    i02.\u0275\u0275text(101, "From Paystack payment to client handoff");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(102, "span", 314);
    i02.\u0275\u0275text(103, "4.2 hrs");
    i02.\u0275\u0275elementEnd()()()()()();
  }
  if (rf & 2) {
    i02.\u0275\u0275advance(8);
    i02.\u0275\u0275repeater(i02.\u0275\u0275pureFunction0(0, _c4));
  }
}
function AdminShellComponent_Conditional_83_For_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r43 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "tr", 217)(1, "td", 191)(2, "div", 118)(3, "div", 316);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "strong", 317);
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(7, "td", 228);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "td", 191)(10, "span", 269);
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(12, "td", 270);
    i02.\u0275\u0275text(13);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "td", 191)(15, "button", 318);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_83_For_30_Template_button_click_15_listener() {
      const u_r44 = i02.\u0275\u0275restoreView(_r43).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.toggleUserStatus(u_r44.id));
    });
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(17, "td", 201)(18, "div", 230)(19, "button", 231);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_83_For_30_Template_button_click_19_listener() {
      const u_r44 = i02.\u0275\u0275restoreView(_r43).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.openUserModal(u_r44));
    });
    i02.\u0275\u0275text(20, " Edit ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(21, "button", 272);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_83_For_30_Template_button_click_21_listener() {
      const u_r44 = i02.\u0275\u0275restoreView(_r43).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.deleteUser(u_r44.id));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(22, "svg", 233);
    i02.\u0275\u0275element(23, "path", 69)(24, "path", 237);
    i02.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const u_r44 = ctx.$implicit;
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(" ", u_r44.name.charAt(0), " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(u_r44.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(u_r44.email);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", u_r44.role, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(u_r44.lastLogin);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("background", u_r44.status === "Active" ? "#dcfce7" : "#fee2e2")("color", u_r44.status === "Active" ? "#166534" : "#991b1b");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", u_r44.status, " ");
  }
}
function AdminShellComponent_Conditional_83_Template(rf, ctx) {
  if (rf & 1) {
    const _r42 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 172)(2, "div")(3, "h1", 174);
    i02.\u0275\u0275text(4, " Admin Users ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "p", 175);
    i02.\u0275\u0275text(6, " Manage administrator access, roles, and security permissions. ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "button", 212);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_83_Template_button_click_7_listener() {
      i02.\u0275\u0275restoreView(_r42);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.openUserModal());
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(8, "svg", 50);
    i02.\u0275\u0275element(9, "line", 124)(10, "line", 125);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(11, " + Add Admin User ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(12, "div", 183)(13, "table", 185)(14, "thead")(15, "tr", 186)(16, "th", 187);
    i02.\u0275\u0275text(17, "ADMINISTRATOR");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(18, "th", 187);
    i02.\u0275\u0275text(19, "EMAIL ADDRESS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "th", 187);
    i02.\u0275\u0275text(21, "ASSIGNED ROLE");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(22, "th", 187);
    i02.\u0275\u0275text(23, "LAST LOGIN");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(24, "th", 187);
    i02.\u0275\u0275text(25, "STATUS");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(26, "th", 188);
    i02.\u0275\u0275text(27, "ACTION");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(28, "tbody");
    i02.\u0275\u0275repeaterCreate(29, AdminShellComponent_Conditional_83_For_30_Template, 25, 10, "tr", 217, _forTrack1);
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(29);
    i02.\u0275\u0275repeater(ctx_r2.filteredAdminUsers());
  }
}
function AdminShellComponent_Conditional_84_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 327);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_84_For_8_Template_button_click_0_listener() {
      const \u0275$index_1734_r47 = i02.\u0275\u0275restoreView(_r46).$index;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.selectedRoleIndex.set(\u0275$index_1734_r47));
    });
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r48 = ctx.$implicit;
    const \u0275$index_1734_r47 = ctx.$index;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275styleProp("background", ctx_r2.selectedRoleIndex() === \u0275$index_1734_r47 ? "#5F0819" : "#FFFFFF")("color", ctx_r2.selectedRoleIndex() === \u0275$index_1734_r47 ? "#FFFFFF" : "#4A4440");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate2(" ", r_r48.name, " (", r_r48.assignedCount, ") ");
  }
}
function AdminShellComponent_Conditional_84_For_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r49 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "label", 326)(1, "input", 328);
    i02.\u0275\u0275listener("change", function AdminShellComponent_Conditional_84_For_20_Template_input_change_1_listener() {
      const sec_r50 = i02.\u0275\u0275restoreView(_r49).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.togglePermission(sec_r50));
    });
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(2, "span", 329);
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const sec_r50 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("checked", ctx_r2.activeRole().permissions.includes(sec_r50));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(sec_r50);
  }
}
function AdminShellComponent_Conditional_84_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 53)(1, "div", 239)(2, "h1", 174);
    i02.\u0275\u0275text(3, " Roles & Permissions ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "p", 175);
    i02.\u0275\u0275text(5, " Configure access control levels and section visibility across the admin portal. ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "div", 319);
    i02.\u0275\u0275repeaterCreate(7, AdminShellComponent_Conditional_84_For_8_Template, 2, 6, "button", 320, _forTrack1);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "div", 321)(10, "div", 322)(11, "div")(12, "h3", 323);
    i02.\u0275\u0275text(13);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "span", 149);
    i02.\u0275\u0275text(15);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(16, "button", 324);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_84_Template_button_click_16_listener() {
      i02.\u0275\u0275restoreView(_r45);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.saveRolePermissions());
    });
    i02.\u0275\u0275text(17, " Save Changes ");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(18, "div", 325);
    i02.\u0275\u0275repeaterCreate(19, AdminShellComponent_Conditional_84_For_20_Template, 4, 2, "label", 326, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275repeater(ctx_r2.rolesList());
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate1(" Permissions for ", ctx_r2.activeRole().name, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" Toggle sections that ", ctx_r2.activeRole().name, " may access in the Admin Portal: ");
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275repeater(i02.\u0275\u0275pureFunction0(2, _c5));
  }
}
function AdminShellComponent_Conditional_85_For_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r52 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 343);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_85_For_34_Template_button_click_0_listener() {
      const st_r53 = i02.\u0275\u0275restoreView(_r52).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.updateOrderStatus(ctx_r2.selectedOrder().id, st_r53));
    });
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const st_r53 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275styleProp("background", ctx_r2.selectedOrder().status === st_r53 ? "#5F0819" : "#FAF7F2")("color", ctx_r2.selectedOrder().status === st_r53 ? "#FFFFFF" : "#4A4440");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", st_r53, " ");
  }
}
function AdminShellComponent_Conditional_85_Template(rf, ctx) {
  if (rf & 1) {
    const _r51 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 55)(1, "div", 330)(2, "div", 331)(3, "h3", 332);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "button", 333);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_85_Template_button_click_5_listener() {
      i02.\u0275\u0275restoreView(_r51);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.isOrderDispatchModalOpen.set(false));
    });
    i02.\u0275\u0275text(6, "\xD7");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "div", 334)(8, "div");
    i02.\u0275\u0275text(9, "Customer: ");
    i02.\u0275\u0275elementStart(10, "strong");
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(13, "div");
    i02.\u0275\u0275text(14, "Destination: ");
    i02.\u0275\u0275elementStart(15, "strong");
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(17, "div");
    i02.\u0275\u0275text(18, "Items: ");
    i02.\u0275\u0275elementStart(19, "strong");
    i02.\u0275\u0275text(20);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(21, "div");
    i02.\u0275\u0275text(22, "Total: ");
    i02.\u0275\u0275elementStart(23, "strong", 335);
    i02.\u0275\u0275text(24);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(25, "div");
    i02.\u0275\u0275text(26, "Packaging: ");
    i02.\u0275\u0275elementStart(27, "span", 336);
    i02.\u0275\u0275text(28, "Discreet Tamper-Evident Unmarked Seal");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(29, "div", 337)(30, "label", 338);
    i02.\u0275\u0275text(31, "Update Status:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(32, "div", 339);
    i02.\u0275\u0275repeaterCreate(33, AdminShellComponent_Conditional_85_For_34_Template, 2, 5, "button", 340, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(35, "div", 341)(36, "button", 342);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_85_Template_button_click_36_listener() {
      i02.\u0275\u0275restoreView(_r51);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.isOrderDispatchModalOpen.set(false));
    });
    i02.\u0275\u0275text(37, " Close & Save ");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1("Manage Order #", ctx_r2.selectedOrder().id);
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedOrder().customer);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" (", ctx_r2.selectedOrder().customerEmail, ")");
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedOrder().location);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedOrder().product);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r2.money(ctx_r2.selectedOrder().total));
    i02.\u0275\u0275advance(9);
    i02.\u0275\u0275repeater(i02.\u0275\u0275pureFunction0(6, _c6));
  }
}
function AdminShellComponent_Conditional_86_Template(rf, ctx) {
  if (rf & 1) {
    const _r54 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 55)(1, "div", 344)(2, "div", 331)(3, "h3", 332);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "button", 333);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_86_Template_button_click_5_listener() {
      i02.\u0275\u0275restoreView(_r54);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.isProductEditModalOpen.set(false));
    });
    i02.\u0275\u0275text(6, "\xD7");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "form", 345);
    i02.\u0275\u0275listener("submit", function AdminShellComponent_Conditional_86_Template_form_submit_7_listener($event) {
      i02.\u0275\u0275restoreView(_r54);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      ctx_r2.saveProduct();
      return i02.\u0275\u0275resetView($event.preventDefault());
    });
    i02.\u0275\u0275elementStart(8, "div")(9, "label", 346);
    i02.\u0275\u0275text(10, "Product Name");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "input", 347);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AdminShellComponent_Conditional_86_Template_input_ngModelChange_11_listener($event) {
      i02.\u0275\u0275restoreView(_r54);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.editingProductForm.name, $event) || (ctx_r2.editingProductForm.name = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(12, "div", 348)(13, "div")(14, "label", 346);
    i02.\u0275\u0275text(15, "Category");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "select", 349);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AdminShellComponent_Conditional_86_Template_select_ngModelChange_16_listener($event) {
      i02.\u0275\u0275restoreView(_r54);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.editingProductForm.category, $event) || (ctx_r2.editingProductForm.category = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementStart(17, "option", 350);
    i02.\u0275\u0275text(18, "Condoms & Prophylactics");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "option", 351);
    i02.\u0275\u0275text(20, "Lubricants & Gels");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(21, "option", 352);
    i02.\u0275\u0275text(22, "Sexual Wellness");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(23, "option", 353);
    i02.\u0275\u0275text(24, "Feminine Care");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(25, "option", 354);
    i02.\u0275\u0275text(26, "Bundles");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(27, "div")(28, "label", 346);
    i02.\u0275\u0275text(29, "Price (\u20A6)");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(30, "input", 355);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AdminShellComponent_Conditional_86_Template_input_ngModelChange_30_listener($event) {
      i02.\u0275\u0275restoreView(_r54);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.editingProductForm.price, $event) || (ctx_r2.editingProductForm.price = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(31, "div", 348)(32, "div")(33, "label", 346);
    i02.\u0275\u0275text(34, "SKU Code");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(35, "input", 356);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AdminShellComponent_Conditional_86_Template_input_ngModelChange_35_listener($event) {
      i02.\u0275\u0275restoreView(_r54);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.editingProductForm.sku, $event) || (ctx_r2.editingProductForm.sku = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(36, "div")(37, "label", 346);
    i02.\u0275\u0275text(38, "Stock Units");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(39, "input", 357);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AdminShellComponent_Conditional_86_Template_input_ngModelChange_39_listener($event) {
      i02.\u0275\u0275restoreView(_r54);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.editingProductForm.stockCount, $event) || (ctx_r2.editingProductForm.stockCount = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(40, "div", 358)(41, "button", 359);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_86_Template_button_click_41_listener() {
      i02.\u0275\u0275restoreView(_r54);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.isProductEditModalOpen.set(false));
    });
    i02.\u0275\u0275text(42, "Cancel");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(43, "button", 360);
    i02.\u0275\u0275text(44, "Save Product");
    i02.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r2.selectedProduct() ? "Edit Product" : "Add New Product", " ");
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.editingProductForm.name);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.editingProductForm.category);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(14);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.editingProductForm.price);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.editingProductForm.sku);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.editingProductForm.stockCount);
    i02.\u0275\u0275control();
  }
}
function AdminShellComponent_Conditional_87_Template(rf, ctx) {
  if (rf & 1) {
    const _r55 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 55)(1, "div", 330)(2, "div", 331)(3, "h3", 332);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "button", 333);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_87_Template_button_click_5_listener() {
      i02.\u0275\u0275restoreView(_r55);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.selectedApplication.set(null));
    });
    i02.\u0275\u0275text(6, "\xD7");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "div", 334)(8, "div");
    i02.\u0275\u0275text(9, "Applicant: ");
    i02.\u0275\u0275elementStart(10, "strong");
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(12, "div");
    i02.\u0275\u0275text(13, "Email: ");
    i02.\u0275\u0275elementStart(14, "strong");
    i02.\u0275\u0275text(15);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(16, " \xB7 Phone: ");
    i02.\u0275\u0275elementStart(17, "strong");
    i02.\u0275\u0275text(18);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(19, "div");
    i02.\u0275\u0275text(20, "Location: ");
    i02.\u0275\u0275elementStart(21, "strong");
    i02.\u0275\u0275text(22);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(23, "div");
    i02.\u0275\u0275text(24, "Category: ");
    i02.\u0275\u0275elementStart(25, "strong");
    i02.\u0275\u0275text(26);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(27, "div");
    i02.\u0275\u0275text(28, "Estimated Monthly Volume: ");
    i02.\u0275\u0275elementStart(29, "strong", 335);
    i02.\u0275\u0275text(30);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(31, "div");
    i02.\u0275\u0275text(32, "CAC Reg: ");
    i02.\u0275\u0275elementStart(33, "code");
    i02.\u0275\u0275text(34);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(35, "div", 361)(36, "span", 362);
    i02.\u0275\u0275text(37, "Applicant Proposal Notes:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(38);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(39, "div", 363)(40, "button", 364);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_87_Template_button_click_40_listener() {
      i02.\u0275\u0275restoreView(_r55);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.rejectApplication(ctx_r2.selectedApplication()));
    });
    i02.\u0275\u0275text(41, "Reject");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(42, "button", 365);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_87_Template_button_click_42_listener() {
      i02.\u0275\u0275restoreView(_r55);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.approveApplication(ctx_r2.selectedApplication()));
    });
    i02.\u0275\u0275text(43, "Approve Partnership");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedApplication().company);
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedApplication().applicant);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedApplication().email);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedApplication().phone);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate2("", ctx_r2.selectedApplication().location, " (", ctx_r2.selectedApplication().territory, ")");
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedApplication().category);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedApplication().monthlyVolume);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedApplication().cac);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(' "', ctx_r2.selectedApplication().notes, '" ');
  }
}
function AdminShellComponent_Conditional_88_Template(rf, ctx) {
  if (rf & 1) {
    const _r56 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 55)(1, "div", 330)(2, "div", 331)(3, "h3", 332);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "button", 333);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_88_Template_button_click_5_listener() {
      i02.\u0275\u0275restoreView(_r56);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.isReplyModalOpen.set(false));
    });
    i02.\u0275\u0275text(6, "\xD7");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "div", 366);
    i02.\u0275\u0275text(8, "Subject: ");
    i02.\u0275\u0275elementStart(9, "strong");
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(11, " \xB7 Recipient: ");
    i02.\u0275\u0275elementStart(12, "strong");
    i02.\u0275\u0275text(13);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(14, "textarea", 367);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AdminShellComponent_Conditional_88_Template_textarea_ngModelChange_14_listener($event) {
      i02.\u0275\u0275restoreView(_r56);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.replyMessageText, $event) || (ctx_r2.replyMessageText = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "div", 363)(16, "button", 359);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_88_Template_button_click_16_listener() {
      i02.\u0275\u0275restoreView(_r56);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.isReplyModalOpen.set(false));
    });
    i02.\u0275\u0275text(17, "Cancel");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(18, "button", 368);
    i02.\u0275\u0275listener("click", function AdminShellComponent_Conditional_88_Template_button_click_18_listener() {
      i02.\u0275\u0275restoreView(_r56);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.sendInquiryReply());
    });
    i02.\u0275\u0275text(19, "Send Reply via Lagos Hub");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1("Reply to ", ctx_r2.selectedInquiry().customer, " ");
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedInquiry().subject);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedInquiry().email);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.replyMessageText);
    i02.\u0275\u0275control();
  }
}
function AdminShellComponent_Conditional_89_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 56);
    i02.\u0275\u0275element(1, "span", 369);
    i02.\u0275\u0275elementStart(2, "span");
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r2.adminToast());
  }
}
var AdminShellComponent = class _AdminShellComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.productService = inject(ProductService);
    this.ordersService = inject(OrdersService);
    this.journalService = inject(JournalService);
    this.quoteService = inject(QuoteService);
    this.router = inject(Router);
    this.money = money;
    this.categoryLabel = categoryLabel;
    // Global Admin State
    this.activeSection = signal2(
      "overview",
      ...ngDevMode ? [{ debugName: "activeSection" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.mobileSidebarOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "mobileSidebarOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.notificationOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "notificationOpen" }] : (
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
    this.adminToast = signal2(
      "",
      ...ngDevMode ? [{ debugName: "adminToast" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // Navigation Groups matching Reference Image 1
    this.navGroups = [
      {
        title: "OPERATIONS",
        items: [
          { id: "overview", label: "Dashboard Overview" },
          { id: "products", label: "Products" },
          { id: "categories", label: "Categories" },
          { id: "orders", label: "Orders" },
          { id: "payments", label: "Payments" },
          { id: "promotions", label: "Promotions" }
        ]
      },
      {
        title: "CONTENT MANAGEMENT",
        items: [
          { id: "pages", label: "Pages" },
          { id: "reviews", label: "Reviews" },
          { id: "blog", label: "Blog Posts" }
        ]
      },
      {
        title: "LEAD MANAGEMENT",
        items: [
          { id: "distributor-applications", label: "Distributor Applications" },
          { id: "quote-requests", label: "Quote Requests" },
          { id: "contact-inquiries", label: "Contact Inquiries" },
          { id: "business-analytics", label: "Business Analytics" },
          { id: "reports", label: "Reports" },
          { id: "customers", label: "Customers" },
          { id: "distributors", label: "Distributors" },
          { id: "wholesale", label: "Wholesale" }
        ]
      },
      {
        title: "USER MANAGEMENT",
        items: [
          { id: "users", label: "Admin Users" },
          { id: "roles-permissions", label: "Roles & Permissions" },
          { id: "settings", label: "Settings" }
        ]
      }
    ];
    // ==========================================
    // SECTION 1: OVERVIEW STATE (Image 1)
    // ==========================================
    this.overviewRecentOrders = signal2(
      [
        { id: "XY-2026-965918", customer: "Jane Doe", date: "14 Oct 2026", total: 9e3, status: "Confirmed" },
        { id: "XY-2026-100001", customer: "Jane Doe", date: "01 Oct 2026", total: 18500, status: "Shipped" },
        { id: "XY-2026-100002", customer: "Michael Okafor", date: "30 Sept 2026", total: 24e3, status: "Confirmed" },
        { id: "XY-2026-100003", customer: "Sarah Adeyemi", date: "29 Sept 2026", total: 12500, status: "Processing" },
        { id: "XY-2026-100004", customer: "David Chukwu", date: "28 Sept 2026", total: 31e3, status: "Packed" }
      ],
      ...ngDevMode ? [{ debugName: "overviewRecentOrders" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.overviewActivities = signal2(
      [
        { id: "act-1", title: "Order XY-2026-965918 marked as Confirmed", date: "14 Oct 2026", section: "orders" },
        { id: "act-2", title: "Order XY-2026-100001 confirmed", date: "01 Oct 2026", section: "orders" },
        { id: "act-3", title: "New customer account created", date: "30 Sept 2026", section: "users" },
        { id: "act-4", title: "Distributor application received", date: "29 Sept 2026", section: "distributor-applications" },
        { id: "act-5", title: "Quote request submitted", date: "29 Sept 2026", section: "quote-requests" },
        { id: "act-6", title: "XYRAA Personal Lubricant \u2014 Strawberry restocked (+50)", date: "28 Sept 2026", section: "products" },
        { id: "act-7", title: "Blog article published", date: "28 Sept 2026", section: "blog" },
        { id: "act-8", title: "Order XY-2026-100002 marked as Delivered", date: "27 Sept 2026", section: "orders" }
      ],
      ...ngDevMode ? [{ debugName: "overviewActivities" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // ==========================================
    // SECTION 2: PRODUCTS STATE
    // ==========================================
    this.productsList = signal2(
      this.productService.getAll().map((p) => __spreadProps(__spreadValues({}, p), {
        sku: `XYR-${p.slug.slice(0, 6).toUpperCase()}`,
        size: "100ml / Standard",
        stockCount: p.inStock ? 96 : 0,
        salesCount: (p.reviews || 20) * 4,
        brand: "XYRAA",
        images: [p.category === "lubricant" ? "assets/xyraa-lubricants.jpg" : p.category === "protection" ? "assets/xyraa-protection.jpg" : "assets/xyraa-wellness.jpg"]
      })),
      ...ngDevMode ? [{ debugName: "productsList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.productCategoryFilter = signal2(
      "All",
      ...ngDevMode ? [{ debugName: "productCategoryFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.productSearch = signal2(
      "",
      ...ngDevMode ? [{ debugName: "productSearch" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.productCategories = [
      "All",
      "Condoms & Prophylactics",
      "Lubricants & Gels",
      "Sexual Wellness",
      "Feminine Care",
      "Bundles"
    ];
    this.selectedProduct = signal2(
      null,
      ...ngDevMode ? [{ debugName: "selectedProduct" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isProductEditModalOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "isProductEditModalOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isProductViewModalOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "isProductViewModalOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.editingProductForm = {};
    this.filteredProducts = computed(
      () => {
        const list = this.productsList();
        const cat = this.productCategoryFilter();
        const q = this.productSearch().toLowerCase().trim();
        return list.filter((p) => {
          const matchCat = cat === "All" || cat === "Condoms & Prophylactics" && (p.category === "protection" || p.category === "condoms") || cat === "Lubricants & Gels" && p.category === "lubricant" || cat === "Sexual Wellness" && (p.category === "wellness" || p.category === "desire") || cat === "Feminine Care" && p.category === "women" || cat === "Bundles" && p.category === "bundles";
          const matchQ = !q || p.name.toLowerCase().includes(q) || p.sku && p.sku.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q);
          return matchCat && matchQ;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // ==========================================
    // SECTION 3: CUSTOMER ORDERS STATE (Image 2)
    // ==========================================
    this.ordersStatusFilter = signal2(
      "All",
      ...ngDevMode ? [{ debugName: "ordersStatusFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.ordersSearch = signal2(
      "",
      ...ngDevMode ? [{ debugName: "ordersSearch" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedOrder = signal2(
      null,
      ...ngDevMode ? [{ debugName: "selectedOrder" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isOrderDispatchModalOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "isOrderDispatchModalOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.allOrdersList = computed(
      () => this.ordersService.orders(),
      ...ngDevMode ? [{ debugName: "allOrdersList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredOrders = computed(
      () => {
        const list = this.allOrdersList();
        const status = this.ordersStatusFilter();
        const q = this.ordersSearch().toLowerCase().trim();
        return list.filter((o) => {
          const matchStatus = status === "All" || o.status === status;
          const matchQ = !q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) || o.location.toLowerCase().includes(q) || o.customerEmail && o.customerEmail.toLowerCase().includes(q);
          return matchStatus && matchQ;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredOrders" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // ==========================================
    // SECTION 4: PAGES CMS STATE
    // ==========================================
    this.pagesSearch = signal2(
      "",
      ...ngDevMode ? [{ debugName: "pagesSearch" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.storePages = signal2(
      [
        { id: "page-1", title: "Home Page", slug: "/", lastModified: "29 Sept 2026", sectionsCount: 6, status: "Live" },
        { id: "page-2", title: "About Us", slug: "/about", lastModified: "25 Sept 2026", sectionsCount: 4, status: "Live" },
        { id: "page-3", title: "Shop Catalog", slug: "/shop", lastModified: "28 Sept 2026", sectionsCount: 5, status: "Live" },
        { id: "page-4", title: "Partner / Distributor", slug: "/partner", lastModified: "20 Sept 2026", sectionsCount: 4, status: "Live" },
        { id: "page-5", title: "The Journal", slug: "/journal", lastModified: "29 Sept 2026", sectionsCount: 3, status: "Live" },
        { id: "page-6", title: "Contact Us", slug: "/contact", lastModified: "22 Sept 2026", sectionsCount: 3, status: "Live" },
        { id: "page-7", title: "Request a Quote", slug: "/request-a-quote", lastModified: "18 Sept 2026", sectionsCount: 2, status: "Live" },
        { id: "page-8", title: "Privacy Policy", slug: "/privacy", lastModified: "15 Aug 2026", sectionsCount: 1, status: "Live" },
        { id: "page-9", title: "Terms of Service", slug: "/terms", lastModified: "15 Aug 2026", sectionsCount: 1, status: "Live" }
      ],
      ...ngDevMode ? [{ debugName: "storePages" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedPageForEdit = signal2(
      null,
      ...ngDevMode ? [{ debugName: "selectedPageForEdit" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredPages = computed(
      () => {
        const q = this.pagesSearch().toLowerCase().trim();
        return this.storePages().filter((p) => !q || p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q));
      },
      ...ngDevMode ? [{ debugName: "filteredPages" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // ==========================================
    // SECTION 5: REVIEWS STATE
    // ==========================================
    this.reviewsFilter = signal2(
      "All",
      ...ngDevMode ? [{ debugName: "reviewsFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.reviewsList = signal2(
      [
        { id: "rev-1", customer: "Chidinma O.", product: "Personal Lubricant \u2014 Original (100ml)", rating: 5, date: "12 Oct 2026", comment: "Exceptional texture and discreet delivery in Lagos within 4 hours. No sticky residue at all.", status: "Approved" },
        { id: "rev-2", customer: "Babatunde A.", product: "LongFire Latex Condoms (12pk)", rating: 5, date: "08 Oct 2026", comment: "Premium quality! The discreet unmarked packaging is 100% true to XYRAA's promise.", status: "Approved" },
        { id: "rev-3", customer: "Zainab M.", product: "Gentle Balancing Feminine Wash", rating: 4, date: "05 Oct 2026", comment: "Gentle, non-irritating botanical formula. Will definitely re-order.", status: "Approved" },
        { id: "rev-4", customer: "Emeka U.", product: "Personal Lubricant \u2014 Mojito (100ml)", rating: 5, date: "03 Oct 2026", comment: "Subtle flavour and very smooth glide. High quality standard.", status: "Pending" },
        { id: "rev-5", customer: "Ngozi E.", product: "Intimate Cleansing Wipes (30s)", rating: 5, date: "01 Oct 2026", comment: "Very handy for travel and completely discreet.", status: "Pending" }
      ],
      ...ngDevMode ? [{ debugName: "reviewsList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredReviews = computed(
      () => {
        const f = this.reviewsFilter();
        return this.reviewsList().filter((r) => f === "All" || r.status === f);
      },
      ...ngDevMode ? [{ debugName: "filteredReviews" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // ==========================================
    // SECTION 6: BLOG POSTS CMS STATE
    // ==========================================
    this.blogCategoryFilter = signal2(
      "All",
      ...ngDevMode ? [{ debugName: "blogCategoryFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.blogSearch = signal2(
      "",
      ...ngDevMode ? [{ debugName: "blogSearch" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isArticleModalOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "isArticleModalOpen" }] : (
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
    this.articleForm = {
      title: "",
      slug: "",
      category: "Intimate Wellness",
      readTime: 4,
      author: "Dr. Folake Adebisi",
      excerpt: "",
      content: "",
      status: "Published"
    };
    this.articlesList = signal2(
      this.journalService.getAll(),
      ...ngDevMode ? [{ debugName: "articlesList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredArticles = computed(
      () => {
        const list = this.articlesList();
        const cat = this.blogCategoryFilter();
        const q = this.blogSearch().toLowerCase().trim();
        return list.filter((a) => {
          const matchCat = cat === "All" || a.category === cat;
          const matchQ = !q || a.title.toLowerCase().includes(q) || a.slug.toLowerCase().includes(q) || a.author && a.author.toLowerCase().includes(q);
          return matchCat && matchQ;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredArticles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // ==========================================
    // SECTION 7: DISTRIBUTOR APPLICATIONS STATE
    // ==========================================
    this.partnerTab = signal2(
      "distributors",
      ...ngDevMode ? [{ debugName: "partnerTab" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.partnerStatusFilter = signal2(
      "All",
      ...ngDevMode ? [{ debugName: "partnerStatusFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.partnerSearch = signal2(
      "",
      ...ngDevMode ? [{ debugName: "partnerSearch" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedApplication = signal2(
      null,
      ...ngDevMode ? [{ debugName: "selectedApplication" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.distributorApplications = signal2(
      [
        {
          id: "DA-2026-1000",
          company: "HealthPlus Pharmacy Chain",
          applicant: "Dr. Folake Adebisi",
          email: "procurement@healthplus.ng",
          phone: "+234 803 456 7890",
          location: "Lagos",
          territory: "Lagos & South-West (42 Branches)",
          category: "Retail Pharmacy Chain",
          monthlyVolume: "\u20A618,500,000",
          submittedDate: "28 Sept 2026",
          status: "Pending",
          cac: "RC-482910",
          notes: "Express interest in stocking complete XYRAA flavoured lubricants and premium thin condoms on prime counter displays across all Victoria Island, Ikoyi and Ikeja flagship branches."
        },
        {
          id: "DA-2026-1001",
          company: "Alpha Medics & Luxury Spa",
          applicant: "Dr. Ibrahim Danjuma",
          email: "admin@alphamedics.com.ng",
          phone: "+234 812 901 2345",
          location: "Abuja",
          territory: "FCT Abuja & Maitama",
          category: "Luxury Spa & Wellness Clinic",
          monthlyVolume: "\u20A69,200,000",
          submittedDate: "20 Sept 2026",
          status: "Pending",
          cac: "RC-392817",
          notes: "Specializing in couples massage therapies and post-natal care. Requires co-branded display packaging and certified clinical compliance dossiers."
        },
        {
          id: "DA-2026-1002",
          company: "MedCare Distribution Hub",
          applicant: "Tamuno Briggs",
          email: "t.briggs@medcarehub.ng",
          phone: "+234 705 678 1234",
          location: "Port Harcourt",
          territory: "Port Harcourt & Niger Delta",
          category: "Regional Wholesale Depot",
          monthlyVolume: "\u20A624,000,000",
          submittedDate: "12 Sept 2026",
          status: "Approved",
          cac: "RC-192843",
          notes: "Licensed pharmaceutical logistics fleet covering Rivers, Bayelsa, and Delta states with temperature-controlled transit and dedicated discreet delivery drivers."
        },
        {
          id: "DA-2026-1003",
          company: "CarePoint Retailers Ltd",
          applicant: "Mrs. Ngozi Emenalo",
          email: "ngozi@carepointretail.com",
          phone: "+234 802 345 6789",
          location: "Ibadan",
          territory: "Ibadan & Oyo State",
          category: "Supermarket & Wellness Stores",
          monthlyVolume: "\u20A67,500,000",
          submittedDate: "02 Sept 2026",
          status: "Approved",
          cac: "RC-671294",
          notes: "Approved for regional distribution tier 2. First consignment dispatched via Lagos Central Hub."
        },
        {
          id: "DA-2026-1004",
          company: "Apex Northern Pharmaceuticals",
          applicant: "Suleiman Bello",
          email: "s.bello@apexpharm.ng",
          phone: "+234 803 112 9988",
          location: "Kano",
          territory: "Kano & Kaduna State",
          category: "Pharmaceutical Distributor",
          monthlyVolume: "\u20A65,000,000",
          submittedDate: "16 Sept 2026",
          status: "Rejected",
          cac: "RC-310928",
          notes: "Territory exclusivity conflicts with current primary distribution agreements in the state."
        },
        {
          id: "DA-2026-1005",
          company: "Priv\xE9 Luxury Supply Concierge",
          applicant: "Ngozi Adeleke",
          email: "procurement@priveluxury.ng",
          phone: "+234 809 112 8844",
          location: "Abuja",
          territory: "FCT & Diplomatic Zone",
          category: "Hospitality & Boutique Bulk",
          monthlyVolume: "\u20A619,000,000",
          submittedDate: "22 Aug 2026",
          status: "Approved",
          cac: "RC-992140",
          notes: "VIP room mini-bars, luxury suites and high-end boutique hotels across Maitama and Central Abuja."
        },
        {
          id: "DA-2026-1006",
          company: "Delta Commercial Merchants Ltd",
          applicant: "Chinedu Eke",
          email: "c.eke@deltamerchants.ng",
          phone: "+234 805 776 3321",
          location: "Port Harcourt",
          territory: "Rivers & Bayelsa",
          category: "Direct Wholesale Depots",
          monthlyVolume: "\u20A611,500,000",
          submittedDate: "11 Aug 2026",
          status: "Approved",
          cac: "RC-720193",
          notes: "Bulk redistribution to pharmaceutical and wellness retailers in Rivers, Bayelsa, and Delta states."
        }
      ],
      ...ngDevMode ? [{ debugName: "distributorApplications" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.wholesalerApplications = signal2(
      [
        {
          id: "WA-2026-2001",
          company: "Bright Star Ventures",
          applicant: "David Okonkwo",
          email: "brightstarventures@gmail.com",
          phone: "+234 802 334 1122",
          location: "Lagos",
          territory: "Ikeja & Greater Lagos",
          category: "Earbuds & Intimate Accessories",
          monthlyVolume: "\u20A616,500,000",
          submittedDate: "28 Sept 2026",
          status: "Pending",
          cac: "RC-552194",
          notes: "Major consumer distributor for 18 retail and wellness outlets across Ikeja, Victoria Island, and Surulere."
        },
        {
          id: "WA-2026-2002",
          company: "Sunrise Distributions",
          applicant: "Ibrahim Musa",
          email: "sunrisedistributions@gmail.com",
          phone: "+234 703 889 0011",
          location: "Enugu",
          territory: "Enugu & South-East",
          category: "Adapters & Consumer Goods Wholesale",
          monthlyVolume: "\u20A622,000,000",
          submittedDate: "04 Sept 2026",
          status: "Approved",
          cac: "RC-449182",
          notes: "Authorized wholesale depot for Eastern region supermarkets, hotels, and luxury wellness stores."
        },
        {
          id: "WA-2026-2003",
          company: "Kano Tech Traders",
          applicant: "Fatima Bello",
          email: "kanotechtraders@gmail.com",
          phone: "+234 813 445 6677",
          location: "Kano",
          territory: "Kano Commercial Center",
          category: "Car Chargers & Wellness Diagnostics",
          monthlyVolume: "\u20A68,200,000",
          submittedDate: "16 Sept 2026",
          status: "Rejected",
          cac: "RC-381920",
          notes: "Incomplete regulatory documentation and regional cold-storage verification audit."
        }
      ],
      ...ngDevMode ? [{ debugName: "wholesalerApplications" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.currentPartnersList = computed(
      () => {
        return this.partnerTab() === "distributors" ? this.distributorApplications() : this.wholesalerApplications();
      },
      ...ngDevMode ? [{ debugName: "currentPartnersList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredPartnerApplications = computed(
      () => {
        const list = this.currentPartnersList();
        const st = this.partnerStatusFilter();
        const q = this.partnerSearch().toLowerCase().trim();
        return list.filter((a) => {
          const matchSt = st === "All" || a.status === st;
          const matchQ = !q || a.company.toLowerCase().includes(q) || a.applicant.toLowerCase().includes(q) || a.location.toLowerCase().includes(q) || a.id.toLowerCase().includes(q);
          return matchSt && matchQ;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredPartnerApplications" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // ==========================================
    // SECTION 8: QUOTE REQUESTS STATE
    // ==========================================
    this.quoteFilter = signal2(
      "All",
      ...ngDevMode ? [{ debugName: "quoteFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.quoteSearch = signal2(
      "",
      ...ngDevMode ? [{ debugName: "quoteSearch" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedQuote = signal2(
      null,
      ...ngDevMode ? [{ debugName: "selectedQuote" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isQuoteModalOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "isQuoteModalOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.quoteOfferPrice = signal2(
      3500,
      ...ngDevMode ? [{ debugName: "quoteOfferPrice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.quotesList = signal2(
      this.quoteService.getQuotes(),
      ...ngDevMode ? [{ debugName: "quotesList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredQuotes = computed(
      () => {
        const list = this.quotesList();
        const st = this.quoteFilter();
        const q = this.quoteSearch().toLowerCase().trim();
        return list.filter((item) => {
          const matchSt = st === "All" || item.status === st;
          const matchQ = !q || item.id.toLowerCase().includes(q) || item.customer.toLowerCase().includes(q) || item.company && item.company.toLowerCase().includes(q) || item.product && item.product.toLowerCase().includes(q);
          return matchSt && matchQ;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredQuotes" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // ==========================================
    // SECTION 9: CONTACT INQUIRIES STATE
    // ==========================================
    this.inquiryFilter = signal2(
      "All",
      ...ngDevMode ? [{ debugName: "inquiryFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.inquirySearch = signal2(
      "",
      ...ngDevMode ? [{ debugName: "inquirySearch" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedInquiry = signal2(
      null,
      ...ngDevMode ? [{ debugName: "selectedInquiry" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isReplyModalOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "isReplyModalOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.replyMessageText = signal2(
      "",
      ...ngDevMode ? [{ debugName: "replyMessageText" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.inquiriesList = signal2(
      [
        {
          id: "INQ-2026-001",
          customer: "Emeka Nwosu",
          email: "emekanwosu@mail.com",
          phone: "+234 701 456 7890",
          subject: "Partnership enquiry",
          category: "Partnership",
          message: "Hello XYRAA team, I would like more information regarding this. Kindly get back to me with your corporate distributor partnership deck and terms.",
          date: "29 Sept 2026",
          status: "New"
        },
        {
          id: "INQ-2026-002",
          customer: "Fatima Bello",
          email: "fatimabello@mail.com",
          phone: "+234 802 123 9988",
          subject: "Bulk order question",
          category: "Wholesale Order",
          message: "Hello XYRAA team, I would like more information regarding this. Kindly get in touch regarding minimum order quantities for regional wholesale supply.",
          date: "27 Sept 2026",
          status: "In Progress"
        },
        {
          id: "INQ-2026-003",
          customer: "Tunde Balogun",
          email: "tundebalogun@mail.com",
          phone: "+234 803 444 5566",
          subject: "Product warranty & discreetness",
          category: "Warranty & Support",
          message: "Hello XYRAA team, please confirm if residential delivery in Ikeja comes in 100% plain tamper-proof parcels.",
          date: "25 Sept 2026",
          status: "Resolved"
        },
        {
          id: "INQ-2026-004",
          customer: "Grace Eze",
          email: "graceeze@mail.com",
          phone: "+234 814 555 1212",
          subject: "Delivery timeline to Port Harcourt",
          category: "Logistics",
          message: "Kindly get an estimated dispatch timeline for deliveries to Port Harcourt via your Niger Delta depot.",
          date: "23 Sept 2026",
          status: "New"
        },
        {
          id: "INQ-2026-005",
          customer: "Amina Mohammed",
          email: "aminamohammed@mail.com",
          phone: "+234 803 890 1234",
          subject: "Custom packaging inquiry",
          category: "Packaging",
          message: "Hello XYRAA team, can luxury hotel mini-bars order co-branded packaging with custom sleeves?",
          date: "18 Sept 2026",
          status: "New"
        }
      ],
      ...ngDevMode ? [{ debugName: "inquiriesList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredInquiries = computed(
      () => {
        const list = this.inquiriesList();
        const st = this.inquiryFilter();
        const q = this.inquirySearch().toLowerCase().trim();
        return list.filter((i) => {
          const matchSt = st === "All" || i.status === st;
          const matchQ = !q || i.customer.toLowerCase().includes(q) || i.email.toLowerCase().includes(q) || i.subject.toLowerCase().includes(q) || i.id.toLowerCase().includes(q);
          return matchSt && matchQ;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredInquiries" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // ==========================================
    // SECTION 10: BUSINESS ANALYTICS STATE
    // ==========================================
    this.analyticsRange = signal2(
      "30d",
      ...ngDevMode ? [{ debugName: "analyticsRange" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // ==========================================
    // SECTION 11: ADMIN USERS STATE
    // ==========================================
    this.userRoleFilter = signal2(
      "All roles",
      ...ngDevMode ? [{ debugName: "userRoleFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.userSearch = signal2(
      "",
      ...ngDevMode ? [{ debugName: "userSearch" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isUserModalOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "isUserModalOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.editingUser = signal2(
      null,
      ...ngDevMode ? [{ debugName: "editingUser" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.userForm = {
      name: "",
      email: "",
      role: "Content Manager",
      status: "Active"
    };
    this.adminUsers = signal2(
      [
        { id: "usr-1", name: "Alexander Crave", email: "alexander@xyraa.com", role: "Store Director", lastLogin: "Just now", status: "Active" },
        { id: "usr-2", name: "Nigson Administrator", email: "admin@nigson.com", role: "Super Admin", lastLogin: "29 Sept 2026", status: "Active" },
        { id: "usr-3", name: "Ada Christopher", email: "ada.content@nigson.com", role: "Content Manager", lastLogin: "28 Sept 2026", status: "Active" },
        { id: "usr-4", name: "Segun Alabi", email: "segun.sales@nigson.com", role: "Sales/Lead Manager", lastLogin: "27 Sept 2026", status: "Active" },
        { id: "usr-5", name: "Ruth Ejike", email: "ruth.blog@nigson.com", role: "Blog Manager", lastLogin: "10 Sept 2026", status: "Disabled" }
      ],
      ...ngDevMode ? [{ debugName: "adminUsers" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredAdminUsers = computed(
      () => {
        const list = this.adminUsers();
        const role = this.userRoleFilter();
        const q = this.userSearch().toLowerCase().trim();
        return list.filter((u) => {
          const matchRole = role === "All roles" || u.role === role;
          const matchQ = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.role.toLowerCase().includes(q);
          return matchRole && matchQ;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredAdminUsers" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // ==========================================
    // SECTION 12: ROLES & PERMISSIONS STATE
    // ==========================================
    this.rolesList = signal2(
      [
        {
          id: "role-1",
          name: "Super Admin",
          assignedCount: 1,
          isSystem: true,
          permissions: [
            "Dashboard Overview",
            "Products",
            "Orders",
            "Pages",
            "Reviews",
            "Blog Posts",
            "Distributor Applications",
            "Quote Requests",
            "Contact Inquiries",
            "Business Analytics",
            "Admin Users",
            "Roles & Permissions"
          ]
        },
        {
          id: "role-2",
          name: "Store Director",
          assignedCount: 1,
          isSystem: false,
          permissions: [
            "Dashboard Overview",
            "Products",
            "Orders",
            "Pages",
            "Reviews",
            "Blog Posts",
            "Distributor Applications",
            "Quote Requests",
            "Contact Inquiries",
            "Business Analytics"
          ]
        },
        {
          id: "role-3",
          name: "Operations Manager",
          assignedCount: 2,
          isSystem: false,
          permissions: [
            "Dashboard Overview",
            "Products",
            "Orders",
            "Distributor Applications",
            "Quote Requests",
            "Business Analytics"
          ]
        },
        {
          id: "role-4",
          name: "Content Editor",
          assignedCount: 1,
          isSystem: false,
          permissions: ["Dashboard Overview", "Pages", "Reviews", "Blog Posts"]
        },
        {
          id: "role-5",
          name: "Support Agent",
          assignedCount: 3,
          isSystem: false,
          permissions: ["Dashboard Overview", "Orders", "Contact Inquiries", "Quote Requests"]
        }
      ],
      ...ngDevMode ? [{ debugName: "rolesList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedRoleIndex = signal2(
      0,
      ...ngDevMode ? [{ debugName: "selectedRoleIndex" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeRole = computed(
      () => this.rolesList()[this.selectedRoleIndex()],
      ...ngDevMode ? [{ debugName: "activeRole" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  // Lifecycle
  ngOnInit() {
    this.syncSectionFromUrl(this.router.url);
    this.navSub = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe((event) => {
      this.syncSectionFromUrl(event.urlAfterRedirects || event.url);
    });
  }
  ngOnDestroy() {
    this.navSub?.unsubscribe();
  }
  syncSectionFromUrl(url) {
    const cleanUrl = url.split("?")[0].split("#")[0];
    const segments = cleanUrl.split("/").filter(Boolean);
    if (segments.length >= 2 && segments[0] === "admin") {
      const sec = segments[1];
      const validSections = [
        "overview",
        "products",
        "orders",
        "categories",
        "payments",
        "promotions",
        "reports",
        "settings",
        "customers",
        "distributors",
        "wholesale",
        "pages",
        "reviews",
        "blog",
        "distributor-applications",
        "quote-requests",
        "contact-inquiries",
        "business-analytics",
        "users",
        "roles-permissions"
      ];
      if (validSections.includes(sec)) {
        this.activeSection.set(sec);
        return;
      }
    }
    if (cleanUrl === "/admin" || cleanUrl === "/admin/") {
      this.activeSection.set("overview");
    }
  }
  // Navigation Click Handler
  handleNavClick(sectionId) {
    this.activeSection.set(sectionId);
    this.mobileSidebarOpen.set(false);
    this.router.navigate(["/admin", sectionId]);
  }
  showToast(msg) {
    this.adminToast.set(msg);
    setTimeout(() => {
      this.adminToast.set("");
    }, 3800);
  }
  // Topbar Search Handler
  handleSearch(e) {
    e.preventDefault();
    const q = this.searchQuery().trim().toLowerCase();
    if (!q)
      return;
    if (q.includes("order")) {
      this.handleNavClick("orders");
      this.ordersSearch.set(q);
    } else if (q.includes("quote")) {
      this.handleNavClick("quote-requests");
      this.quoteSearch.set(q);
    } else if (q.includes("distributor") || q.includes("partner")) {
      this.handleNavClick("distributor-applications");
      this.partnerSearch.set(q);
    } else if (q.includes("inquiry") || q.includes("contact")) {
      this.handleNavClick("contact-inquiries");
      this.inquirySearch.set(q);
    } else if (q.includes("user") || q.includes("team")) {
      this.handleNavClick("users");
      this.userSearch.set(q);
    } else if (q.includes("blog") || q.includes("article") || q.includes("journal")) {
      this.handleNavClick("blog");
      this.blogSearch.set(q);
    } else if (q.includes("page")) {
      this.handleNavClick("pages");
      this.pagesSearch.set(q);
    } else if (q.includes("review")) {
      this.handleNavClick("reviews");
    } else if (q.includes("analytic") || q.includes("sale") || q.includes("report")) {
      this.handleNavClick("business-analytics");
    } else {
      this.handleNavClick("products");
      this.productSearch.set(q);
    }
  }
  logout() {
    this.auth.logout();
    this.router.navigate(["/login"]);
  }
  // Orders Actions
  openDispatchModal(o) {
    this.selectedOrder.set(o);
    this.isOrderDispatchModalOpen.set(true);
  }
  updateOrderStatus(orderId, status) {
    this.ordersService.updateStatus(orderId, status);
    if (this.selectedOrder() && this.selectedOrder().id === orderId) {
      this.selectedOrder.set(__spreadProps(__spreadValues({}, this.selectedOrder()), { status }));
    }
    this.showToast(`Order ${orderId} status updated to ${status}.`);
  }
  // Products Actions
  openViewProductModal(p) {
    this.selectedProduct.set(p);
    this.isProductViewModalOpen.set(true);
  }
  openEditProductModal(p) {
    if (p) {
      this.selectedProduct.set(p);
      this.editingProductForm = __spreadValues({}, p);
    } else {
      this.selectedProduct.set(null);
      this.editingProductForm = {
        name: "",
        slug: "",
        category: "lubricant",
        price: 4500,
        original: 5500,
        descriptor: "Premium intimate formulation",
        stockCount: 100,
        sku: `XYR-${Math.floor(1e3 + Math.random() * 9e3)}`,
        size: "100ml",
        inStock: true,
        brand: "XYRAA"
      };
    }
    this.isProductEditModalOpen.set(true);
  }
  saveProduct() {
    if (!this.editingProductForm.name)
      return;
    if (this.selectedProduct()) {
      const slug = this.selectedProduct().slug;
      this.productsList.update((list) => list.map((p) => p.slug === slug ? __spreadValues(__spreadValues({}, p), this.editingProductForm) : p));
      this.showToast(`Product "${this.editingProductForm.name}" updated successfully.`);
    } else {
      const slug = this.editingProductForm.slug || this.editingProductForm.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const newProd = {
        slug,
        name: this.editingProductForm.name,
        descriptor: this.editingProductForm.descriptor || "Premium intimate formula",
        category: this.editingProductForm.category || "lubricant",
        price: Number(this.editingProductForm.price) || 5e3,
        original: Number(this.editingProductForm.original) || 6e3,
        inStock: this.editingProductForm.inStock ?? true,
        rating: 4.8,
        reviews: 1,
        sku: this.editingProductForm.sku || `XYR-${Date.now().toString().slice(-4)}`,
        size: this.editingProductForm.size || "100ml",
        stockCount: Number(this.editingProductForm.stockCount) || 50,
        salesCount: 0,
        brand: "XYRAA",
        images: ["assets/xyraa-lubricants.jpg"]
      };
      this.productsList.update((list) => [newProd, ...list]);
      this.showToast(`New product "${newProd.name}" added to catalog.`);
    }
    this.isProductEditModalOpen.set(false);
  }
  deleteProduct(slug) {
    this.productsList.update((list) => list.filter((p) => p.slug !== slug));
    this.showToast(`Product removed from catalog.`);
  }
  // Reviews Actions
  approveReview(id) {
    this.reviewsList.update((list) => list.map((r) => r.id === id ? __spreadProps(__spreadValues({}, r), { status: "Approved" }) : r));
    this.showToast(`Review verified and approved.`);
  }
  deleteReview(id) {
    this.reviewsList.update((list) => list.filter((r) => r.id !== id));
    this.showToast(`Review removed.`);
  }
  // Blog Actions
  openArticleModal(art) {
    if (art) {
      this.editingArticle.set(art);
      this.articleForm = __spreadValues({}, art);
    } else {
      this.editingArticle.set(null);
      this.articleForm = {
        title: "",
        slug: "",
        category: "Intimate Wellness",
        readTime: 4,
        author: "Dr. Folake Adebisi",
        excerpt: "",
        content: "",
        status: "Published"
      };
    }
    this.isArticleModalOpen.set(true);
  }
  saveArticle() {
    if (!this.articleForm.title)
      return;
    if (this.editingArticle()) {
      const slug = this.editingArticle().slug;
      this.articlesList.update((list) => list.map((a) => a.slug === slug ? __spreadValues(__spreadValues({}, a), this.articleForm) : a));
      this.showToast(`Article "${this.articleForm.title}" updated.`);
    } else {
      const slug = this.articleForm.slug || this.articleForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const newArticle = {
        slug,
        title: this.articleForm.title,
        excerpt: this.articleForm.excerpt || "",
        category: this.articleForm.category || "Intimate Wellness",
        author: this.articleForm.author || "Dr. Folake Adebisi",
        date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
        readTime: this.articleForm.readTime || 4,
        status: "Published"
      };
      this.articlesList.update((list) => [newArticle, ...list]);
      this.showToast(`New article published to The Journal.`);
    }
    this.isArticleModalOpen.set(false);
  }
  deleteArticle(slug) {
    this.articlesList.update((list) => list.filter((a) => a.slug !== slug));
    this.showToast(`Article deleted.`);
  }
  // Distributor Applications Actions
  openApplicationModal(app) {
    this.selectedApplication.set(app);
  }
  approveApplication(app) {
    if (this.partnerTab() === "distributors") {
      this.distributorApplications.update((list) => list.map((a) => a.id === app.id ? __spreadProps(__spreadValues({}, a), { status: "Approved" }) : a));
    } else {
      this.wholesalerApplications.update((list) => list.map((a) => a.id === app.id ? __spreadProps(__spreadValues({}, a), { status: "Approved" }) : a));
    }
    if (this.selectedApplication() && this.selectedApplication().id === app.id) {
      this.selectedApplication.set(__spreadProps(__spreadValues({}, app), { status: "Approved" }));
    }
    this.showToast(`Application for "${app.company}" Approved! Partnership package sent.`);
  }
  rejectApplication(app) {
    if (this.partnerTab() === "distributors") {
      this.distributorApplications.update((list) => list.map((a) => a.id === app.id ? __spreadProps(__spreadValues({}, a), { status: "Rejected" }) : a));
    } else {
      this.wholesalerApplications.update((list) => list.map((a) => a.id === app.id ? __spreadProps(__spreadValues({}, a), { status: "Rejected" }) : a));
    }
    if (this.selectedApplication() && this.selectedApplication().id === app.id) {
      this.selectedApplication.set(__spreadProps(__spreadValues({}, app), { status: "Rejected" }));
    }
    this.showToast(`Application for "${app.company}" marked Rejected.`);
  }
  // Quote Requests Actions
  openQuoteModal(q) {
    this.selectedQuote.set(q);
    this.isQuoteModalOpen.set(true);
  }
  sendOfficialQuote() {
    if (!this.selectedQuote())
      return;
    const id = this.selectedQuote().id;
    this.quotesList.update((list) => list.map((q) => q.id === id ? __spreadProps(__spreadValues({}, q), { status: "Quoted" }) : q));
    this.showToast(`Official B2B quote transmitted for ${this.selectedQuote().customer || this.selectedQuote().company}.`);
    this.isQuoteModalOpen.set(false);
  }
  // Contact Inquiries Actions
  openReplyModal(inq) {
    this.selectedInquiry.set(inq);
    this.replyMessageText.set(`Dear ${inq.customer},

Thank you for reaching out to XYRAA Nigeria. In response to your inquiry regarding ${inq.subject}...`);
    this.isReplyModalOpen.set(true);
  }
  sendInquiryReply() {
    if (!this.selectedInquiry())
      return;
    this.inquiriesList.update((list) => list.map((i) => i.id === this.selectedInquiry().id ? __spreadProps(__spreadValues({}, i), { status: "Resolved" }) : i));
    this.showToast(`Reply sent to ${this.selectedInquiry().email} via Lagos Logistics Hub.`);
    this.isReplyModalOpen.set(false);
  }
  deleteInquiry(id) {
    this.inquiriesList.update((list) => list.filter((i) => i.id !== id));
    this.showToast(`Inquiry deleted.`);
  }
  // Admin Users Actions
  openUserModal(u) {
    if (u) {
      this.editingUser.set(u);
      this.userForm = __spreadValues({}, u);
    } else {
      this.editingUser.set(null);
      this.userForm = {
        name: "",
        email: "",
        role: "Content Manager",
        status: "Active"
      };
    }
    this.isUserModalOpen.set(true);
  }
  saveUser() {
    if (!this.userForm.name || !this.userForm.email)
      return;
    if (this.editingUser()) {
      this.adminUsers.update((list) => list.map((u) => u.id === this.editingUser().id ? __spreadValues(__spreadValues({}, u), this.userForm) : u));
      this.showToast(`Team member ${this.userForm.name} updated.`);
    } else {
      const newUser = {
        id: `usr-${Date.now().toString().slice(-4)}`,
        name: this.userForm.name,
        email: this.userForm.email,
        role: this.userForm.role || "Content Manager",
        lastLogin: "Never",
        status: this.userForm.status || "Active"
      };
      this.adminUsers.update((list) => [newUser, ...list]);
      this.showToast(`New administrator ${newUser.name} added.`);
    }
    this.isUserModalOpen.set(false);
  }
  toggleUserStatus(id) {
    this.adminUsers.update((list) => list.map((u) => u.id === id ? __spreadProps(__spreadValues({}, u), { status: u.status === "Active" ? "Disabled" : "Active" }) : u));
    this.showToast(`User status updated.`);
  }
  deleteUser(id) {
    this.adminUsers.update((list) => list.filter((u) => u.id !== id));
    this.showToast(`User deleted.`);
  }
  // Roles & Permissions Actions
  togglePermission(sectionName) {
    const rIndex = this.selectedRoleIndex();
    const currentRole = this.rolesList()[rIndex];
    if (currentRole.isSystem) {
      this.showToast(`System Super Admin retains all portal permissions.`);
      return;
    }
    const hasPerm = currentRole.permissions.includes(sectionName);
    const updatedPerms = hasPerm ? currentRole.permissions.filter((p) => p !== sectionName) : [...currentRole.permissions, sectionName];
    this.rolesList.update((list) => list.map((r, i) => i === rIndex ? __spreadProps(__spreadValues({}, r), { permissions: updatedPerms }) : r));
  }
  saveRolePermissions() {
    this.showToast(`Permissions saved for role: ${this.activeRole().name}.`);
  }
  static {
    this.\u0275fac = function AdminShellComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AdminShellComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _AdminShellComponent, selectors: [["app-admin-shell"]], decls: 90, vars: 24, consts: [[1, "admin-layout-root"], [1, "admin-topbar"], [1, "admin-topbar-left"], ["type", "button", "aria-label", "Toggle navigation", 1, "admin-mobile-toggle", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "20", "height", "20", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["x1", "4", "x2", "20", "y1", "12", "y2", "12"], ["x1", "4", "x2", "20", "y1", "6", "y2", "6"], ["x1", "4", "x2", "20", "y1", "18", "y2", "18"], ["routerLink", "/admin/overview", 1, "admin-topbar-brand", 3, "click"], ["src", "assets/xyraa-logo-light.png", "alt", "XYRAA", 1, "admin-brand-logo"], [1, "admin-portal-tag"], [1, "admin-store-status"], [1, "admin-status-dot"], [1, "admin-topbar-center"], [1, "admin-search-wrap", 3, "submit"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "admin-search-icon"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], ["type", "text", "placeholder", "Search orders, SKU, customer, or quote...", 1, "admin-search-input", 3, "input", "value"], [1, "admin-topbar-right"], ["routerLink", "/", "target", "_blank", "title", "Open Storefront in browser", 1, "admin-storefront-link"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"], ["points", "15 3 21 3 21 9"], ["x1", "10", "x2", "21", "y1", "14", "y2", "3"], [1, "admin-notification-wrap"], ["type", "button", "aria-label", "Notifications", 1, "admin-icon-btn", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"], ["d", "M10.3 21a1.94 1.94 0 0 0 3.4 0"], [1, "admin-badge-indicator"], [1, "admin-dropdown-menu"], [1, "admin-user-pill"], [1, "admin-avatar"], [1, "admin-user-meta"], [1, "admin-user-name"], [1, "admin-user-role"], ["type", "button", "title", "Sign Out", 1, "admin-logout-btn", 3, "click"], ["d", "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"], ["points", "16 17 21 12 16 7"], ["x1", "21", "x2", "9", "y1", "12", "y2", "12"], [1, "admin-main-container"], [1, "admin-sidebar"], [1, "admin-sidebar-nav"], [1, "admin-sidebar-footer"], [1, "admin-system-info"], [1, "admin-system-label", 2, "font-size", "11px", "font-weight", "800", "color", "#2C2623", "display", "block"], [1, "admin-system-status", 2, "font-size", "10px", "font-weight", "700", "color", "#16a34a", "display", "flex", "align-items", "center", "gap", "4px"], [2, "width", "6px", "height", "6px", "border-radius", "50%", "background", "#16a34a", "display", "inline-block"], ["type", "button", 1, "admin-sidebar-logout-btn", 2, "display", "flex", "align-items", "center", "justify-content", "center", "gap", "6px", "width", "100%", "padding", "8px 12px", "border-radius", "9999px", "border", "1px solid #E6E1DA", "background", "#FFFFFF", "color", "#5F0819", "font-size", "12px", "font-weight", "700", "cursor", "pointer", "transition", "all 0.15s", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], [1, "admin-sidebar-backdrop"], [1, "admin-content-area", 2, "padding", "28px 36px", "background", "#FAF7F2", "min-height", "calc(100vh - 70px)", "overflow-y", "auto"], [1, "admin-view-wrap"], [1, "admin-page-placeholder"], [2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.5)", "z-index", "100", "display", "flex", "align-items", "center", "justify-content", "center", "padding", "20px"], [2, "position", "fixed", "bottom", "24px", "right", "24px", "background", "#3B040F", "color", "#FAF7F2", "padding", "12px 20px", "border-radius", "10px", "box-shadow", "0 10px 25px rgba(0,0,0,0.25)", "font-size", "13px", "font-weight", "700", "display", "flex", "align-items", "center", "gap", "10px", "z-index", "999", "border", "1px solid #E2B29F", "animation", "fade-in 0.2s"], [1, "admin-dropdown-header"], [1, "text-xs", "text-[#8C827A]"], [1, "admin-dropdown-list"], [1, "admin-dropdown-item"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#5F0819", "stroke-width", "2", 2, "flex-shrink", "0", "margin-top", "2px"], ["d", "m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"], ["d", "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"], ["d", "M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"], ["d", "M2 7h20"], [2, "font-size", "12px", "font-weight", "700", "margin", "0 0 2px", "color", "#111827"], [2, "font-size", "11px", "color", "#8C827A", "line-height", "1.2", "display", "block"], ["d", "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"], ["d", "M3 6h18"], ["d", "M16 10a4 4 0 0 1-8 0"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#d97706", "stroke-width", "2", 2, "flex-shrink", "0", "margin-top", "2px"], ["d", "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"], ["x1", "12", "y1", "9", "x2", "12", "y2", "13"], ["x1", "12", "y1", "17", "x2", "12.01", "y2", "17"], [1, "admin-nav-group-title"], ["type", "button", 1, "admin-nav-item", 3, "is-active"], ["type", "button", 1, "admin-nav-item", 3, "click"], [1, "admin-nav-icon"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "admin-nav-text"], ["width", "7", "height", "9", "x", "3", "y", "3", "rx", "1"], ["width", "7", "height", "5", "x", "14", "y", "3", "rx", "1"], ["width", "7", "height", "9", "x", "14", "y", "12", "rx", "1"], ["width", "7", "height", "5", "x", "3", "y", "16", "rx", "1"], ["d", "m7.5 4.27 9 5.15"], ["d", "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"], ["d", "m3.3 7 8.7 5 8.7-5"], ["d", "M12 22V12"], ["d", "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"], ["d", "M14 2v4a2 2 0 0 0 2 2h4"], ["d", "M10 9H8"], ["d", "M16 13H8"], ["d", "M16 17H8"], ["points", "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"], ["d", "M12 20h9"], ["d", "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"], ["d", "m9 15 2 2 4-4"], ["width", "8", "height", "4", "x", "8", "y", "2", "rx", "1", "ry", "1"], ["d", "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"], ["d", "M12 11h4"], ["d", "M12 16h4"], ["d", "M8 11h.01"], ["d", "M8 16h.01"], ["width", "20", "height", "16", "x", "2", "y", "4", "rx", "2"], ["d", "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"], ["points", "22 7 13.5 15.5 8.5 10.5 2 17"], ["points", "16 7 22 7 22 13"], ["d", "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"], ["cx", "9", "cy", "7", "r", "4"], ["x1", "19", "y1", "8", "x2", "19", "y2", "14"], ["x1", "22", "y1", "11", "x2", "16", "y2", "11"], ["d", "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"], ["d", "m9 12 2 2 4-4"], [1, "admin-sidebar-backdrop", 3, "click"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "gap", "16px", "margin-bottom", "28px", "flex-wrap", "wrap"], [2, "font-size", "32px", "font-weight", "800", "color", "#111827", "margin", "0", "letter-spacing", "-0.02em", "font-family", "var(--font-sans)"], [2, "color", "#6B7280", "font-size", "14px", "margin", "4px 0 0"], [2, "display", "flex", "align-items", "center", "gap", "10px"], ["type", "button", 2, "display", "flex", "align-items", "center", "gap", "6px", "padding", "8px 16px", "border-radius", "12px", "border", "1px solid #D1D5DB", "background", "#FFFFFF", "color", "#374151", "font-size", "12px", "font-weight", "600", "cursor", "pointer", 3, "click"], ["d", "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"], ["points", "7 10 12 15 17 10"], ["x1", "12", "y1", "15", "x2", "12", "y2", "3"], ["type", "button", 2, "display", "flex", "align-items", "center", "gap", "6px", "padding", "8px 16px", "border-radius", "12px", "border", "none", "background", "#5F0819", "color", "#FFFFFF", "font-size", "12px", "font-weight", "600", "cursor", "pointer", "box-shadow", "0 2px 8px rgba(95,8,25,0.25)", 3, "click"], ["x1", "12", "y1", "5", "x2", "12", "y2", "19"], ["x1", "5", "y1", "12", "x2", "19", "y2", "12"], [1, "nigson-kpi-grid"], [1, "nigson-kpi-card", 3, "click"], [1, "nigson-kpi-info"], [1, "nigson-kpi-label"], [1, "nigson-kpi-value"], [1, "nigson-kpi-icon-wrap"], ["xmlns", "http://www.w3.org/2000/svg", "width", "20", "height", "20", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#5F0819", "stroke-width", "1.8"], ["d", "M22 21v-2a4 4 0 0 0-3-3.87"], ["d", "M16 3.13a4 4 0 0 1 0 7.75"], ["cx", "8", "cy", "21", "r", "1"], ["cx", "19", "cy", "21", "r", "1"], ["d", "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"], ["d", "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l6 3.43a2 2 0 0 0 2.06 0l6-3.43a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L11 9.49a2 2 0 0 0-2.06 0l-5.97 3.43Z"], ["d", "m12 2 6 3.43a2 2 0 0 1 .97 1.71v3.24a2 2 0 0 1-.97 1.71L12 15.52l-6-3.43A2 2 0 0 1 5.03 10.38V7.14a2 2 0 0 1 .97-1.71L12 2Z"], [1, "nigson-kpi-sub"], ["d", "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"], ["d", "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"], ["x", "6", "y", "14", "width", "12", "height", "8", "rx", "1"], [1, "nigson-kpi-value", 2, "font-family", "var(--font-display, serif)"], [2, "display", "grid", "grid-template-columns", "repeat(auto-fit, minmax(420px, 1fr))", "gap", "24px", "margin-bottom", "32px"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "18px", "padding", "24px", "box-shadow", "0 1px 3px rgba(0,0,0,0.03)", "display", "flex", "flex-direction", "column", "justify-content", "space-between"], [2, "display", "flex", "align-items", "flex-start", "justify-content", "space-between", "margin-bottom", "20px"], [2, "font-size", "20px", "font-weight", "700", "color", "#111827", "margin", "0 0 4px", "font-family", "var(--font-display, 'Playfair Display', serif)"], [2, "font-size", "12px", "color", "#8C827A"], ["type", "button", 2, "display", "flex", "align-items", "center", "gap", "4px", "font-size", "12px", "font-weight", "700", "color", "#5F0819", "background", "none", "border", "none", "cursor", "pointer", 3, "click"], ["d", "M5 12h14M12 5l7 7-7 7"], [2, "display", "flex", "flex-direction", "column", "gap", "12px"], [2, "background", "#FAF7F2", "border", "1px solid #E6E1DA", "border-radius", "12px", "padding", "14px 16px", "display", "flex", "align-items", "center", "justify-content", "space-between", "cursor", "pointer", "transition", "all 0.15s"], [2, "padding-top", "16px", "margin-top", "20px", "border-top", "1px solid #F0ECE6", "display", "flex", "align-items", "center", "justify-content", "space-between", "font-size", "12px", "color", "#8C827A"], [2, "display", "flex", "align-items", "center", "gap", "6px"], [2, "width", "6px", "height", "6px", "border-radius", "50%", "background", "#10B981", "display", "inline-block"], [2, "display", "flex", "align-items", "center", "gap", "6px", "font-size", "11px", "font-weight", "800", "color", "#5F0819", "background", "rgba(95,8,25,0.08)", "border", "1px solid rgba(95,8,25,0.2)", "padding", "4px 10px", "border-radius", "9999px"], [2, "width", "6px", "height", "6px", "border-radius", "50%", "background", "#5F0819", "display", "inline-block"], [2, "display", "flex", "flex-direction", "column", "gap", "14px"], [2, "display", "flex", "align-items", "flex-start", "gap", "10px", "cursor", "pointer", "padding", "2px 0"], ["type", "button", 2, "color", "#5F0819", "font-weight", "800", "background", "none", "border", "none", "cursor", "pointer", "padding", "0", 3, "click"], [2, "background", "#FAF7F2", "border", "1px solid #E6E1DA", "border-radius", "12px", "padding", "14px 16px", "display", "flex", "align-items", "center", "justify-content", "space-between", "cursor", "pointer", "transition", "all 0.15s", 3, "click"], [2, "font-weight", "800", "font-size", "13.5px", "color", "#111827", "letter-spacing", "0.02em"], [2, "font-size", "12px", "color", "#6B7280", "margin-top", "2px"], [2, "display", "flex", "align-items", "center", "gap", "12px"], [2, "font-weight", "800", "font-size", "14px", "color", "#111827"], [2, "font-size", "11px", "font-weight", "700", "padding", "3px 10px", "border-radius", "9999px", "border", "1px solid rgba(95,8,25,0.2)", "background", "rgba(95,8,25,0.08)", "color", "#5F0819"], [2, "display", "flex", "align-items", "flex-start", "gap", "10px", "cursor", "pointer", "padding", "2px 0", 3, "click"], [2, "width", "7px", "height", "7px", "border-radius", "50%", "background", "#5F0819", "flex-shrink", "0", "margin-top", "6px"], [2, "font-size", "13px", "font-weight", "700", "color", "#111827", "margin", "0", "line-height", "1.3"], [2, "font-size", "11.5px", "color", "#8C827A", "margin-top", "2px", "display", "block"], [2, "display", "flex", "align-items", "flex-end", "justify-content", "space-between", "gap", "16px", "margin-bottom", "24px", "flex-wrap", "wrap"], [2, "font-size", "11px", "font-weight", "800", "text-transform", "uppercase", "letter-spacing", "0.14em", "color", "#5F0819", "margin-bottom", "4px", "display", "block"], [2, "font-size", "28px", "font-weight", "700", "color", "#111827", "margin", "0", "font-family", "var(--font-display, 'Playfair Display', serif)"], [2, "font-size", "13px", "color", "#6B7280", "margin", "4px 0 0"], ["type", "button", 2, "display", "flex", "align-items", "center", "gap", "6px", "padding", "8px 16px", "border-radius", "8px", "border", "1px solid #D1D5DB", "background", "#FFFFFF", "color", "#374151", "font-size", "12px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "gap", "16px", "margin-bottom", "20px", "flex-wrap", "wrap"], [2, "display", "flex", "align-items", "center", "gap", "6px", "background", "#FAF8F5", "border", "1px solid #E6E1DA", "border-radius", "8px", "padding", "4px", "flex-wrap", "wrap"], ["type", "button", 2, "border", "none", "padding", "5px 12px", "border-radius", "6px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", "transition", "all 0.15s", 3, "background", "color"], [2, "position", "relative", "width", "320px"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#8C827A", "stroke-width", "2", 2, "position", "absolute", "left", "12px", "top", "50%", "transform", "translateY(-50%)"], ["type", "text", "placeholder", "Filter by ID, customer, city...", 2, "width", "100%", "height", "36px", "padding-left", "34px", "padding-right", "12px", "border", "1px solid #D1D5DB", "border-radius", "8px", "font-size", "12px", "background", "#FFFFFF", "outline", "none", 3, "input", "value"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "12px", "overflow", "hidden", "box-shadow", "0 1px 3px rgba(0,0,0,0.03)"], [2, "overflow-x", "auto"], [2, "width", "100%", "border-collapse", "collapse", "font-size", "12.5px", "text-align", "left"], [2, "background", "#FAF7F2", "border-bottom", "1px solid #E6E1DA", "color", "#8C827A", "font-size", "10.5px", "font-weight", "800", "letter-spacing", "0.08em", "text-transform", "uppercase"], [2, "padding", "12px 16px"], [2, "padding", "12px 16px", "text-align", "right"], [2, "border-bottom", "1px solid #F0ECE6", "transition", "background 0.15s"], ["type", "button", 2, "border", "none", "padding", "5px 12px", "border-radius", "6px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", "transition", "all 0.15s", 3, "click"], [2, "padding", "14px 16px"], [2, "color", "#111827", "font-size", "13px", "font-weight", "800"], [2, "display", "block", "font-size", "11px", "color", "#8C827A", "margin-top", "2px"], [2, "color", "#111827", "display", "block"], [2, "font-size", "11px", "color", "#8C827A"], [2, "padding", "14px 16px", "color", "#4A4440", "font-size", "12px"], [2, "font-weight", "600", "color", "#111827"], [2, "padding", "14px 16px", "font-weight", "800", "color", "#111827", "font-size", "13.5px"], [2, "display", "inline-block", "padding", "3px 10px", "border-radius", "9999px", "font-size", "11px", "font-weight", "700"], [2, "display", "block", "font-size", "10px", "color", "#8C827A", "font-family", "monospace", "margin-top", "3px"], [2, "padding", "14px 16px", "text-align", "right"], ["type", "button", 2, "padding", "5px 12px", "border-radius", "6px", "border", "1px solid #D1D5DB", "background", "#FFFFFF", "color", "#111827", "font-size", "11.5px", "font-weight", "700", "cursor", "pointer", 3, "click"], [1, "admin-section-heading"], [1, "admin-eyebrow"], ["type", "button", 1, "admin-primary-button", 3, "click"], [1, "admin-placeholder-grid"], [1, "admin-placeholder-icon"], [1, "admin-placeholder-table"], [1, "admin-placeholder-table-head"], [2, "display", "flex", "gap", "10px"], ["type", "button", 2, "padding", "8px 16px", "border-radius", "8px", "border", "1px solid #D1D5DB", "background", "#FFFFFF", "color", "#374151", "font-size", "12px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "button", 2, "display", "flex", "align-items", "center", "gap", "6px", "padding", "8px 16px", "border-radius", "8px", "border", "none", "background", "#5F0819", "color", "#FFFFFF", "font-size", "12px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "display", "flex", "align-items", "center", "gap", "6px", "flex-wrap", "wrap"], ["type", "button", 2, "border", "1px solid #E6E1DA", "padding", "5px 12px", "border-radius", "9999px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", "transition", "all 0.15s", 3, "background", "color"], [2, "position", "relative", "width", "280px"], ["type", "text", "placeholder", "Search products by name, SKU...", 2, "width", "100%", "height", "36px", "padding", "0 12px 0 34px", "border", "1px solid #D1D5DB", "border-radius", "8px", "font-size", "12px", "background", "#FFFFFF", "outline", "none", 3, "input", "value"], [2, "border-bottom", "1px solid #F0ECE6"], ["type", "button", 2, "border", "1px solid #E6E1DA", "padding", "5px 12px", "border-radius", "9999px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", "transition", "all 0.15s", 3, "click"], [2, "width", "40px", "height", "40px", "border-radius", "8px", "background", "#FAF7F2", "border", "1px solid #E6E1DA", "overflow", "hidden", "display", "flex", "align-items", "center", "justify-content", "center", "flex-shrink", "0"], [2, "width", "100%", "height", "100%", "object-fit", "cover", 3, "src", "alt"], [2, "font-size", "10px", "font-weight", "800", "color", "#5F0819"], [2, "color", "#111827", "font-size", "13px", "display", "block"], [2, "color", "#8C827A", "font-size", "11px"], [2, "padding", "14px 16px", "text-transform", "capitalize", "color", "#4A4440"], [2, "padding", "14px 16px", "font-family", "monospace", "font-size", "12px", "color", "#6B7280"], [2, "padding", "14px 16px", "font-weight", "800", "color", "#111827"], [2, "font-weight", "700"], [2, "padding", "14px 16px", "color", "#4A4440"], [2, "display", "inline-block", "padding", "2px 8px", "border-radius", "9999px", "font-size", "10.5px", "font-weight", "700"], [2, "display", "flex", "align-items", "center", "justify-content", "flex-end", "gap", "6px"], ["type", "button", 2, "padding", "4px 10px", "border-radius", "6px", "border", "1px solid #D1D5DB", "background", "#FFFFFF", "color", "#111827", "font-size", "11px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "button", "title", "View product details", 2, "padding", "4px 8px", "border-radius", "6px", "border", "1px solid #D1D5DB", "background", "#FFFFFF", "color", "#5F0819", "font-size", "11px", "cursor", "pointer", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "13", "height", "13", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"], ["cx", "12", "cy", "12", "r", "3"], ["type", "button", "title", "Delete product", 2, "padding", "4px 8px", "border-radius", "6px", "border", "1px solid #fee2e2", "background", "#FFFFFF", "color", "#dc2626", "font-size", "11px", "cursor", "pointer", 3, "click"], ["d", "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"], ["d", "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"], [2, "margin-bottom", "24px"], [2, "display", "grid", "grid-template-columns", "repeat(auto-fill, minmax(300px, 1fr))", "gap", "18px"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "14px", "padding", "20px", "box-shadow", "0 1px 3px rgba(0,0,0,0.03)", "display", "flex", "flex-direction", "column", "justify-content", "space-between"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "margin-bottom", "12px"], [2, "width", "36px", "height", "36px", "border-radius", "8px", "background", "rgba(95,8,25,0.08)", "color", "#5F0819", "display", "flex", "align-items", "center", "justify-content", "center"], ["xmlns", "http://www.w3.org/2000/svg", "width", "18", "height", "18", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], [2, "font-size", "10px", "font-weight", "700", "padding", "2px 8px", "border-radius", "9999px", "background", "#dcfce7", "color", "#166534"], [2, "font-size", "16px", "font-weight", "800", "color", "#111827", "margin", "0 0 4px"], [2, "font-size", "11px", "color", "#5F0819", "background", "#FAF7F2", "padding", "2px 6px", "border-radius", "4px", "display", "inline-block", "margin-bottom", "12px"], [2, "font-size", "11.5px", "color", "#8C827A"], [2, "display", "flex", "gap", "8px", "margin-top", "18px", "padding-top", "14px", "border-top", "1px solid #F0ECE6"], ["type", "button", 2, "flex", "1", "padding", "6px 12px", "border-radius", "6px", "border", "1px solid #D1D5DB", "background", "#FFFFFF", "color", "#111827", "font-size", "11.5px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["target", "_blank", 2, "padding", "6px 12px", "border-radius", "6px", "border", "1px solid #E6E1DA", "background", "#FAF7F2", "color", "#5F0819", "font-size", "11.5px", "font-weight", "700", "text-decoration", "none", "display", "flex", "align-items", "center", "gap", "4px", 3, "routerLink"], [2, "display", "flex", "gap", "8px", "margin-bottom", "20px"], ["type", "button", 2, "border", "1px solid #E6E1DA", "padding", "6px 14px", "border-radius", "9999px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", 3, "background", "color"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "14px", "padding", "20px", "box-shadow", "0 1px 3px rgba(0,0,0,0.03)"], ["type", "button", 2, "border", "1px solid #E6E1DA", "padding", "6px 14px", "border-radius", "9999px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "margin-bottom", "10px"], [2, "font-size", "14px", "color", "#111827"], [2, "font-size", "12px", "color", "#8C827A", "margin-left", "8px"], [2, "display", "flex", "align-items", "center", "gap", "8px"], [2, "display", "flex", "gap", "2px", "color", "#f59e0b"], ["xmlns", "http://www.w3.org/2000/svg", "width", "13", "height", "13", "viewBox", "0 0 24 24", "fill", "currentColor", "stroke", "none"], [2, "font-size", "10.5px", "font-weight", "700", "padding", "2px 8px", "border-radius", "9999px"], [2, "font-size", "13px", "color", "#374151", "margin", "0 0 12px", "line-height", "1.4"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "border-top", "1px solid #F0ECE6", "padding-top", "12px", "font-size", "11.5px", "color", "#8C827A"], [2, "display", "flex", "gap", "8px"], ["type", "button", 2, "padding", "4px 10px", "border-radius", "6px", "border", "none", "background", "#5F0819", "color", "#FFFFFF", "font-size", "11px", "font-weight", "700", "cursor", "pointer"], ["type", "button", 2, "padding", "4px 10px", "border-radius", "6px", "border", "1px solid #fee2e2", "background", "#FFFFFF", "color", "#dc2626", "font-size", "11px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "button", 2, "padding", "4px 10px", "border-radius", "6px", "border", "none", "background", "#5F0819", "color", "#FFFFFF", "font-size", "11px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "font-size", "11px", "font-weight", "700", "padding", "2px 8px", "border-radius", "4px", "background", "#FAF7F2", "border", "1px solid #E6E1DA", "color", "#5F0819"], [2, "padding", "14px 16px", "color", "#8C827A", "font-size", "11.5px"], [2, "display", "inline-block", "padding", "2px 8px", "border-radius", "9999px", "font-size", "10.5px", "font-weight", "700", "background", "#dcfce7", "color", "#166534"], ["type", "button", 2, "padding", "4px 8px", "border-radius", "6px", "border", "1px solid #fee2e2", "background", "#FFFFFF", "color", "#dc2626", "font-size", "11px", "cursor", "pointer", 3, "click"], [2, "display", "grid", "grid-template-columns", "repeat(auto-fit, minmax(180px, 1fr))", "gap", "14px", "margin-bottom", "24px"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "14px", "padding", "18px"], [2, "font-size", "10.5px", "font-weight", "800", "color", "#8C827A", "text-transform", "uppercase", "letter-spacing", "0.1em", "display", "block", "margin-bottom", "4px"], [2, "font-size", "28px", "font-weight", "800", "color", "#111827"], [2, "font-size", "28px", "font-weight", "800", "color", "#b45309"], [2, "font-size", "28px", "font-weight", "800", "color", "#15803d"], [2, "font-size", "28px", "font-weight", "800", "color", "#dc2626"], [2, "display", "flex", "align-items", "center", "gap", "10px", "margin-bottom", "20px"], ["type", "button", 2, "padding", "7px 18px", "border-radius", "9999px", "border", "1px solid #E6E1DA", "font-size", "12.5px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "color", "#111827", "font-size", "12px", "display", "block"], ["type", "button", 2, "padding", "4px 10px", "border-radius", "6px", "border", "none", "background", "#15803d", "color", "#FFFFFF", "font-size", "11px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "padding", "14px 16px", "font-family", "monospace", "font-weight", "800", "color", "#5F0819"], [2, "padding", "14px 16px", "font-weight", "600", "color", "#111827"], ["type", "button", 2, "padding", "5px 12px", "border-radius", "6px", "border", "1px solid #5F0819", "background", "#FAF7F2", "color", "#5F0819", "font-size", "11.5px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "display", "flex", "align-items", "flex-start", "justify-content", "space-between", "margin-bottom", "10px"], [2, "font-size", "11px", "font-weight", "700", "color", "#5F0819", "background", "#FAF7F2", "padding", "2px 8px", "border-radius", "4px", "border", "1px solid #E6E1DA"], [2, "font-size", "16px", "font-weight", "800", "color", "#111827", "margin", "6px 0 2px"], [2, "font-size", "11px", "font-weight", "700", "padding", "3px 10px", "border-radius", "9999px"], [2, "font-size", "13px", "color", "#374151", "line-height", "1.45", "margin", "0 0 14px", "background", "#FAF8F5", "padding", "12px", "border-radius", "8px", "border", "1px solid #F0ECE6"], [2, "display", "flex", "gap", "8px", "justify-content", "flex-end"], ["type", "button", 2, "padding", "6px 14px", "border-radius", "6px", "border", "none", "background", "#5F0819", "color", "#FFFFFF", "font-size", "11.5px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "button", 2, "padding", "6px 10px", "border-radius", "6px", "border", "1px solid #fee2e2", "background", "#FFFFFF", "color", "#dc2626", "font-size", "11.5px", "cursor", "pointer", 3, "click"], [2, "display", "flex", "gap", "6px", "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "8px", "padding", "4px"], ["type", "button", 2, "border", "none", "padding", "5px 12px", "border-radius", "6px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", 3, "background", "color"], [2, "display", "grid", "grid-template-columns", "repeat(auto-fit, minmax(220px, 1fr))", "gap", "16px", "margin-bottom", "24px"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "14px", "padding", "20px"], [2, "font-size", "11px", "font-weight", "800", "color", "#8C827A", "text-transform", "uppercase", "letter-spacing", "0.1em", "display", "block", "margin-bottom", "4px"], [2, "font-size", "26px", "font-weight", "800", "color", "#111827"], [2, "display", "block", "font-size", "11px", "color", "#16a34a", "font-weight", "700", "margin-top", "4px"], [2, "display", "grid", "grid-template-columns", "repeat(auto-fit, minmax(360px, 1fr))", "gap", "24px"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "16px", "padding", "24px"], [2, "font-size", "18px", "font-weight", "800", "color", "#111827", "margin", "0 0 16px"], [2, "display", "flex", "justify-content", "space-between", "font-size", "12.5px", "font-weight", "700", "margin-bottom", "4px"], [2, "width", "100%", "height", "8px", "background", "#F0ECE6", "border-radius", "9999px", "overflow", "hidden"], [2, "width", "58%", "height", "100%", "background", "#5F0819", "border-radius", "9999px"], [2, "width", "22%", "height", "100%", "background", "#8f6a3b", "border-radius", "9999px"], [2, "width", "12%", "height", "100%", "background", "#C5A880", "border-radius", "9999px"], [2, "width", "5%", "height", "100%", "background", "#E2B29F", "border-radius", "9999px"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "padding", "12px", "background", "#FAF8F5", "border-radius", "8px"], [2, "font-size", "13px", "color", "#111827", "display", "block"], [2, "font-size", "18px", "font-weight", "800", "color", "#15803d"], [2, "font-size", "18px", "font-weight", "800", "color", "#5F0819"], ["type", "button", 2, "border", "none", "padding", "5px 12px", "border-radius", "6px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "width", "32px", "height", "32px", "border-radius", "50%", "background", "#E2B29F", "color", "#3B040F", "font-weight", "800", "font-size", "12px", "display", "flex", "align-items", "center", "justify-content", "center"], [2, "color", "#111827", "font-size", "13px"], ["type", "button", 2, "padding", "2px 8px", "border-radius", "9999px", "font-size", "10.5px", "font-weight", "700", "border", "none", "cursor", "pointer", 3, "click"], [2, "display", "flex", "gap", "10px", "margin-bottom", "24px", "flex-wrap", "wrap"], ["type", "button", 2, "padding", "8px 18px", "border-radius", "9999px", "border", "1px solid #E6E1DA", "font-size", "12.5px", "font-weight", "700", "cursor", "pointer", 3, "background", "color"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "16px", "padding", "24px", "box-shadow", "0 1px 3px rgba(0,0,0,0.03)"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "margin-bottom", "20px", "border-bottom", "1px solid #F0ECE6", "padding-bottom", "14px"], [2, "font-size", "18px", "font-weight", "800", "color", "#111827", "margin", "0 0 2px"], ["type", "button", 2, "padding", "8px 18px", "border-radius", "8px", "border", "none", "background", "#5F0819", "color", "#FFFFFF", "font-size", "12px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "display", "grid", "grid-template-columns", "repeat(auto-fill, minmax(240px, 1fr))", "gap", "14px"], [2, "display", "flex", "align-items", "center", "gap", "10px", "padding", "12px 14px", "background", "#FAF8F5", "border", "1px solid #E6E1DA", "border-radius", "10px", "cursor", "pointer"], ["type", "button", 2, "padding", "8px 18px", "border-radius", "9999px", "border", "1px solid #E6E1DA", "font-size", "12.5px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "checkbox", 2, "width", "16px", "height", "16px", "accent-color", "#5F0819", 3, "change", "checked"], [2, "font-size", "12.5px", "font-weight", "700", "color", "#111827"], [2, "background", "#FFFFFF", "border-radius", "16px", "max-width", "540px", "width", "100%", "padding", "24px", "box-shadow", "0 20px 40px rgba(0,0,0,0.2)"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center", "margin-bottom", "16px"], [2, "font-size", "18px", "font-weight", "800", "color", "#111827", "margin", "0"], ["type", "button", 2, "background", "none", "border", "none", "font-size", "18px", "cursor", "pointer", 3, "click"], [2, "font-size", "13px", "color", "#4A4440", "display", "flex", "flex-direction", "column", "gap", "10px", "margin-bottom", "20px"], [2, "color", "#5F0819", "font-size", "15px"], [2, "color", "#16a34a", "font-weight", "700"], [2, "margin-bottom", "20px"], [2, "display", "block", "font-size", "11px", "font-weight", "800", "color", "#8C827A", "text-transform", "uppercase", "margin-bottom", "6px"], [2, "display", "flex", "gap", "8px", "flex-wrap", "wrap"], ["type", "button", 2, "padding", "6px 12px", "border-radius", "6px", "border", "1px solid #E6E1DA", "font-size", "12px", "font-weight", "700", "cursor", "pointer", 3, "background", "color"], [2, "display", "flex", "justify-content", "flex-end"], ["type", "button", 2, "padding", "8px 18px", "border-radius", "8px", "background", "#5F0819", "color", "#FFFFFF", "border", "none", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "button", 2, "padding", "6px 12px", "border-radius", "6px", "border", "1px solid #E6E1DA", "font-size", "12px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "background", "#FFFFFF", "border-radius", "16px", "max-width", "540px", "width", "100%", "padding", "24px", "box-shadow", "0 20px 40px rgba(0,0,0,0.2)", "max-height", "90vh", "overflow-y", "auto"], [2, "display", "flex", "flex-direction", "column", "gap", "14px", 3, "submit"], [2, "display", "block", "font-size", "11.5px", "font-weight", "700", "color", "#374151", "margin-bottom", "4px"], ["type", "text", "name", "name", "required", "", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D1D5DB", "border-radius", "8px", "font-size", "13px", 3, "ngModelChange", "ngModel"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "12px"], ["name", "category", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D1D5DB", "border-radius", "8px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["value", "condoms"], ["value", "lubricants"], ["value", "wellness"], ["value", "feminine"], ["value", "bundles"], ["type", "number", "name", "price", "required", "", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D1D5DB", "border-radius", "8px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "sku", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D1D5DB", "border-radius", "8px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "stockCount", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D1D5DB", "border-radius", "8px", "font-size", "13px", 3, "ngModelChange", "ngModel"], [2, "display", "flex", "justify-content", "flex-end", "gap", "10px", "margin-top", "10px"], ["type", "button", 2, "padding", "8px 16px", "border-radius", "8px", "border", "1px solid #D1D5DB", "background", "#FFFFFF", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "submit", 2, "padding", "8px 20px", "border-radius", "8px", "border", "none", "background", "#5F0819", "color", "#FFFFFF", "font-weight", "700", "cursor", "pointer"], [2, "background", "#FAF8F5", "padding", "12px", "border-radius", "8px", "border", "1px solid #E6E1DA", "margin-top", "6px"], [2, "font-weight", "700", "display", "block", "margin-bottom", "4px", "font-size", "11.5px", "color", "#8C827A"], [2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "button", 2, "padding", "8px 16px", "border-radius", "8px", "border", "1px solid #fee2e2", "background", "#FFFFFF", "color", "#dc2626", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "button", 2, "padding", "8px 20px", "border-radius", "8px", "border", "none", "background", "#15803d", "color", "#FFFFFF", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "font-size", "12px", "color", "#8C827A", "margin-bottom", "12px"], ["rows", "6", 2, "width", "100%", "padding", "12px", "border", "1px solid #D1D5DB", "border-radius", "8px", "font-size", "13px", "outline", "none", "margin-bottom", "16px", 3, "ngModelChange", "ngModel"], ["type", "button", 2, "padding", "8px 20px", "border-radius", "8px", "border", "none", "background", "#5F0819", "color", "#FFFFFF", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "width", "8px", "height", "8px", "border-radius", "50%", "background", "#22c55e"]], template: function AdminShellComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div", 0)(1, "header", 1)(2, "div", 2)(3, "button", 3);
        i02.\u0275\u0275listener("click", function AdminShellComponent_Template_button_click_3_listener() {
          return ctx.mobileSidebarOpen.update((v) => !v);
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(4, "svg", 4);
        i02.\u0275\u0275element(5, "line", 5)(6, "line", 6)(7, "line", 7);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(8, "a", 8);
        i02.\u0275\u0275listener("click", function AdminShellComponent_Template_a_click_8_listener() {
          return ctx.handleNavClick("overview");
        });
        i02.\u0275\u0275element(9, "img", 9);
        i02.\u0275\u0275elementStart(10, "span", 10);
        i02.\u0275\u0275text(11, "ADMIN PORTAL");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(12, "div", 11);
        i02.\u0275\u0275element(13, "span", 12);
        i02.\u0275\u0275elementStart(14, "span");
        i02.\u0275\u0275text(15, "Store Live \xB7 Lagos Hub Active");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(16, "div", 13)(17, "form", 14);
        i02.\u0275\u0275listener("submit", function AdminShellComponent_Template_form_submit_17_listener($event) {
          return ctx.handleSearch($event);
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(18, "svg", 15);
        i02.\u0275\u0275element(19, "circle", 16)(20, "path", 17);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(21, "input", 18);
        i02.\u0275\u0275listener("input", function AdminShellComponent_Template_input_input_21_listener($event) {
          return ctx.searchQuery.set($event.target.value);
        });
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(22, "div", 19)(23, "a", 20)(24, "span");
        i02.\u0275\u0275text(25, "View Storefront");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(26, "svg", 21);
        i02.\u0275\u0275element(27, "path", 22)(28, "polyline", 23)(29, "line", 24);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(30, "div", 25)(31, "button", 26);
        i02.\u0275\u0275listener("click", function AdminShellComponent_Template_button_click_31_listener() {
          return ctx.notificationOpen.update((v) => !v);
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(32, "svg", 27);
        i02.\u0275\u0275element(33, "path", 28)(34, "path", 29);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(35, "span", 30);
        i02.\u0275\u0275text(36, "3");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275conditionalCreate(37, AdminShellComponent_Conditional_37_Template, 38, 0, "div", 31);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(38, "div", 32)(39, "div", 33)(40, "span");
        i02.\u0275\u0275text(41, "AC");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(42, "div", 34)(43, "span", 35);
        i02.\u0275\u0275text(44, "Alexander Crave");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(45, "span", 36);
        i02.\u0275\u0275text(46, "Store Director");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(47, "button", 37);
        i02.\u0275\u0275listener("click", function AdminShellComponent_Template_button_click_47_listener() {
          return ctx.logout();
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(48, "svg", 27);
        i02.\u0275\u0275element(49, "path", 38)(50, "polyline", 39)(51, "line", 40);
        i02.\u0275\u0275elementEnd()()()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(52, "div", 41)(53, "aside", 42)(54, "div", 43);
        i02.\u0275\u0275repeaterCreate(55, AdminShellComponent_For_56_Template, 4, 1, null, null, _forTrack0);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(57, "div", 44)(58, "div", 45)(59, "span", 46);
        i02.\u0275\u0275text(60, "XYRAA Engine v2.4");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(61, "span", 47);
        i02.\u0275\u0275element(62, "span", 48);
        i02.\u0275\u0275text(63, " Discreet Logistics Online ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(64, "button", 49);
        i02.\u0275\u0275listener("click", function AdminShellComponent_Template_button_click_64_listener() {
          return ctx.logout();
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(65, "svg", 50);
        i02.\u0275\u0275element(66, "path", 38)(67, "polyline", 39)(68, "line", 40);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(69, " Log Out ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275conditionalCreate(70, AdminShellComponent_Conditional_70_Template, 1, 0, "div", 51);
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(71, "main", 52);
        i02.\u0275\u0275conditionalCreate(72, AdminShellComponent_Conditional_72_Template, 162, 0, "div", 53);
        i02.\u0275\u0275conditionalCreate(73, AdminShellComponent_Conditional_73_Template, 46, 2, "div", 53);
        i02.\u0275\u0275conditionalCreate(74, AdminShellComponent_Conditional_74_Template, 47, 7, "section", 54);
        i02.\u0275\u0275conditionalCreate(75, AdminShellComponent_Conditional_75_Template, 50, 2, "div", 53);
        i02.\u0275\u0275conditionalCreate(76, AdminShellComponent_Conditional_76_Template, 11, 0, "div", 53);
        i02.\u0275\u0275conditionalCreate(77, AdminShellComponent_Conditional_77_Template, 14, 1, "div", 53);
        i02.\u0275\u0275conditionalCreate(78, AdminShellComponent_Conditional_78_Template, 33, 0, "div", 53);
        i02.\u0275\u0275conditionalCreate(79, AdminShellComponent_Conditional_79_Template, 51, 10, "div", 53);
        i02.\u0275\u0275conditionalCreate(80, AdminShellComponent_Conditional_80_Template, 27, 0, "div", 53);
        i02.\u0275\u0275conditionalCreate(81, AdminShellComponent_Conditional_81_Template, 9, 0, "div", 53);
        i02.\u0275\u0275conditionalCreate(82, AdminShellComponent_Conditional_82_Template, 104, 1, "div", 53);
        i02.\u0275\u0275conditionalCreate(83, AdminShellComponent_Conditional_83_Template, 31, 0, "div", 53);
        i02.\u0275\u0275conditionalCreate(84, AdminShellComponent_Conditional_84_Template, 21, 3, "div", 53);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275conditionalCreate(85, AdminShellComponent_Conditional_85_Template, 38, 7, "div", 55);
        i02.\u0275\u0275conditionalCreate(86, AdminShellComponent_Conditional_86_Template, 45, 6, "div", 55);
        i02.\u0275\u0275conditionalCreate(87, AdminShellComponent_Conditional_87_Template, 44, 10, "div", 55);
        i02.\u0275\u0275conditionalCreate(88, AdminShellComponent_Conditional_88_Template, 20, 4, "div", 55);
        i02.\u0275\u0275conditionalCreate(89, AdminShellComponent_Conditional_89_Template, 4, 1, "div", 56);
        i02.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(21);
        i02.\u0275\u0275property("value", ctx.searchQuery());
        i02.\u0275\u0275advance(16);
        i02.\u0275\u0275conditional(ctx.notificationOpen() ? 37 : -1);
        i02.\u0275\u0275advance(16);
        i02.\u0275\u0275classProp("is-open", ctx.mobileSidebarOpen());
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275repeater(ctx.navGroups);
        i02.\u0275\u0275advance(15);
        i02.\u0275\u0275conditional(ctx.mobileSidebarOpen() ? 70 : -1);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275conditional(ctx.activeSection() === "overview" ? 72 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeSection() === "orders" ? 73 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(i02.\u0275\u0275pureFunction0(23, _c0).includes(ctx.activeSection()) ? 74 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeSection() === "products" ? 75 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeSection() === "pages" ? 76 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeSection() === "reviews" ? 77 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeSection() === "blog" ? 78 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeSection() === "distributor-applications" ? 79 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeSection() === "quote-requests" ? 80 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeSection() === "contact-inquiries" ? 81 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeSection() === "business-analytics" ? 82 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeSection() === "users" ? 83 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeSection() === "roles-permissions" ? 84 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.isOrderDispatchModalOpen() && ctx.selectedOrder() ? 85 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.isProductEditModalOpen() ? 86 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.selectedApplication() ? 87 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.isReplyModalOpen() && ctx.selectedInquiry() ? 88 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.adminToast() ? 89 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, i1.\u0275NgNoValidate, i1.NgSelectOption, i1.\u0275NgSelectMultipleOption, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.NgModel, i1.NgForm, RouterLink], styles: ["\n.admin-layout-root[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background: #F7F5F0;\n  display: flex;\n  flex-direction: column;\n  color: #2C2623;\n  font-family: var(--%NS%font-sans);\n}\n.admin-topbar[_ngcontent-%COMP%] {\n  height: 70px;\n  background: #3B040F;\n  color: #FAF7F2;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 24px;\n  position: sticky;\n  top: 0;\n  z-index: 40;\n  border-bottom: 1px solid rgba(250, 247, 242, 0.12);\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);\n}\n.admin-topbar-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.admin-mobile-toggle[_ngcontent-%COMP%] {\n  display: none;\n  background: transparent;\n  border: 0;\n  color: #FAF7F2;\n  cursor: pointer;\n}\n.admin-topbar-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  text-decoration: none;\n}\n.admin-brand-logo[_ngcontent-%COMP%] {\n  height: 42px;\n  max-width: 110px;\n  object-fit: contain;\n  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2));\n}\n.admin-portal-tag[_ngcontent-%COMP%] {\n  background: rgba(226, 178, 159, 0.2);\n  color: #E2B29F;\n  border: 1px solid rgba(226, 178, 159, 0.35);\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.14em;\n  padding: 3px 8px;\n  border-radius: 4px;\n}\n.admin-store-status[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 11px;\n  color: rgba(250, 247, 242, 0.75);\n  border-left: 1px solid rgba(250, 247, 242, 0.15);\n  padding-left: 16px;\n}\n.admin-status-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #22c55e;\n  box-shadow: 0 0 8px #22c55e;\n}\n.admin-topbar-center[_ngcontent-%COMP%] {\n  flex: 1;\n  max-width: 420px;\n  margin: 0 24px;\n}\n.admin-search-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n}\n.admin-search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 14px;\n  top: 12px;\n  width: 16px;\n  height: 16px;\n  color: rgba(250, 247, 242, 0.5);\n}\n.admin-search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 40px;\n  background: rgba(250, 247, 242, 0.08);\n  border: 1px solid rgba(250, 247, 242, 0.16);\n  border-radius: 6px;\n  padding-left: 40px;\n  padding-right: 14px;\n  font-size: 12px;\n  color: #FAF7F2;\n  outline: none;\n  transition: all 0.2s;\n}\n.admin-search-input[_ngcontent-%COMP%]::placeholder {\n  color: rgba(250, 247, 242, 0.45);\n}\n.admin-search-input[_ngcontent-%COMP%]:focus {\n  background: rgba(250, 247, 242, 0.15);\n  border-color: #E2B29F;\n}\n.admin-topbar-right[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.admin-storefront-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 700;\n  color: #FAF7F2;\n  background: rgba(250, 247, 242, 0.1);\n  border: 1px solid rgba(250, 247, 242, 0.18);\n  padding: 7px 12px;\n  border-radius: 4px;\n  text-decoration: none;\n  transition: background 0.15s;\n}\n.admin-storefront-link[_ngcontent-%COMP%]:hover {\n  background: rgba(250, 247, 242, 0.2);\n}\n.admin-notification-wrap[_ngcontent-%COMP%] {\n  position: relative;\n}\n.admin-icon-btn[_ngcontent-%COMP%] {\n  position: relative;\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: rgba(250, 247, 242, 0.08);\n  border: 1px solid rgba(250, 247, 242, 0.14);\n  color: #FAF7F2;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.admin-badge-indicator[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -3px;\n  right: -3px;\n  background: #e11d48;\n  color: #fff;\n  font-size: 9px;\n  font-weight: 800;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.admin-dropdown-menu[_ngcontent-%COMP%] {\n  position: absolute;\n  top: calc(100% + 8px);\n  right: 0;\n  width: 280px;\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 8px;\n  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.2);\n  color: #2C2623;\n  z-index: 50;\n  overflow: hidden;\n}\n.admin-dropdown-header[_ngcontent-%COMP%] {\n  padding: 12px 14px;\n  background: #FAF7F2;\n  border-bottom: 1px solid #E6E1DA;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 12px;\n}\n.admin-dropdown-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.admin-dropdown-item[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  padding: 12px 14px;\n  border-bottom: 1px solid #F0ECE4;\n}\n.admin-user-pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: rgba(0, 0, 0, 0.25);\n  border: 1px solid rgba(250, 247, 242, 0.15);\n  padding: 4px 6px 4px 10px;\n  border-radius: 9999px;\n}\n.admin-avatar[_ngcontent-%COMP%] {\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background: #E2B29F;\n  color: #3B040F;\n  font-size: 11px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.admin-user-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  line-height: 1.15;\n}\n.admin-user-name[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: #FAF7F2;\n}\n.admin-user-role[_ngcontent-%COMP%] {\n  font-size: 10px;\n  color: #E2B29F;\n}\n.admin-logout-btn[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 0;\n  color: rgba(250, 247, 242, 0.7);\n  cursor: pointer;\n  padding: 4px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: color 0.15s;\n}\n.admin-logout-btn[_ngcontent-%COMP%]:hover {\n  color: #f87171;\n}\n.admin-main-container[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 260px minmax(0, 1fr);\n  min-height: calc(100vh - 70px);\n}\n.admin-sidebar[_ngcontent-%COMP%] {\n  background: #FAF7F2;\n  border-right: 1px solid #E6E1DA;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  padding: 0;\n  position: sticky;\n  top: 70px;\n  height: calc(100vh - 70px);\n  overflow: hidden;\n  z-index: 30;\n}\n.admin-sidebar-nav[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 20px 14px 16px;\n  scrollbar-width: thin;\n  scrollbar-color: #E6E1DA transparent;\n}\n.admin-sidebar-nav[_ngcontent-%COMP%]::-webkit-scrollbar {\n  width: 5px;\n}\n.admin-sidebar-nav[_ngcontent-%COMP%]::-webkit-scrollbar-track {\n  background: transparent;\n}\n.admin-sidebar-nav[_ngcontent-%COMP%]::-webkit-scrollbar-thumb {\n  background: #E6E1DA;\n  border-radius: 4px;\n}\n.admin-sidebar-nav[_ngcontent-%COMP%]::-webkit-scrollbar-thumb:hover {\n  background: #8C827A;\n}\n.admin-nav-group-title[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: #8C827A;\n  margin: 16px 12px 8px;\n}\n.admin-nav-group-title[_ngcontent-%COMP%]:first-child {\n  margin-top: 0;\n}\n.admin-nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 9px 12px;\n  border-radius: 6px;\n  border: 0;\n  background: transparent;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #4A4440;\n  cursor: pointer;\n  text-align: left;\n  transition: all 0.15s ease;\n  margin-bottom: 2px;\n  text-decoration: none;\n}\n.admin-nav-item[_ngcontent-%COMP%]:hover {\n  background: #EFE8DE;\n  color: #5F0819;\n  text-decoration: none;\n}\n.admin-nav-item.is-active[_ngcontent-%COMP%] {\n  background: #5F0819;\n  color: #FAF7F2;\n  box-shadow: 0 2px 8px rgba(95, 8, 25, 0.2);\n  font-weight: 700;\n}\n.admin-nav-item.is-active[_ngcontent-%COMP%]   .admin-nav-icon[_ngcontent-%COMP%] {\n  color: #E2B29F;\n}\n.admin-nav-badge[_ngcontent-%COMP%] {\n  margin-left: auto;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 6px;\n  border-radius: 9999px;\n  background: #FAF7F2;\n  color: #5F0819;\n}\n.admin-nav-item.is-active[_ngcontent-%COMP%]   .admin-nav-badge[_ngcontent-%COMP%] {\n  background: rgba(250, 247, 242, 0.2);\n  color: #FAF7F2;\n}\n.admin-sidebar-footer[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  padding: 14px 14px 16px;\n  border-top: 1px solid #E6E1DA;\n  margin-top: 0;\n  background: #FAF7F2;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  position: relative;\n  z-index: 10;\n  box-shadow: 0 -4px 12px rgba(42, 36, 33, 0.03);\n}\n.admin-system-info[_ngcontent-%COMP%] {\n  font-size: 11px;\n  display: flex;\n  flex-direction: column;\n}\n.admin-system-label[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #5F0819;\n}\n.admin-system-status[_ngcontent-%COMP%] {\n  color: #16a34a;\n  font-size: 10px;\n  font-weight: 600;\n}\n.admin-sidebar-logout-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  font-size: 11.5px;\n  font-weight: 600;\n  color: #4A4440;\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 6px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: all 0.15s ease;\n}\n.admin-sidebar-logout-btn[_ngcontent-%COMP%]:hover {\n  background: #FAF2F2;\n  border-color: #E2B29F;\n  color: #5F0819;\n}\n.admin-switch-customer-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  font-size: 11px;\n}\n.admin-content-area[_ngcontent-%COMP%] {\n  padding: 32px 36px;\n  overflow-y: auto;\n}\n.admin-view-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 20px;\n  margin-bottom: 28px;\n}\n.admin-view-eyebrow[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: #5F0819;\n  display: block;\n  margin-bottom: 6px;\n}\n.admin-view-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 32px;\n  font-weight: 600;\n  color: #2C2623;\n  margin: 0 0 6px;\n  line-height: 1.2;\n}\n.admin-view-sub[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #8C827A;\n  margin: 0;\n}\n.admin-view-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-shrink: 0;\n}\n.admin-action-btn[_ngcontent-%COMP%] {\n  height: 40px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.admin-action-primary-btn[_ngcontent-%COMP%] {\n  height: 40px;\n  background: #5F0819;\n  color: #FAF7F2;\n  font-size: 12px;\n  font-weight: 700;\n  border-radius: 4px;\n}\n.admin-action-primary-btn[_ngcontent-%COMP%]:hover {\n  background: #4a0614;\n}\n.nigson-kpi-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 32px;\n}\n@media (max-width: 1200px) {\n  .nigson-kpi-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 640px) {\n  .nigson-kpi-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 14px;\n  }\n}\n.nigson-kpi-card[_ngcontent-%COMP%] {\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 18px;\n  padding: 22px 24px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.03);\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  min-height: 120px;\n  cursor: pointer;\n  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);\n  text-decoration: none;\n  position: relative;\n  font-family: var(--%NS%font-sans);\n}\n.nigson-kpi-card[_ngcontent-%COMP%]:hover {\n  border-color: #C5A880;\n  box-shadow: 0 10px 25px -5px rgba(95, 8, 25, 0.08), 0 8px 10px -6px rgba(95, 8, 25, 0.04);\n  transform: translateY(-2px);\n}\n.nigson-kpi-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  height: 100%;\n}\n.nigson-kpi-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.12em;\n  color: #8C827A;\n  line-height: 1.25;\n  margin-bottom: 6px;\n  font-family: var(--%NS%font-sans);\n}\n.nigson-kpi-value[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 700;\n  color: #2C2623;\n  letter-spacing: -0.02em;\n  line-height: 1.1;\n  font-family: var(--%NS%font-display);\n}\n.nigson-kpi-sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: #8C827A;\n  margin-top: 5px;\n  line-height: 1.2;\n  font-family: var(--%NS%font-sans);\n}\n.nigson-kpi-icon-wrap[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 50%;\n  background: rgba(95, 8, 25, 0.08);\n  color: #5F0819;\n  border: 1px solid rgba(197, 168, 128, 0.3);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  margin-left: 12px;\n  transition: transform 0.2s ease, background-color 0.2s ease;\n}\n.nigson-kpi-card[_ngcontent-%COMP%]:hover   .nigson-kpi-icon-wrap[_ngcontent-%COMP%] {\n  transform: scale(1.06);\n  background: rgba(95, 8, 25, 0.14);\n}\n.admin-kpi-grid[_ngcontent-%COMP%], \n.admin-summary-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 18px;\n  margin-bottom: 28px;\n}\n.admin-kpi-card[_ngcontent-%COMP%], \n.admin-summary-card[_ngcontent-%COMP%] {\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 10px;\n  padding: 20px 22px;\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 12px;\n  cursor: pointer;\n  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n  position: relative;\n  text-align: left;\n  text-decoration: none;\n}\n.admin-kpi-card[_ngcontent-%COMP%]:hover, \n.admin-summary-card[_ngcontent-%COMP%]:hover {\n  border-color: #C5A880;\n  box-shadow: 0 8px 24px rgba(95, 8, 25, 0.07);\n  transform: translateY(-2px);\n  text-decoration: none;\n}\n.admin-kpi-top[_ngcontent-%COMP%], \n.admin-summary-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.admin-summary-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.admin-kpi-title[_ngcontent-%COMP%], \n.admin-summary-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #8C827A;\n  margin-bottom: 4px;\n  display: block;\n}\n.admin-kpi-pill[_ngcontent-%COMP%], \n.admin-summary-pill[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 800;\n  padding: 3px 8px;\n  border-radius: 9999px;\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n}\n.admin-kpi-pill.is-positive[_ngcontent-%COMP%], \n.admin-summary-pill.is-positive[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #047857;\n  border: 1px solid #d1fae5;\n}\n.admin-kpi-pill.is-neutral[_ngcontent-%COMP%], \n.admin-summary-pill.is-neutral[_ngcontent-%COMP%] {\n  background: #FAF7F2;\n  color: #5F0819;\n  border: 1px solid #E6E1DA;\n}\n.admin-kpi-pill.is-warning[_ngcontent-%COMP%], \n.admin-summary-pill.is-warning[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  color: #b45309;\n  border: 1px solid #fef3c7;\n}\n.admin-kpi-pill.is-accent[_ngcontent-%COMP%], \n.admin-summary-pill.is-accent[_ngcontent-%COMP%] {\n  background: #fdf8f4;\n  color: #8f6a3b;\n  border: 1px solid #E2B29F;\n}\n.admin-kpi-number[_ngcontent-%COMP%], \n.admin-summary-metric[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 26px;\n  font-weight: 700;\n  color: #2C2623;\n  margin: 0 0 6px;\n  line-height: 1.15;\n  letter-spacing: -0.01em;\n}\n.admin-kpi-sub[_ngcontent-%COMP%], \n.admin-summary-sub[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: #8C827A;\n  line-height: 1.45;\n  border-top: 1px solid #F5F2EB;\n  padding-top: 10px;\n  margin-top: auto;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.admin-two-col-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.55fr 1fr;\n  gap: 24px;\n  align-items: start;\n  margin-bottom: 32px;\n}\n.admin-card[_ngcontent-%COMP%] {\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 10px;\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);\n  overflow: hidden;\n}\n.admin-card-header[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  border-bottom: 1px solid #E6E1DA;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.admin-card-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 18px;\n  font-weight: 600;\n  color: #2C2623;\n  margin: 0;\n  line-height: 1.25;\n}\n.admin-card-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #8C827A;\n  display: block;\n  margin-top: 2px;\n}\n.admin-link-btn[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 700;\n  color: #5F0819;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  text-decoration: none;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.admin-link-btn[_ngcontent-%COMP%]:hover {\n  color: #3B040F;\n  text-decoration: underline;\n}\n.admin-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n.admin-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 13px;\n}\n.admin-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #FAF7F2;\n  padding: 12px 20px;\n  font-size: 10.5px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #5F0819;\n  border-bottom: 1px solid #E6E1DA;\n  white-space: nowrap;\n}\n.admin-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 13px 20px;\n  border-bottom: 1px solid #F0ECE4;\n  color: #4A4440;\n  vertical-align: middle;\n}\n.admin-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: #FAF7F2;\n}\n.admin-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:last-child   td[_ngcontent-%COMP%] {\n  border-bottom: 0;\n}\n.admin-status-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 9px;\n  border-radius: 9999px;\n  white-space: nowrap;\n}\n.admin-status-badge.is-success[_ngcontent-%COMP%], \n.admin-status-badge.is-packing[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #065f46;\n  border: 1px solid #a7f3d0;\n}\n.admin-status-badge.is-transit[_ngcontent-%COMP%] {\n  background: #f0f9ff;\n  color: #0369a1;\n  border: 1px solid #bae6fd;\n}\n.admin-status-badge.is-delivered[_ngcontent-%COMP%] {\n  background: #f5f5f4;\n  color: #57534e;\n  border: 1px solid #e7e5e4;\n}\n.admin-status-badge.is-warning[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  color: #92400e;\n  border: 1px solid #fde68a;\n}\n.admin-status-badge.is-neutral[_ngcontent-%COMP%] {\n  background: #f4ebe1;\n  color: #5F0819;\n  border: 1px solid #e6dacf;\n}\n.admin-discreet-tag[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 600;\n  color: #5F0819;\n  background: rgba(95, 8, 25, 0.06);\n  padding: 3px 8px;\n  border-radius: 4px;\n}\n.admin-table-footer-strip[_ngcontent-%COMP%] {\n  padding: 12px 24px;\n  background: #FAF7F2;\n  border-top: 1px solid #E6E1DA;\n  font-size: 11px;\n  color: #6B5E59;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.account-site-shell[_ngcontent-%COMP%] {\n  overflow-x: visible !important;\n  overflow: visible !important;\n}\n@media (min-width: 1024px) {\n  .account-sticky-sidebar[_ngcontent-%COMP%] {\n    position: -webkit-sticky;\n    position: sticky;\n    top: 104px;\n    align-self: start;\n    z-index: 20;\n    max-height: calc(100vh - 120px);\n    overflow-y: auto;\n    scrollbar-width: thin;\n    scrollbar-color: #E6E1DA transparent;\n  }\n}\n.admin-activity-wrap[_ngcontent-%COMP%] {\n  padding: 12px 18px;\n  display: flex;\n  flex-direction: column;\n}\n.admin-activity-item[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 12px 10px;\n  border-radius: 8px;\n  transition: background 0.15s ease;\n}\n.admin-activity-item[_ngcontent-%COMP%]:hover {\n  background: #FAF7F2;\n}\n.admin-activity-node[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  flex-shrink: 0;\n}\n.admin-activity-icon[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  z-index: 2;\n  border: 1px solid rgba(0, 0, 0, 0.06);\n}\n.admin-activity-line[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 34px;\n  bottom: -14px;\n  width: 1.5px;\n  background: #E6E1DA;\n  z-index: 1;\n}\n.admin-activity-item[_ngcontent-%COMP%]:last-child   .admin-activity-line[_ngcontent-%COMP%] {\n  display: none;\n}\n.admin-activity-body[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.admin-activity-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 2px;\n}\n.admin-activity-title[_ngcontent-%COMP%] {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: #2C2623;\n  margin: 0;\n  line-height: 1.3;\n}\n.admin-activity-time[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #8C827A;\n  white-space: nowrap;\n}\n.admin-activity-detail[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: #6B5E59;\n  line-height: 1.45;\n  margin: 0 0 6px;\n}\n.admin-activity-action-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 700;\n  color: #5F0819;\n  background: rgba(95, 8, 25, 0.06);\n  padding: 3px 9px;\n  border-radius: 4px;\n  border: 1px solid rgba(95, 8, 25, 0.14);\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.admin-activity-action-btn[_ngcontent-%COMP%]:hover {\n  background: #5F0819;\n  color: #FAF7F2;\n  border-color: #5F0819;\n}\n.admin-activity-footer[_ngcontent-%COMP%] {\n  padding: 12px 20px;\n  background: #FAF7F2;\n  border-top: 1px solid #E6E1DA;\n  font-size: 11px;\n  color: #8C827A;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.admin-pages-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}\n@media (max-width: 1100px) {\n  .admin-pages-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 680px) {\n  .admin-pages-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.admin-page-card[_ngcontent-%COMP%] {\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 10px;\n  padding: 22px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 16px;\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);\n  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n  position: relative;\n}\n.admin-page-card[_ngcontent-%COMP%]:hover {\n  border-color: #C5A880;\n  box-shadow: 0 8px 24px rgba(95, 8, 25, 0.06);\n  transform: translateY(-2px);\n}\n.admin-page-card-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 12px;\n}\n.admin-page-card-title-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  flex: 1;\n}\n.admin-page-card-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 8px;\n  background: rgba(95, 8, 25, 0.08);\n  color: #5F0819;\n  border: 1px solid rgba(95, 8, 25, 0.12);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.admin-page-card-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 17px;\n  font-weight: 700;\n  color: #2C2623;\n  margin: 0;\n  line-height: 1.3;\n}\n.admin-page-card-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n  padding: 12px 14px;\n  background: #FAF7F2;\n  border: 1px solid #F0ECE4;\n  border-radius: 8px;\n}\n.admin-page-slug-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n}\n.admin-page-stat-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 12px;\n  color: #6B5E59;\n}\n.admin-page-card-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-top: auto;\n  padding-top: 4px;\n}\n.admin-page-edit-btn[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 38px;\n  background: #5F0819 !important;\n  color: #FAF7F2 !important;\n  font-size: 12px;\n  font-weight: 700;\n  border-radius: 6px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  text-decoration: none;\n  transition: all 0.15s ease;\n}\n.admin-page-edit-btn[_ngcontent-%COMP%]:hover {\n  background: #4a0614 !important;\n  color: #FFFFFF !important;\n  text-decoration: none;\n}\n.admin-page-preview-btn[_ngcontent-%COMP%] {\n  height: 38px;\n  padding: 0 14px;\n  background: #FFFFFF !important;\n  color: #4A4440 !important;\n  border: 1px solid #E6E1DA !important;\n  font-size: 12px;\n  font-weight: 600;\n  border-radius: 6px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  text-decoration: none;\n  transition: all 0.15s ease;\n}\n.admin-page-preview-btn[_ngcontent-%COMP%]:hover {\n  background: #FAF7F2 !important;\n  color: #5F0819 !important;\n  border-color: #C5A880 !important;\n  text-decoration: none;\n}\n.admin-cms-search-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  max-width: 280px;\n}\n.admin-cms-search-input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 38px;\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 6px;\n  padding-left: 36px;\n  padding-right: 32px;\n  font-size: 12.5px;\n  color: #2C2623;\n  outline: none;\n  transition: all 0.15s ease;\n}\n.admin-cms-search-input[_ngcontent-%COMP%]:focus {\n  border-color: #5F0819;\n  box-shadow: 0 0 0 2px rgba(95, 8, 25, 0.1);\n}\n.admin-cms-search-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 12px;\n  top: 11px;\n  width: 15px;\n  height: 15px;\n  color: #8C827A;\n  pointer-events: none;\n}\n.admin-cms-search-clear[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  top: 11px;\n  background: transparent;\n  border: 0;\n  color: #8C827A;\n  cursor: pointer;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.admin-cms-search-clear[_ngcontent-%COMP%]:hover {\n  color: #2C2623;\n}\n.admin-prod-cell[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.admin-prod-thumb-wrap[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 4px;\n  background: #FAF7F2;\n  border: 1px solid #E6E1DA;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.admin-prod-name[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  color: #2C2623;\n}\n.admin-priority-list[_ngcontent-%COMP%] {\n  padding: 16px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.admin-priority-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 12px;\n  border-radius: 6px;\n  background: #FAF7F2;\n  border: 1px solid #E6E1DA;\n}\n.admin-priority-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.admin-priority-body[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 12px;\n  line-height: 1.4;\n}\n.admin-priority-body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  color: #2C2623;\n  margin-bottom: 2px;\n}\n.admin-priority-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #8C827A;\n  margin: 0;\n}\n.admin-category-cards-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}\n.admin-category-card[_ngcontent-%COMP%] {\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 8px;\n  padding: 22px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 14px;\n}\n.admin-cat-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.admin-cat-count[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 800;\n  color: #5F0819;\n  background: #FAF7F2;\n  padding: 3px 8px;\n  border-radius: 9999px;\n}\n.admin-cat-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 18px;\n  font-weight: 600;\n  color: #2C2623;\n  margin: 0;\n}\n.admin-cat-desc[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #8C827A;\n  margin: 0;\n  line-height: 1.5;\n}\n.admin-cat-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 12px;\n  border-top: 1px solid #F0ECE4;\n}\n.admin-reviews-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.admin-review-item[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  border-bottom: 1px solid #F0ECE4;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.admin-review-top[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.admin-review-body[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #4A4440;\n  font-style: italic;\n  margin: 0;\n  line-height: 1.6;\n}\n.admin-review-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 6px;\n}\n.admin-gate-screen[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background: #3B040F;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  color: #FAF7F2;\n}\n.admin-gate-card[_ngcontent-%COMP%] {\n  background: #FFFFFF;\n  color: #2C2623;\n  max-width: 480px;\n  width: 100%;\n  border-radius: 12px;\n  padding: 40px;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);\n  text-align: center;\n}\n.admin-gate-logo-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n.admin-gate-logo[_ngcontent-%COMP%] {\n  height: 52px;\n  width: auto;\n  object-fit: contain;\n}\n.admin-gate-badge[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: #e11d48;\n  background: #ffe4e6;\n  padding: 3px 8px;\n  border-radius: 4px;\n}\n.admin-gate-title[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 26px;\n  font-weight: 600;\n  color: #2C2623;\n  margin: 0 0 10px;\n}\n.admin-gate-desc[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #8C827A;\n  line-height: 1.6;\n  margin: 0 0 24px;\n}\n.admin-gate-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.admin-gate-btn-primary[_ngcontent-%COMP%] {\n  height: 46px;\n  background: #5F0819 !important;\n  color: #FAF7F2 !important;\n  font-weight: 700;\n}\n.admin-gate-btn-secondary[_ngcontent-%COMP%] {\n  height: 44px;\n}\n.admin-gate-btn-back[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #8C827A;\n}\n@media (max-width: 1200px) {\n  .admin-kpi-grid[_ngcontent-%COMP%], \n   .admin-summary-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .admin-category-cards-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 992px) {\n  .admin-main-container[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .admin-sidebar[_ngcontent-%COMP%] {\n    position: fixed;\n    top: 70px;\n    bottom: 0;\n    left: 0;\n    width: 280px;\n    z-index: 50;\n    transform: translateX(-100%);\n    transition: transform 0.25s ease;\n  }\n  .admin-sidebar.is-open[_ngcontent-%COMP%] {\n    transform: translateX(0);\n  }\n  .admin-sidebar-backdrop[_ngcontent-%COMP%] {\n    position: fixed;\n    inset: 70px 0 0 0;\n    background: rgba(0, 0, 0, 0.5);\n    z-index: 45;\n  }\n  .admin-mobile-toggle[_ngcontent-%COMP%] {\n    display: inline-flex;\n  }\n  .admin-topbar-center[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .admin-store-status[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .admin-two-col-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 600px) {\n  .admin-content-area[_ngcontent-%COMP%] {\n    padding: 24px 16px;\n  }\n  .admin-kpi-grid[_ngcontent-%COMP%], \n   .admin-summary-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .admin-category-cards-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .admin-view-header[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .admin-view-actions[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n}\n.admin-page-placeholder[_ngcontent-%COMP%] {\n  padding: 8px 0 48px;\n}\n.admin-section-heading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 24px;\n  margin-bottom: 28px;\n}\n.admin-eyebrow[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: .16em;\n  color: #5F0819;\n}\n.admin-section-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font: 600 32px/1.1 var(--%NS%font-display);\n  color: #111827;\n  margin: 8px 0;\n}\n.admin-section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #6b7280;\n}\n.admin-primary-button[_ngcontent-%COMP%] {\n  border: 0;\n  background: #5F0819;\n  color: #FAF7F2;\n  border-radius: 6px;\n  padding: 12px 18px;\n  font: 700 11px var(--%NS%font-sans);\n  text-transform: uppercase;\n  letter-spacing: .08em;\n  cursor: pointer;\n}\n.admin-placeholder-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n  margin-bottom: 20px;\n}\n.admin-placeholder-grid[_ngcontent-%COMP%]   article[_ngcontent-%COMP%], \n.admin-placeholder-table[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #E5E7EB;\n  border-radius: 10px;\n  padding: 22px;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, .03);\n}\n.admin-placeholder-icon[_ngcontent-%COMP%] {\n  display: flex;\n  width: 30px;\n  height: 30px;\n  align-items: center;\n  justify-content: center;\n  background: rgba(95, 8, 25, .08);\n  color: #5F0819;\n  border-radius: 8px;\n  font-weight: 800;\n}\n.admin-placeholder-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  color: #6b7280;\n  margin-top: 18px;\n}\n.admin-placeholder-grid[_ngcontent-%COMP%]   b[_ngcontent-%COMP%] {\n  display: block;\n  color: #111827;\n  font: 600 25px var(--%NS%font-display);\n  margin-top: 6px;\n}\n.admin-placeholder-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  color: #9ca3af;\n  font-size: 11px;\n  margin-top: 8px;\n}\n.admin-placeholder-table[_ngcontent-%COMP%] {\n  min-height: 160px;\n}\n.admin-placeholder-table-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  border-bottom: 1px solid #F3F4F6;\n  padding-bottom: 14px;\n  color: #111827;\n}\n.admin-placeholder-table-head[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #9ca3af;\n}\n.admin-placeholder-table[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #6b7280;\n  text-align: center;\n  padding: 42px 10px;\n}\n@media (max-width: 700px) {\n  .admin-section-heading[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n  .admin-placeholder-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-shell.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(AdminShellComponent, [{
    type: Component,
    args: [{ selector: "app-admin-shell", standalone: true, imports: [CommonModule, FormsModule, RouterLink], template: `<div class="admin-layout-root">
  <!-- ====================================================
       1. TOP NAVIGATION BAR (Deep Burgundy #3B040F)
       ==================================================== -->
  <header class="admin-topbar">
    <div class="admin-topbar-left">
      <button type="button" class="admin-mobile-toggle" (click)="mobileSidebarOpen.update(v => !v)"
        aria-label="Toggle navigation">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="4" x2="20" y1="12" y2="12" />
          <line x1="4" x2="20" y1="6" y2="6" />
          <line x1="4" x2="20" y1="18" y2="18" />
        </svg>
      </button>

      <a routerLink="/admin/overview" (click)="handleNavClick('overview')" class="admin-topbar-brand">
        <img src="assets/xyraa-logo-light.png" alt="XYRAA" class="admin-brand-logo" />
        <span class="admin-portal-tag">ADMIN PORTAL</span>
      </a>

      <div class="admin-store-status">
        <span class="admin-status-dot"></span>
        <span>Store Live \xB7 Lagos Hub Active</span>
      </div>
    </div>

    <div class="admin-topbar-center">
      <form (submit)="handleSearch($event)" class="admin-search-wrap">
        <svg xmlns="http://www.w3.org/2000/svg" class="admin-search-icon" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input type="text" placeholder="Search orders, SKU, customer, or quote..." [value]="searchQuery()"
          (input)="searchQuery.set($any($event.target).value)" class="admin-search-input" />
      </form>
    </div>

    <div class="admin-topbar-right">
      <a routerLink="/" target="_blank" class="admin-storefront-link" title="Open Storefront in browser">
        <span>View Storefront</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" x2="21" y1="14" y2="3" />
        </svg>
      </a>

      <!-- Notifications Bell -->
      <div class="admin-notification-wrap">
        <button type="button" class="admin-icon-btn" (click)="notificationOpen.update(v => !v)"
          aria-label="Notifications">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
          <span class="admin-badge-indicator">3</span>
        </button>

        @if (notificationOpen()) {
        <div class="admin-dropdown-menu">
          <div class="admin-dropdown-header">
            <strong>Notifications</strong>
            <span class="text-xs text-[#8C827A]">3 Unread</span>
          </div>
          <div class="admin-dropdown-list">
            <div class="admin-dropdown-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="#5F0819" stroke-width="2" style="flex-shrink:0;margin-top:2px;">
                <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
                <path d="M2 7h20" />
              </svg>
              <div>
                <p style="font-size:12px;font-weight:700;margin:0 0 2px;color:#111827;">New Wholesale Inquiry</p>
                <small style="font-size:11px;color:#8C827A;line-height:1.2;display:block;">MedPlus Pharmacy chain
                  requested 1,000 units.</small>
              </div>
            </div>
            <div class="admin-dropdown-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="#5F0819" stroke-width="2" style="flex-shrink:0;margin-top:2px;">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <div>
                <p style="font-size:12px;font-weight:700;margin:0 0 2px;color:#111827;">Order #XY-2026-965918</p>
                <small style="font-size:11px;color:#8C827A;line-height:1.2;display:block;">\u20A69,000 paid via Paystack
                  (Discreet delivery requested).</small>
              </div>
            </div>
            <div class="admin-dropdown-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="#d97706" stroke-width="2" style="flex-shrink:0;margin-top:2px;">
                <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <div>
                <p style="font-size:12px;font-weight:700;margin:0 0 2px;color:#111827;">Inventory Alert</p>
                <small style="font-size:11px;color:#8C827A;line-height:1.2;display:block;">XYRAA Flavoured Lubricant
                  below 25 units.</small>
              </div>
            </div>
          </div>
        </div>
        }
      </div>

      <!-- User Pill: AC Alexander Crave Store Director -->
      <div class="admin-user-pill">
        <div class="admin-avatar">
          <span>AC</span>
        </div>
        <div class="admin-user-meta">
          <span class="admin-user-name">Alexander Crave</span>
          <span class="admin-user-role">Store Director</span>
        </div>
        <button type="button" (click)="logout()" class="admin-logout-btn" title="Sign Out">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" x2="9" y1="12" y2="12" />
          </svg>
        </button>
      </div>
    </div>
  </header>

  <!-- ====================================================
       2. MAIN BODY: SIDEBAR (#FAF7F2 CREAM) + MAIN CONTENT
       ==================================================== -->
  <div class="admin-main-container">
    <!-- Sidebar -->
    <aside class="admin-sidebar" [class.is-open]="mobileSidebarOpen()">
      <div class="admin-sidebar-nav">
        @for (group of navGroups; track group.title) {
        <div class="admin-nav-group-title">{{ group.title }}</div>
        @for (item of group.items; track item.id) {
        <button type="button" class="admin-nav-item" [class.is-active]="activeSection() === item.id"
          (click)="handleNavClick(item.id)">
          <span class="admin-nav-icon">
            <!-- Operations Icons -->
            @if (item.id === 'overview') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect width="7" height="9" x="3" y="3" rx="1" />
              <rect width="7" height="5" x="14" y="3" rx="1" />
              <rect width="7" height="9" x="14" y="12" rx="1" />
              <rect width="7" height="5" x="3" y="16" rx="1" />
            </svg>
            }
            @if (item.id === 'products') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="m7.5 4.27 9 5.15" />
              <path
                d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              <path d="m3.3 7 8.7 5 8.7-5" />
              <path d="M12 22V12" />
            </svg>
            }
            @if (item.id === 'orders') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            }
            <!-- Content Management Icons -->
            @if (item.id === 'pages') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
              <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              <path d="M10 9H8" />
              <path d="M16 13H8" />
              <path d="M16 17H8" />
            </svg>
            }
            @if (item.id === 'reviews') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <polygon
                points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            }
            @if (item.id === 'blog') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            }
            <!-- Lead Management Icons -->
            @if (item.id === 'distributor-applications') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
              <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              <path d="m9 15 2 2 4-4" />
            </svg>
            }
            @if (item.id === 'quote-requests') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              <path d="M12 11h4" />
              <path d="M12 16h4" />
              <path d="M8 11h.01" />
              <path d="M8 16h.01" />
            </svg>
            }
            @if (item.id === 'contact-inquiries') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            }
            @if (item.id === 'business-analytics') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
            }
            <!-- User Management Icons -->
            @if (item.id === 'users') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
            }
            @if (item.id === 'roles-permissions') {
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path
                d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
              <path d="m9 12 2 2 4-4" />
            </svg>
            }
          </span>
          <span class="admin-nav-text">{{ item.label }}</span>
        </button>
        }
        }
      </div>

      <!-- Sidebar Footer matching Image 1 -->
      <div class="admin-sidebar-footer">
        <div class="admin-system-info">
          <span class="admin-system-label" style="font-size:11px;font-weight:800;color:#2C2623;display:block;">XYRAA
            Engine v2.4</span>
          <span class="admin-system-status"
            style="font-size:10px;font-weight:700;color:#16a34a;display:flex;align-items:center;gap:4px;">
            <span style="width:6px;height:6px;border-radius:50%;background:#16a34a;display:inline-block;"></span>
            Discreet Logistics Online
          </span>
        </div>
        <button type="button" class="admin-sidebar-logout-btn" (click)="logout()"
          style="display:flex;align-items:center;justify-content:center;gap:6px;width:100%;padding:8px 12px;border-radius:9999px;border:1px solid #E6E1DA;background:#FFFFFF;color:#5F0819;font-size:12px;font-weight:700;cursor:pointer;transition:all 0.15s;">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" stroke-width="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" x2="9" y1="12" y2="12" />
          </svg>
          Log Out
        </button>
      </div>
    </aside>

    <!-- Mobile Backdrop -->
    @if (mobileSidebarOpen()) {
    <div class="admin-sidebar-backdrop" (click)="mobileSidebarOpen.set(false)"></div>
    }

    <!-- ====================================================
         3. MAIN CONTENT AREA
         ==================================================== -->
    <main class="admin-content-area"
      style="padding:28px 36px;background:#FAF7F2;min-height:calc(100vh - 70px);overflow-y:auto;">

      <!-- ====================================================
           SECTION: OVERVIEW (Replicating Image 1 Pixel for Pixel)
           ==================================================== -->
      @if (activeSection() === 'overview') {
      <div class="admin-view-wrap">
        <!-- Overview Header -->
        <div
          style="display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:28px;flex-wrap:wrap;">
          <div>
            <h1
              style="font-size:32px;font-weight:800;color:#111827;margin:0;letter-spacing:-0.02em;font-family:var(--font-sans);">
              Dashboard
            </h1>
            <p style="color:#6B7280;font-size:14px;margin:4px 0 0;">
              Overview of the Nigson Products business
            </p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" (click)="handleNavClick('business-analytics')"
              style="display:flex;align-items:center;gap:6px;padding:8px 16px;border-radius:12px;border:1px solid #D1D5DB;background:#FFFFFF;color:#374151;font-size:12px;font-weight:600;cursor:pointer;">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Export Report
            </button>
            <button type="button" (click)="handleNavClick('products'); openEditProductModal()"
              style="display:flex;align-items:center;gap:6px;padding:8px 16px;border-radius:12px;border:none;background:#5F0819;color:#FFFFFF;font-size:12px;font-weight:600;cursor:pointer;box-shadow:0 2px 8px rgba(95,8,25,0.25);">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Product
            </button>
          </div>
        </div>

        <!-- 8 Nigson KPI Cards Grid (Matching Image 1) -->
        <div class="nigson-kpi-grid">
          <!-- 1. TOTAL PRODUCTS -->
          <div class="nigson-kpi-card" (click)="handleNavClick('products')">
            <div class="nigson-kpi-info">
              <span class="nigson-kpi-label">TOTAL PRODUCTS</span>
              <div class="nigson-kpi-value">18</div>
            </div>
            <div class="nigson-kpi-icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="#5F0819" stroke-width="1.8">
                <path d="m7.5 4.27 9 5.15" />
                <path
                  d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>
            </div>
          </div>

          <!-- 2. TOTAL CUSTOMERS -->
          <div class="nigson-kpi-card" (click)="handleNavClick('orders')">
            <div class="nigson-kpi-info">
              <span class="nigson-kpi-label">TOTAL CUSTOMERS</span>
              <div class="nigson-kpi-value">11</div>
            </div>
            <div class="nigson-kpi-icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="#5F0819" stroke-width="1.8">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
          </div>

          <!-- 3. TOTAL ORDERS -->
          <div class="nigson-kpi-card" (click)="handleNavClick('orders')">
            <div class="nigson-kpi-info">
              <span class="nigson-kpi-label">TOTAL ORDERS</span>
              <div class="nigson-kpi-value">12</div>
            </div>
            <div class="nigson-kpi-icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="#5F0819" stroke-width="1.8">
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
            </div>
          </div>

          <!-- 4. INVENTORY UNITS -->
          <div class="nigson-kpi-card" (click)="handleNavClick('products')">
            <div class="nigson-kpi-info">
              <span class="nigson-kpi-label">INVENTORY UNITS</span>
              <div class="nigson-kpi-value">3,176</div>
            </div>
            <div class="nigson-kpi-icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="#5F0819" stroke-width="1.8">
                <path
                  d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l6 3.43a2 2 0 0 0 2.06 0l6-3.43a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L11 9.49a2 2 0 0 0-2.06 0l-5.97 3.43Z" />
                <path
                  d="m12 2 6 3.43a2 2 0 0 1 .97 1.71v3.24a2 2 0 0 1-.97 1.71L12 15.52l-6-3.43A2 2 0 0 1 5.03 10.38V7.14a2 2 0 0 1 .97-1.71L12 2Z" />
              </svg>
            </div>
          </div>

          <!-- 5. DISTRIBUTOR APPLICATIONS -->
          <div class="nigson-kpi-card" (click)="handleNavClick('distributor-applications')">
            <div class="nigson-kpi-info">
              <span class="nigson-kpi-label">DISTRIBUTOR APPLICATIONS</span>
              <div>
                <div class="nigson-kpi-value">10</div>
                <div class="nigson-kpi-sub">3 pending</div>
              </div>
            </div>
            <div class="nigson-kpi-icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="#5F0819" stroke-width="1.8">
                <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
                <rect x="6" y="14" width="12" height="8" rx="1" />
              </svg>
            </div>
          </div>

          <!-- 6. QUOTE REQUESTS -->
          <div class="nigson-kpi-card" (click)="handleNavClick('quote-requests')">
            <div class="nigson-kpi-info">
              <span class="nigson-kpi-label">QUOTE REQUESTS</span>
              <div>
                <div class="nigson-kpi-value">4</div>
                <div class="nigson-kpi-sub">1 pending</div>
              </div>
            </div>
            <div class="nigson-kpi-icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="#5F0819" stroke-width="1.8">
                <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                <path d="M12 11h4" />
                <path d="M12 16h4" />
                <path d="M8 11h.01" />
                <path d="M8 16h.01" />
              </svg>
            </div>
          </div>

          <!-- 7. CONTACT INQUIRIES -->
          <div class="nigson-kpi-card" (click)="handleNavClick('contact-inquiries')">
            <div class="nigson-kpi-info">
              <span class="nigson-kpi-label">CONTACT INQUIRIES</span>
              <div>
                <div class="nigson-kpi-value">8</div>
                <div class="nigson-kpi-sub">3 new</div>
              </div>
            </div>
            <div class="nigson-kpi-icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="#5F0819" stroke-width="1.8">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
          </div>

          <!-- 8. SALES (ALL TIME) -->
          <div class="nigson-kpi-card" (click)="handleNavClick('business-analytics')">
            <div class="nigson-kpi-info">
              <span class="nigson-kpi-label">SALES (ALL TIME)</span>
              <div class="nigson-kpi-value" style="font-family:var(--font-display, serif);">\u20A6816,500</div>
            </div>
            <div class="nigson-kpi-icon-wrap">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="#5F0819" stroke-width="1.8">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                <polyline points="16 7 22 7 22 13" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Lower 2-Column Grid (Recent Customer Orders & Recent Activity) -->
        <div
          style="display:grid;grid-template-columns:repeat(auto-fit, minmax(420px, 1fr));gap:24px;margin-bottom:32px;">
          <!-- Left Card: Recent Customer Orders -->
          <div
            style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:18px;padding:24px;box-shadow:0 1px 3px rgba(0,0,0,0.03);display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:20px;">
                <div>
                  <h2
                    style="font-size:20px;font-weight:700;color:#111827;margin:0 0 4px;font-family:var(--font-display, 'Playfair Display', serif);">
                    Recent Customer Orders
                  </h2>
                  <span style="font-size:12px;color:#8C827A;">
                    Real-time storefront checkout queue & fulfillment
                  </span>
                </div>
                <button type="button" (click)="handleNavClick('orders')"
                  style="display:flex;align-items:center;gap:4px;font-size:12px;font-weight:700;color:#5F0819;background:none;border:none;cursor:pointer;">
                  View all
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <div style="display:flex;flex-direction:column;gap:12px;">
                @for (ord of overviewRecentOrders(); track ord.id) {
                <div (click)="handleNavClick('orders')"
                  style="background:#FAF7F2;border:1px solid #E6E1DA;border-radius:12px;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;transition:all 0.15s;">
                  <div>
                    <div style="font-weight:800;font-size:13.5px;color:#111827;letter-spacing:0.02em;">
                      {{ ord.id }}
                    </div>
                    <div style="font-size:12px;color:#6B7280;margin-top:2px;">
                      {{ ord.customer }} \xB7 {{ ord.date }}
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:12px;">
                    <span style="font-weight:800;font-size:14px;color:#111827;">
                      {{ money(ord.total) }}
                    </span>
                    <span
                      style="font-size:11px;font-weight:700;padding:3px 10px;border-radius:9999px;border:1px solid rgba(95,8,25,0.2);background:rgba(95,8,25,0.08);color:#5F0819;"
                      [style.background]="ord.status === 'Confirmed' ? 'rgba(59,4,15,0.08)' : ord.status === 'Shipped' ? 'rgba(95,8,25,0.12)' : ord.status === 'Processing' ? 'rgba(197,168,128,0.2)' : 'rgba(226,178,159,0.3)'"
                      [style.color]="ord.status === 'Processing' ? '#8f6a3b' : '#5F0819'">
                      {{ ord.status }}
                    </span>
                  </div>
                </div>
                }
              </div>
            </div>

            <!-- Card Footer Strip -->
            <div
              style="padding-top:16px;margin-top:20px;border-top:1px solid #F0ECE6;display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#8C827A;">
              <div style="display:flex;align-items:center;gap:6px;">
                <span style="width:6px;height:6px;border-radius:50%;background:#10B981;display:inline-block;"></span>
                <span>Discreet packaging protocol active</span>
              </div>
              <span>6 active orders</span>
            </div>
          </div>

          <!-- Right Card: Recent Activity -->
          <div
            style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:18px;padding:24px;box-shadow:0 1px 3px rgba(0,0,0,0.03);display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:20px;">
                <div>
                  <h2
                    style="font-size:20px;font-weight:700;color:#111827;margin:0 0 4px;font-family:var(--font-display, 'Playfair Display', serif);">
                    Recent Activity
                  </h2>
                  <span style="font-size:12px;color:#8C827A;">
                    Live operations log across store, B2B & logistics
                  </span>
                </div>
                <div
                  style="display:flex;align-items:center;gap:6px;font-size:11px;font-weight:800;color:#5F0819;background:rgba(95,8,25,0.08);border:1px solid rgba(95,8,25,0.2);padding:4px 10px;border-radius:9999px;">
                  <span style="width:6px;height:6px;border-radius:50%;background:#5F0819;display:inline-block;"></span>
                  <span>Live Feed</span>
                </div>
              </div>

              <div style="display:flex;flex-direction:column;gap:14px;">
                @for (act of overviewActivities(); track act.id) {
                <div (click)="handleNavClick(act.section)"
                  style="display:flex;align-items:flex-start;gap:10px;cursor:pointer;padding:2px 0;">
                  <span
                    style="width:7px;height:7px;border-radius:50%;background:#5F0819;flex-shrink:0;margin-top:6px;"></span>
                  <div>
                    <p style="font-size:13px;font-weight:700;color:#111827;margin:0;line-height:1.3;">
                      {{ act.title }}
                    </p>
                    <span style="font-size:11.5px;color:#8C827A;margin-top:2px;display:block;">
                      {{ act.date }}
                    </span>
                  </div>
                </div>
                }
              </div>
            </div>

            <!-- Card Footer Strip -->
            <div
              style="padding-top:16px;margin-top:20px;border-top:1px solid #F0ECE6;display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#8C827A;">
              <span>Encrypted operational activity feed</span>
              <button type="button" (click)="handleNavClick('business-analytics')"
                style="color:#5F0819;font-weight:800;background:none;border:none;cursor:pointer;padding:0;">
                View Reports \u2192
              </button>
            </div>
          </div>
        </div>
      </div>
      }

      <!-- ====================================================
           SECTION: CUSTOMER ORDERS (Replicating Image 2)
           ==================================================== -->
      @if (activeSection() === 'orders') {
      <div class="admin-view-wrap">
        <div
          style="display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px;flex-wrap:wrap;">
          <div>
            <span
              style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;display:block;">
              FULFILLMENT & OPERATIONS
            </span>
            <h1
              style="font-size:28px;font-weight:700;color:#111827;margin:0;font-family:var(--font-display, 'Playfair Display', serif);">
              Customer Orders
            </h1>
            <p style="font-size:13px;color:#6B7280;margin:4px 0 0;">
              Track real-time orders, dispatch tracking, customer shipping details, and order lifecycle.
            </p>
          </div>
          <button type="button" (click)="showToast('Exporting Customer Orders (CSV)...')"
            style="display:flex;align-items:center;gap:6px;padding:8px 16px;border-radius:8px;border:1px solid #D1D5DB;background:#FFFFFF;color:#374151;font-size:12px;font-weight:700;cursor:pointer;">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export Orders (CSV)
          </button>
        </div>

        <!-- Controls: Status Filter Tabs & Search (Matching Image 2) -->
        <div
          style="display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:20px;flex-wrap:wrap;">
          <div
            style="display:flex;align-items:center;gap:6px;background:#FAF8F5;border:1px solid #E6E1DA;border-radius:8px;padding:4px;flex-wrap:wrap;">
            @for (st of ['All', 'Confirmed', 'Processing', 'Packed', 'Shipped', 'Delivered', 'Cancelled']; track st) {
            <button type="button" (click)="ordersStatusFilter.set(st)"
              [style.background]="ordersStatusFilter() === st ? '#5F0819' : 'transparent'"
              [style.color]="ordersStatusFilter() === st ? '#FFFFFF' : '#4A4440'"
              style="border:none;padding:5px 12px;border-radius:6px;font-size:12px;font-weight:700;cursor:pointer;transition:all 0.15s;">
              {{ st }}
            </button>
            }
          </div>

          <div style="position:relative;width:320px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="#8C827A" stroke-width="2" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input type="text" placeholder="Filter by ID, customer, city..." [value]="ordersSearch()"
              (input)="ordersSearch.set($any($event.target).value)"
              style="width:100%;height:36px;padding-left:34px;padding-right:12px;border:1px solid #D1D5DB;border-radius:8px;font-size:12px;background:#FFFFFF;outline:none;" />
          </div>
        </div>

        <!-- Orders Table (Matching Image 2) -->
        <div
          style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
              <thead>
                <tr
                  style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#8C827A;font-size:10.5px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
                  <th style="padding:12px 16px;">ORDER ID & DATE</th>
                  <th style="padding:12px 16px;">CUSTOMER INFO</th>
                  <th style="padding:12px 16px;">DESTINATION HUB</th>
                  <th style="padding:12px 16px;">ITEMS OVERVIEW</th>
                  <th style="padding:12px 16px;">ORDER TOTAL</th>
                  <th style="padding:12px 16px;">FULFILLMENT</th>
                  <th style="padding:12px 16px;text-align:right;">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                @for (ord of filteredOrders(); track ord.id) {
                <tr style="border-bottom:1px solid #F0ECE6;transition:background 0.15s;">
                  <!-- Order ID & Date -->
                  <td style="padding:14px 16px;">
                    <strong style="color:#111827;font-size:13px;font-weight:800;">{{ ord.id }}</strong>
                    <span style="display:block;font-size:11px;color:#8C827A;margin-top:2px;">{{ ord.date }}</span>
                  </td>

                  <!-- Customer Info -->
                  <td style="padding:14px 16px;">
                    <strong style="color:#111827;display:block;">{{ ord.customer }}</strong>
                    <span style="font-size:11px;color:#8C827A;">{{ ord.customerEmail || 'customer@xyraa.com' }}</span>
                  </td>

                  <!-- Destination Hub -->
                  <td style="padding:14px 16px;color:#4A4440;font-size:12px;">
                    {{ ord.location }}
                  </td>

                  <!-- Items Overview -->
                  <td style="padding:14px 16px;">
                    <div style="font-weight:600;color:#111827;">{{ ord.product || 'Personal Lubricant \u2014 Original
                      (100ml)' }}</div>
                    <span style="font-size:11px;color:#8C827A;">1 SKU(s) \xB7 {{ ord.payment || 'Paid (Card)' }}</span>
                  </td>

                  <!-- Order Total -->
                  <td style="padding:14px 16px;font-weight:800;color:#111827;font-size:13.5px;">
                    {{ money(ord.total) }}
                  </td>

                  <!-- Fulfillment Status & Tracking -->
                  <td style="padding:14px 16px;">
                    <span
                      style="display:inline-block;padding:3px 10px;border-radius:9999px;font-size:11px;font-weight:700;"
                      [style.background]="ord.status === 'Delivered' ? '#dcfce7' : ord.status === 'Shipped' || ord.status === 'In Transit' ? '#e0e7ff' : ord.status === 'Confirmed' ? '#fee2e2' : '#fef3c7'"
                      [style.color]="ord.status === 'Delivered' ? '#15803d' : ord.status === 'Shipped' || ord.status === 'In Transit' ? '#4338ca' : ord.status === 'Confirmed' ? '#b91c1c' : '#b45309'">
                      {{ ord.status }}
                    </span>
                    <span style="display:block;font-size:10px;color:#8C827A;font-family:monospace;margin-top:3px;">
                      {{ ord.trackingNumber || 'XY-EXP-' + ord.id.slice(-5) + '-NG' }}
                    </span>
                  </td>

                  <!-- Actions -->
                  <td style="padding:14px 16px;text-align:right;">
                    <button type="button" (click)="openDispatchModal(ord)"
                      style="padding:5px 12px;border-radius:6px;border:1px solid #D1D5DB;background:#FFFFFF;color:#111827;font-size:11.5px;font-weight:700;cursor:pointer;">
                      Manage & Dispatch
                    </button>
                  </td>
                </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
      }

      <!-- ====================================================
           SECTION: PRODUCTS CATALOG
           ==================================================== -->
      @if (['categories', 'payments', 'promotions', 'reports', 'settings', 'customers', 'distributors', 'wholesale'].includes(activeSection())) {
        <section class="admin-page-placeholder">
          <div class="admin-section-heading">
            <div>
              <span class="admin-eyebrow">ADMINISTRATION</span>
              <h1>{{ activeSection() === 'categories' ? 'Product Categories' : activeSection() === 'payments' ? 'Payments' : activeSection() === 'promotions' ? 'Promotions' : activeSection() === 'reports' ? 'Reports' : activeSection() === 'settings' ? 'Settings' : activeSection() === 'customers' ? 'Customers' : activeSection() === 'distributors' ? 'Distributors' : 'Wholesale' }}</h1>
              <p>Manage {{ activeSection() === 'settings' ? 'store configuration and administrator preferences' : 'XYRAA commerce operations and customer records' }} from the admin portal.</p>
            </div>
            <button type="button" class="admin-primary-button" (click)="showToast('Section ready for management')">{{ activeSection() === 'reports' ? 'Export report' : 'Create new' }}</button>
          </div>
          <div class="admin-placeholder-grid">
            <article><span class="admin-placeholder-icon">\u2726</span><strong>{{ activeSection() === 'payments' ? 'Payment health' : 'Active records' }}</strong><b>{{ activeSection() === 'categories' ? '6' : activeSection() === 'customers' ? '248' : activeSection() === 'distributors' ? '18' : '24' }}</b><small>Current store data is synchronized.</small></article>
            <article><span class="admin-placeholder-icon">\u2197</span><strong>{{ activeSection() === 'reports' ? 'Revenue overview' : 'Pending actions' }}</strong><b>{{ activeSection() === 'settings' ? '12' : '8' }}</b><small>Review the latest activity and updates.</small></article>
            <article><span class="admin-placeholder-icon">\u2713</span><strong>Operational status</strong><b>Healthy</b><small>Discreet fulfillment and secure checkout are active.</small></article>
          </div>
          <div class="admin-placeholder-table"><div class="admin-placeholder-table-head"><strong>Recent activity</strong><span>Updated just now</span></div><p>No additional records require attention at this time.</p></div>
        </section>
      }

      @if (activeSection() === 'products') {
      <div class="admin-view-wrap">
        <div
          style="display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px;flex-wrap:wrap;">
          <div>
            <span
              style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;display:block;">
              CATALOG INVENTORY
            </span>
            <h1
              style="font-size:28px;font-weight:700;color:#111827;margin:0;font-family:var(--font-display, 'Playfair Display', serif);">
              Products ({{ productsList().length }})
            </h1>
            <p style="font-size:13px;color:#6B7280;margin:4px 0 0;">
              Manage prices, stock levels, variants and formulas across the XYRAA collection.
            </p>
          </div>
          <div style="display:flex;gap:10px;">
            <button type="button" (click)="showToast('Exporting Product Catalog...')"
              style="padding:8px 16px;border-radius:8px;border:1px solid #D1D5DB;background:#FFFFFF;color:#374151;font-size:12px;font-weight:700;cursor:pointer;">
              Export Catalog
            </button>
            <button type="button" (click)="openEditProductModal()"
              style="display:flex;align-items:center;gap:6px;padding:8px 16px;border-radius:8px;border:none;background:#5F0819;color:#FFFFFF;font-size:12px;font-weight:700;cursor:pointer;">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              + Add New Product
            </button>
          </div>
        </div>

        <!-- Category filter & search -->
        <div
          style="display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:20px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            @for (cat of productCategories; track cat) {
            <button type="button" (click)="productCategoryFilter.set(cat)"
              [style.background]="productCategoryFilter() === cat ? '#5F0819' : '#FFFFFF'"
              [style.color]="productCategoryFilter() === cat ? '#FFFFFF' : '#4A4440'"
              style="border:1px solid #E6E1DA;padding:5px 12px;border-radius:9999px;font-size:12px;font-weight:700;cursor:pointer;transition:all 0.15s;">
              {{ cat }}
            </button>
            }
          </div>

          <div style="position:relative;width:280px;">
            <input type="text" placeholder="Search products by name, SKU..." [value]="productSearch()"
              (input)="productSearch.set($any($event.target).value)"
              style="width:100%;height:36px;padding:0 12px 0 34px;border:1px solid #D1D5DB;border-radius:8px;font-size:12px;background:#FFFFFF;outline:none;" />
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="#8C827A" stroke-width="2" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </div>
        </div>

        <!-- Products Table -->
        <div
          style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
          <div style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
              <thead>
                <tr
                  style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#8C827A;font-size:10.5px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
                  <th style="padding:12px 16px;">PRODUCT</th>
                  <th style="padding:12px 16px;">CATEGORY</th>
                  <th style="padding:12px 16px;">SKU</th>
                  <th style="padding:12px 16px;">PRICE</th>
                  <th style="padding:12px 16px;">STOCK</th>
                  <th style="padding:12px 16px;">SALES</th>
                  <th style="padding:12px 16px;">STATUS</th>
                  <th style="padding:12px 16px;text-align:right;">ACTION</th>
                </tr>
              </thead>
              <tbody>
                @for (p of filteredProducts(); track p.slug) {
                <tr style="border-bottom:1px solid #F0ECE6;">
                  <td style="padding:14px 16px;">
                    <div style="display:flex;align-items:center;gap:12px;">
                      <div
                        style="width:40px;height:40px;border-radius:8px;background:#FAF7F2;border:1px solid #E6E1DA;overflow:hidden;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                        @if (p.images && p.images[0]) {
                        <img [src]="p.images[0]" [alt]="p.name" style="width:100%;height:100%;object-fit:cover;" />
                        } @else {
                        <span style="font-size:10px;font-weight:800;color:#5F0819;">XYR</span>
                        }
                      </div>
                      <div>
                        <strong style="color:#111827;font-size:13px;display:block;">{{ p.name }}</strong>
                        <small style="color:#8C827A;font-size:11px;">{{ p.size || 'Standard Size' }} \xB7 Brand: {{ p.brand
                          || 'XYRAA' }}</small>
                      </div>
                    </div>
                  </td>
                  <td style="padding:14px 16px;text-transform:capitalize;color:#4A4440;">
                    {{ categoryLabel(p.category) }}
                  </td>
                  <td style="padding:14px 16px;font-family:monospace;font-size:12px;color:#6B7280;">
                    {{ p.sku || 'XYR-' + p.slug.slice(0, 6).toUpperCase() }}
                  </td>
                  <td style="padding:14px 16px;font-weight:800;color:#111827;">
                    {{ money(p.price) }}
                  </td>
                  <td style="padding:14px 16px;">
                    <span [style.color]="p.inStock === false || p.stockCount === 0 ? '#dc2626' : '#15803d'"
                      style="font-weight:700;">
                      {{ p.inStock === false || p.stockCount === 0 ? 'Out of stock' : (p.stockCount || 96) + ' units' }}
                    </span>
                  </td>
                  <td style="padding:14px 16px;color:#4A4440;">
                    {{ p.salesCount || 840 }}
                  </td>
                  <td style="padding:14px 16px;">
                    <span
                      style="display:inline-block;padding:2px 8px;border-radius:9999px;font-size:10.5px;font-weight:700;"
                      [style.background]="p.inStock === false ? '#fee2e2' : '#dcfce7'"
                      [style.color]="p.inStock === false ? '#991b1b' : '#166534'">
                      {{ p.inStock === false ? 'Out of Stock' : 'Active' }}
                    </span>
                  </td>
                  <td style="padding:14px 16px;text-align:right;">
                    <div style="display:flex;align-items:center;justify-content:flex-end;gap:6px;">
                      <button type="button" (click)="openEditProductModal(p)"
                        style="padding:4px 10px;border-radius:6px;border:1px solid #D1D5DB;background:#FFFFFF;color:#111827;font-size:11px;font-weight:700;cursor:pointer;">
                        Edit
                      </button>
                      <button type="button" (click)="openViewProductModal(p)"
                        style="padding:4px 8px;border-radius:6px;border:1px solid #D1D5DB;background:#FFFFFF;color:#5F0819;font-size:11px;cursor:pointer;"
                        title="View product details">
                        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none"
                          stroke="currentColor" stroke-width="2">
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      </button>
                      <button type="button" (click)="deleteProduct(p.slug)"
                        style="padding:4px 8px;border-radius:6px;border:1px solid #fee2e2;background:#FFFFFF;color:#dc2626;font-size:11px;cursor:pointer;"
                        title="Delete product">
                        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none"
                          stroke="currentColor" stroke-width="2">
                          <path d="M3 6h18" />
                          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
      }

      <!-- ====================================================
           SECTION: STORE PAGES CMS
           ==================================================== -->
      @if (activeSection() === 'pages') {
      <div class="admin-view-wrap">
        <div style="margin-bottom:24px;">
          <span
            style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;display:block;">
            CONTENT SYSTEM
          </span>
          <h1
            style="font-size:28px;font-weight:700;color:#111827;margin:0;font-family:var(--font-display, 'Playfair Display', serif);">
            Store Pages CMS
          </h1>
          <p style="font-size:13px;color:#6B7280;margin:4px 0 0;">
            Manage marketing copies, SEO titles, and layout blocks across store pages.
          </p>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(300px, 1fr));gap:18px;">
          @for (pg of filteredPages(); track pg.id) {
          <div
            style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:14px;padding:20px;box-shadow:0 1px 3px rgba(0,0,0,0.03);display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
                <div
                  style="width:36px;height:36px;border-radius:8px;background:rgba(95,8,25,0.08);color:#5F0819;display:flex;align-items:center;justify-content:center;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2">
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                  </svg>
                </div>
                <span
                  style="font-size:10px;font-weight:700;padding:2px 8px;border-radius:9999px;background:#dcfce7;color:#166534;">
                  {{ pg.status }}
                </span>
              </div>
              <h3 style="font-size:16px;font-weight:800;color:#111827;margin:0 0 4px;">{{ pg.title }}</h3>
              <code
                style="font-size:11px;color:#5F0819;background:#FAF7F2;padding:2px 6px;border-radius:4px;display:inline-block;margin-bottom:12px;">
                    {{ pg.slug }}
                  </code>
              <div style="font-size:11.5px;color:#8C827A;">
                Last modified: {{ pg.lastModified }} \xB7 {{ pg.sectionsCount }} content blocks
              </div>
            </div>

            <div style="display:flex;gap:8px;margin-top:18px;padding-top:14px;border-top:1px solid #F0ECE6;">
              <button type="button" (click)="selectedPageForEdit.set(pg); showToast('Editing content for ' + pg.title)"
                style="flex:1;padding:6px 12px;border-radius:6px;border:1px solid #D1D5DB;background:#FFFFFF;color:#111827;font-size:11.5px;font-weight:700;cursor:pointer;">
                Edit Page
              </button>
              <a [routerLink]="pg.slug" target="_blank"
                style="padding:6px 12px;border-radius:6px;border:1px solid #E6E1DA;background:#FAF7F2;color:#5F0819;font-size:11.5px;font-weight:700;text-decoration:none;display:flex;align-items:center;gap:4px;">
                View Live
              </a>
            </div>
          </div>
          }
        </div>
      </div>
      }

      <!-- ====================================================
           SECTION: PRODUCT REVIEWS
           ==================================================== -->
      @if (activeSection() === 'reviews') {
      <div class="admin-view-wrap">
        <div style="margin-bottom:24px;">
          <span
            style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;display:block;">
            CUSTOMER FEEDBACK
          </span>
          <h1
            style="font-size:28px;font-weight:700;color:#111827;margin:0;font-family:var(--font-display, 'Playfair Display', serif);">
            Product Reviews & Ratings
          </h1>
          <p style="font-size:13px;color:#6B7280;margin:4px 0 0;">
            Moderate customer reviews, verify discreet buyer badges, and monitor satisfaction.
          </p>
        </div>

        <!-- Reviews Filter Tabs -->
        <div style="display:flex;gap:8px;margin-bottom:20px;">
          @for (f of ['All', 'Pending', 'Approved']; track f) {
          <button type="button" (click)="reviewsFilter.set(f)"
            [style.background]="reviewsFilter() === f ? '#5F0819' : '#FFFFFF'"
            [style.color]="reviewsFilter() === f ? '#FFFFFF' : '#4A4440'"
            style="border:1px solid #E6E1DA;padding:6px 14px;border-radius:9999px;font-size:12px;font-weight:700;cursor:pointer;">
            {{ f }}
          </button>
          }
        </div>

        <div style="display:flex;flex-direction:column;gap:14px;">
          @for (rev of filteredReviews(); track rev.id) {
          <div
            style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:14px;padding:20px;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">
              <div>
                <strong style="font-size:14px;color:#111827;">{{ rev.customer }}</strong>
                <span style="font-size:12px;color:#8C827A;margin-left:8px;">on {{ rev.product }}</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <div style="display:flex;gap:2px;color:#f59e0b;">
                  @for (star of [1,2,3,4,5]; track star) {
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"
                    stroke="none">
                    <polygon
                      points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  }
                </div>
                <span style="font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:9999px;"
                  [style.background]="rev.status === 'Approved' ? '#dcfce7' : '#fef3c7'"
                  [style.color]="rev.status === 'Approved' ? '#166534' : '#b45309'">
                  {{ rev.status }}
                </span>
              </div>
            </div>

            <p style="font-size:13px;color:#374151;margin:0 0 12px;line-height:1.4;">
              "{{ rev.comment }}"
            </p>

            <div
              style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid #F0ECE6;padding-top:12px;font-size:11.5px;color:#8C827A;">
              <span>Verified Purchase \xB7 {{ rev.date }}</span>
              <div style="display:flex;gap:8px;">
                @if (rev.status === 'Pending') {
                <button type="button" (click)="approveReview(rev.id)"
                  style="padding:4px 10px;border-radius:6px;border:none;background:#5F0819;color:#FFFFFF;font-size:11px;font-weight:700;cursor:pointer;">
                  Approve Review
                </button>
                }
                <button type="button" (click)="deleteReview(rev.id)"
                  style="padding:4px 10px;border-radius:6px;border:1px solid #fee2e2;background:#FFFFFF;color:#dc2626;font-size:11px;font-weight:700;cursor:pointer;">
                  Delete
                </button>
              </div>
            </div>
          </div>
          }
        </div>
      </div>
      }

      <!-- ====================================================
           SECTION: BLOG POSTS (THE JOURNAL CMS)
           ==================================================== -->
      @if (activeSection() === 'blog') {
      <div class="admin-view-wrap">
        <div
          style="display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px;flex-wrap:wrap;">
          <div>
            <span
              style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;display:block;">
              EDITORIAL PUBLISHING
            </span>
            <h1
              style="font-size:28px;font-weight:700;color:#111827;margin:0;font-family:var(--font-display, 'Playfair Display', serif);">
              The Journal / Blog CMS
            </h1>
            <p style="font-size:13px;color:#6B7280;margin:4px 0 0;">
              Educative sexual wellness editorial, medical guides, and intimacy insights.
            </p>
          </div>
          <button type="button" (click)="openArticleModal()"
            style="display:flex;align-items:center;gap:6px;padding:8px 16px;border-radius:8px;border:none;background:#5F0819;color:#FFFFFF;font-size:12px;font-weight:700;cursor:pointer;">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            + Write New Article
          </button>
        </div>

        <!-- Articles Table -->
        <div
          style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
          <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
            <thead>
              <tr
                style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#8C827A;font-size:10.5px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
                <th style="padding:12px 16px;">ARTICLE TITLE</th>
                <th style="padding:12px 16px;">AUTHOR</th>
                <th style="padding:12px 16px;">CATEGORY</th>
                <th style="padding:12px 16px;">READ TIME</th>
                <th style="padding:12px 16px;">STATUS</th>
                <th style="padding:12px 16px;text-align:right;">ACTION</th>
              </tr>
            </thead>
            <tbody>
              @for (art of filteredArticles(); track art.slug) {
              <tr style="border-bottom:1px solid #F0ECE6;">
                <td style="padding:14px 16px;">
                  <strong style="color:#111827;font-size:13px;display:block;">{{ art.title }}</strong>
                  <span style="font-size:11px;color:#8C827A;">{{ art.excerpt ? art.excerpt.slice(0, 70) : ''
                    }}...</span>
                </td>
                <td style="padding:14px 16px;color:#4A4440;">
                  {{ art.author || 'Dr. Folake Adebisi' }}
                </td>
                <td style="padding:14px 16px;">
                  <span
                    style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:4px;background:#FAF7F2;border:1px solid #E6E1DA;color:#5F0819;">
                    {{ art.category }}
                  </span>
                </td>
                <td style="padding:14px 16px;color:#8C827A;font-size:11.5px;">
                  {{ art.readTime || '4 min read' }}
                </td>
                <td style="padding:14px 16px;">
                  <span
                    style="display:inline-block;padding:2px 8px;border-radius:9999px;font-size:10.5px;font-weight:700;background:#dcfce7;color:#166534;">
                    {{ art.status || 'Published' }}
                  </span>
                </td>
                <td style="padding:14px 16px;text-align:right;">
                  <div style="display:flex;align-items:center;justify-content:flex-end;gap:6px;">
                    <button type="button" (click)="openArticleModal(art)"
                      style="padding:4px 10px;border-radius:6px;border:1px solid #D1D5DB;background:#FFFFFF;color:#111827;font-size:11px;font-weight:700;cursor:pointer;">
                      Edit
                    </button>
                    <button type="button" (click)="deleteArticle(art.slug)"
                      style="padding:4px 8px;border-radius:6px;border:1px solid #fee2e2;background:#FFFFFF;color:#dc2626;font-size:11px;cursor:pointer;">
                      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2">
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
      }

      <!-- ====================================================
           SECTION: DISTRIBUTOR APPLICATIONS
           ==================================================== -->
      @if (activeSection() === 'distributor-applications') {
      <div class="admin-view-wrap">
        <div style="margin-bottom:24px;">
          <h1
            style="font-size:28px;font-weight:700;color:#111827;margin:0;font-family:var(--font-display, 'Playfair Display', serif);">
            Distributor Applications
          </h1>
          <p style="font-size:13px;color:#6B7280;margin:4px 0 0;">
            Distributor and wholesaler partnership requests
          </p>
        </div>

        <!-- 4 Metric Summary Cards -->
        <div
          style="display:grid;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));gap:14px;margin-bottom:24px;">
          <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:14px;padding:18px;">
            <span
              style="font-size:10.5px;font-weight:800;color:#8C827A;text-transform:uppercase;letter-spacing:0.1em;display:block;margin-bottom:4px;">TOTAL
              APPLICATIONS</span>
            <span style="font-size:28px;font-weight:800;color:#111827;">{{ currentPartnersList().length }}</span>
          </div>
          <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:14px;padding:18px;">
            <span
              style="font-size:10.5px;font-weight:800;color:#8C827A;text-transform:uppercase;letter-spacing:0.1em;display:block;margin-bottom:4px;">PENDING</span>
            <span style="font-size:28px;font-weight:800;color:#b45309;">3</span>
          </div>
          <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:14px;padding:18px;">
            <span
              style="font-size:10.5px;font-weight:800;color:#8C827A;text-transform:uppercase;letter-spacing:0.1em;display:block;margin-bottom:4px;">APPROVED</span>
            <span style="font-size:28px;font-weight:800;color:#15803d;">{{ partnerTab() === 'distributors' ? 4 : 2
              }}</span>
          </div>
          <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:14px;padding:18px;">
            <span
              style="font-size:10.5px;font-weight:800;color:#8C827A;text-transform:uppercase;letter-spacing:0.1em;display:block;margin-bottom:4px;">REJECTED</span>
            <span style="font-size:28px;font-weight:800;color:#dc2626;">1</span>
          </div>
        </div>

        <!-- Dual Tabs: Distributors / Wholesalers -->
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;">
          <button type="button" (click)="partnerTab.set('distributors')"
            [style.background]="partnerTab() === 'distributors' ? '#5F0819' : '#FFFFFF'"
            [style.color]="partnerTab() === 'distributors' ? '#FFFFFF' : '#4A4440'"
            style="padding:7px 18px;border-radius:9999px;border:1px solid #E6E1DA;font-size:12.5px;font-weight:700;cursor:pointer;">
            Distributors
          </button>
          <button type="button" (click)="partnerTab.set('wholesalers')"
            [style.background]="partnerTab() === 'wholesalers' ? '#5F0819' : '#FFFFFF'"
            [style.color]="partnerTab() === 'wholesalers' ? '#FFFFFF' : '#4A4440'"
            style="padding:7px 18px;border-radius:9999px;border:1px solid #E6E1DA;font-size:12.5px;font-weight:700;cursor:pointer;">
            Wholesalers
          </button>
        </div>

        <!-- Applications Table -->
        <div
          style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
          <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
            <thead>
              <tr
                style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#8C827A;font-size:10.5px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
                <th style="padding:12px 16px;">COMPANY / APPLICANT</th>
                <th style="padding:12px 16px;">TERRITORY & LOCATION</th>
                <th style="padding:12px 16px;">CATEGORY</th>
                <th style="padding:12px 16px;">MONTHLY VOLUME</th>
                <th style="padding:12px 16px;">STATUS</th>
                <th style="padding:12px 16px;text-align:right;">ACTION</th>
              </tr>
            </thead>
            <tbody>
              @for (app of filteredPartnerApplications(); track app.id) {
              <tr style="border-bottom:1px solid #F0ECE6;">
                <td style="padding:14px 16px;">
                  <strong style="color:#111827;font-size:13px;display:block;">{{ app.company }}</strong>
                  <span style="font-size:11px;color:#8C827A;">{{ app.applicant }} \xB7 {{ app.phone }}</span>
                </td>
                <td style="padding:14px 16px;">
                  <strong style="color:#111827;font-size:12px;display:block;">{{ app.location }}</strong>
                  <span style="font-size:11px;color:#8C827A;">{{ app.territory }}</span>
                </td>
                <td style="padding:14px 16px;color:#4A4440;">
                  {{ app.category }}
                </td>
                <td style="padding:14px 16px;font-weight:800;color:#111827;">
                  {{ app.monthlyVolume }}
                </td>
                <td style="padding:14px 16px;">
                  <span
                    style="display:inline-block;padding:2px 8px;border-radius:9999px;font-size:10.5px;font-weight:700;"
                    [style.background]="app.status === 'Approved' ? '#dcfce7' : app.status === 'Rejected' ? '#fee2e2' : '#fef3c7'"
                    [style.color]="app.status === 'Approved' ? '#166534' : app.status === 'Rejected' ? '#991b1b' : '#b45309'">
                    {{ app.status }}
                  </span>
                </td>
                <td style="padding:14px 16px;text-align:right;">
                  <div style="display:flex;align-items:center;justify-content:flex-end;gap:6px;">
                    <button type="button" (click)="openApplicationModal(app)"
                      style="padding:4px 10px;border-radius:6px;border:1px solid #D1D5DB;background:#FFFFFF;color:#111827;font-size:11px;font-weight:700;cursor:pointer;">
                      Details
                    </button>
                    @if (app.status === 'Pending') {
                    <button type="button" (click)="approveApplication(app)"
                      style="padding:4px 10px;border-radius:6px;border:none;background:#15803d;color:#FFFFFF;font-size:11px;font-weight:700;cursor:pointer;">
                      Approve
                    </button>
                    <button type="button" (click)="rejectApplication(app)"
                      style="padding:4px 8px;border-radius:6px;border:1px solid #fee2e2;background:#FFFFFF;color:#dc2626;font-size:11px;cursor:pointer;">
                      Reject
                    </button>
                    }
                  </div>
                </td>
              </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
      }

      <!-- ====================================================
           SECTION: QUOTE REQUESTS
           ==================================================== -->
      @if (activeSection() === 'quote-requests') {
      <div class="admin-view-wrap">
        <div style="margin-bottom:24px;">
          <h1
            style="font-size:28px;font-weight:700;color:#111827;margin:0;font-family:var(--font-display, 'Playfair Display', serif);">
            Quote Requests
          </h1>
          <p style="font-size:13px;color:#6B7280;margin:4px 0 0;">
            B2B institutional, clinic, and pharmacy quotation management.
          </p>
        </div>

        <!-- Quotes Table -->
        <div
          style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
          <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
            <thead>
              <tr
                style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#8C827A;font-size:10.5px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
                <th style="padding:12px 16px;">QUOTE ID</th>
                <th style="padding:12px 16px;">ORGANIZATION / BUYER</th>
                <th style="padding:12px 16px;">PRODUCT REQUESTED</th>
                <th style="padding:12px 16px;">VOLUME</th>
                <th style="padding:12px 16px;">LOCATION</th>
                <th style="padding:12px 16px;">STATUS</th>
                <th style="padding:12px 16px;text-align:right;">ACTION</th>
              </tr>
            </thead>
            <tbody>
              @for (q of filteredQuotes(); track q.id) {
              <tr style="border-bottom:1px solid #F0ECE6;">
                <td style="padding:14px 16px;font-family:monospace;font-weight:800;color:#5F0819;">
                  {{ q.id }}
                </td>
                <td style="padding:14px 16px;">
                  <strong style="color:#111827;display:block;">{{ q.company || q.customer }}</strong>
                  <span style="font-size:11px;color:#8C827A;">{{ q.email }} \xB7 {{ q.phone }}</span>
                </td>
                <td style="padding:14px 16px;font-weight:600;color:#111827;">
                  {{ q.product || 'Personal Lubricant \u2014 Original' }}
                </td>
                <td style="padding:14px 16px;font-weight:800;color:#111827;">
                  {{ q.qty ? q.qty + ' units' : '500 units' }}
                </td>
                <td style="padding:14px 16px;color:#4A4440;">
                  {{ q.notes || 'Lagos State' }}
                </td>
                <td style="padding:14px 16px;">
                  <span
                    style="display:inline-block;padding:2px 8px;border-radius:9999px;font-size:10.5px;font-weight:700;"
                    [style.background]="q.status === 'Quoted' ? '#dcfce7' : q.status === 'Closed' ? '#f3f4f6' : '#fef3c7'"
                    [style.color]="q.status === 'Quoted' ? '#166534' : q.status === 'Closed' ? '#374151' : '#b45309'">
                    {{ q.status || 'Pending' }}
                  </span>
                </td>
                <td style="padding:14px 16px;text-align:right;">
                  <button type="button" (click)="openQuoteModal(q)"
                    style="padding:5px 12px;border-radius:6px;border:1px solid #5F0819;background:#FAF7F2;color:#5F0819;font-size:11.5px;font-weight:700;cursor:pointer;">
                    Review & Quote
                  </button>
                </td>
              </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
      }

      <!-- ====================================================
           SECTION: CONTACT INQUIRIES
           ==================================================== -->
      @if (activeSection() === 'contact-inquiries') {
      <div class="admin-view-wrap">
        <div style="margin-bottom:24px;">
          <h1
            style="font-size:28px;font-weight:700;color:#111827;margin:0;font-family:var(--font-display, 'Playfair Display', serif);">
            Contact Inquiries
          </h1>
          <p style="font-size:13px;color:#6B7280;margin:4px 0 0;">
            Customer support inquiries, retailer messages, and partnership questions.
          </p>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px;">
          @for (inq of filteredInquiries(); track inq.id) {
          <div
            style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:14px;padding:20px;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:10px;">
              <div>
                <span
                  style="font-size:11px;font-weight:700;color:#5F0819;background:#FAF7F2;padding:2px 8px;border-radius:4px;border:1px solid #E6E1DA;">
                  {{ inq.category }}
                </span>
                <h3 style="font-size:16px;font-weight:800;color:#111827;margin:6px 0 2px;">{{ inq.subject }}</h3>
                <span style="font-size:12px;color:#8C827A;">From: <strong>{{ inq.customer }}</strong> ({{ inq.email }} \xB7
                  {{ inq.phone }}) \xB7 {{ inq.date }}</span>
              </div>
              <span style="font-size:11px;font-weight:700;padding:3px 10px;border-radius:9999px;"
                [style.background]="inq.status === 'Resolved' ? '#dcfce7' : inq.status === 'In Progress' ? '#e0e7ff' : '#fee2e2'"
                [style.color]="inq.status === 'Resolved' ? '#166534' : inq.status === 'In Progress' ? '#3730a3' : '#991b1b'">
                {{ inq.status }}
              </span>
            </div>

            <p
              style="font-size:13px;color:#374151;line-height:1.45;margin:0 0 14px;background:#FAF8F5;padding:12px;border-radius:8px;border:1px solid #F0ECE6;">
              "{{ inq.message }}"
            </p>

            <div style="display:flex;gap:8px;justify-content:flex-end;">
              <button type="button" (click)="openReplyModal(inq)"
                style="padding:6px 14px;border-radius:6px;border:none;background:#5F0819;color:#FFFFFF;font-size:11.5px;font-weight:700;cursor:pointer;">
                Reply Message
              </button>
              <button type="button" (click)="deleteInquiry(inq.id)"
                style="padding:6px 10px;border-radius:6px;border:1px solid #fee2e2;background:#FFFFFF;color:#dc2626;font-size:11.5px;cursor:pointer;">
                Delete
              </button>
            </div>
          </div>
          }
        </div>
      </div>
      }

      <!-- ====================================================
           SECTION: BUSINESS ANALYTICS
           ==================================================== -->
      @if (activeSection() === 'business-analytics') {
      <div class="admin-view-wrap">
        <div
          style="display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px;flex-wrap:wrap;">
          <div>
            <h1
              style="font-size:28px;font-weight:700;color:#111827;margin:0;font-family:var(--font-display, 'Playfair Display', serif);">
              Business Analytics
            </h1>
            <p style="font-size:13px;color:#6B7280;margin:4px 0 0;">
              XYRAA nationwide operational performance, sales velocity, and discreet delivery analytics.
            </p>
          </div>
          <div style="display:flex;gap:6px;background:#FFFFFF;border:1px solid #E6E1DA;border-radius:8px;padding:4px;">
            @for (r of ['7d', '30d', '90d', 'All Time']; track r) {
            <button type="button" (click)="analyticsRange.set(r)"
              [style.background]="analyticsRange() === r ? '#5F0819' : 'transparent'"
              [style.color]="analyticsRange() === r ? '#FFFFFF' : '#4A4440'"
              style="border:none;padding:5px 12px;border-radius:6px;font-size:12px;font-weight:700;cursor:pointer;">
              {{ r }}
            </button>
            }
          </div>
        </div>

        <!-- 4 Analytics Metric Cards -->
        <div
          style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;margin-bottom:24px;">
          <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:14px;padding:20px;">
            <span
              style="font-size:11px;font-weight:800;color:#8C827A;text-transform:uppercase;letter-spacing:0.1em;display:block;margin-bottom:4px;">GROSS
              REVENUE</span>
            <span style="font-size:26px;font-weight:800;color:#111827;">\u20A614,850,000</span>
            <span style="display:block;font-size:11px;color:#16a34a;font-weight:700;margin-top:4px;">+22.4% vs last
              period</span>
          </div>
          <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:14px;padding:20px;">
            <span
              style="font-size:11px;font-weight:800;color:#8C827A;text-transform:uppercase;letter-spacing:0.1em;display:block;margin-bottom:4px;">TOTAL
              COMPLETED ORDERS</span>
            <span style="font-size:26px;font-weight:800;color:#111827;">382</span>
            <span style="display:block;font-size:11px;color:#16a34a;font-weight:700;margin-top:4px;">+16.1% vs last
              period</span>
          </div>
          <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:14px;padding:20px;">
            <span
              style="font-size:11px;font-weight:800;color:#8C827A;text-transform:uppercase;letter-spacing:0.1em;display:block;margin-bottom:4px;">AVERAGE
              ORDER VALUE</span>
            <span style="font-size:26px;font-weight:800;color:#111827;">\u20A638,874</span>
            <span style="display:block;font-size:11px;color:#16a34a;font-weight:700;margin-top:4px;">+5.8%</span>
          </div>
          <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:14px;padding:20px;">
            <span
              style="font-size:11px;font-weight:800;color:#8C827A;text-transform:uppercase;letter-spacing:0.1em;display:block;margin-bottom:4px;">REPEAT
              BUYER RATE</span>
            <span style="font-size:26px;font-weight:800;color:#111827;">42.6%</span>
            <span style="display:block;font-size:11px;color:#16a34a;font-weight:700;margin-top:4px;">+3.1%</span>
          </div>
        </div>

        <!-- Regional Distribution & Top Products -->
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(360px, 1fr));gap:24px;">
          <!-- Regional Breakdown -->
          <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:16px;padding:24px;">
            <h3 style="font-size:18px;font-weight:800;color:#111827;margin:0 0 16px;">Regional Distribution</h3>
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div>
                <div
                  style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:4px;">
                  <span>Lagos Hub (Victoria Island, Lekki, Ikeja)</span>
                  <span>\u20A68,613,000 (58%)</span>
                </div>
                <div style="width:100%;height:8px;background:#F0ECE6;border-radius:9999px;overflow:hidden;">
                  <div style="width:58%;height:100%;background:#5F0819;border-radius:9999px;"></div>
                </div>
              </div>
              <div>
                <div
                  style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:4px;">
                  <span>Abuja Central & FCT</span>
                  <span>\u20A63,267,000 (22%)</span>
                </div>
                <div style="width:100%;height:8px;background:#F0ECE6;border-radius:9999px;overflow:hidden;">
                  <div style="width:22%;height:100%;background:#8f6a3b;border-radius:9999px;"></div>
                </div>
              </div>
              <div>
                <div
                  style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:4px;">
                  <span>Port Harcourt & Niger Delta</span>
                  <span>\u20A61,782,000 (12%)</span>
                </div>
                <div style="width:100%;height:8px;background:#F0ECE6;border-radius:9999px;overflow:hidden;">
                  <div style="width:12%;height:100%;background:#C5A880;border-radius:9999px;"></div>
                </div>
              </div>
              <div>
                <div
                  style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:4px;">
                  <span>Kano & Northern Hub</span>
                  <span>\u20A6742,500 (5%)</span>
                </div>
                <div style="width:100%;height:8px;background:#F0ECE6;border-radius:9999px;overflow:hidden;">
                  <div style="width:5%;height:100%;background:#E2B29F;border-radius:9999px;"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Discreet Logistics Metrics -->
          <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:16px;padding:24px;">
            <h3 style="font-size:18px;font-weight:800;color:#111827;margin:0 0 16px;">Discreet Logistics Protocol Health
            </h3>
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div
                style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:#FAF8F5;border-radius:8px;">
                <div>
                  <strong style="font-size:13px;color:#111827;display:block;">On-Time Hub Dispatch</strong>
                  <span style="font-size:11px;color:#8C827A;">Orders packaged & assigned to rider</span>
                </div>
                <span style="font-size:18px;font-weight:800;color:#15803d;">98.4%</span>
              </div>
              <div
                style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:#FAF8F5;border-radius:8px;">
                <div>
                  <strong style="font-size:13px;color:#111827;display:block;">Zero Tamper Breach</strong>
                  <span style="font-size:11px;color:#8C827A;">Unmarked tamper-evident seals intact</span>
                </div>
                <span style="font-size:18px;font-weight:800;color:#15803d;">100%</span>
              </div>
              <div
                style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:#FAF8F5;border-radius:8px;">
                <div>
                  <strong style="font-size:13px;color:#111827;display:block;">Average Fulfillment Velocity</strong>
                  <span style="font-size:11px;color:#8C827A;">From Paystack payment to client handoff</span>
                </div>
                <span style="font-size:18px;font-weight:800;color:#5F0819;">4.2 hrs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      }

      <!-- ====================================================
           SECTION: ADMIN USERS
           ==================================================== -->
      @if (activeSection() === 'users') {
      <div class="admin-view-wrap">
        <div
          style="display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px;flex-wrap:wrap;">
          <div>
            <h1
              style="font-size:28px;font-weight:700;color:#111827;margin:0;font-family:var(--font-display, 'Playfair Display', serif);">
              Admin Users
            </h1>
            <p style="font-size:13px;color:#6B7280;margin:4px 0 0;">
              Manage administrator access, roles, and security permissions.
            </p>
          </div>
          <button type="button" (click)="openUserModal()"
            style="display:flex;align-items:center;gap:6px;padding:8px 16px;border-radius:8px;border:none;background:#5F0819;color:#FFFFFF;font-size:12px;font-weight:700;cursor:pointer;">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" stroke-width="2">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            + Add Admin User
          </button>
        </div>

        <!-- Users Table -->
        <div
          style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:12px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
          <table style="width:100%;border-collapse:collapse;font-size:12.5px;text-align:left;">
            <thead>
              <tr
                style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#8C827A;font-size:10.5px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;">
                <th style="padding:12px 16px;">ADMINISTRATOR</th>
                <th style="padding:12px 16px;">EMAIL ADDRESS</th>
                <th style="padding:12px 16px;">ASSIGNED ROLE</th>
                <th style="padding:12px 16px;">LAST LOGIN</th>
                <th style="padding:12px 16px;">STATUS</th>
                <th style="padding:12px 16px;text-align:right;">ACTION</th>
              </tr>
            </thead>
            <tbody>
              @for (u of filteredAdminUsers(); track u.id) {
              <tr style="border-bottom:1px solid #F0ECE6;">
                <td style="padding:14px 16px;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    <div
                      style="width:32px;height:32px;border-radius:50%;background:#E2B29F;color:#3B040F;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center;">
                      {{ u.name.charAt(0) }}
                    </div>
                    <strong style="color:#111827;font-size:13px;">{{ u.name }}</strong>
                  </div>
                </td>
                <td style="padding:14px 16px;color:#4A4440;">{{ u.email }}</td>
                <td style="padding:14px 16px;">
                  <span
                    style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:4px;background:#FAF7F2;border:1px solid #E6E1DA;color:#5F0819;">
                    {{ u.role }}
                  </span>
                </td>
                <td style="padding:14px 16px;color:#8C827A;font-size:11.5px;">{{ u.lastLogin }}</td>
                <td style="padding:14px 16px;">
                  <button type="button" (click)="toggleUserStatus(u.id)"
                    style="padding:2px 8px;border-radius:9999px;font-size:10.5px;font-weight:700;border:none;cursor:pointer;"
                    [style.background]="u.status === 'Active' ? '#dcfce7' : '#fee2e2'"
                    [style.color]="u.status === 'Active' ? '#166534' : '#991b1b'">
                    {{ u.status }}
                  </button>
                </td>
                <td style="padding:14px 16px;text-align:right;">
                  <div style="display:flex;align-items:center;justify-content:flex-end;gap:6px;">
                    <button type="button" (click)="openUserModal(u)"
                      style="padding:4px 10px;border-radius:6px;border:1px solid #D1D5DB;background:#FFFFFF;color:#111827;font-size:11px;font-weight:700;cursor:pointer;">
                      Edit
                    </button>
                    <button type="button" (click)="deleteUser(u.id)"
                      style="padding:4px 8px;border-radius:6px;border:1px solid #fee2e2;background:#FFFFFF;color:#dc2626;font-size:11px;cursor:pointer;">
                      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" stroke-width="2">
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
      }

      <!-- ====================================================
           SECTION: ROLES & PERMISSIONS
           ==================================================== -->
      @if (activeSection() === 'roles-permissions') {
      <div class="admin-view-wrap">
        <div style="margin-bottom:24px;">
          <h1
            style="font-size:28px;font-weight:700;color:#111827;margin:0;font-family:var(--font-display, 'Playfair Display', serif);">
            Roles & Permissions
          </h1>
          <p style="font-size:13px;color:#6B7280;margin:4px 0 0;">
            Configure access control levels and section visibility across the admin portal.
          </p>
        </div>

        <!-- Roles selection pills -->
        <div style="display:flex;gap:10px;margin-bottom:24px;flex-wrap:wrap;">
          @for (r of rolesList(); track r.id; let idx = $index) {
          <button type="button" (click)="selectedRoleIndex.set(idx)"
            [style.background]="selectedRoleIndex() === idx ? '#5F0819' : '#FFFFFF'"
            [style.color]="selectedRoleIndex() === idx ? '#FFFFFF' : '#4A4440'"
            style="padding:8px 18px;border-radius:9999px;border:1px solid #E6E1DA;font-size:12.5px;font-weight:700;cursor:pointer;">
            {{ r.name }} ({{ r.assignedCount }})
          </button>
          }
        </div>

        <!-- Permission Matrix for Active Role -->
        <div
          style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:16px;padding:24px;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
          <div
            style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;border-bottom:1px solid #F0ECE6;padding-bottom:14px;">
            <div>
              <h3 style="font-size:18px;font-weight:800;color:#111827;margin:0 0 2px;">
                Permissions for {{ activeRole().name }}
              </h3>
              <span style="font-size:12px;color:#8C827A;">
                Toggle sections that {{ activeRole().name }} may access in the Admin Portal:
              </span>
            </div>
            <button type="button" (click)="saveRolePermissions()"
              style="padding:8px 18px;border-radius:8px;border:none;background:#5F0819;color:#FFFFFF;font-size:12px;font-weight:700;cursor:pointer;">
              Save Changes
            </button>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(240px, 1fr));gap:14px;">
            @for (sec of [
            'Dashboard Overview',
            'Products',
            'Orders',
            'Pages',
            'Reviews',
            'Blog Posts',
            'Distributor Applications',
            'Quote Requests',
            'Contact Inquiries',
            'Business Analytics',
            'Admin Users',
            'Roles & Permissions'
            ]; track sec) {
            <label
              style="display:flex;align-items:center;gap:10px;padding:12px 14px;background:#FAF8F5;border:1px solid #E6E1DA;border-radius:10px;cursor:pointer;">
              <input type="checkbox" [checked]="activeRole().permissions.includes(sec)" (change)="togglePermission(sec)"
                style="width:16px;height:16px;accent-color:#5F0819;" />
              <span style="font-size:12.5px;font-weight:700;color:#111827;">{{ sec }}</span>
            </label>
            }
          </div>
        </div>
      </div>
      }

    </main>
  </div>

  <!-- ====================================================
       MODALS: DISPATCH, PRODUCTS, APPLICATIONS, QUOTES, ETC.
       ==================================================== -->

  <!-- Order Dispatch Modal -->
  @if (isOrderDispatchModalOpen() && selectedOrder()) {
  <div
    style="position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;">
    <div
      style="background:#FFFFFF;border-radius:16px;max-width:540px;width:100%;padding:24px;box-shadow:0 20px 40px rgba(0,0,0,0.2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <h3 style="font-size:18px;font-weight:800;color:#111827;margin:0;">Manage Order #{{ selectedOrder()!.id }}</h3>
        <button type="button" (click)="isOrderDispatchModalOpen.set(false)"
          style="background:none;border:none;font-size:18px;cursor:pointer;">&times;</button>
      </div>
      <div style="font-size:13px;color:#4A4440;display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
        <div>Customer: <strong>{{ selectedOrder()!.customer }}</strong> ({{ selectedOrder()!.customerEmail }})</div>
        <div>Destination: <strong>{{ selectedOrder()!.location }}</strong></div>
        <div>Items: <strong>{{ selectedOrder()!.product }}</strong></div>
        <div>Total: <strong style="color:#5F0819;font-size:15px;">{{ money(selectedOrder()!.total) }}</strong></div>
        <div>Packaging: <span style="color:#16a34a;font-weight:700;">Discreet Tamper-Evident Unmarked Seal</span></div>
      </div>
      <div style="margin-bottom:20px;">
        <label
          style="display:block;font-size:11px;font-weight:800;color:#8C827A;text-transform:uppercase;margin-bottom:6px;">Update
          Status:</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          @for (st of ['Confirmed', 'Processing', 'Packed', 'Shipped', 'Delivered', 'Cancelled']; track st) {
          <button type="button" (click)="updateOrderStatus(selectedOrder()!.id, st)"
            [style.background]="selectedOrder()!.status === st ? '#5F0819' : '#FAF7F2'"
            [style.color]="selectedOrder()!.status === st ? '#FFFFFF' : '#4A4440'"
            style="padding:6px 12px;border-radius:6px;border:1px solid #E6E1DA;font-size:12px;font-weight:700;cursor:pointer;">
            {{ st }}
          </button>
          }
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;">
        <button type="button" (click)="isOrderDispatchModalOpen.set(false)"
          style="padding:8px 18px;border-radius:8px;background:#5F0819;color:#FFFFFF;border:none;font-weight:700;cursor:pointer;">
          Close & Save
        </button>
      </div>
    </div>
  </div>
  }

  <!-- Add / Edit Product Modal -->
  @if (isProductEditModalOpen()) {
  <div
    style="position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;">
    <div
      style="background:#FFFFFF;border-radius:16px;max-width:540px;width:100%;padding:24px;box-shadow:0 20px 40px rgba(0,0,0,0.2);max-height:90vh;overflow-y:auto;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <h3 style="font-size:18px;font-weight:800;color:#111827;margin:0;">
          {{ selectedProduct() ? 'Edit Product' : 'Add New Product' }}
        </h3>
        <button type="button" (click)="isProductEditModalOpen.set(false)"
          style="background:none;border:none;font-size:18px;cursor:pointer;">&times;</button>
      </div>
      <form (submit)="saveProduct(); $event.preventDefault()" style="display:flex;flex-direction:column;gap:14px;">
        <div>
          <label style="display:block;font-size:11.5px;font-weight:700;color:#374151;margin-bottom:4px;">Product
            Name</label>
          <input type="text" [(ngModel)]="editingProductForm.name" name="name" required
            style="width:100%;height:38px;padding:0 12px;border:1px solid #D1D5DB;border-radius:8px;font-size:13px;" />
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div>
            <label
              style="display:block;font-size:11.5px;font-weight:700;color:#374151;margin-bottom:4px;">Category</label>
            <select [(ngModel)]="editingProductForm.category" name="category"
              style="width:100%;height:38px;padding:0 12px;border:1px solid #D1D5DB;border-radius:8px;font-size:13px;">
              <option value="condoms">Condoms & Prophylactics</option>
              <option value="lubricants">Lubricants & Gels</option>
              <option value="wellness">Sexual Wellness</option>
              <option value="feminine">Feminine Care</option>
              <option value="bundles">Bundles</option>
            </select>
          </div>
          <div>
            <label style="display:block;font-size:11.5px;font-weight:700;color:#374151;margin-bottom:4px;">Price
              (\u20A6)</label>
            <input type="number" [(ngModel)]="editingProductForm.price" name="price" required
              style="width:100%;height:38px;padding:0 12px;border:1px solid #D1D5DB;border-radius:8px;font-size:13px;" />
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div>
            <label style="display:block;font-size:11.5px;font-weight:700;color:#374151;margin-bottom:4px;">SKU
              Code</label>
            <input type="text" [(ngModel)]="editingProductForm.sku" name="sku"
              style="width:100%;height:38px;padding:0 12px;border:1px solid #D1D5DB;border-radius:8px;font-size:13px;" />
          </div>
          <div>
            <label style="display:block;font-size:11.5px;font-weight:700;color:#374151;margin-bottom:4px;">Stock
              Units</label>
            <input type="number" [(ngModel)]="editingProductForm.stockCount" name="stockCount"
              style="width:100%;height:38px;padding:0 12px;border:1px solid #D1D5DB;border-radius:8px;font-size:13px;" />
          </div>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:10px;">
          <button type="button" (click)="isProductEditModalOpen.set(false)"
            style="padding:8px 16px;border-radius:8px;border:1px solid #D1D5DB;background:#FFFFFF;font-weight:700;cursor:pointer;">Cancel</button>
          <button type="submit"
            style="padding:8px 20px;border-radius:8px;border:none;background:#5F0819;color:#FFFFFF;font-weight:700;cursor:pointer;">Save
            Product</button>
        </div>
      </form>
    </div>
  </div>
  }

  <!-- Distributor Application Details Modal -->
  @if (selectedApplication()) {
  <div
    style="position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;">
    <div
      style="background:#FFFFFF;border-radius:16px;max-width:540px;width:100%;padding:24px;box-shadow:0 20px 40px rgba(0,0,0,0.2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <h3 style="font-size:18px;font-weight:800;color:#111827;margin:0;">{{ selectedApplication()!.company }}</h3>
        <button type="button" (click)="selectedApplication.set(null)"
          style="background:none;border:none;font-size:18px;cursor:pointer;">&times;</button>
      </div>
      <div style="font-size:13px;color:#4A4440;display:flex;flex-direction:column;gap:10px;margin-bottom:20px;">
        <div>Applicant: <strong>{{ selectedApplication()!.applicant }}</strong></div>
        <div>Email: <strong>{{ selectedApplication()!.email }}</strong> \xB7 Phone: <strong>{{ selectedApplication()!.phone
            }}</strong></div>
        <div>Location: <strong>{{ selectedApplication()!.location }} ({{ selectedApplication()!.territory }})</strong>
        </div>
        <div>Category: <strong>{{ selectedApplication()!.category }}</strong></div>
        <div>Estimated Monthly Volume: <strong style="color:#5F0819;font-size:15px;">{{
            selectedApplication()!.monthlyVolume }}</strong></div>
        <div>CAC Reg: <code>{{ selectedApplication()!.cac }}</code></div>
        <div style="background:#FAF8F5;padding:12px;border-radius:8px;border:1px solid #E6E1DA;margin-top:6px;">
          <span style="font-weight:700;display:block;margin-bottom:4px;font-size:11.5px;color:#8C827A;">Applicant
            Proposal Notes:</span>
          "{{ selectedApplication()!.notes }}"
        </div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:10px;">
        <button type="button" (click)="rejectApplication(selectedApplication()!)"
          style="padding:8px 16px;border-radius:8px;border:1px solid #fee2e2;background:#FFFFFF;color:#dc2626;font-weight:700;cursor:pointer;">Reject</button>
        <button type="button" (click)="approveApplication(selectedApplication()!)"
          style="padding:8px 20px;border-radius:8px;border:none;background:#15803d;color:#FFFFFF;font-weight:700;cursor:pointer;">Approve
          Partnership</button>
      </div>
    </div>
  </div>
  }

  <!-- Reply Contact Inquiry Modal -->
  @if (isReplyModalOpen() && selectedInquiry()) {
  <div
    style="position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;">
    <div
      style="background:#FFFFFF;border-radius:16px;max-width:540px;width:100%;padding:24px;box-shadow:0 20px 40px rgba(0,0,0,0.2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <h3 style="font-size:18px;font-weight:800;color:#111827;margin:0;">Reply to {{ selectedInquiry()!.customer }}
        </h3>
        <button type="button" (click)="isReplyModalOpen.set(false)"
          style="background:none;border:none;font-size:18px;cursor:pointer;">&times;</button>
      </div>
      <div style="font-size:12px;color:#8C827A;margin-bottom:12px;">Subject: <strong>{{ selectedInquiry()!.subject
          }}</strong> \xB7 Recipient: <strong>{{ selectedInquiry()!.email }}</strong></div>
      <textarea [(ngModel)]="replyMessageText" rows="6"
        style="width:100%;padding:12px;border:1px solid #D1D5DB;border-radius:8px;font-size:13px;outline:none;margin-bottom:16px;"></textarea>
      <div style="display:flex;justify-content:flex-end;gap:10px;">
        <button type="button" (click)="isReplyModalOpen.set(false)"
          style="padding:8px 16px;border-radius:8px;border:1px solid #D1D5DB;background:#FFFFFF;font-weight:700;cursor:pointer;">Cancel</button>
        <button type="button" (click)="sendInquiryReply()"
          style="padding:8px 20px;border-radius:8px;border:none;background:#5F0819;color:#FFFFFF;font-weight:700;cursor:pointer;">Send
          Reply via Lagos Hub</button>
      </div>
    </div>
  </div>
  }

  <!-- Toast Notification Pill -->
  @if (adminToast()) {
  <div
    style="position:fixed;bottom:24px;right:24px;background:#3B040F;color:#FAF7F2;padding:12px 20px;border-radius:10px;box-shadow:0 10px 25px rgba(0,0,0,0.25);font-size:13px;font-weight:700;display:flex;align-items:center;gap:10px;z-index:999;border:1px solid #E2B29F;animation:fade-in 0.2s;">
    <span style="width:8px;height:8px;border-radius:50%;background:#22c55e;"></span>
    <span>{{ adminToast() }}</span>
  </div>
  }
</div>
`, styles: ["/* projects/admin/src/app/layout/admin-shell.component.css */\n.admin-layout-root {\n  min-height: 100vh;\n  background: #F7F5F0;\n  display: flex;\n  flex-direction: column;\n  color: #2C2623;\n  font-family: var(--font-sans);\n}\n.admin-topbar {\n  height: 70px;\n  background: #3B040F;\n  color: #FAF7F2;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 0 24px;\n  position: sticky;\n  top: 0;\n  z-index: 40;\n  border-bottom: 1px solid rgba(250, 247, 242, 0.12);\n  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);\n}\n.admin-topbar-left {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n}\n.admin-mobile-toggle {\n  display: none;\n  background: transparent;\n  border: 0;\n  color: #FAF7F2;\n  cursor: pointer;\n}\n.admin-topbar-brand {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  text-decoration: none;\n}\n.admin-brand-logo {\n  height: 42px;\n  max-width: 110px;\n  object-fit: contain;\n  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2));\n}\n.admin-portal-tag {\n  background: rgba(226, 178, 159, 0.2);\n  color: #E2B29F;\n  border: 1px solid rgba(226, 178, 159, 0.35);\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.14em;\n  padding: 3px 8px;\n  border-radius: 4px;\n}\n.admin-store-status {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 11px;\n  color: rgba(250, 247, 242, 0.75);\n  border-left: 1px solid rgba(250, 247, 242, 0.15);\n  padding-left: 16px;\n}\n.admin-status-dot {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: #22c55e;\n  box-shadow: 0 0 8px #22c55e;\n}\n.admin-topbar-center {\n  flex: 1;\n  max-width: 420px;\n  margin: 0 24px;\n}\n.admin-search-wrap {\n  position: relative;\n  width: 100%;\n}\n.admin-search-icon {\n  position: absolute;\n  left: 14px;\n  top: 12px;\n  width: 16px;\n  height: 16px;\n  color: rgba(250, 247, 242, 0.5);\n}\n.admin-search-input {\n  width: 100%;\n  height: 40px;\n  background: rgba(250, 247, 242, 0.08);\n  border: 1px solid rgba(250, 247, 242, 0.16);\n  border-radius: 6px;\n  padding-left: 40px;\n  padding-right: 14px;\n  font-size: 12px;\n  color: #FAF7F2;\n  outline: none;\n  transition: all 0.2s;\n}\n.admin-search-input::placeholder {\n  color: rgba(250, 247, 242, 0.45);\n}\n.admin-search-input:focus {\n  background: rgba(250, 247, 242, 0.15);\n  border-color: #E2B29F;\n}\n.admin-topbar-right {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.admin-storefront-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11px;\n  font-weight: 700;\n  color: #FAF7F2;\n  background: rgba(250, 247, 242, 0.1);\n  border: 1px solid rgba(250, 247, 242, 0.18);\n  padding: 7px 12px;\n  border-radius: 4px;\n  text-decoration: none;\n  transition: background 0.15s;\n}\n.admin-storefront-link:hover {\n  background: rgba(250, 247, 242, 0.2);\n}\n.admin-notification-wrap {\n  position: relative;\n}\n.admin-icon-btn {\n  position: relative;\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: rgba(250, 247, 242, 0.08);\n  border: 1px solid rgba(250, 247, 242, 0.14);\n  color: #FAF7F2;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.admin-badge-indicator {\n  position: absolute;\n  top: -3px;\n  right: -3px;\n  background: #e11d48;\n  color: #fff;\n  font-size: 9px;\n  font-weight: 800;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.admin-dropdown-menu {\n  position: absolute;\n  top: calc(100% + 8px);\n  right: 0;\n  width: 280px;\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 8px;\n  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.2);\n  color: #2C2623;\n  z-index: 50;\n  overflow: hidden;\n}\n.admin-dropdown-header {\n  padding: 12px 14px;\n  background: #FAF7F2;\n  border-bottom: 1px solid #E6E1DA;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 12px;\n}\n.admin-dropdown-list {\n  display: flex;\n  flex-direction: column;\n}\n.admin-dropdown-item {\n  display: flex;\n  gap: 10px;\n  padding: 12px 14px;\n  border-bottom: 1px solid #F0ECE4;\n}\n.admin-user-pill {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: rgba(0, 0, 0, 0.25);\n  border: 1px solid rgba(250, 247, 242, 0.15);\n  padding: 4px 6px 4px 10px;\n  border-radius: 9999px;\n}\n.admin-avatar {\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background: #E2B29F;\n  color: #3B040F;\n  font-size: 11px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.admin-user-meta {\n  display: flex;\n  flex-direction: column;\n  line-height: 1.15;\n}\n.admin-user-name {\n  font-size: 12px;\n  font-weight: 700;\n  color: #FAF7F2;\n}\n.admin-user-role {\n  font-size: 10px;\n  color: #E2B29F;\n}\n.admin-logout-btn {\n  background: transparent;\n  border: 0;\n  color: rgba(250, 247, 242, 0.7);\n  cursor: pointer;\n  padding: 4px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  transition: color 0.15s;\n}\n.admin-logout-btn:hover {\n  color: #f87171;\n}\n.admin-main-container {\n  display: grid;\n  grid-template-columns: 260px minmax(0, 1fr);\n  min-height: calc(100vh - 70px);\n}\n.admin-sidebar {\n  background: #FAF7F2;\n  border-right: 1px solid #E6E1DA;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  padding: 0;\n  position: sticky;\n  top: 70px;\n  height: calc(100vh - 70px);\n  overflow: hidden;\n  z-index: 30;\n}\n.admin-sidebar-nav {\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 20px 14px 16px;\n  scrollbar-width: thin;\n  scrollbar-color: #E6E1DA transparent;\n}\n.admin-sidebar-nav::-webkit-scrollbar {\n  width: 5px;\n}\n.admin-sidebar-nav::-webkit-scrollbar-track {\n  background: transparent;\n}\n.admin-sidebar-nav::-webkit-scrollbar-thumb {\n  background: #E6E1DA;\n  border-radius: 4px;\n}\n.admin-sidebar-nav::-webkit-scrollbar-thumb:hover {\n  background: #8C827A;\n}\n.admin-nav-group-title {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: #8C827A;\n  margin: 16px 12px 8px;\n}\n.admin-nav-group-title:first-child {\n  margin-top: 0;\n}\n.admin-nav-item {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 9px 12px;\n  border-radius: 6px;\n  border: 0;\n  background: transparent;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: #4A4440;\n  cursor: pointer;\n  text-align: left;\n  transition: all 0.15s ease;\n  margin-bottom: 2px;\n  text-decoration: none;\n}\n.admin-nav-item:hover {\n  background: #EFE8DE;\n  color: #5F0819;\n  text-decoration: none;\n}\n.admin-nav-item.is-active {\n  background: #5F0819;\n  color: #FAF7F2;\n  box-shadow: 0 2px 8px rgba(95, 8, 25, 0.2);\n  font-weight: 700;\n}\n.admin-nav-item.is-active .admin-nav-icon {\n  color: #E2B29F;\n}\n.admin-nav-badge {\n  margin-left: auto;\n  font-size: 10px;\n  font-weight: 800;\n  padding: 2px 6px;\n  border-radius: 9999px;\n  background: #FAF7F2;\n  color: #5F0819;\n}\n.admin-nav-item.is-active .admin-nav-badge {\n  background: rgba(250, 247, 242, 0.2);\n  color: #FAF7F2;\n}\n.admin-sidebar-footer {\n  flex-shrink: 0;\n  padding: 14px 14px 16px;\n  border-top: 1px solid #E6E1DA;\n  margin-top: 0;\n  background: #FAF7F2;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  position: relative;\n  z-index: 10;\n  box-shadow: 0 -4px 12px rgba(42, 36, 33, 0.03);\n}\n.admin-system-info {\n  font-size: 11px;\n  display: flex;\n  flex-direction: column;\n}\n.admin-system-label {\n  font-weight: 700;\n  color: #5F0819;\n}\n.admin-system-status {\n  color: #16a34a;\n  font-size: 10px;\n  font-weight: 600;\n}\n.admin-sidebar-logout-btn {\n  width: 100%;\n  font-size: 11.5px;\n  font-weight: 600;\n  color: #4A4440;\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 6px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  transition: all 0.15s ease;\n}\n.admin-sidebar-logout-btn:hover {\n  background: #FAF2F2;\n  border-color: #E2B29F;\n  color: #5F0819;\n}\n.admin-switch-customer-btn {\n  width: 100%;\n  font-size: 11px;\n}\n.admin-content-area {\n  padding: 32px 36px;\n  overflow-y: auto;\n}\n.admin-view-header {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 20px;\n  margin-bottom: 28px;\n}\n.admin-view-eyebrow {\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.16em;\n  text-transform: uppercase;\n  color: #5F0819;\n  display: block;\n  margin-bottom: 6px;\n}\n.admin-view-title {\n  font-family: var(--font-display);\n  font-size: 32px;\n  font-weight: 600;\n  color: #2C2623;\n  margin: 0 0 6px;\n  line-height: 1.2;\n}\n.admin-view-sub {\n  font-size: 14px;\n  color: #8C827A;\n  margin: 0;\n}\n.admin-view-actions {\n  display: flex;\n  gap: 10px;\n  flex-shrink: 0;\n}\n.admin-action-btn {\n  height: 40px;\n  font-size: 12px;\n  font-weight: 600;\n}\n.admin-action-primary-btn {\n  height: 40px;\n  background: #5F0819;\n  color: #FAF7F2;\n  font-size: 12px;\n  font-weight: 700;\n  border-radius: 4px;\n}\n.admin-action-primary-btn:hover {\n  background: #4a0614;\n}\n.nigson-kpi-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 20px;\n  margin-bottom: 32px;\n}\n@media (max-width: 1200px) {\n  .nigson-kpi-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 640px) {\n  .nigson-kpi-grid {\n    grid-template-columns: 1fr;\n    gap: 14px;\n  }\n}\n.nigson-kpi-card {\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 18px;\n  padding: 22px 24px;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.03);\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  min-height: 120px;\n  cursor: pointer;\n  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);\n  text-decoration: none;\n  position: relative;\n  font-family: var(--font-sans);\n}\n.nigson-kpi-card:hover {\n  border-color: #C5A880;\n  box-shadow: 0 10px 25px -5px rgba(95, 8, 25, 0.08), 0 8px 10px -6px rgba(95, 8, 25, 0.04);\n  transform: translateY(-2px);\n}\n.nigson-kpi-info {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  height: 100%;\n}\n.nigson-kpi-label {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.12em;\n  color: #8C827A;\n  line-height: 1.25;\n  margin-bottom: 6px;\n  font-family: var(--font-sans);\n}\n.nigson-kpi-value {\n  font-size: 32px;\n  font-weight: 700;\n  color: #2C2623;\n  letter-spacing: -0.02em;\n  line-height: 1.1;\n  font-family: var(--font-display);\n}\n.nigson-kpi-sub {\n  font-size: 13px;\n  font-weight: 500;\n  color: #8C827A;\n  margin-top: 5px;\n  line-height: 1.2;\n  font-family: var(--font-sans);\n}\n.nigson-kpi-icon-wrap {\n  width: 48px;\n  height: 48px;\n  border-radius: 50%;\n  background: rgba(95, 8, 25, 0.08);\n  color: #5F0819;\n  border: 1px solid rgba(197, 168, 128, 0.3);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  margin-left: 12px;\n  transition: transform 0.2s ease, background-color 0.2s ease;\n}\n.nigson-kpi-card:hover .nigson-kpi-icon-wrap {\n  transform: scale(1.06);\n  background: rgba(95, 8, 25, 0.14);\n}\n.admin-kpi-grid,\n.admin-summary-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 18px;\n  margin-bottom: 28px;\n}\n.admin-kpi-card,\n.admin-summary-card {\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 10px;\n  padding: 20px 22px;\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 12px;\n  cursor: pointer;\n  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n  position: relative;\n  text-align: left;\n  text-decoration: none;\n}\n.admin-kpi-card:hover,\n.admin-summary-card:hover {\n  border-color: #C5A880;\n  box-shadow: 0 8px 24px rgba(95, 8, 25, 0.07);\n  transform: translateY(-2px);\n  text-decoration: none;\n}\n.admin-kpi-top,\n.admin-summary-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.admin-summary-icon {\n  width: 38px;\n  height: 38px;\n  border-radius: 8px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.admin-kpi-title,\n.admin-summary-label {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #8C827A;\n  margin-bottom: 4px;\n  display: block;\n}\n.admin-kpi-pill,\n.admin-summary-pill {\n  font-size: 10.5px;\n  font-weight: 800;\n  padding: 3px 8px;\n  border-radius: 9999px;\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n}\n.admin-kpi-pill.is-positive,\n.admin-summary-pill.is-positive {\n  background: #ecfdf5;\n  color: #047857;\n  border: 1px solid #d1fae5;\n}\n.admin-kpi-pill.is-neutral,\n.admin-summary-pill.is-neutral {\n  background: #FAF7F2;\n  color: #5F0819;\n  border: 1px solid #E6E1DA;\n}\n.admin-kpi-pill.is-warning,\n.admin-summary-pill.is-warning {\n  background: #fffbeb;\n  color: #b45309;\n  border: 1px solid #fef3c7;\n}\n.admin-kpi-pill.is-accent,\n.admin-summary-pill.is-accent {\n  background: #fdf8f4;\n  color: #8f6a3b;\n  border: 1px solid #E2B29F;\n}\n.admin-kpi-number,\n.admin-summary-metric {\n  font-family: var(--font-display);\n  font-size: 26px;\n  font-weight: 700;\n  color: #2C2623;\n  margin: 0 0 6px;\n  line-height: 1.15;\n  letter-spacing: -0.01em;\n}\n.admin-kpi-sub,\n.admin-summary-sub {\n  font-size: 11.5px;\n  color: #8C827A;\n  line-height: 1.45;\n  border-top: 1px solid #F5F2EB;\n  padding-top: 10px;\n  margin-top: auto;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.admin-two-col-grid {\n  display: grid;\n  grid-template-columns: 1.55fr 1fr;\n  gap: 24px;\n  align-items: start;\n  margin-bottom: 32px;\n}\n.admin-card {\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 10px;\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);\n  overflow: hidden;\n}\n.admin-card-header {\n  padding: 20px 24px;\n  border-bottom: 1px solid #E6E1DA;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.admin-card-title {\n  font-family: var(--font-display);\n  font-size: 18px;\n  font-weight: 600;\n  color: #2C2623;\n  margin: 0;\n  line-height: 1.25;\n}\n.admin-card-sub {\n  font-size: 12px;\n  color: #8C827A;\n  display: block;\n  margin-top: 2px;\n}\n.admin-link-btn {\n  font-size: 12px;\n  font-weight: 700;\n  color: #5F0819;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  text-decoration: none;\n  cursor: pointer;\n  transition: all 0.15s;\n}\n.admin-link-btn:hover {\n  color: #3B040F;\n  text-decoration: underline;\n}\n.admin-table-wrap {\n  overflow-x: auto;\n}\n.admin-table {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: left;\n  font-size: 13px;\n}\n.admin-table th {\n  background: #FAF7F2;\n  padding: 12px 20px;\n  font-size: 10.5px;\n  font-weight: 800;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  color: #5F0819;\n  border-bottom: 1px solid #E6E1DA;\n  white-space: nowrap;\n}\n.admin-table td {\n  padding: 13px 20px;\n  border-bottom: 1px solid #F0ECE4;\n  color: #4A4440;\n  vertical-align: middle;\n}\n.admin-table tr:hover td {\n  background: #FAF7F2;\n}\n.admin-table tr:last-child td {\n  border-bottom: 0;\n}\n.admin-status-badge {\n  display: inline-flex;\n  align-items: center;\n  font-size: 11px;\n  font-weight: 700;\n  padding: 3px 9px;\n  border-radius: 9999px;\n  white-space: nowrap;\n}\n.admin-status-badge.is-success,\n.admin-status-badge.is-packing {\n  background: #ecfdf5;\n  color: #065f46;\n  border: 1px solid #a7f3d0;\n}\n.admin-status-badge.is-transit {\n  background: #f0f9ff;\n  color: #0369a1;\n  border: 1px solid #bae6fd;\n}\n.admin-status-badge.is-delivered {\n  background: #f5f5f4;\n  color: #57534e;\n  border: 1px solid #e7e5e4;\n}\n.admin-status-badge.is-warning {\n  background: #fffbeb;\n  color: #92400e;\n  border: 1px solid #fde68a;\n}\n.admin-status-badge.is-neutral {\n  background: #f4ebe1;\n  color: #5F0819;\n  border: 1px solid #e6dacf;\n}\n.admin-discreet-tag {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 11px;\n  font-weight: 600;\n  color: #5F0819;\n  background: rgba(95, 8, 25, 0.06);\n  padding: 3px 8px;\n  border-radius: 4px;\n}\n.admin-table-footer-strip {\n  padding: 12px 24px;\n  background: #FAF7F2;\n  border-top: 1px solid #E6E1DA;\n  font-size: 11px;\n  color: #6B5E59;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.account-site-shell {\n  overflow-x: visible !important;\n  overflow: visible !important;\n}\n@media (min-width: 1024px) {\n  .account-sticky-sidebar {\n    position: -webkit-sticky;\n    position: sticky;\n    top: 104px;\n    align-self: start;\n    z-index: 20;\n    max-height: calc(100vh - 120px);\n    overflow-y: auto;\n    scrollbar-width: thin;\n    scrollbar-color: #E6E1DA transparent;\n  }\n}\n.admin-activity-wrap {\n  padding: 12px 18px;\n  display: flex;\n  flex-direction: column;\n}\n.admin-activity-item {\n  position: relative;\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 12px 10px;\n  border-radius: 8px;\n  transition: background 0.15s ease;\n}\n.admin-activity-item:hover {\n  background: #FAF7F2;\n}\n.admin-activity-node {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  flex-shrink: 0;\n}\n.admin-activity-icon {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  z-index: 2;\n  border: 1px solid rgba(0, 0, 0, 0.06);\n}\n.admin-activity-line {\n  position: absolute;\n  top: 34px;\n  bottom: -14px;\n  width: 1.5px;\n  background: #E6E1DA;\n  z-index: 1;\n}\n.admin-activity-item:last-child .admin-activity-line {\n  display: none;\n}\n.admin-activity-body {\n  flex: 1;\n  min-width: 0;\n}\n.admin-activity-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 2px;\n}\n.admin-activity-title {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: #2C2623;\n  margin: 0;\n  line-height: 1.3;\n}\n.admin-activity-time {\n  font-size: 11px;\n  color: #8C827A;\n  white-space: nowrap;\n}\n.admin-activity-detail {\n  font-size: 11.5px;\n  color: #6B5E59;\n  line-height: 1.45;\n  margin: 0 0 6px;\n}\n.admin-activity-action-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 700;\n  color: #5F0819;\n  background: rgba(95, 8, 25, 0.06);\n  padding: 3px 9px;\n  border-radius: 4px;\n  border: 1px solid rgba(95, 8, 25, 0.14);\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.admin-activity-action-btn:hover {\n  background: #5F0819;\n  color: #FAF7F2;\n  border-color: #5F0819;\n}\n.admin-activity-footer {\n  padding: 12px 20px;\n  background: #FAF7F2;\n  border-top: 1px solid #E6E1DA;\n  font-size: 11px;\n  color: #8C827A;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n.admin-pages-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}\n@media (max-width: 1100px) {\n  .admin-pages-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 680px) {\n  .admin-pages-grid {\n    grid-template-columns: 1fr;\n  }\n}\n.admin-page-card {\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 10px;\n  padding: 22px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 16px;\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);\n  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n  position: relative;\n}\n.admin-page-card:hover {\n  border-color: #C5A880;\n  box-shadow: 0 8px 24px rgba(95, 8, 25, 0.06);\n  transform: translateY(-2px);\n}\n.admin-page-card-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 12px;\n}\n.admin-page-card-title-wrap {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  flex: 1;\n}\n.admin-page-card-icon {\n  width: 38px;\n  height: 38px;\n  border-radius: 8px;\n  background: rgba(95, 8, 25, 0.08);\n  color: #5F0819;\n  border: 1px solid rgba(95, 8, 25, 0.12);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.admin-page-card-title {\n  font-family: var(--font-display);\n  font-size: 17px;\n  font-weight: 700;\n  color: #2C2623;\n  margin: 0;\n  line-height: 1.3;\n}\n.admin-page-card-meta {\n  display: flex;\n  flex-direction: column;\n  gap: 9px;\n  padding: 12px 14px;\n  background: #FAF7F2;\n  border: 1px solid #F0ECE4;\n  border-radius: 8px;\n}\n.admin-page-slug-badge {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n}\n.admin-page-stat-row {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 12px;\n  color: #6B5E59;\n}\n.admin-page-card-actions {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-top: auto;\n  padding-top: 4px;\n}\n.admin-page-edit-btn {\n  flex: 1;\n  height: 38px;\n  background: #5F0819 !important;\n  color: #FAF7F2 !important;\n  font-size: 12px;\n  font-weight: 700;\n  border-radius: 6px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  text-decoration: none;\n  transition: all 0.15s ease;\n}\n.admin-page-edit-btn:hover {\n  background: #4a0614 !important;\n  color: #FFFFFF !important;\n  text-decoration: none;\n}\n.admin-page-preview-btn {\n  height: 38px;\n  padding: 0 14px;\n  background: #FFFFFF !important;\n  color: #4A4440 !important;\n  border: 1px solid #E6E1DA !important;\n  font-size: 12px;\n  font-weight: 600;\n  border-radius: 6px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  text-decoration: none;\n  transition: all 0.15s ease;\n}\n.admin-page-preview-btn:hover {\n  background: #FAF7F2 !important;\n  color: #5F0819 !important;\n  border-color: #C5A880 !important;\n  text-decoration: none;\n}\n.admin-cms-search-wrap {\n  position: relative;\n  width: 100%;\n  max-width: 280px;\n}\n.admin-cms-search-input {\n  width: 100%;\n  height: 38px;\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 6px;\n  padding-left: 36px;\n  padding-right: 32px;\n  font-size: 12.5px;\n  color: #2C2623;\n  outline: none;\n  transition: all 0.15s ease;\n}\n.admin-cms-search-input:focus {\n  border-color: #5F0819;\n  box-shadow: 0 0 0 2px rgba(95, 8, 25, 0.1);\n}\n.admin-cms-search-icon {\n  position: absolute;\n  left: 12px;\n  top: 11px;\n  width: 15px;\n  height: 15px;\n  color: #8C827A;\n  pointer-events: none;\n}\n.admin-cms-search-clear {\n  position: absolute;\n  right: 10px;\n  top: 11px;\n  background: transparent;\n  border: 0;\n  color: #8C827A;\n  cursor: pointer;\n  padding: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.admin-cms-search-clear:hover {\n  color: #2C2623;\n}\n.admin-prod-cell {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.admin-prod-thumb-wrap {\n  width: 32px;\n  height: 32px;\n  border-radius: 4px;\n  background: #FAF7F2;\n  border: 1px solid #E6E1DA;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.admin-prod-name {\n  display: block;\n  font-size: 13px;\n  color: #2C2623;\n}\n.admin-priority-list {\n  padding: 16px 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n.admin-priority-item {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 12px;\n  border-radius: 6px;\n  background: #FAF7F2;\n  border: 1px solid #E6E1DA;\n}\n.admin-priority-icon {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.admin-priority-body {\n  flex: 1;\n  font-size: 12px;\n  line-height: 1.4;\n}\n.admin-priority-body strong {\n  display: block;\n  color: #2C2623;\n  margin-bottom: 2px;\n}\n.admin-priority-body p {\n  color: #8C827A;\n  margin: 0;\n}\n.admin-category-cards-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}\n.admin-category-card {\n  background: #FFFFFF;\n  border: 1px solid #E6E1DA;\n  border-radius: 8px;\n  padding: 22px;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: 14px;\n}\n.admin-cat-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.admin-cat-count {\n  font-size: 11px;\n  font-weight: 800;\n  color: #5F0819;\n  background: #FAF7F2;\n  padding: 3px 8px;\n  border-radius: 9999px;\n}\n.admin-cat-name {\n  font-family: var(--font-display);\n  font-size: 18px;\n  font-weight: 600;\n  color: #2C2623;\n  margin: 0;\n}\n.admin-cat-desc {\n  font-size: 12px;\n  color: #8C827A;\n  margin: 0;\n  line-height: 1.5;\n}\n.admin-cat-footer {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 12px;\n  border-top: 1px solid #F0ECE4;\n}\n.admin-reviews-list {\n  display: flex;\n  flex-direction: column;\n}\n.admin-review-item {\n  padding: 20px 24px;\n  border-bottom: 1px solid #F0ECE4;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.admin-review-top {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n.admin-review-body {\n  font-size: 13px;\n  color: #4A4440;\n  font-style: italic;\n  margin: 0;\n  line-height: 1.6;\n}\n.admin-review-footer {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 6px;\n}\n.admin-gate-screen {\n  min-height: 100vh;\n  background: #3B040F;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  color: #FAF7F2;\n}\n.admin-gate-card {\n  background: #FFFFFF;\n  color: #2C2623;\n  max-width: 480px;\n  width: 100%;\n  border-radius: 12px;\n  padding: 40px;\n  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);\n  text-align: center;\n}\n.admin-gate-logo-wrap {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 20px;\n}\n.admin-gate-logo {\n  height: 52px;\n  width: auto;\n  object-fit: contain;\n}\n.admin-gate-badge {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n  color: #e11d48;\n  background: #ffe4e6;\n  padding: 3px 8px;\n  border-radius: 4px;\n}\n.admin-gate-title {\n  font-family: var(--font-display);\n  font-size: 26px;\n  font-weight: 600;\n  color: #2C2623;\n  margin: 0 0 10px;\n}\n.admin-gate-desc {\n  font-size: 13px;\n  color: #8C827A;\n  line-height: 1.6;\n  margin: 0 0 24px;\n}\n.admin-gate-actions {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.admin-gate-btn-primary {\n  height: 46px;\n  background: #5F0819 !important;\n  color: #FAF7F2 !important;\n  font-weight: 700;\n}\n.admin-gate-btn-secondary {\n  height: 44px;\n}\n.admin-gate-btn-back {\n  font-size: 12px;\n  color: #8C827A;\n}\n@media (max-width: 1200px) {\n  .admin-kpi-grid,\n  .admin-summary-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .admin-category-cards-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n@media (max-width: 992px) {\n  .admin-main-container {\n    grid-template-columns: 1fr;\n  }\n  .admin-sidebar {\n    position: fixed;\n    top: 70px;\n    bottom: 0;\n    left: 0;\n    width: 280px;\n    z-index: 50;\n    transform: translateX(-100%);\n    transition: transform 0.25s ease;\n  }\n  .admin-sidebar.is-open {\n    transform: translateX(0);\n  }\n  .admin-sidebar-backdrop {\n    position: fixed;\n    inset: 70px 0 0 0;\n    background: rgba(0, 0, 0, 0.5);\n    z-index: 45;\n  }\n  .admin-mobile-toggle {\n    display: inline-flex;\n  }\n  .admin-topbar-center {\n    display: none;\n  }\n  .admin-store-status {\n    display: none;\n  }\n  .admin-two-col-grid {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 600px) {\n  .admin-content-area {\n    padding: 24px 16px;\n  }\n  .admin-kpi-grid,\n  .admin-summary-grid {\n    grid-template-columns: 1fr;\n  }\n  .admin-category-cards-grid {\n    grid-template-columns: 1fr;\n  }\n  .admin-view-header {\n    flex-direction: column;\n    align-items: stretch;\n  }\n  .admin-view-actions {\n    flex-direction: column;\n  }\n}\n.admin-page-placeholder {\n  padding: 8px 0 48px;\n}\n.admin-section-heading {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 24px;\n  margin-bottom: 28px;\n}\n.admin-eyebrow {\n  font-size: 10px;\n  font-weight: 800;\n  letter-spacing: .16em;\n  color: #5F0819;\n}\n.admin-section-heading h1 {\n  font: 600 32px/1.1 var(--font-display);\n  color: #111827;\n  margin: 8px 0;\n}\n.admin-section-heading p {\n  font-size: 13px;\n  color: #6b7280;\n}\n.admin-primary-button {\n  border: 0;\n  background: #5F0819;\n  color: #FAF7F2;\n  border-radius: 6px;\n  padding: 12px 18px;\n  font: 700 11px var(--font-sans);\n  text-transform: uppercase;\n  letter-spacing: .08em;\n  cursor: pointer;\n}\n.admin-placeholder-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n  margin-bottom: 20px;\n}\n.admin-placeholder-grid article,\n.admin-placeholder-table {\n  background: #fff;\n  border: 1px solid #E5E7EB;\n  border-radius: 10px;\n  padding: 22px;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, .03);\n}\n.admin-placeholder-icon {\n  display: flex;\n  width: 30px;\n  height: 30px;\n  align-items: center;\n  justify-content: center;\n  background: rgba(95, 8, 25, .08);\n  color: #5F0819;\n  border-radius: 8px;\n  font-weight: 800;\n}\n.admin-placeholder-grid strong {\n  display: block;\n  font-size: 12px;\n  color: #6b7280;\n  margin-top: 18px;\n}\n.admin-placeholder-grid b {\n  display: block;\n  color: #111827;\n  font: 600 25px var(--font-display);\n  margin-top: 6px;\n}\n.admin-placeholder-grid small {\n  display: block;\n  color: #9ca3af;\n  font-size: 11px;\n  margin-top: 8px;\n}\n.admin-placeholder-table {\n  min-height: 160px;\n}\n.admin-placeholder-table-head {\n  display: flex;\n  justify-content: space-between;\n  border-bottom: 1px solid #F3F4F6;\n  padding-bottom: 14px;\n  color: #111827;\n}\n.admin-placeholder-table-head span {\n  font-size: 11px;\n  color: #9ca3af;\n}\n.admin-placeholder-table p {\n  font-size: 13px;\n  color: #6b7280;\n  text-align: center;\n  padding: 42px 10px;\n}\n@media (max-width: 700px) {\n  .admin-section-heading {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n  .admin-placeholder-grid {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=admin-shell.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(AdminShellComponent, { className: "AdminShellComponent", filePath: "projects/admin/src/app/layout/admin-shell.component.ts", lineNumber: 126 });
})();

// projects/admin/src/app/app.routes.ts
var ADMIN_ROUTES = [
  { path: "", component: AdminShellComponent },
  { path: "overview", component: AdminShellComponent },
  { path: "products", component: AdminShellComponent },
  { path: "orders", component: AdminShellComponent },
  { path: "categories", component: AdminShellComponent },
  { path: "payments", component: AdminShellComponent },
  { path: "promotions", component: AdminShellComponent },
  { path: "reports", component: AdminShellComponent },
  { path: "settings", component: AdminShellComponent },
  { path: "customers", component: AdminShellComponent },
  { path: "distributors", component: AdminShellComponent },
  { path: "wholesale", component: AdminShellComponent },
  { path: "pages", component: AdminShellComponent },
  { path: "reviews", component: AdminShellComponent },
  { path: "blog", component: AdminShellComponent },
  { path: "distributor-applications", component: AdminShellComponent },
  { path: "quote-requests", component: AdminShellComponent },
  { path: "contact-inquiries", component: AdminShellComponent },
  { path: "business-analytics", component: AdminShellComponent },
  { path: "users", component: AdminShellComponent },
  { path: "roles-permissions", component: AdminShellComponent },
  // Aliases matching historical and sub-path links
  { path: "content", redirectTo: "blog", pathMatch: "full" },
  { path: "quotes", redirectTo: "quote-requests", pathMatch: "full" },
  { path: "contacts", redirectTo: "contact-inquiries", pathMatch: "full" },
  { path: "analytics", redirectTo: "business-analytics", pathMatch: "full" },
  { path: "roles", redirectTo: "roles-permissions", pathMatch: "full" },
  { path: "shop/products", redirectTo: "products", pathMatch: "full" },
  { path: "shop/categories", redirectTo: "products", pathMatch: "full" },
  { path: "shop/reviews", redirectTo: "reviews", pathMatch: "full" },
  { path: "sales/orders", redirectTo: "orders", pathMatch: "full" },
  { path: "sales/payments", redirectTo: "orders", pathMatch: "full" },
  { path: "sales/promotions", redirectTo: "overview", pathMatch: "full" },
  { path: "sales/wholesale", redirectTo: "distributor-applications", pathMatch: "full" },
  { path: "cms/blog", redirectTo: "blog", pathMatch: "full" },
  { path: "cms/pages", redirectTo: "pages", pathMatch: "full" },
  { path: "crm/customers", redirectTo: "orders", pathMatch: "full" },
  { path: "crm/distributors", redirectTo: "distributor-applications", pathMatch: "full" },
  { path: "crm/quotes", redirectTo: "quote-requests", pathMatch: "full" },
  { path: "crm/contacts", redirectTo: "contact-inquiries", pathMatch: "full" },
  { path: "users/roles", redirectTo: "roles-permissions", pathMatch: "full" },
  { path: "users/settings", redirectTo: "roles-permissions", pathMatch: "full" }
];
export {
  ADMIN_ROUTES,
  AdminShellComponent
};
//# sourceMappingURL=Module.js.map
