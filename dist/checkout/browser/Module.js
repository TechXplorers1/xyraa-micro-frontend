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

// projects/checkout/src/app/checkout/checkout.component.ts
import { Component, signal as signal2, inject } from "@angular/core";
import { RouterLink, Router } from "@angular/router";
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
function money(v) {
  return "\u20A6" + v.toLocaleString("en-NG");
}
function productImage(product) {
  if (!product) return "assets/xyraa-hero.jpg";
  if (product.image) return product.image;
  const cat = product.category || "";
  const slug = product.slug || "";
  if (cat === "lubricant" || slug.includes("lubricant") || slug.includes("glide")) return "assets/xyraa-lubricants.jpg";
  if (cat === "protection" || slug.includes("condom")) return "assets/xyraa-protection.jpg";
  if (cat === "mouthwash" || slug.includes("mouthwash")) return "assets/xyraa-wellness.jpg";
  if (cat === "women" || slug.includes("wash") || slug.includes("wipe")) return "assets/xyraa-wellness.jpg";
  if (cat === "men") return "assets/xyraa-protection.jpg";
  if (cat === "desire" || slug.includes("oil")) return "assets/xyraa-hero.jpg";
  return "assets/xyraa-hero.jpg";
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

// projects/checkout/src/app/checkout/checkout.component.ts
import * as i02 from "@angular/core";
import * as i1 from "@angular/forms";
var _forTrack0 = ($index, $item) => $item.slug;
function CheckoutComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " Customer Information ");
  }
}
function CheckoutComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " Discreet Delivery Address ");
  }
}
function CheckoutComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " Payment Method ");
  }
}
function CheckoutComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " \u2713 ");
  }
}
function CheckoutComponent_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " 1 ");
  }
}
function CheckoutComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " \u2713 ");
  }
}
function CheckoutComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " 2 ");
  }
}
function CheckoutComponent_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "form", 14);
    i02.\u0275\u0275listener("submit", function CheckoutComponent_Conditional_29_Template_form_submit_0_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      $event.preventDefault();
      return i02.\u0275\u0275resetView(ctx_r1.setStep(2));
    });
    i02.\u0275\u0275elementStart(1, "h2");
    i02.\u0275\u0275text(2, "Customer Information");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "div", 15)(4, "label");
    i02.\u0275\u0275text(5, "Full name");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "input", 16);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_29_Template_input_ngModelChange_6_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.fullName, $event) || (ctx_r1.form.fullName = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "div", 15)(8, "label");
    i02.\u0275\u0275text(9, "Email address");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(10, "input", 17);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_29_Template_input_ngModelChange_10_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.email, $event) || (ctx_r1.form.email = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(11, "div", 15)(12, "label");
    i02.\u0275\u0275text(13, "Phone number");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "input", 18);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_29_Template_input_ngModelChange_14_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.phone, $event) || (ctx_r1.form.phone = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(15, "div", 19)(16, "button", 20);
    i02.\u0275\u0275text(17, " Continue to Address ");
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(18, "svg", 21);
    i02.\u0275\u0275element(19, "path", 22);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(20, "a", 23);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(21, "svg", 21);
    i02.\u0275\u0275element(22, "path", 24);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(23, " Back to cart ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.fullName);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.email);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.phone);
    i02.\u0275\u0275control();
  }
}
function CheckoutComponent_Conditional_30_For_17_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "option", 29);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    i02.\u0275\u0275property("value", s_r4);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(s_r4);
  }
}
function CheckoutComponent_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "form", 14);
    i02.\u0275\u0275listener("submit", function CheckoutComponent_Conditional_30_Template_form_submit_0_listener($event) {
      i02.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      $event.preventDefault();
      return i02.\u0275\u0275resetView(ctx_r1.setStep(3));
    });
    i02.\u0275\u0275elementStart(1, "h2");
    i02.\u0275\u0275text(2, "Discreet Delivery Address");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "div", 15)(4, "label");
    i02.\u0275\u0275text(5, "Street address");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "input", 25);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_30_Template_input_ngModelChange_6_listener($event) {
      i02.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.street, $event) || (ctx_r1.form.street = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "div", 26)(8, "div", 15)(9, "label");
    i02.\u0275\u0275text(10, "City");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "input", 27);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_30_Template_input_ngModelChange_11_listener($event) {
      i02.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.city, $event) || (ctx_r1.form.city = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(12, "div", 15)(13, "label");
    i02.\u0275\u0275text(14, "State");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "select", 28);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_30_Template_select_ngModelChange_15_listener($event) {
      i02.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.state, $event) || (ctx_r1.form.state = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275repeaterCreate(16, CheckoutComponent_Conditional_30_For_17_Template, 2, 2, "option", 29, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(18, "div", 26)(19, "div", 15)(20, "label");
    i02.\u0275\u0275text(21, "Country");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(22, "input", 30);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_30_Template_input_ngModelChange_22_listener($event) {
      i02.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.country, $event) || (ctx_r1.form.country = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(23, "div", 15)(24, "label");
    i02.\u0275\u0275text(25, "Postal code");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(26, "input", 31);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_30_Template_input_ngModelChange_26_listener($event) {
      i02.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.postalCode, $event) || (ctx_r1.form.postalCode = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(27, "div", 32);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(28, "svg", 33);
    i02.\u0275\u0275element(29, "path", 34)(30, "path", 35);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(31, "span")(32, "strong");
    i02.\u0275\u0275text(33, "100% Discreet Packaging:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(34, " Plain unmarked shipping carton. No brand or product labels on exterior packaging.");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(35, "div", 19)(36, "button", 20);
    i02.\u0275\u0275text(37, " Continue to Payment ");
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(38, "svg", 21);
    i02.\u0275\u0275element(39, "path", 22);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(40, "button", 36);
    i02.\u0275\u0275listener("click", function CheckoutComponent_Conditional_30_Template_button_click_40_listener() {
      i02.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.setStep(1));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(41, "svg", 21);
    i02.\u0275\u0275element(42, "path", 24);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(43, " Back ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.street);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.city);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.state);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275repeater(ctx_r1.states);
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.country);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.postalCode);
    i02.\u0275\u0275control();
  }
}
function CheckoutComponent_Conditional_31_Conditional_30_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " Proceed to Card Payment ");
  }
}
function CheckoutComponent_Conditional_31_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " Confirm Booking & Place Order ");
  }
}
function CheckoutComponent_Conditional_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div")(1, "h2");
    i02.\u0275\u0275text(2, "Select Payment Method");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "div", 37)(4, "label", 38);
    i02.\u0275\u0275listener("click", function CheckoutComponent_Conditional_31_Template_label_click_4_listener() {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.selectPayment("card"));
    });
    i02.\u0275\u0275element(5, "input", 39);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(6, "svg", 40);
    i02.\u0275\u0275element(7, "rect", 41)(8, "line", 42);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(9, "div")(10, "strong");
    i02.\u0275\u0275text(11, "Card Payment (Instant)");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(12, "small");
    i02.\u0275\u0275text(13, "Debit or credit card (Visa, Mastercard, Verve)");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(14, "label", 38);
    i02.\u0275\u0275listener("click", function CheckoutComponent_Conditional_31_Template_label_click_14_listener() {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.selectPayment("bank"));
    });
    i02.\u0275\u0275element(15, "input", 43);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(16, "svg", 40);
    i02.\u0275\u0275element(17, "path", 44);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(18, "div")(19, "strong");
    i02.\u0275\u0275text(20, "Direct Bank Transfer");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(21, "small");
    i02.\u0275\u0275text(22, "Transfer directly to XYRAA Corporate Escrow Account");
    i02.\u0275\u0275elementEnd()()()();
    i02.\u0275\u0275elementStart(23, "p", 45);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(24, "svg", 46);
    i02.\u0275\u0275element(25, "rect", 47)(26, "path", 48);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(27, " Your payment is processed through a secure 256-bit encrypted connection. ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(28, "div", 19)(29, "button", 49);
    i02.\u0275\u0275listener("click", function CheckoutComponent_Conditional_31_Template_button_click_29_listener() {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.paymentMethod() === "card" ? ctx_r1.openCardForm() : ctx_r1.finishOrder());
    });
    i02.\u0275\u0275conditionalCreate(30, CheckoutComponent_Conditional_31_Conditional_30_Template, 1, 0)(31, CheckoutComponent_Conditional_31_Conditional_31_Template, 1, 0);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(32, "svg", 21);
    i02.\u0275\u0275element(33, "path", 22);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(34, "button", 36);
    i02.\u0275\u0275listener("click", function CheckoutComponent_Conditional_31_Template_button_click_34_listener() {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.setStep(2));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(35, "svg", 21);
    i02.\u0275\u0275element(36, "path", 24);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(37, " Back ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275classProp("selected", ctx_r1.paymentMethod() === "card");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("checked", ctx_r1.paymentMethod() === "card");
    i02.\u0275\u0275advance(9);
    i02.\u0275\u0275classProp("selected", ctx_r1.paymentMethod() === "bank");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("checked", ctx_r1.paymentMethod() === "bank");
    i02.\u0275\u0275advance(15);
    i02.\u0275\u0275conditional(ctx_r1.paymentMethod() === "card" ? 30 : 31);
  }
}
function CheckoutComponent_Conditional_32_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " Processing... ");
  }
}
function CheckoutComponent_Conditional_32_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 21);
    i02.\u0275\u0275element(1, "rect", 47)(2, "path", 48);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(3);
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" Authorize & Pay ", ctx_r1.money(ctx_r1.subtotal), " ");
  }
}
function CheckoutComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "form", 50);
    i02.\u0275\u0275listener("submit", function CheckoutComponent_Conditional_32_Template_form_submit_0_listener($event) {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      $event.preventDefault();
      return i02.\u0275\u0275resetView(ctx_r1.finishOrder());
    });
    i02.\u0275\u0275elementStart(1, "div", 51)(2, "span", 3);
    i02.\u0275\u0275text(3, "Encrypted Gateway");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "h2");
    i02.\u0275\u0275text(5, "Card Payment Authorization");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "p");
    i02.\u0275\u0275text(7, "Enter your card details to book and finalize your order.");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "div", 15)(9, "label");
    i02.\u0275\u0275text(10, "Cardholder name");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "input", 52);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_32_Template_input_ngModelChange_11_listener($event) {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.fullName, $event) || (ctx_r1.form.fullName = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(12, "div", 15)(13, "label");
    i02.\u0275\u0275text(14, "Card number");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "input", 53);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_32_Template_input_ngModelChange_15_listener($event) {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.cardNumber, $event) || (ctx_r1.form.cardNumber = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(16, "div", 26)(17, "div", 15)(18, "label");
    i02.\u0275\u0275text(19, "Expiry date");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "input", 54);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_32_Template_input_ngModelChange_20_listener($event) {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.cardExpiry, $event) || (ctx_r1.form.cardExpiry = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(21, "div", 15)(22, "label");
    i02.\u0275\u0275text(23, "CVV Security Code");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(24, "input", 55);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function CheckoutComponent_Conditional_32_Template_input_ngModelChange_24_listener($event) {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r1.form.cardCvv, $event) || (ctx_r1.form.cardCvv = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(25, "div", 56)(26, "span", 57);
    i02.\u0275\u0275text(27, "Amount to Charge");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(28, "span", 58);
    i02.\u0275\u0275text(29);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(30, "div", 19)(31, "button", 59);
    i02.\u0275\u0275conditionalCreate(32, CheckoutComponent_Conditional_32_Conditional_32_Template, 1, 0)(33, CheckoutComponent_Conditional_32_Conditional_33_Template, 4, 1);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(34, "button", 36);
    i02.\u0275\u0275listener("click", function CheckoutComponent_Conditional_32_Template_button_click_34_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r1 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r1.closeCardForm());
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(35, "svg", 21);
    i02.\u0275\u0275element(36, "path", 24);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(37, " Back ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(11);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.fullName);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.cardNumber);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.cardExpiry);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.cardCvv);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate(ctx_r1.money(ctx_r1.subtotal));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("disabled", ctx_r1.submitting());
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(ctx_r1.submitting() ? 32 : 33);
  }
}
function CheckoutComponent_For_38_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 10);
    i02.\u0275\u0275element(1, "img", 60);
    i02.\u0275\u0275elementStart(2, "div", 61)(3, "strong", 62);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "small", 63);
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "strong", 64);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r7 = ctx.$implicit;
    const ctx_r1 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("src", ctx_r1.getItemImage(item_r7))("alt", item_r7.name);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(item_r7.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1("Quantity ", item_r7.qty);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r1.money(item_r7.price * item_r7.qty));
  }
}
var CheckoutComponent = class _CheckoutComponent {
  constructor() {
    this.cartService = inject(CartService);
    this.productService = inject(ProductService);
    this.authService = inject(AuthService);
    this.router = inject(Router);
    this.money = money;
    this.productImage = productImage;
    this.step = signal2(
      1,
      ...ngDevMode ? [{ debugName: "step" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.submitting = signal2(
      false,
      ...ngDevMode ? [{ debugName: "submitting" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.paymentMethod = signal2(
      "card",
      ...ngDevMode ? [{ debugName: "paymentMethod" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cardForm = signal2(
      false,
      ...ngDevMode ? [{ debugName: "cardForm" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.form = {
      fullName: "Jane Doe",
      email: "customer@xyraa.com",
      phone: "+234 801 234 5678",
      street: "14 Admiralty Way, Lekki Phase 1",
      city: "Lagos",
      state: "Lagos State",
      country: "Nigeria",
      postalCode: "101233",
      cardNumber: "5399 2041 8892 8812",
      cardExpiry: "08 / 29",
      cardCvv: "321"
    };
    this.states = [
      "Lagos State",
      "FCT Abuja",
      "Rivers State",
      "Kano State",
      "Oyo State",
      "Enugu State",
      "Delta State",
      "Kaduna State",
      "Anambra State",
      "Ogun State"
    ];
  }
  get items() {
    return this.cartService.getItems();
  }
  get subtotal() {
    return this.cartService.getTotal();
  }
  ngOnInit() {
    const user = this.authService.getUser();
    if (user) {
      this.form.fullName = user.name || this.form.fullName;
      this.form.email = user.email || this.form.email;
    }
    if (this.items.length === 0) {
      this.router.navigate(["/cart"]);
    }
  }
  getItemImage(item) {
    if (item.image)
      return item.image;
    const p = this.productService.getBySlug(item.slug);
    return productImage(p || item);
  }
  setStep(s) {
    this.step.set(s);
  }
  selectPayment(method) {
    this.paymentMethod.set(method);
  }
  openCardForm() {
    this.cardForm.set(true);
  }
  closeCardForm() {
    this.cardForm.set(false);
  }
  finishOrder() {
    this.submitting.set(true);
    const orderNum = "XY-" + (/* @__PURE__ */ new Date()).getFullYear() + "-" + Math.floor(1e5 + Math.random() * 9e5);
    const methodQuery = this.paymentMethod() === "card" ? "Card payment" : "Bank transfer";
    const totalAmount = this.subtotal;
    try {
      const existingStr = localStorage.getItem("xyraa_customer_orders_v1");
      const existing = existingStr ? JSON.parse(existingStr) : [];
      const now = /* @__PURE__ */ new Date();
      const formattedDate = new Intl.DateTimeFormat("en-NG", { day: "2-digit", month: "short", year: "numeric" }).format(now);
      const newOrder = {
        id: orderNum,
        date: formattedDate,
        createdAt: now.toISOString(),
        customer: this.form.fullName,
        customerEmail: this.form.email,
        customerPhone: this.form.phone,
        location: `${this.form.city}, ${this.form.state}`,
        shippingAddress: {
          street: this.form.street,
          city: this.form.city,
          state: this.form.state,
          country: this.form.country,
          postalCode: this.form.postalCode
        },
        product: this.items.map((i) => `${i.qty}x ${i.name}`).join(", "),
        items: this.items.map((i) => ({
          slug: i.slug,
          name: i.name,
          image: this.getItemImage(i),
          price: i.price,
          quantity: i.qty
        })),
        total: totalAmount,
        status: "Confirmed",
        discreet: "100% Plain Cardboard (Discreet)",
        payment: `Paid (${this.paymentMethod() === "card" ? "Card" : "Transfer"})`,
        trackingNumber: `XY-EXP-${Math.floor(1e4 + Math.random() * 9e4)}-NG`
      };
      localStorage.setItem("xyraa_customer_orders_v1", JSON.stringify([newOrder, ...existing]));
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("xyraa-orders-updated"));
      }
    } catch (e) {
      console.error("Failed to save order to localStorage:", e);
    }
    setTimeout(() => {
      this.cartService.clearCart();
      this.router.navigate(["/order-confirmed"], {
        queryParams: {
          orderId: orderNum,
          total: totalAmount,
          method: methodQuery
        }
      });
    }, 400);
  }
  static {
    this.\u0275fac = function CheckoutComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CheckoutComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _CheckoutComponent, selectors: [["app-checkout"]], decls: 60, vars: 15, consts: [[1, "site-shell", "commerce-page", "min-h-screen"], [1, "wrap", "checkout-page"], [1, "checkout-head"], [1, "eyebrow"], [1, "checkout-progress"], [1, "checkout-layout"], [1, "checkout-form"], [1, "card-payment-form"], [1, "checkout-summary"], [1, "checkout-items-list"], [1, "checkout-item-row"], [1, "checkout-cost-breakdown"], [2, "color", "#16a34a", "font-weight", "700"], [1, "checkout-cost-total"], [3, "submit"], [1, "form-group"], ["type", "text", "required", "", "name", "fullName", "placeholder", "Jane Doe", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "email", "required", "", "name", "email", "placeholder", "customer@xyraa.com", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "tel", "required", "", "name", "phone", "placeholder", "+234 801 234 5678", 1, "input", 3, "ngModelChange", "ngModel"], [1, "form-actions"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M5 12h14M12 5l7 7-7 7"], ["routerLink", "/cart", 1, "btn", "btn-ghost"], ["d", "M19 12H5M12 19l-7-7 7-7"], ["type", "text", "required", "", "name", "street", "placeholder", "14 Admiralty Way, Lekki Phase 1", 1, "input", 3, "ngModelChange", "ngModel"], [1, "form-grid-2"], ["type", "text", "required", "", "name", "city", "placeholder", "Lagos", 1, "input", 3, "ngModelChange", "ngModel"], ["name", "state", 1, "input", 3, "ngModelChange", "ngModel"], [3, "value"], ["type", "text", "readonly", "", "name", "country", 1, "input", 2, "background", "var(--muted)", "color", "var(--muted-foreground)", 3, "ngModelChange", "ngModel"], ["type", "text", "required", "", "name", "postalCode", "placeholder", "101233", 1, "input", 3, "ngModelChange", "ngModel"], [1, "discreet-callout"], ["xmlns", "http://www.w3.org/2000/svg", "width", "18", "height", "18", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#5F0819", "stroke-width", "2"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["d", "m9 12 2 2 4-4"], ["type", "button", 1, "btn", "btn-ghost", 3, "click"], [1, "payment-options"], [1, "payment-option", 3, "click"], ["type", "radio", "name", "paymentMethod", "value", "card", 3, "checked"], ["xmlns", "http://www.w3.org/2000/svg", "width", "22", "height", "22", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#5F0819", "stroke-width", "2"], ["width", "20", "height", "14", "x", "2", "y", "5", "rx", "2"], ["x1", "2", "x2", "22", "y1", "10", "y2", "10"], ["type", "radio", "name", "paymentMethod", "value", "bank", 3, "checked"], ["d", "M3 21h18M3 10h18M5 10v11M19 10v11M9 10v11M15 10v11M12 2 2 7h20z"], [1, "secure-note"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#5F0819", "stroke-width", "2"], ["width", "18", "height", "11", "x", "3", "y", "11", "rx", "2", "ry", "2"], ["d", "M7 11V7a5 5 0 0 1 10 0v4"], ["type", "button", 1, "btn", "btn-primary", "btn-lg", 3, "click"], [1, "card-payment-form", 3, "submit"], [1, "card-payment-header"], ["type", "text", "required", "", "name", "cardName", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "text", "required", "", "name", "cardNum", "placeholder", "5399 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 8812", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "text", "required", "", "name", "exp", "placeholder", "MM / YY", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "password", "required", "", "name", "cvv", "placeholder", "\u2022\u2022\u2022", "maxlength", "4", 1, "input", 3, "ngModelChange", "ngModel"], [1, "charge-banner"], [1, "charge-label"], [1, "charge-amount"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg", 3, "disabled"], [1, "checkout-item-thumb", 3, "src", "alt"], [1, "checkout-item-meta"], [1, "checkout-item-title"], [1, "checkout-item-qty"], [1, "checkout-item-price"]], template: function CheckoutComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div", 0)(1, "main", 1)(2, "div", 2)(3, "span", 3);
        i02.\u0275\u0275text(4, "Secure Checkout");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(5, "h1");
        i02.\u0275\u0275conditionalCreate(6, CheckoutComponent_Conditional_6_Template, 1, 0)(7, CheckoutComponent_Conditional_7_Template, 1, 0)(8, CheckoutComponent_Conditional_8_Template, 1, 0);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(9, "div", 4)(10, "div")(11, "span");
        i02.\u0275\u0275conditionalCreate(12, CheckoutComponent_Conditional_12_Template, 1, 0)(13, CheckoutComponent_Conditional_13_Template, 1, 0);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(14, "strong");
        i02.\u0275\u0275text(15, "Customer");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(16, "div")(17, "span");
        i02.\u0275\u0275conditionalCreate(18, CheckoutComponent_Conditional_18_Template, 1, 0)(19, CheckoutComponent_Conditional_19_Template, 1, 0);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(20, "strong");
        i02.\u0275\u0275text(21, "Address");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(22, "div")(23, "span");
        i02.\u0275\u0275text(24, "3");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(25, "strong");
        i02.\u0275\u0275text(26, "Payment");
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275elementStart(27, "div", 5)(28, "section", 6);
        i02.\u0275\u0275conditionalCreate(29, CheckoutComponent_Conditional_29_Template, 24, 3, "form");
        i02.\u0275\u0275conditionalCreate(30, CheckoutComponent_Conditional_30_Template, 44, 5, "form");
        i02.\u0275\u0275conditionalCreate(31, CheckoutComponent_Conditional_31_Template, 38, 7, "div");
        i02.\u0275\u0275conditionalCreate(32, CheckoutComponent_Conditional_32_Template, 38, 7, "form", 7);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(33, "aside", 8)(34, "h2");
        i02.\u0275\u0275text(35, "Order Summary");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(36, "div", 9);
        i02.\u0275\u0275repeaterCreate(37, CheckoutComponent_For_38_Template, 9, 5, "div", 10, _forTrack0);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(39, "dl", 11)(40, "div")(41, "dt");
        i02.\u0275\u0275text(42, "Subtotal");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(43, "dd");
        i02.\u0275\u0275text(44);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(45, "div")(46, "dt");
        i02.\u0275\u0275text(47, "Discreet Packaging & Handling");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(48, "dd", 12);
        i02.\u0275\u0275text(49, "Complimentary (Free)");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(50, "div")(51, "dt");
        i02.\u0275\u0275text(52, "Standard Nationwide Delivery");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(53, "dd", 12);
        i02.\u0275\u0275text(54, "Complimentary");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(55, "div", 13)(56, "dt");
        i02.\u0275\u0275text(57, "Total Amount");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(58, "dd");
        i02.\u0275\u0275text(59);
        i02.\u0275\u0275elementEnd()()()()()()();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(6);
        i02.\u0275\u0275conditional(ctx.step() === 1 ? 6 : ctx.step() === 2 ? 7 : 8);
        i02.\u0275\u0275advance(4);
        i02.\u0275\u0275classProp("active", ctx.step() >= 1);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275conditional(ctx.step() > 1 ? 12 : 13);
        i02.\u0275\u0275advance(4);
        i02.\u0275\u0275classProp("active", ctx.step() >= 2);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275conditional(ctx.step() > 2 ? 18 : 19);
        i02.\u0275\u0275advance(4);
        i02.\u0275\u0275classProp("active", ctx.step() >= 3);
        i02.\u0275\u0275advance(7);
        i02.\u0275\u0275conditional(ctx.step() === 1 ? 29 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.step() === 2 ? 30 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.step() === 3 && !ctx.cardForm() ? 31 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.step() === 3 && ctx.cardForm() ? 32 : -1);
        i02.\u0275\u0275advance(5);
        i02.\u0275\u0275repeater(ctx.items);
        i02.\u0275\u0275advance(7);
        i02.\u0275\u0275textInterpolate(ctx.money(ctx.subtotal));
        i02.\u0275\u0275advance(15);
        i02.\u0275\u0275textInterpolate(ctx.money(ctx.subtotal));
      }
    }, dependencies: [RouterLink, CommonModule, FormsModule, i1.\u0275NgNoValidate, i1.NgSelectOption, i1.\u0275NgSelectMultipleOption, i1.DefaultValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MaxLengthValidator, i1.NgModel, i1.NgForm], styles: ["\n.checkout-page[_ngcontent-%COMP%] {\n  padding-top: 48px;\n  padding-bottom: 90px;\n}\n.checkout-head[_ngcontent-%COMP%] {\n  margin-bottom: 36px;\n}\n.checkout-head[_ngcontent-%COMP%]    > h1[_ngcontent-%COMP%] {\n  margin: 6px 0 24px;\n  color: var(--%NS%primary);\n  font-size: 38px;\n  font-weight: 500;\n  line-height: 1.15;\n  font-family: var(--%NS%font-display);\n}\n.checkout-progress[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 28px;\n  margin-top: 20px;\n}\n.checkout-progress[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--%NS%muted-foreground);\n  font-size: 13px;\n}\n.checkout-progress[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: 1px solid var(--%NS%border);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  font-weight: 700;\n  background: var(--%NS%card);\n}\n.checkout-progress[_ngcontent-%COMP%]    > div.active[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n}\n.checkout-progress[_ngcontent-%COMP%]    > div.active[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  background: var(--%NS%primary);\n  color: var(--%NS%primary-foreground);\n  border-color: var(--%NS%primary);\n}\n.checkout-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1.4fr) minmax(320px, 0.8fr);\n  gap: 48px;\n  align-items: start;\n}\n@media (max-width: 960px) {\n  .checkout-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 36px;\n  }\n}\n.checkout-form[_ngcontent-%COMP%] {\n  background: var(--%NS%card);\n  border: 1px solid var(--%NS%border);\n  border-radius: 16px;\n  padding: 32px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.checkout-form[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 600;\n  font-family: var(--%NS%font-display);\n  margin-bottom: 24px;\n  color: var(--%NS%foreground);\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--%NS%foreground);\n  margin-bottom: 6px;\n}\n.form-grid-2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n@media (max-width: 600px) {\n  .form-grid-2[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.discreet-callout[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: var(--%NS%muted);\n  border: 1px solid var(--%NS%border);\n  border-radius: 10px;\n  padding: 14px 16px;\n  font-size: 12px;\n  color: var(--%NS%foreground);\n  margin-top: 20px;\n  margin-bottom: 24px;\n}\n.discreet-callout[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-top: 28px;\n  padding-top: 16px;\n}\n.payment-options[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  margin-bottom: 24px;\n}\n.payment-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 18px;\n  border-radius: 12px;\n  border: 1.5px solid var(--%NS%border);\n  background: var(--%NS%card);\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.payment-option[_ngcontent-%COMP%]:hover {\n  border-color: var(--%NS%primary);\n  background: rgba(95, 8, 25, 0.02);\n}\n.payment-option.selected[_ngcontent-%COMP%] {\n  border-color: var(--%NS%primary);\n  background: rgba(95, 8, 25, 0.05);\n}\n.payment-option[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  color: var(--%NS%foreground);\n}\n.payment-option[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  color: var(--%NS%muted-foreground);\n  margin-top: 2px;\n}\n.secure-note[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 12px;\n  color: var(--%NS%muted-foreground);\n  background: var(--%NS%muted);\n  padding: 12px 14px;\n  border-radius: 8px;\n  border: 1px solid var(--%NS%border);\n  margin-bottom: 24px;\n}\n.card-payment-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid var(--%NS%border);\n  padding-bottom: 16px;\n  margin-bottom: 24px;\n}\n.card-payment-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 6px 0 4px;\n}\n.card-payment-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--%NS%muted-foreground);\n}\n.charge-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: var(--%NS%muted);\n  border: 1px solid var(--%NS%border);\n  border-radius: 12px;\n  padding: 16px 20px;\n  margin-top: 24px;\n}\n.charge-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  color: var(--%NS%muted-foreground);\n}\n.charge-amount[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 700;\n  color: var(--%NS%primary);\n  font-family: var(--%NS%font-display);\n}\n.checkout-summary[_ngcontent-%COMP%] {\n  background: var(--%NS%card);\n  border: 1px solid var(--%NS%border);\n  border-radius: 16px;\n  padding: 28px;\n  position: sticky;\n  top: 100px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.checkout-summary[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 600;\n  font-family: var(--%NS%font-display);\n  margin-bottom: 20px;\n  color: var(--%NS%foreground);\n}\n.checkout-items-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  margin-bottom: 24px;\n  border-bottom: 1px solid var(--%NS%border);\n  padding-bottom: 20px;\n}\n.checkout-item-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 56px 1fr auto;\n  gap: 14px;\n  align-items: center;\n}\n.checkout-item-thumb[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 8px;\n  object-fit: cover;\n  background: var(--%NS%muted);\n  border: 1px solid var(--%NS%border);\n}\n.checkout-item-title[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--%NS%foreground);\n  line-height: 1.3;\n}\n.checkout-item-qty[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: var(--%NS%muted-foreground);\n  margin-top: 3px;\n}\n.checkout-item-price[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--%NS%primary);\n  white-space: nowrap;\n}\n.checkout-cost-breakdown[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  font-size: 13px;\n}\n.checkout-cost-breakdown[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n}\n.checkout-cost-breakdown[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: var(--%NS%muted-foreground);\n}\n.checkout-cost-breakdown[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--%NS%foreground);\n}\n.checkout-cost-total[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--%NS%border);\n  padding-top: 16px;\n  margin-top: 6px;\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--%NS%foreground);\n}\n.checkout-cost-total[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n  font-size: 22px;\n  font-family: var(--%NS%font-display);\n}\n/*# sourceMappingURL=checkout.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(CheckoutComponent, [{
    type: Component,
    args: [{ selector: "app-checkout", standalone: true, imports: [RouterLink, CommonModule, FormsModule], template: `<div class="site-shell commerce-page min-h-screen">
  <main class="wrap checkout-page">
    <div class="checkout-head">
      <span class="eyebrow">Secure Checkout</span>
      <h1>
        @if (step() === 1) { Customer Information }
        @else if (step() === 2) { Discreet Delivery Address }
        @else { Payment Method }
      </h1>

      <div class="checkout-progress">
        <div [class.active]="step() >= 1">
          <span>@if (step() > 1) { \u2713 } @else { 1 }</span>
          <strong>Customer</strong>
        </div>
        <div [class.active]="step() >= 2">
          <span>@if (step() > 2) { \u2713 } @else { 2 }</span>
          <strong>Address</strong>
        </div>
        <div [class.active]="step() >= 3">
          <span>3</span>
          <strong>Payment</strong>
        </div>
      </div>
    </div>

    <div class="checkout-layout">
      <!-- Main Checkout Form Section -->
      <section class="checkout-form">
        <!-- Step 1: Customer Info -->
        @if (step() === 1) {
          <form (submit)="$event.preventDefault(); setStep(2)">
            <h2>Customer Information</h2>
            <div class="form-group">
              <label>Full name</label>
              <input type="text" required [(ngModel)]="form.fullName" name="fullName" placeholder="Jane Doe" class="input" />
            </div>
            <div class="form-group">
              <label>Email address</label>
              <input type="email" required [(ngModel)]="form.email" name="email" placeholder="customer@xyraa.com" class="input" />
            </div>
            <div class="form-group">
              <label>Phone number</label>
              <input type="tel" required [(ngModel)]="form.phone" name="phone" placeholder="+234 801 234 5678" class="input" />
            </div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary btn-lg">
                Continue to Address
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
              <a routerLink="/cart" class="btn btn-ghost">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Back to cart
              </a>
            </div>
          </form>
        }

        <!-- Step 2: Delivery Address -->
        @if (step() === 2) {
          <form (submit)="$event.preventDefault(); setStep(3)">
            <h2>Discreet Delivery Address</h2>
            <div class="form-group">
              <label>Street address</label>
              <input type="text" required [(ngModel)]="form.street" name="street" placeholder="14 Admiralty Way, Lekki Phase 1" class="input" />
            </div>

            <div class="form-grid-2">
              <div class="form-group">
                <label>City</label>
                <input type="text" required [(ngModel)]="form.city" name="city" placeholder="Lagos" class="input" />
              </div>
              <div class="form-group">
                <label>State</label>
                <select [(ngModel)]="form.state" name="state" class="input">
                  @for (s of states; track s) {
                    <option [value]="s">{{ s }}</option>
                  }
                </select>
              </div>
            </div>

            <div class="form-grid-2">
              <div class="form-group">
                <label>Country</label>
                <input type="text" readonly [(ngModel)]="form.country" name="country" class="input" style="background:var(--muted);color:var(--muted-foreground);" />
              </div>
              <div class="form-group">
                <label>Postal code</label>
                <input type="text" required [(ngModel)]="form.postalCode" name="postalCode" placeholder="101233" class="input" />
              </div>
            </div>

            <div class="discreet-callout">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              <span><strong>100% Discreet Packaging:</strong> Plain unmarked shipping carton. No brand or product labels on exterior packaging.</span>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary btn-lg">
                Continue to Payment
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
              <button type="button" class="btn btn-ghost" (click)="setStep(1)">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Back
              </button>
            </div>
          </form>
        }

        <!-- Step 3: Payment Options -->
        @if (step() === 3 && !cardForm()) {
          <div>
            <h2>Select Payment Method</h2>
            <div class="payment-options">
              <label class="payment-option" [class.selected]="paymentMethod() === 'card'" (click)="selectPayment('card')">
                <input type="radio" name="paymentMethod" value="card" [checked]="paymentMethod() === 'card'" />
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                <div>
                  <strong>Card Payment (Instant)</strong>
                  <small>Debit or credit card (Visa, Mastercard, Verve)</small>
                </div>
              </label>

              <label class="payment-option" [class.selected]="paymentMethod() === 'bank'" (click)="selectPayment('bank')">
                <input type="radio" name="paymentMethod" value="bank" [checked]="paymentMethod() === 'bank'" />
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2"><path d="M3 21h18M3 10h18M5 10v11M19 10v11M9 10v11M15 10v11M12 2 2 7h20z"/></svg>
                <div>
                  <strong>Direct Bank Transfer</strong>
                  <small>Transfer directly to XYRAA Corporate Escrow Account</small>
                </div>
              </label>
            </div>

            <p class="secure-note">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              Your payment is processed through a secure 256-bit encrypted connection.
            </p>

            <div class="form-actions">
              <button type="button" class="btn btn-primary btn-lg" (click)="paymentMethod() === 'card' ? openCardForm() : finishOrder()">
                @if (paymentMethod() === 'card') {
                  Proceed to Card Payment
                } @else {
                  Confirm Booking &amp; Place Order
                }
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </button>
              <button type="button" class="btn btn-ghost" (click)="setStep(2)">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Back
              </button>
            </div>
          </div>
        }

        <!-- Step 3: Card Payment Authorization Modal/Form -->
        @if (step() === 3 && cardForm()) {
          <form (submit)="$event.preventDefault(); finishOrder()" class="card-payment-form">
            <div class="card-payment-header">
              <span class="eyebrow">Encrypted Gateway</span>
              <h2>Card Payment Authorization</h2>
              <p>Enter your card details to book and finalize your order.</p>
            </div>

            <div class="form-group">
              <label>Cardholder name</label>
              <input type="text" required [(ngModel)]="form.fullName" name="cardName" class="input" />
            </div>

            <div class="form-group">
              <label>Card number</label>
              <input type="text" required [(ngModel)]="form.cardNumber" name="cardNum" placeholder="5399 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 8812" class="input" />
            </div>

            <div class="form-grid-2">
              <div class="form-group">
                <label>Expiry date</label>
                <input type="text" required [(ngModel)]="form.cardExpiry" name="exp" placeholder="MM / YY" class="input" />
              </div>
              <div class="form-group">
                <label>CVV Security Code</label>
                <input type="password" required [(ngModel)]="form.cardCvv" name="cvv" placeholder="\u2022\u2022\u2022" maxlength="4" class="input" />
              </div>
            </div>

            <div class="charge-banner">
              <span class="charge-label">Amount to Charge</span>
              <span class="charge-amount">{{ money(subtotal) }}</span>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn btn-primary btn-lg" [disabled]="submitting()">
                @if (submitting()) {
                  Processing...
                } @else {
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  Authorize &amp; Pay {{ money(subtotal) }}
                }
              </button>
              <button type="button" class="btn btn-ghost" (click)="closeCardForm()">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                Back
              </button>
            </div>
          </form>
        }
      </section>

      <!-- Sticky Order Summary Aside -->
      <aside class="checkout-summary">
        <h2>Order Summary</h2>
        <div class="checkout-items-list">
          @for (item of items; track item.slug) {
            <div class="checkout-item-row">
              <img [src]="getItemImage(item)" [alt]="item.name" class="checkout-item-thumb" />
              <div class="checkout-item-meta">
                <strong class="checkout-item-title">{{ item.name }}</strong>
                <small class="checkout-item-qty">Quantity {{ item.qty }}</small>
              </div>
              <strong class="checkout-item-price">{{ money(item.price * item.qty) }}</strong>
            </div>
          }
        </div>

        <dl class="checkout-cost-breakdown">
          <div>
            <dt>Subtotal</dt>
            <dd>{{ money(subtotal) }}</dd>
          </div>
          <div>
            <dt>Discreet Packaging &amp; Handling</dt>
            <dd style="color:#16a34a;font-weight:700;">Complimentary (Free)</dd>
          </div>
          <div>
            <dt>Standard Nationwide Delivery</dt>
            <dd style="color:#16a34a;font-weight:700;">Complimentary</dd>
          </div>
          <div class="checkout-cost-total">
            <dt>Total Amount</dt>
            <dd>{{ money(subtotal) }}</dd>
          </div>
        </dl>
      </aside>
    </div>
  </main>
</div>
`, styles: ["/* projects/checkout/src/app/checkout/checkout.component.css */\n.checkout-page {\n  padding-top: 48px;\n  padding-bottom: 90px;\n}\n.checkout-head {\n  margin-bottom: 36px;\n}\n.checkout-head > h1 {\n  margin: 6px 0 24px;\n  color: var(--primary);\n  font-size: 38px;\n  font-weight: 500;\n  line-height: 1.15;\n  font-family: var(--font-display);\n}\n.checkout-progress {\n  display: flex;\n  gap: 28px;\n  margin-top: 20px;\n}\n.checkout-progress > div {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  color: var(--muted-foreground);\n  font-size: 13px;\n}\n.checkout-progress > div > span {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  border: 1px solid var(--border);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 12px;\n  font-weight: 700;\n  background: var(--card);\n}\n.checkout-progress > div.active {\n  color: var(--primary);\n}\n.checkout-progress > div.active > span {\n  background: var(--primary);\n  color: var(--primary-foreground);\n  border-color: var(--primary);\n}\n.checkout-layout {\n  display: grid;\n  grid-template-columns: minmax(0, 1.4fr) minmax(320px, 0.8fr);\n  gap: 48px;\n  align-items: start;\n}\n@media (max-width: 960px) {\n  .checkout-layout {\n    grid-template-columns: 1fr;\n    gap: 36px;\n  }\n}\n.checkout-form {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 16px;\n  padding: 32px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.checkout-form h2 {\n  font-size: 22px;\n  font-weight: 600;\n  font-family: var(--font-display);\n  margin-bottom: 24px;\n  color: var(--foreground);\n}\n.form-group {\n  margin-bottom: 18px;\n}\n.form-group label {\n  display: block;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--foreground);\n  margin-bottom: 6px;\n}\n.form-grid-2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n@media (max-width: 600px) {\n  .form-grid-2 {\n    grid-template-columns: 1fr;\n  }\n}\n.discreet-callout {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: var(--muted);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  padding: 14px 16px;\n  font-size: 12px;\n  color: var(--foreground);\n  margin-top: 20px;\n  margin-bottom: 24px;\n}\n.discreet-callout svg {\n  flex-shrink: 0;\n}\n.form-actions {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-top: 28px;\n  padding-top: 16px;\n}\n.payment-options {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  margin-bottom: 24px;\n}\n.payment-option {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 18px;\n  border-radius: 12px;\n  border: 1.5px solid var(--border);\n  background: var(--card);\n  cursor: pointer;\n  transition: all 0.15s ease;\n}\n.payment-option:hover {\n  border-color: var(--primary);\n  background: rgba(95, 8, 25, 0.02);\n}\n.payment-option.selected {\n  border-color: var(--primary);\n  background: rgba(95, 8, 25, 0.05);\n}\n.payment-option strong {\n  display: block;\n  font-size: 14px;\n  color: var(--foreground);\n}\n.payment-option small {\n  display: block;\n  font-size: 12px;\n  color: var(--muted-foreground);\n  margin-top: 2px;\n}\n.secure-note {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 12px;\n  color: var(--muted-foreground);\n  background: var(--muted);\n  padding: 12px 14px;\n  border-radius: 8px;\n  border: 1px solid var(--border);\n  margin-bottom: 24px;\n}\n.card-payment-header {\n  border-bottom: 1px solid var(--border);\n  padding-bottom: 16px;\n  margin-bottom: 24px;\n}\n.card-payment-header h2 {\n  margin: 6px 0 4px;\n}\n.card-payment-header p {\n  font-size: 13px;\n  color: var(--muted-foreground);\n}\n.charge-banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: var(--muted);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 16px 20px;\n  margin-top: 24px;\n}\n.charge-label {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  color: var(--muted-foreground);\n}\n.charge-amount {\n  font-size: 22px;\n  font-weight: 700;\n  color: var(--primary);\n  font-family: var(--font-display);\n}\n.checkout-summary {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 16px;\n  padding: 28px;\n  position: sticky;\n  top: 100px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.checkout-summary h2 {\n  font-size: 20px;\n  font-weight: 600;\n  font-family: var(--font-display);\n  margin-bottom: 20px;\n  color: var(--foreground);\n}\n.checkout-items-list {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  margin-bottom: 24px;\n  border-bottom: 1px solid var(--border);\n  padding-bottom: 20px;\n}\n.checkout-item-row {\n  display: grid;\n  grid-template-columns: 56px 1fr auto;\n  gap: 14px;\n  align-items: center;\n}\n.checkout-item-thumb {\n  width: 56px;\n  height: 56px;\n  border-radius: 8px;\n  object-fit: cover;\n  background: var(--muted);\n  border: 1px solid var(--border);\n}\n.checkout-item-title {\n  display: block;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--foreground);\n  line-height: 1.3;\n}\n.checkout-item-qty {\n  display: block;\n  font-size: 11px;\n  color: var(--muted-foreground);\n  margin-top: 3px;\n}\n.checkout-item-price {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--primary);\n  white-space: nowrap;\n}\n.checkout-cost-breakdown {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  font-size: 13px;\n}\n.checkout-cost-breakdown > div {\n  display: flex;\n  justify-content: space-between;\n}\n.checkout-cost-breakdown dt {\n  color: var(--muted-foreground);\n}\n.checkout-cost-breakdown dd {\n  font-weight: 600;\n  color: var(--foreground);\n}\n.checkout-cost-total {\n  border-top: 1px solid var(--border);\n  padding-top: 16px;\n  margin-top: 6px;\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--foreground);\n}\n.checkout-cost-total dd {\n  color: var(--primary);\n  font-size: 22px;\n  font-family: var(--font-display);\n}\n/*# sourceMappingURL=checkout.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(CheckoutComponent, { className: "CheckoutComponent", filePath: "projects/checkout/src/app/checkout/checkout.component.ts", lineNumber: 14 });
})();

// projects/checkout/src/app/order-confirmed/order-confirmed.component.ts
import { Component as Component2, signal as signal3, inject as inject2 } from "@angular/core";
import { RouterLink as RouterLink2, ActivatedRoute } from "@angular/router";
import { CommonModule as CommonModule2 } from "@angular/common";
import * as i03 from "@angular/core";
var _c0 = () => ({ tab: "orders" });
var OrderConfirmedComponent = class _OrderConfirmedComponent {
  constructor() {
    this.route = inject2(ActivatedRoute);
    this.money = money;
    this.orderId = signal3(
      "XY-2026-100013",
      ...ngDevMode ? [{ debugName: "orderId" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.total = signal3(
      0,
      ...ngDevMode ? [{ debugName: "total" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.method = signal3(
      "Card payment",
      ...ngDevMode ? [{ debugName: "method" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.orderDate = signal3(
      "",
      ...ngDevMode ? [{ debugName: "orderDate" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  ngOnInit() {
    this.orderDate.set(new Intl.DateTimeFormat("en-NG", { dateStyle: "long" }).format(/* @__PURE__ */ new Date()));
    this.route.queryParams.subscribe((params) => {
      if (params["orderId"])
        this.orderId.set(params["orderId"]);
      if (params["total"])
        this.total.set(Number(params["total"]) || 0);
      if (params["method"])
        this.method.set(params["method"]);
    });
  }
  static {
    this.\u0275fac = function OrderConfirmedComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OrderConfirmedComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _OrderConfirmedComponent, selectors: [["app-order-confirmed"]], decls: 59, vars: 6, consts: [[1, "site-shell", "commerce-page", "min-h-screen"], [1, "wrap", "confirmation-page"], [1, "check-circle"], ["xmlns", "http://www.w3.org/2000/svg", "width", "32", "height", "32", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#5F0819", "stroke-width", "2.5"], ["points", "20 6 9 17 4 12"], [1, "eyebrow-center"], [1, "page-title"], [1, "confirmation-subtitle"], [1, "discreet-card"], ["xmlns", "http://www.w3.org/2000/svg", "width", "20", "height", "20", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#5F0819", "stroke-width", "2"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["d", "m9 12 2 2 4-4"], [1, "confirmation-card"], [1, "card-grid"], [1, "order-id"], [1, "order-date"], [1, "payment-status"], [1, "fulfillment-status"], [1, "pulse-dot"], [1, "total-row"], [1, "total-label"], [1, "total-value"], [1, "confirmation-actions"], ["routerLink", "/account", 1, "btn", "btn-primary", "btn-lg", 3, "queryParams"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"], ["x1", "3", "x2", "21", "y1", "6", "y2", "6"], ["d", "M16 10a4 4 0 0 1-8 0"], ["d", "M5 12h14M12 5l7 7-7 7"], ["routerLink", "/shop", 1, "btn", "btn-ghost", 2, "border", "1px solid var(--border)"]], template: function OrderConfirmedComponent_Template(rf, ctx) {
      if (rf & 1) {
        i03.\u0275\u0275elementStart(0, "div", 0)(1, "main", 1)(2, "div", 2);
        i03.\u0275\u0275namespaceSVG();
        i03.\u0275\u0275elementStart(3, "svg", 3);
        i03.\u0275\u0275element(4, "polyline", 4);
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275namespaceHTML();
        i03.\u0275\u0275elementStart(5, "span", 5);
        i03.\u0275\u0275text(6, "Payment Successful & Verified");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(7, "h1", 6);
        i03.\u0275\u0275text(8, "Order Confirmed");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(9, "p", 7);
        i03.\u0275\u0275text(10, " Thank you for trusting XYRAA. Your order has been placed and booked directly into your account order dashboard. ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(11, "div", 8);
        i03.\u0275\u0275namespaceSVG();
        i03.\u0275\u0275elementStart(12, "svg", 9);
        i03.\u0275\u0275element(13, "path", 10)(14, "path", 11);
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275namespaceHTML();
        i03.\u0275\u0275elementStart(15, "span")(16, "strong");
        i03.\u0275\u0275text(17, "100% Discreet Packaging Guaranteed:");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275text(18, " Shipped in unmarked plain cardboard with zero external wellness branding. ");
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(19, "div", 12)(20, "div", 13)(21, "div")(22, "small");
        i03.\u0275\u0275text(23, "Order Number");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(24, "strong", 14);
        i03.\u0275\u0275text(25);
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(26, "div")(27, "small");
        i03.\u0275\u0275text(28, "Order Date");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(29, "strong", 15);
        i03.\u0275\u0275text(30);
        i03.\u0275\u0275elementEnd()()();
        i03.\u0275\u0275elementStart(31, "div", 13)(32, "div")(33, "small");
        i03.\u0275\u0275text(34, "Payment Status");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(35, "strong", 16);
        i03.\u0275\u0275text(36);
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(37, "div")(38, "small");
        i03.\u0275\u0275text(39, "Fulfillment Status");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(40, "strong", 17);
        i03.\u0275\u0275element(41, "span", 18);
        i03.\u0275\u0275text(42, " Confirmed & Queued for Packing ");
        i03.\u0275\u0275elementEnd()()();
        i03.\u0275\u0275elementStart(43, "div", 19)(44, "span", 20);
        i03.\u0275\u0275text(45, "Total Paid");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(46, "span", 21);
        i03.\u0275\u0275text(47);
        i03.\u0275\u0275elementEnd()()();
        i03.\u0275\u0275elementStart(48, "div", 22)(49, "a", 23);
        i03.\u0275\u0275namespaceSVG();
        i03.\u0275\u0275elementStart(50, "svg", 24);
        i03.\u0275\u0275element(51, "path", 25)(52, "line", 26)(53, "path", 27);
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275text(54, " View in My Orders Dashboard ");
        i03.\u0275\u0275elementStart(55, "svg", 24);
        i03.\u0275\u0275element(56, "path", 28);
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275namespaceHTML();
        i03.\u0275\u0275elementStart(57, "a", 29);
        i03.\u0275\u0275text(58, " Continue Shopping ");
        i03.\u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        i03.\u0275\u0275advance(25);
        i03.\u0275\u0275textInterpolate(ctx.orderId());
        i03.\u0275\u0275advance(5);
        i03.\u0275\u0275textInterpolate(ctx.orderDate());
        i03.\u0275\u0275advance(6);
        i03.\u0275\u0275textInterpolate1("Paid \xB7 ", ctx.method());
        i03.\u0275\u0275advance(11);
        i03.\u0275\u0275textInterpolate(ctx.money(ctx.total()));
        i03.\u0275\u0275advance(2);
        i03.\u0275\u0275property("queryParams", i03.\u0275\u0275pureFunction0(5, _c0));
      }
    }, dependencies: [RouterLink2, CommonModule2], styles: ["\n.confirmation-page[_ngcontent-%COMP%] {\n  max-width: 680px;\n  margin: 0 auto;\n  padding-top: 48px;\n  padding-bottom: 90px;\n  text-align: center;\n}\n.check-circle[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  border-radius: 50%;\n  background: rgba(95, 8, 25, 0.08);\n  border: 1px solid rgba(196, 151, 58, 0.3);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 20px;\n}\n.eyebrow-center[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.18em;\n  color: var(--%NS%primary);\n  margin-bottom: 8px;\n}\n.page-title[_ngcontent-%COMP%] {\n  font-size: 38px;\n  font-weight: 500;\n  font-family: var(--%NS%font-display);\n  color: var(--%NS%foreground);\n  margin-bottom: 12px;\n}\n.confirmation-subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--%NS%muted-foreground);\n  max-width: 480px;\n  margin: 0 auto 28px;\n  line-height: 1.6;\n}\n.discreet-card[_ngcontent-%COMP%] {\n  background: var(--%NS%card);\n  border: 1px solid var(--%NS%border);\n  border-radius: 14px;\n  padding: 16px 20px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  text-align: left;\n  font-size: 12px;\n  color: var(--%NS%foreground);\n  margin-bottom: 24px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.discreet-card[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.confirmation-card[_ngcontent-%COMP%] {\n  background: var(--%NS%card);\n  border: 1px solid var(--%NS%border);\n  border-radius: 16px;\n  padding: 28px;\n  text-align: left;\n  margin-bottom: 32px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.card-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n  padding-bottom: 18px;\n  border-bottom: 1px solid var(--%NS%border);\n  margin-bottom: 18px;\n}\n.card-grid[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  color: var(--%NS%muted-foreground);\n  margin-bottom: 4px;\n}\n.order-id[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  font-family: var(--%NS%font-display);\n  color: var(--%NS%foreground);\n}\n.order-date[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--%NS%foreground);\n}\n.payment-status[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--%NS%primary);\n}\n.fulfillment-status[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  color: #16a34a;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.pulse-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #16a34a;\n  display: inline-block;\n}\n.total-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 6px;\n}\n.total-label[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--%NS%foreground);\n}\n.total-value[_ngcontent-%COMP%] {\n  font-size: 26px;\n  font-weight: 700;\n  color: var(--%NS%primary);\n  font-family: var(--%NS%font-display);\n}\n.confirmation-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n/*# sourceMappingURL=order-confirmed.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(OrderConfirmedComponent, [{
    type: Component2,
    args: [{ selector: "app-order-confirmed", standalone: true, imports: [RouterLink2, CommonModule2], template: `
    <div class="site-shell commerce-page min-h-screen">
      <main class="wrap confirmation-page">
        <!-- Success Check Icon -->
        <div class="check-circle">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        </div>

        <span class="eyebrow-center">Payment Successful &amp; Verified</span>
        <h1 class="page-title">Order Confirmed</h1>

        <p class="confirmation-subtitle">
          Thank you for trusting XYRAA. Your order has been placed and booked directly into your account order dashboard.
        </p>

        <!-- Discreet Notice -->
        <div class="discreet-card">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          <span>
            <strong>100% Discreet Packaging Guaranteed:</strong> Shipped in unmarked plain cardboard with zero external wellness branding.
          </span>
        </div>

        <!-- Confirmation Details Card -->
        <div class="confirmation-card">
          <div class="card-grid">
            <div>
              <small>Order Number</small>
              <strong class="order-id">{{ orderId() }}</strong>
            </div>
            <div>
              <small>Order Date</small>
              <strong class="order-date">{{ orderDate() }}</strong>
            </div>
          </div>

          <div class="card-grid">
            <div>
              <small>Payment Status</small>
              <strong class="payment-status">Paid \xB7 {{ method() }}</strong>
            </div>
            <div>
              <small>Fulfillment Status</small>
              <strong class="fulfillment-status">
                <span class="pulse-dot"></span>
                Confirmed &amp; Queued for Packing
              </strong>
            </div>
          </div>

          <div class="total-row">
            <span class="total-label">Total Paid</span>
            <span class="total-value">{{ money(total()) }}</span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="confirmation-actions">
          <a routerLink="/account" [queryParams]="{ tab: 'orders' }" class="btn btn-primary btn-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            View in My Orders Dashboard
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a routerLink="/shop" class="btn btn-ghost" style="border:1px solid var(--border);">
            Continue Shopping
          </a>
        </div>
      </main>
    </div>
  `, styles: ["/* angular:styles/component:css;daa6108abdfc579a;C:\\Techxplorers\\xyraa-app\\xyraa-micro-frontend\\projects\\checkout\\src\\app\\order-confirmed\\order-confirmed.component.ts */\n.confirmation-page {\n  max-width: 680px;\n  margin: 0 auto;\n  padding-top: 48px;\n  padding-bottom: 90px;\n  text-align: center;\n}\n.check-circle {\n  width: 68px;\n  height: 68px;\n  border-radius: 50%;\n  background: rgba(95, 8, 25, 0.08);\n  border: 1px solid rgba(196, 151, 58, 0.3);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 20px;\n}\n.eyebrow-center {\n  display: block;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.18em;\n  color: var(--primary);\n  margin-bottom: 8px;\n}\n.page-title {\n  font-size: 38px;\n  font-weight: 500;\n  font-family: var(--font-display);\n  color: var(--foreground);\n  margin-bottom: 12px;\n}\n.confirmation-subtitle {\n  font-size: 14px;\n  color: var(--muted-foreground);\n  max-width: 480px;\n  margin: 0 auto 28px;\n  line-height: 1.6;\n}\n.discreet-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 14px;\n  padding: 16px 20px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  text-align: left;\n  font-size: 12px;\n  color: var(--foreground);\n  margin-bottom: 24px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.discreet-card svg {\n  flex-shrink: 0;\n}\n.confirmation-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 16px;\n  padding: 28px;\n  text-align: left;\n  margin-bottom: 32px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.card-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n  padding-bottom: 18px;\n  border-bottom: 1px solid var(--border);\n  margin-bottom: 18px;\n}\n.card-grid small {\n  display: block;\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  color: var(--muted-foreground);\n  margin-bottom: 4px;\n}\n.order-id {\n  font-size: 16px;\n  font-weight: 700;\n  font-family: var(--font-display);\n  color: var(--foreground);\n}\n.order-date {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--foreground);\n}\n.payment-status {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--primary);\n}\n.fulfillment-status {\n  font-size: 13px;\n  font-weight: 600;\n  color: #16a34a;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.pulse-dot {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #16a34a;\n  display: inline-block;\n}\n.total-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-top: 6px;\n}\n.total-label {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--foreground);\n}\n.total-value {\n  font-size: 26px;\n  font-weight: 700;\n  color: var(--primary);\n  font-family: var(--font-display);\n}\n.confirmation-actions {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n  flex-wrap: wrap;\n}\n/*# sourceMappingURL=order-confirmed.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(OrderConfirmedComponent, { className: "OrderConfirmedComponent", filePath: "projects/checkout/src/app/order-confirmed/order-confirmed.component.ts", lineNumber: 222 });
})();

// projects/checkout/src/app/app.routes.ts
var CHECKOUT_ROUTES = [
  { path: "", component: CheckoutComponent },
  { path: "checkout", component: CheckoutComponent },
  { path: "order-confirmed", component: OrderConfirmedComponent }
];
var ORDER_CONFIRMED_ROUTES = [
  { path: "", component: OrderConfirmedComponent },
  { path: "order-confirmed", component: OrderConfirmedComponent }
];
export {
  CHECKOUT_ROUTES,
  ORDER_CONFIRMED_ROUTES
};
//# sourceMappingURL=Module.js.map
