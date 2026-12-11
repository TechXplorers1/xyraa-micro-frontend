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

// projects/marketing/src/app/home/home.component.ts
import { Component, signal as signal2, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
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

// projects/marketing/src/app/home/home.component.ts
import * as i02 from "@angular/core";
import * as i1 from "@angular/forms";
var _c0 = () => ({ sort: "newest" });
var _c1 = () => ({ category: "lubricant" });
var _c2 = () => ({ category: "protection" });
var _c3 = () => ["/shop"];
var _c4 = (a0) => ({ category: a0 });
var _c5 = (a0) => ["/product", a0];
var _c6 = (a0) => ["/journal", a0];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.slug;
function HomeComponent_For_57_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "a", 25)(1, "div", 78);
    i02.\u0275\u0275element(2, "img", 79)(3, "span", 80);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "div", 81)(5, "span", 82);
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "span", 83);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(8, "svg", 84);
    i02.\u0275\u0275element(9, "path", 6);
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const cat_r1 = ctx.$implicit;
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction0(6, _c3))("queryParams", i02.\u0275\u0275pureFunction1(7, _c4, cat_r1.id));
    i02.\u0275\u0275attribute("aria-label", "Shop " + cat_r1.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("src", cat_r1.image)("alt", cat_r1.name);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(cat_r1.name);
  }
}
function HomeComponent_For_87_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 86);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r3 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(p_r3.badge);
  }
}
function HomeComponent_For_87_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "article", 33)(1, "div", 85);
    i02.\u0275\u0275conditionalCreate(2, HomeComponent_For_87_Conditional_2_Template, 2, 1, "span", 86);
    i02.\u0275\u0275elementStart(3, "button", 87);
    i02.\u0275\u0275listener("click", function HomeComponent_For_87_Template_button_click_3_listener() {
      const p_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.toggleWish(p_r3));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(4, "svg", 88);
    i02.\u0275\u0275element(5, "path", 89);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(6, "a", 90);
    i02.\u0275\u0275element(7, "img", 91);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "div", 92)(9, "div", 93);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(10, "svg", 94);
    i02.\u0275\u0275element(11, "polygon", 16);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(12, "span");
    i02.\u0275\u0275text(13);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(14, "a", 90)(15, "h3");
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(17, "p");
    i02.\u0275\u0275text(18);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "div", 95)(20, "strong");
    i02.\u0275\u0275text(21);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(22, "del");
    i02.\u0275\u0275text(23);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(24, "button", 96);
    i02.\u0275\u0275listener("click", function HomeComponent_For_87_Template_button_click_24_listener() {
      const p_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.addToCart(p_r3));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(25, "svg", 97);
    i02.\u0275\u0275element(26, "path", 98)(27, "line", 99)(28, "path", 100);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(29, " Add to cart ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r3 = ctx.$implicit;
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275conditional(p_r3.badge ? 2 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275classProp("is-wished", ctx_r3.isWished(p_r3.slug));
    i02.\u0275\u0275attribute("aria-label", "Save " + p_r3.name);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275attribute("fill", ctx_r3.isWished(p_r3.slug) ? "currentColor" : "none");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(14, _c5, p_r3.slug));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("src", ctx_r3.productImage(p_r3))("alt", p_r3.name);
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate(p_r3.rating);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(16, _c5, p_r3.slug));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r3.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r3.descriptor);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r3.price));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r3.original));
  }
}
function HomeComponent_For_117_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 86);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r6 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(p_r6.badge);
  }
}
function HomeComponent_For_117_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "article", 33)(1, "div", 85);
    i02.\u0275\u0275conditionalCreate(2, HomeComponent_For_117_Conditional_2_Template, 2, 1, "span", 86);
    i02.\u0275\u0275elementStart(3, "button", 87);
    i02.\u0275\u0275listener("click", function HomeComponent_For_117_Template_button_click_3_listener() {
      const p_r6 = i02.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.toggleWish(p_r6));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(4, "svg", 88);
    i02.\u0275\u0275element(5, "path", 89);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(6, "a", 90);
    i02.\u0275\u0275element(7, "img", 91);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "div", 92)(9, "div", 93);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(10, "svg", 94);
    i02.\u0275\u0275element(11, "polygon", 16);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(12, "span");
    i02.\u0275\u0275text(13);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(14, "a", 90)(15, "h3");
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(17, "p");
    i02.\u0275\u0275text(18);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "div", 95)(20, "strong");
    i02.\u0275\u0275text(21);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(22, "del");
    i02.\u0275\u0275text(23);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(24, "button", 96);
    i02.\u0275\u0275listener("click", function HomeComponent_For_117_Template_button_click_24_listener() {
      const p_r6 = i02.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.addToCart(p_r6));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(25, "svg", 97);
    i02.\u0275\u0275element(26, "path", 98)(27, "line", 99)(28, "path", 100);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(29, " Add to cart ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r6 = ctx.$implicit;
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275conditional(p_r6.badge ? 2 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275classProp("is-wished", ctx_r3.isWished(p_r6.slug));
    i02.\u0275\u0275attribute("aria-label", "Save " + p_r6.name);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275attribute("fill", ctx_r3.isWished(p_r6.slug) ? "currentColor" : "none");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(14, _c5, p_r6.slug));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("src", ctx_r3.productImage(p_r6))("alt", p_r6.name);
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate(p_r6.rating);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(16, _c5, p_r6.slug));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r6.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r6.descriptor);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r6.price));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r6.original));
  }
}
function HomeComponent_For_139_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 86);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r8 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(p_r8.badge);
  }
}
function HomeComponent_For_139_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 50)(1, "article", 33)(2, "div", 85);
    i02.\u0275\u0275conditionalCreate(3, HomeComponent_For_139_Conditional_3_Template, 2, 1, "span", 86);
    i02.\u0275\u0275elementStart(4, "button", 87);
    i02.\u0275\u0275listener("click", function HomeComponent_For_139_Template_button_click_4_listener() {
      const p_r8 = i02.\u0275\u0275restoreView(_r7).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.toggleWish(p_r8));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(5, "svg", 88);
    i02.\u0275\u0275element(6, "path", 89);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(7, "a", 90);
    i02.\u0275\u0275element(8, "img", 91);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(9, "div", 92)(10, "div", 93);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(11, "svg", 94);
    i02.\u0275\u0275element(12, "polygon", 16);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(13, "span");
    i02.\u0275\u0275text(14);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(15, "a", 90)(16, "h3");
    i02.\u0275\u0275text(17);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(18, "p");
    i02.\u0275\u0275text(19);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "div", 95)(21, "strong");
    i02.\u0275\u0275text(22);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(23, "del");
    i02.\u0275\u0275text(24);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(25, "button", 96);
    i02.\u0275\u0275listener("click", function HomeComponent_For_139_Template_button_click_25_listener() {
      const p_r8 = i02.\u0275\u0275restoreView(_r7).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.addToCart(p_r8));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(26, "svg", 97);
    i02.\u0275\u0275element(27, "path", 98)(28, "line", 99)(29, "path", 100);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(30, " Add to cart ");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const p_r8 = ctx.$implicit;
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275conditional(p_r8.badge ? 3 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275classProp("is-wished", ctx_r3.isWished(p_r8.slug));
    i02.\u0275\u0275attribute("aria-label", "Save " + p_r8.name);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275attribute("fill", ctx_r3.isWished(p_r8.slug) ? "currentColor" : "none");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(14, _c5, p_r8.slug));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("src", ctx_r3.productImage(p_r8))("alt", p_r8.name);
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate(p_r8.rating);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(16, _c5, p_r8.slug));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r8.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r8.descriptor);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r8.price));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r8.original));
  }
}
function HomeComponent_For_155_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 86);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r10 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(p_r10.badge);
  }
}
function HomeComponent_For_155_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "article", 33)(1, "div", 85);
    i02.\u0275\u0275conditionalCreate(2, HomeComponent_For_155_Conditional_2_Template, 2, 1, "span", 86);
    i02.\u0275\u0275elementStart(3, "button", 87);
    i02.\u0275\u0275listener("click", function HomeComponent_For_155_Template_button_click_3_listener() {
      const p_r10 = i02.\u0275\u0275restoreView(_r9).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.toggleWish(p_r10));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(4, "svg", 88);
    i02.\u0275\u0275element(5, "path", 89);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(6, "a", 90);
    i02.\u0275\u0275element(7, "img", 91);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "div", 92)(9, "div", 93);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(10, "svg", 94);
    i02.\u0275\u0275element(11, "polygon", 16);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(12, "span");
    i02.\u0275\u0275text(13);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(14, "a", 90)(15, "h3");
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(17, "p");
    i02.\u0275\u0275text(18);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "div", 95)(20, "strong");
    i02.\u0275\u0275text(21);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(22, "del");
    i02.\u0275\u0275text(23);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(24, "button", 96);
    i02.\u0275\u0275listener("click", function HomeComponent_For_155_Template_button_click_24_listener() {
      const p_r10 = i02.\u0275\u0275restoreView(_r9).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.addToCart(p_r10));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(25, "svg", 97);
    i02.\u0275\u0275element(26, "path", 98)(27, "line", 99)(28, "path", 100);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(29, " Add to cart ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r10 = ctx.$implicit;
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275conditional(p_r10.badge ? 2 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275classProp("is-wished", ctx_r3.isWished(p_r10.slug));
    i02.\u0275\u0275attribute("aria-label", "Save " + p_r10.name);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275attribute("fill", ctx_r3.isWished(p_r10.slug) ? "currentColor" : "none");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(14, _c5, p_r10.slug));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("src", ctx_r3.productImage(p_r10))("alt", p_r10.name);
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate(p_r10.rating);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(16, _c5, p_r10.slug));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r10.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r10.descriptor);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r10.price));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r10.original));
  }
}
function HomeComponent_For_172_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 86);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r12 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(p_r12.badge);
  }
}
function HomeComponent_For_172_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "article", 33)(1, "div", 85);
    i02.\u0275\u0275conditionalCreate(2, HomeComponent_For_172_Conditional_2_Template, 2, 1, "span", 86);
    i02.\u0275\u0275elementStart(3, "button", 87);
    i02.\u0275\u0275listener("click", function HomeComponent_For_172_Template_button_click_3_listener() {
      const p_r12 = i02.\u0275\u0275restoreView(_r11).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.toggleWish(p_r12));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(4, "svg", 88);
    i02.\u0275\u0275element(5, "path", 89);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(6, "a", 90);
    i02.\u0275\u0275element(7, "img", 91);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "div", 92)(9, "div", 93);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(10, "svg", 94);
    i02.\u0275\u0275element(11, "polygon", 16);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(12, "span");
    i02.\u0275\u0275text(13);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(14, "a", 90)(15, "h3");
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(17, "p");
    i02.\u0275\u0275text(18);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "div", 95)(20, "strong");
    i02.\u0275\u0275text(21);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(22, "del");
    i02.\u0275\u0275text(23);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(24, "button", 96);
    i02.\u0275\u0275listener("click", function HomeComponent_For_172_Template_button_click_24_listener() {
      const p_r12 = i02.\u0275\u0275restoreView(_r11).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.addToCart(p_r12));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(25, "svg", 97);
    i02.\u0275\u0275element(26, "path", 98)(27, "line", 99)(28, "path", 100);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(29, " Add to cart ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r12 = ctx.$implicit;
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275conditional(p_r12.badge ? 2 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275classProp("is-wished", ctx_r3.isWished(p_r12.slug));
    i02.\u0275\u0275attribute("aria-label", "Save " + p_r12.name);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275attribute("fill", ctx_r3.isWished(p_r12.slug) ? "currentColor" : "none");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(14, _c5, p_r12.slug));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("src", ctx_r3.productImage(p_r12))("alt", p_r12.name);
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate(p_r12.rating);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(16, _c5, p_r12.slug));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r12.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r12.descriptor);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r12.price));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r12.original));
  }
}
function HomeComponent_Conditional_261_For_28_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "a", 110)(1, "span");
    i02.\u0275\u0275text(2);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "h3");
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "p");
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(7, "svg", 106);
    i02.\u0275\u0275element(8, "path", 107)(9, "path", 108);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r13 = ctx.$implicit;
    const \u0275$index_788_r14 = ctx.$index;
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(5, _c6, item_r13.slug));
    i02.\u0275\u0275attribute("aria-label", "Read article: " + item_r13.title);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1("0", \u0275$index_788_r14 + 2);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(item_r13.title);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(item_r13.excerpt || "Clear, responsible guidance for confident choices.");
  }
}
function HomeComponent_Conditional_261_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "section", 72)(1, "div", 21)(2, "div")(3, "span", 2);
    i02.\u0275\u0275text(4, "The journal");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "h2");
    i02.\u0275\u0275text(6, "Wellness, without the awkwardness.");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "p");
    i02.\u0275\u0275text(8, "Thoughtful guidance for confident, informed everyday care.");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(9, "a", 101);
    i02.\u0275\u0275text(10, " View all ");
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(11, "svg", 23);
    i02.\u0275\u0275element(12, "path", 6);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(13, "div", 102)(14, "a", 103);
    i02.\u0275\u0275element(15, "img", 104);
    i02.\u0275\u0275elementStart(16, "div")(17, "span");
    i02.\u0275\u0275text(18);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "h3");
    i02.\u0275\u0275text(20);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(21, "span", 105);
    i02.\u0275\u0275text(22, " Read the story ");
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(23, "svg", 106);
    i02.\u0275\u0275element(24, "path", 107)(25, "path", 108);
    i02.\u0275\u0275elementEnd()()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(26, "div", 109);
    i02.\u0275\u0275repeaterCreate(27, HomeComponent_Conditional_261_For_28_Template, 10, 7, "a", 110, _forTrack1);
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(14);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(5, _c6, ctx_r3.featuredArticle().slug));
    i02.\u0275\u0275attribute("aria-label", "Read featured story: " + ctx_r3.featuredArticle().title);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("alt", ctx_r3.featuredArticle().title);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r3.featuredArticle().category);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r3.featuredArticle().title);
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275repeater(ctx_r3.topicArticles());
  }
}
function HomeComponent_Conditional_275_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 77);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(1, "svg", 5);
    i02.\u0275\u0275element(2, "path", 10)(3, "path", 11)(4, "path", 12)(5, "path", 13);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(6, "span");
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275textInterpolate(ctx_r3.notice());
  }
}
var CUSTOMER_STORIES = [
  {
    id: 1,
    headline: "Confidence you can feel.",
    quote: "XYRAA makes intimate wellness feel simple, comfortable and completely discreet.",
    name: "Amara O.",
    location: "Lagos"
  },
  {
    id: 2,
    headline: "A new standard for intimate care.",
    quote: "The quality and texture are truly exceptional. Gentle on sensitive skin with a natural feel that brings effortless comfort.",
    name: "Chukwudi E.",
    location: "Abuja"
  },
  {
    id: 3,
    headline: "Completely private and reliable.",
    quote: "Ordering was effortless and the packaging arrived 100% discreet and tamper-free. The respect for customer privacy is remarkable.",
    name: "Zainab B.",
    location: "Port Harcourt"
  },
  {
    id: 4,
    headline: "Zero irritation, pure comfort.",
    quote: "Finding body-safe, NAFDAC-conscious formulas that feel this elevated was a game changer. It feels premium, smooth and natural.",
    name: "Folake A.",
    location: "Ibadan"
  },
  {
    id: 5,
    headline: "Dignified wellness done right.",
    quote: "From unboxing to everyday use, XYRAA delivers an elevated experience that redefines personal wellness with elegance and dignity.",
    name: "Emeka D.",
    location: "Enugu"
  }
];
var CATEGORIES = [
  { id: "lubricant", name: "Personal Lubricants", image: "assets/cat-lubricants.jpg" },
  { id: "protection", name: "Condoms", image: "assets/cat-condoms.jpg" },
  { id: "mouthwash", name: "Mouthwash", image: "assets/cat-mouthwash.jpg" },
  { id: "desire", name: "Desire Collection", image: "assets/cat-desire.jpg" },
  { id: "women", name: "Women's Intimate Care", image: "assets/cat-women.jpg" },
  { id: "men", name: "Men's Intimate Care", image: "assets/cat-men.jpg" }
];
var HomeComponent = class _HomeComponent {
  constructor() {
    this.productService = inject(ProductService);
    this.cartService = inject(CartService);
    this.wishlistService = inject(WishlistService);
    this.journalService = inject(JournalService);
    this.categories = CATEGORIES;
    this.testimonials = CUSTOMER_STORIES;
    // Product groups for each storefront section
    this.bestSellers = signal2(
      [],
      ...ngDevMode ? [{ debugName: "bestSellers" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.flashSaleProducts = signal2(
      [],
      ...ngDevMode ? [{ debugName: "flashSaleProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.newArrivals = signal2(
      [],
      ...ngDevMode ? [{ debugName: "newArrivals" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.lubricantProducts = signal2(
      [],
      ...ngDevMode ? [{ debugName: "lubricantProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.protectionProducts = signal2(
      [],
      ...ngDevMode ? [{ debugName: "protectionProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // Editorial Journal stories
    this.featuredArticle = signal2(
      null,
      ...ngDevMode ? [{ debugName: "featuredArticle" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.topicArticles = signal2(
      [],
      ...ngDevMode ? [{ debugName: "topicArticles" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // Carousel & UI states
    this.currentTestimonialIdx = signal2(
      0,
      ...ngDevMode ? [{ debugName: "currentTestimonialIdx" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isFading = signal2(
      false,
      ...ngDevMode ? [{ debugName: "isFading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isPaused = signal2(
      false,
      ...ngDevMode ? [{ debugName: "isPaused" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.cardsVisible = signal2(
      4,
      ...ngDevMode ? [{ debugName: "cardsVisible" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.bestSellerOffset = signal2(
      0,
      ...ngDevMode ? [{ debugName: "bestSellerOffset" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.notice = signal2(
      "",
      ...ngDevMode ? [{ debugName: "notice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.newsletterEmail = "";
    this.money = money;
    this.productImage = productImage;
    this.onResize = () => {
      this.updateCardsVisible();
    };
  }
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
    this.newArrivals.set(all.filter((p) => p.badge === "New" || p.category === "protection").slice(0, 4));
    this.lubricantProducts.set(this.productService.getByCategory("lubricant").slice(0, 4));
    this.protectionProducts.set(this.productService.getByCategory("protection").slice(0, 4));
    this.featuredArticle.set(this.journalService.getFeatured());
    this.topicArticles.set(this.journalService.getPublished().filter((a) => a.slug !== this.featuredArticle()?.slug).slice(0, 4));
    this.updateCardsVisible();
    if (typeof window !== "undefined") {
      window.addEventListener("resize", this.onResize);
    }
    this.startTestimonialTimer();
  }
  ngOnDestroy() {
    clearInterval(this.testimonialTimer);
    clearTimeout(this.noticeTimer);
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", this.onResize);
    }
  }
  updateCardsVisible() {
    if (typeof window === "undefined")
      return;
    if (window.innerWidth <= 640)
      this.cardsVisible.set(1);
    else if (window.innerWidth <= 900)
      this.cardsVisible.set(2);
    else
      this.cardsVisible.set(4);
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
  transitionTo(idx) {
    if (this.isFading())
      return;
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
  addToCart(p) {
    this.cartService.addItem(p.slug, p.name, p.price, this.productImage(p), p.category);
    this.notice.set(`${p.name} added to your bag`);
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => this.notice.set(""), 2500);
  }
  isWished(slug) {
    return this.wishlistService.isInWishlist(slug);
  }
  toggleWish(p) {
    this.wishlistService.toggle(p.slug, p.name);
  }
  scrollTo(id) {
    if (typeof document !== "undefined") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  }
  handleNewsletter(e) {
    e.preventDefault();
    if (this.newsletterEmail) {
      this.notice.set("Thank you for joining XYRAA");
      this.newsletterEmail = "";
      clearTimeout(this.noticeTimer);
      this.noticeTimer = setTimeout(() => this.notice.set(""), 3e3);
    }
  }
  static {
    this.\u0275fac = function HomeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _HomeComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _HomeComponent, selectors: [["app-home"]], decls: 276, vars: 19, consts: [[1, "hero"], [1, "hero-copy"], [1, "eyebrow"], [1, "hero-actions"], ["routerLink", "/shop", 1, "btn", "btn-primary", "btn-lg"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M5 12h14M12 5l7 7-7 7"], ["type", "button", 1, "btn", "btn-outline", "btn-lg", 3, "click"], [1, "trust-inline"], ["xmlns", "http://www.w3.org/2000/svg", "width", "15", "height", "15", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "m16 16 2 2 4-4"], ["d", "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"], ["d", "m3.3 7 8.7 5 8.7-5"], ["d", "M12 22V12"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["d", "m9 12 2 2 4-4"], ["points", "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"], [1, "hero-image"], ["src", "assets/xyraa-hero.jpg", "alt", "Premium XYRAA wellness collection arranged with burgundy silk", "loading", "eager"], [1, "hero-note"], ["id", "categories", 1, "section", "category-section", "wrap"], [1, "section-heading"], ["routerLink", "/shop", 1, "section-heading-link"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], [1, "category-circular-grid"], [1, "category-circle-item", 3, "routerLink", "queryParams"], ["id", "story", 1, "campaign", "wrap"], ["routerLink", "/shop", 1, "btn", "btn-campaign-cta"], ["src", "assets/xyraa-wellness.jpg", "alt", "An elegant and discreet wellness ritual", "loading", "lazy"], ["id", "sale", 1, "dark-section"], [1, "wrap"], ["routerLink", "/shop", 1, "section-heading-link", 2, "color", "#FAF7F2"], [1, "product-grid"], [1, "product-card"], ["id", "wholesale", 1, "wholesale"], [1, "wholesale-actions"], ["routerLink", "/partner", 1, "btn", "btn-primary"], ["routerLink", "/request-a-quote", 1, "btn", "btn-outline", "wholesale-quote-btn"], ["id", "arrivals", 1, "section", "wrap"], ["routerLink", "/shop", 1, "section-heading-link", 3, "queryParams"], ["id", "bestsellers", 1, "section", "muted-band", "bestsellers-section"], [1, "arrows", "bestsellers-header-row"], [1, "section-heading", 2, "margin-bottom", "0"], ["role", "group", "aria-label", "Best sellers carousel controls", 1, "bestsellers-arrows"], ["type", "button", "aria-label", "Previous best seller", 3, "click", "disabled"], ["xmlns", "http://www.w3.org/2000/svg", "width", "17", "height", "17", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M19 12H5M12 19l-7-7 7-7"], ["type", "button", "aria-label", "Next best seller", 3, "click", "disabled"], ["tabIndex", "0", "role", "region", "aria-label", "Best sellers carousel", 1, "bestsellers-carousel-viewport"], [1, "bestsellers-carousel-track"], [1, "bestseller-slide-item"], ["id", "lubricant", 1, "section", "collection", "wrap"], ["id", "protection", 1, "section", "collection", "sand-band"], [1, "service-strip"], ["xmlns", "http://www.w3.org/2000/svg", "width", "26", "height", "26", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"], ["width", "7", "height", "7", "x", "14", "y", "10", "rx", "1"], ["cx", "7.5", "cy", "17.5", "r", "2.5"], ["cx", "17.5", "cy", "17.5", "r", "2.5"], ["d", "M3 18v-6a9 9 0 0 1 18 0v6"], ["d", "M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"], ["aria-label", "Customer stories", 1, "testimonial", "wrap", 3, "mouseenter", "mouseleave"], ["aria-hidden", "true", 1, "quote-mark"], [1, "testimonial-slide"], [1, "testimonial-meta"], ["aria-label", "5 stars"], ["aria-label", "Customer stories navigation", 1, "testimonial-controls"], ["type", "button", "aria-label", "Previous customer story", "title", "Previous story", 1, "testimonial-nav-btn", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["type", "button", "aria-label", "Next customer story", "title", "Next story", 1, "testimonial-nav-btn", 3, "click"], ["id", "partner", 1, "partner"], ["routerLink", "/partner", 1, "btn", "btn-partner-cta"], [1, "section", "wrap"], [1, "newsletter"], [1, "newsletter-form", 3, "submit"], ["type", "email", "name", "email", "required", "", "placeholder", "Enter your email address", "aria-label", "Email address", 1, "newsletter-input", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn", "btn-primary", 2, "height", "48px", "padding-inline", "28px", "text-transform", "uppercase", "font-size", "11px", "letter-spacing", ".08em", "font-weight", "700"], ["role", "status", 1, "toast"], [1, "category-circle-wrapper"], ["loading", "lazy", 1, "category-circle-image", 3, "src", "alt"], ["aria-hidden", "true", 1, "category-circle-ring"], [1, "category-circle-caption"], [1, "category-circle-name"], ["aria-hidden", "true", 1, "category-circle-arrow"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "product-media"], [1, "badge"], ["type", "button", 1, "wish", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"], [1, "product-card-link", 3, "routerLink"], ["loading", "lazy", 1, "product-card-img", 3, "src", "alt"], [1, "product-info"], [1, "rating"], ["xmlns", "http://www.w3.org/2000/svg", "width", "13", "height", "13", "viewBox", "0 0 24 24", "fill", "currentColor"], [1, "price"], ["type", "button", 1, "btn", "btn-primary", "add-button", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"], ["x1", "3", "x2", "21", "y1", "6", "y2", "6"], ["d", "M16 10a4 4 0 0 1-8 0"], ["routerLink", "/journal", 1, "section-heading-link"], [1, "editorial-grid"], [1, "editorial-feature", 3, "routerLink"], ["src", "assets/xyraa-wellness.jpg", "loading", "lazy", 3, "alt"], [1, "editorial-read-link"], ["xmlns", "http://www.w3.org/2000/svg", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "editorial-arrow-icon"], ["d", "M7 17 17 7"], ["d", "M7 7h10v10"], [1, "topic-grid"], [1, "topic-card-item", 3, "routerLink"]], template: function HomeComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "main")(1, "section", 0)(2, "div", 1)(3, "span", 2);
        i02.\u0275\u0275text(4, "Premium intimate wellness");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(5, "h1");
        i02.\u0275\u0275text(6, " Confidence");
        i02.\u0275\u0275element(7, "br");
        i02.\u0275\u0275text(8, " starts with");
        i02.\u0275\u0275element(9, "br");
        i02.\u0275\u0275elementStart(10, "em");
        i02.\u0275\u0275text(11, "care.");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(12, "p");
        i02.\u0275\u0275text(13, "Discover premium intimate wellness products designed for comfort, confidence and everyday well-being.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(14, "div", 3)(15, "a", 4);
        i02.\u0275\u0275text(16, " Shop now ");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(17, "svg", 5);
        i02.\u0275\u0275element(18, "path", 6);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(19, "button", 7);
        i02.\u0275\u0275listener("click", function HomeComponent_Template_button_click_19_listener() {
          return ctx.scrollTo("story");
        });
        i02.\u0275\u0275text(20, "Explore XYRAA");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(21, "div", 8)(22, "span");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(23, "svg", 9);
        i02.\u0275\u0275element(24, "path", 10)(25, "path", 11)(26, "path", 12)(27, "path", 13);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(28, " Discreet Delivery ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(29, "span");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(30, "svg", 9);
        i02.\u0275\u0275element(31, "path", 14)(32, "path", 15);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(33, " Secure Payments ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(34, "span");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(35, "svg", 9);
        i02.\u0275\u0275element(36, "polygon", 16);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(37, " Premium Quality ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(38, "div", 17);
        i02.\u0275\u0275element(39, "img", 18);
        i02.\u0275\u0275elementStart(40, "span", 19);
        i02.\u0275\u0275text(41, "Care, thoughtfully made.");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(42, "section", 20)(43, "div", 21)(44, "div")(45, "span", 2);
        i02.\u0275\u0275text(46, "Curated Collections");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(47, "h2");
        i02.\u0275\u0275text(48, "Shop by category");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(49, "p");
        i02.\u0275\u0275text(50, "Premium care designed around confidence, comfort and connection.");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(51, "a", 22);
        i02.\u0275\u0275text(52, " View all ");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(53, "svg", 23);
        i02.\u0275\u0275element(54, "path", 6);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(55, "div", 24);
        i02.\u0275\u0275repeaterCreate(56, HomeComponent_For_57_Template, 10, 9, "a", 25, _forTrack0);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(58, "section", 26)(59, "div")(60, "span", 2);
        i02.\u0275\u0275text(61, "The XYRAA standard");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(62, "h2");
        i02.\u0275\u0275text(63, "Confidence is personal.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(64, "p");
        i02.\u0275\u0275text(65, "Intimate wellness designed with comfort, care and discretion in mind.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(66, "a", 27);
        i02.\u0275\u0275text(67, " Shop XYRAA ");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(68, "svg", 23);
        i02.\u0275\u0275element(69, "path", 6);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275element(70, "img", 28);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(71, "section", 29)(72, "div", 30)(73, "div", 21)(74, "div")(75, "span", 2);
        i02.\u0275\u0275text(76, "Limited time");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(77, "h2");
        i02.\u0275\u0275text(78, "Flash sale");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(79, "p");
        i02.\u0275\u0275text(80, "Premium care, thoughtfully priced for a limited time.");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(81, "a", 31);
        i02.\u0275\u0275text(82, " View all ");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(83, "svg", 23);
        i02.\u0275\u0275element(84, "path", 6);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(85, "div", 32);
        i02.\u0275\u0275repeaterCreate(86, HomeComponent_For_87_Template, 30, 18, "article", 33, _forTrack1);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(88, "section", 34)(89, "div", 30)(90, "div")(91, "span", 2);
        i02.\u0275\u0275text(92, "For business");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(93, "h2");
        i02.\u0275\u0275text(94, "Grow with XYRAA.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(95, "p");
        i02.\u0275\u0275text(96, "Premium intimate wellness products for retailers, pharmacies, hospitality businesses and distributors.");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(97, "div", 35)(98, "a", 36);
        i02.\u0275\u0275text(99, "Shop wholesale");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(100, "a", 37);
        i02.\u0275\u0275text(101, "Request a quote");
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275elementStart(102, "section", 38)(103, "div", 21)(104, "div")(105, "span", 2);
        i02.\u0275\u0275text(106, "Just arrived");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(107, "h2");
        i02.\u0275\u0275text(108, "New arrivals");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(109, "p");
        i02.\u0275\u0275text(110, "Discover the latest additions to the XYRAA wellness collection.");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(111, "a", 39);
        i02.\u0275\u0275text(112, " View all ");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(113, "svg", 23);
        i02.\u0275\u0275element(114, "path", 6);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(115, "div", 32);
        i02.\u0275\u0275repeaterCreate(116, HomeComponent_For_117_Template, 30, 18, "article", 33, _forTrack1);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(118, "section", 40)(119, "div", 30)(120, "div", 41)(121, "div", 42)(122, "div")(123, "span", 2);
        i02.\u0275\u0275text(124, "Customer favourites");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(125, "h2");
        i02.\u0275\u0275text(126, "Best sellers");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(127, "p");
        i02.\u0275\u0275text(128, "Trusted essentials designed for comfort, confidence and everyday wellness.");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(129, "div", 43)(130, "button", 44);
        i02.\u0275\u0275listener("click", function HomeComponent_Template_button_click_130_listener() {
          return ctx.prevBestSeller();
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(131, "svg", 45);
        i02.\u0275\u0275element(132, "path", 46);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(133, "button", 47);
        i02.\u0275\u0275listener("click", function HomeComponent_Template_button_click_133_listener() {
          return ctx.nextBestSeller();
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(134, "svg", 45);
        i02.\u0275\u0275element(135, "path", 6);
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(136, "div", 48)(137, "div", 49);
        i02.\u0275\u0275repeaterCreate(138, HomeComponent_For_139_Template, 31, 18, "div", 50, _forTrack1);
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275elementStart(140, "section", 51)(141, "div", 21)(142, "div")(143, "span", 2);
        i02.\u0275\u0275text(144, "Formulated for comfort");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(145, "h2");
        i02.\u0275\u0275text(146, "Personal lubricants");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(147, "p");
        i02.\u0275\u0275text(148, "Comfort-focused formulas designed for a smoother, more confident experience.");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(149, "a", 39);
        i02.\u0275\u0275text(150, " View all ");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(151, "svg", 23);
        i02.\u0275\u0275element(152, "path", 6);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(153, "div", 32);
        i02.\u0275\u0275repeaterCreate(154, HomeComponent_For_155_Template, 30, 18, "article", 33, _forTrack1);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(156, "section", 52)(157, "div", 30)(158, "div", 21)(159, "div")(160, "span", 2);
        i02.\u0275\u0275text(161, "Everyday peace of mind");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(162, "h2");
        i02.\u0275\u0275text(163, "Protection, with confidence.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(164, "p");
        i02.\u0275\u0275text(165, "Reliable protection designed with comfort, confidence and discretion in mind.");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(166, "a", 39);
        i02.\u0275\u0275text(167, " View all ");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(168, "svg", 23);
        i02.\u0275\u0275element(169, "path", 6);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(170, "div", 32);
        i02.\u0275\u0275repeaterCreate(171, HomeComponent_For_172_Template, 30, 18, "article", 33, _forTrack1);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(173, "section", 53)(174, "div", 30)(175, "div");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(176, "svg", 54);
        i02.\u0275\u0275element(177, "path", 10)(178, "path", 11)(179, "path", 12)(180, "path", 13);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(181, "span")(182, "strong");
        i02.\u0275\u0275text(183, "Discreet delivery");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(184, "small");
        i02.\u0275\u0275text(185, "Private and reliable delivery.");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(186, "div");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(187, "svg", 54);
        i02.\u0275\u0275element(188, "path", 14)(189, "path", 15);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(190, "span")(191, "strong");
        i02.\u0275\u0275text(192, "Secure payments");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(193, "small");
        i02.\u0275\u0275text(194, "Safe and protected checkout.");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(195, "div");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(196, "svg", 54);
        i02.\u0275\u0275element(197, "path", 55)(198, "rect", 56)(199, "circle", 57)(200, "circle", 58);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(201, "span")(202, "strong");
        i02.\u0275\u0275text(203, "Easy returns");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(204, "small");
        i02.\u0275\u0275text(205, "Simple and transparent returns.");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(206, "div");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(207, "svg", 54);
        i02.\u0275\u0275element(208, "path", 59)(209, "path", 60);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(210, "span")(211, "strong");
        i02.\u0275\u0275text(212, "Customer support");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(213, "small");
        i02.\u0275\u0275text(214, "We're here to help.");
        i02.\u0275\u0275elementEnd()()()()();
        i02.\u0275\u0275elementStart(215, "section", 61);
        i02.\u0275\u0275listener("mouseenter", function HomeComponent_Template_section_mouseenter_215_listener() {
          return ctx.isPaused.set(true);
        })("mouseleave", function HomeComponent_Template_section_mouseleave_215_listener() {
          return ctx.isPaused.set(false);
        });
        i02.\u0275\u0275elementStart(216, "div", 62);
        i02.\u0275\u0275text(217, "\u201C");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(218, "span", 2);
        i02.\u0275\u0275text(219, "Customer stories");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(220, "div", 63)(221, "h2");
        i02.\u0275\u0275text(222);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(223, "blockquote");
        i02.\u0275\u0275text(224);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(225, "div", 64)(226, "span", 65);
        i02.\u0275\u0275text(227, "\u2605\u2605\u2605\u2605\u2605");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(228, "strong");
        i02.\u0275\u0275text(229);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(230, "small");
        i02.\u0275\u0275text(231);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(232, "div", 66)(233, "button", 67);
        i02.\u0275\u0275listener("click", function HomeComponent_Template_button_click_233_listener() {
          return ctx.prevTestimonial();
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(234, "svg", 68);
        i02.\u0275\u0275element(235, "path", 46);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(236, "button", 69);
        i02.\u0275\u0275listener("click", function HomeComponent_Template_button_click_236_listener() {
          return ctx.nextTestimonial();
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(237, "svg", 68);
        i02.\u0275\u0275element(238, "path", 6);
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(239, "section", 70)(240, "div", 30)(241, "div")(242, "span", 2);
        i02.\u0275\u0275text(243, "Partnerships");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(244, "h2");
        i02.\u0275\u0275text(245, "Become a XYRAA distributor.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(246, "p");
        i02.\u0275\u0275text(247, "Partner with XYRAA and bring premium intimate wellness products to more customers across Nigeria.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(248, "a", 71);
        i02.\u0275\u0275text(249, " Become a partner ");
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(250, "svg", 23);
        i02.\u0275\u0275element(251, "path", 6);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(252, "ul")(253, "li");
        i02.\u0275\u0275text(254, "Exclusive pricing");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(255, "li");
        i02.\u0275\u0275text(256, "Reliable supply");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(257, "li");
        i02.\u0275\u0275text(258, "Marketing support");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(259, "li");
        i02.\u0275\u0275text(260, "Dedicated partnership support");
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275conditionalCreate(261, HomeComponent_Conditional_261_Template, 29, 7, "section", 72);
        i02.\u0275\u0275elementStart(262, "section", 73)(263, "div", 30)(264, "div")(265, "span", 2);
        i02.\u0275\u0275text(266, "Private notes from XYRAA");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(267, "h2");
        i02.\u0275\u0275text(268, "Stay in the know.");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(269, "p");
        i02.\u0275\u0275text(270, "Get wellness insights, product updates and exclusive XYRAA offers delivered discreetly to your inbox.");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(271, "form", 74);
        i02.\u0275\u0275listener("submit", function HomeComponent_Template_form_submit_271_listener($event) {
          return ctx.handleNewsletter($event);
        });
        i02.\u0275\u0275elementStart(272, "input", 75);
        i02.\u0275\u0275controlCreate();
        i02.\u0275\u0275twoWayListener("ngModelChange", function HomeComponent_Template_input_ngModelChange_272_listener($event) {
          i02.\u0275\u0275twoWayBindingSet(ctx.newsletterEmail, $event) || (ctx.newsletterEmail = $event);
          return $event;
        });
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(273, "button", 76);
        i02.\u0275\u0275text(274, "Subscribe");
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275conditionalCreate(275, HomeComponent_Conditional_275_Template, 8, 1, "div", 77);
        i02.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(56);
        i02.\u0275\u0275repeater(ctx.categories);
        i02.\u0275\u0275advance(30);
        i02.\u0275\u0275repeater(ctx.flashSaleProducts());
        i02.\u0275\u0275advance(25);
        i02.\u0275\u0275property("queryParams", i02.\u0275\u0275pureFunction0(16, _c0));
        i02.\u0275\u0275advance(5);
        i02.\u0275\u0275repeater(ctx.newArrivals());
        i02.\u0275\u0275advance(14);
        i02.\u0275\u0275property("disabled", ctx.bestSellerOffset() === 0);
        i02.\u0275\u0275advance(3);
        i02.\u0275\u0275property("disabled", ctx.bestSellerOffset() >= ctx.maxOffset);
        i02.\u0275\u0275advance(4);
        i02.\u0275\u0275styleProp("transform", "translateX(calc(-1 * " + ctx.bestSellerOffset() + " * (var(--bestseller-card-width) + var(--bestseller-gap))))");
        i02.\u0275\u0275advance();
        i02.\u0275\u0275repeater(ctx.bestSellers());
        i02.\u0275\u0275advance(11);
        i02.\u0275\u0275property("queryParams", i02.\u0275\u0275pureFunction0(17, _c1));
        i02.\u0275\u0275advance(5);
        i02.\u0275\u0275repeater(ctx.lubricantProducts());
        i02.\u0275\u0275advance(12);
        i02.\u0275\u0275property("queryParams", i02.\u0275\u0275pureFunction0(18, _c2));
        i02.\u0275\u0275advance(5);
        i02.\u0275\u0275repeater(ctx.protectionProducts());
        i02.\u0275\u0275advance(49);
        i02.\u0275\u0275classProp("is-fading", ctx.isFading());
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275textInterpolate(ctx.testimonial.headline);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275textInterpolate1("\u201C", ctx.testimonial.quote, "\u201D");
        i02.\u0275\u0275advance(5);
        i02.\u0275\u0275textInterpolate(ctx.testimonial.name);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275textInterpolate1("Verified customer \xB7 ", ctx.testimonial.location);
        i02.\u0275\u0275advance(30);
        i02.\u0275\u0275conditional(ctx.featuredArticle() ? 261 : -1);
        i02.\u0275\u0275advance(11);
        i02.\u0275\u0275twoWayProperty("ngModel", ctx.newsletterEmail);
        i02.\u0275\u0275control();
        i02.\u0275\u0275advance(3);
        i02.\u0275\u0275conditional(ctx.notice() ? 275 : -1);
      }
    }, dependencies: [RouterLink, CommonModule, FormsModule, i1.\u0275NgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.NgModel, i1.NgForm], styles: ['\nh1[_ngcontent-%COMP%], \nh2[_ngcontent-%COMP%], \nblockquote[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display, "Playfair Display", serif);\n}\n.wrap[_ngcontent-%COMP%] {\n  width: min(1180px, calc(100% - 40px));\n  margin-inline: auto;\n}\n.eyebrow[_ngcontent-%COMP%] {\n  text-transform: uppercase;\n  color: var(--%NS%primary, #5F0819);\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.18em;\n  display: block;\n}\n.section[_ngcontent-%COMP%] {\n  padding-block: 92px;\n}\n.section-pad[_ngcontent-%COMP%] {\n  padding-block: 92px;\n}\n.section-heading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  margin-bottom: 34px;\n  gap: 20px;\n}\n.section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.campaign[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.wholesale[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.partner[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], \n.newsletter[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: clamp(38px, 4vw, 58px);\n  line-height: 1.05;\n  margin: 8px 0 10px;\n  text-transform: capitalize;\n  font-family: var(--%NS%font-display);\n  color: var(--%NS%foreground);\n}\n.section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--%NS%muted-foreground);\n  max-width: 580px;\n  font-size: 15px;\n  line-height: 1.6;\n}\n.section-heading-link[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--%NS%primary, #5F0819);\n  text-decoration: none;\n  transition: transform 0.2s ease, opacity 0.2s ease;\n  flex-shrink: 0;\n  margin-bottom: 6px;\n}\n.section-heading-link[_ngcontent-%COMP%]:hover {\n  transform: translateX(4px);\n  opacity: 0.85;\n}\n.hero[_ngcontent-%COMP%] {\n  min-height: 670px;\n  display: grid;\n  grid-template-columns: 45% 55%;\n  background: var(--%NS%secondary, #F4ECE7);\n}\n.hero-copy[_ngcontent-%COMP%] {\n  padding: 90px max(40px, calc((100vw - 1180px)/2));\n  padding-right: 60px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n.hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: clamp(54px, 6vw, 88px);\n  line-height: 0.93;\n  margin: 18px 0 26px;\n  font-weight: 500;\n  font-family: var(--%NS%font-display);\n}\n.hero[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]   em[_ngcontent-%COMP%] {\n  color: var(--%NS%primary, #5F0819);\n  font-style: italic;\n}\n.hero-copy[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  max-width: 500px;\n  color: var(--%NS%muted-foreground);\n  font-size: 16px;\n  line-height: 1.75;\n}\n.hero-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  margin-top: 30px;\n  flex-wrap: wrap;\n}\n.hero-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  height: 48px;\n  text-transform: uppercase;\n  font-size: 11px;\n  letter-spacing: 0.08em;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 0 26px;\n  border-radius: 4px;\n  cursor: pointer;\n  text-decoration: none;\n  transition: all 0.2s ease;\n}\n.hero-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: #5F0819;\n  color: #FAF7F2;\n  border: 1px solid #5F0819;\n}\n.hero-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  background: #4A0614;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 14px rgba(95, 8, 25, 0.25);\n}\n.hero-actions[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%] {\n  background: transparent;\n  color: var(--%NS%foreground);\n  border: 1px solid var(--%NS%border);\n}\n.hero-actions[_ngcontent-%COMP%]   .btn-outline[_ngcontent-%COMP%]:hover {\n  border-color: #5F0819;\n  color: #5F0819;\n}\n.trust-inline[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 24px;\n  margin-top: 38px;\n  flex-wrap: wrap;\n}\n.trust-inline[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 10px;\n  text-transform: uppercase;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  color: var(--%NS%foreground);\n}\n.trust-inline[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  color: var(--%NS%primary, #5F0819);\n}\n.hero-image[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 670px;\n  overflow: hidden;\n}\n.hero-image[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.hero-note[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 28px;\n  bottom: 25px;\n  background: var(--%NS%background, #FAF7F2);\n  padding: 10px 16px;\n  font: italic 16px var(--%NS%font-display);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);\n}\n.category-section[_ngcontent-%COMP%] {\n  padding-block: 84px 96px;\n}\n.category-circular-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 24px;\n  align-items: start;\n  justify-content: space-between;\n  width: 100%;\n  margin-top: 14px;\n}\n.category-circle-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-decoration: none;\n  color: var(--%NS%foreground);\n  cursor: pointer;\n  outline: none;\n  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);\n  width: 100%;\n}\n.category-circle-wrapper[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  max-width: 162px;\n  aspect-ratio: 1 / 1;\n  border-radius: 50%;\n  overflow: hidden;\n  background: #FAF7F2;\n  border: 1.5px solid oklch(0.32 0.135 20 / 0.12);\n  box-shadow: 0 10px 24px -6px oklch(0.24 0.095 20 / 0.1), 0 0 0 4px #FAF7F2;\n  transition:\n    border-color 0.35s ease,\n    box-shadow 0.35s ease,\n    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.category-circle-image[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  border-radius: 50%;\n  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), filter 0.3s ease;\n  filter: saturate(1.02) brightness(0.99);\n}\n.category-circle-ring[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  pointer-events: none;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.4);\n  transition: box-shadow 0.3s ease;\n}\n.category-circle-item[_ngcontent-%COMP%]:hover   .category-circle-wrapper[_ngcontent-%COMP%] {\n  border-color: #5F0819;\n  box-shadow: 0 18px 36px -6px oklch(0.24 0.095 20 / 0.22), 0 0 0 5px oklch(0.96 0.015 80);\n  transform: translateY(-4px);\n}\n.category-circle-item[_ngcontent-%COMP%]:hover   .category-circle-image[_ngcontent-%COMP%] {\n  transform: scale(1.08);\n}\n.category-circle-caption[_ngcontent-%COMP%] {\n  margin-top: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  text-align: center;\n  width: 100%;\n  padding-inline: 4px;\n}\n.category-circle-name[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-sans);\n  font-size: 13.5px;\n  font-weight: 700;\n  line-height: 1.35;\n  color: var(--%NS%foreground);\n  text-align: center;\n  letter-spacing: -0.01em;\n  transition: color 0.25s ease;\n}\n.category-circle-arrow[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  color: #5F0819;\n  opacity: 0.4;\n  transform: translateX(0);\n  transition:\n    transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),\n    opacity 0.25s ease,\n    color 0.25s ease;\n  flex-shrink: 0;\n}\n.category-circle-arrow[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 13px;\n  height: 13px;\n  stroke-width: 2.2;\n}\n.category-circle-item[_ngcontent-%COMP%]:hover   .category-circle-name[_ngcontent-%COMP%] {\n  color: #5F0819;\n}\n.category-circle-item[_ngcontent-%COMP%]:hover   .category-circle-arrow[_ngcontent-%COMP%] {\n  opacity: 1;\n  color: #5F0819;\n  transform: translateX(3px);\n}\n.campaign[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1.25fr;\n  min-height: 530px;\n  background: var(--%NS%primary, #5F0819);\n  color: #FAF7F2;\n  border-radius: var(--%NS%radius, 8px);\n  overflow: hidden;\n  margin-bottom: 92px;\n}\n.campaign[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  padding: 68px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n.campaign[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] {\n  color: #E2B29F;\n  margin-bottom: 6px;\n}\n.campaign[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #FAF7F2;\n}\n.campaign[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  line-height: 1.7;\n  max-width: 380px;\n  margin-bottom: 26px;\n  color: rgba(250, 247, 242, 0.85);\n  font-size: 15px;\n}\n.btn-campaign-cta[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  background: #FAF7F2 !important;\n  color: #5F0819 !important;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 24px;\n  border-radius: 4px;\n  text-decoration: none;\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.btn-campaign-cta[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);\n}\n.campaign[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.dark-section[_ngcontent-%COMP%] {\n  background: var(--%NS%primary, #5F0819);\n  padding-block: 88px;\n  color: #FAF7F2;\n}\n.dark-section[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%], \n.dark-section[_ngcontent-%COMP%]   .section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #E2B29F;\n}\n.dark-section[_ngcontent-%COMP%]   .section-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #FAF7F2;\n}\n.muted-band[_ngcontent-%COMP%] {\n  background: var(--%NS%muted, #F4ECE7);\n}\n.sand-band[_ngcontent-%COMP%] {\n  background: var(--%NS%secondary, #F4ECE7);\n}\n.product-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 18px;\n}\n.product-card[_ngcontent-%COMP%] {\n  background: var(--%NS%card, #FFFFFF);\n  border: 1px solid var(--%NS%border);\n  border-radius: var(--%NS%radius, 8px);\n  overflow: hidden;\n  color: var(--%NS%foreground);\n  transition: transform 0.2s, box-shadow 0.2s;\n  display: flex;\n  flex-direction: column;\n}\n.product-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 16px 34px oklch(0.25 0.04 40 / 0.1);\n}\n.product-media[_ngcontent-%COMP%] {\n  position: relative;\n  height: 280px;\n  overflow: hidden;\n  background: var(--%NS%muted);\n}\n.product-card-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  transition: transform 0.35s ease;\n}\n.product-card[_ngcontent-%COMP%]:hover   .product-card-img[_ngcontent-%COMP%] {\n  transform: scale(1.03);\n}\n.product-media[_ngcontent-%COMP%]   .badge[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 2;\n  left: 12px;\n  top: 12px;\n  background: var(--%NS%primary, #5F0819);\n  color: #FAF7F2;\n  padding: 6px 8px;\n  font-size: 9px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  border-radius: 2px;\n}\n.product-media[_ngcontent-%COMP%]   .wish[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 2;\n  right: 10px;\n  top: 9px;\n  background: var(--%NS%card);\n  border: 1px solid var(--%NS%border);\n  border-radius: 50%;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--%NS%muted-foreground);\n  transition: color 0.2s, transform 0.2s;\n}\n.product-media[_ngcontent-%COMP%]   .wish[_ngcontent-%COMP%]:hover {\n  transform: scale(1.1);\n}\n.product-media[_ngcontent-%COMP%]   .wish.is-wished[_ngcontent-%COMP%] {\n  color: var(--%NS%primary, #5F0819);\n}\n.product-info[_ngcontent-%COMP%] {\n  padding: 18px;\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n}\n.product-info[_ngcontent-%COMP%]   .rating[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  color: var(--%NS%primary, #5F0819);\n  font-size: 11px;\n  font-weight: 700;\n}\n.product-card-link[_ngcontent-%COMP%] {\n  text-decoration: none;\n  color: inherit;\n}\n.product-info[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1.45;\n  margin: 9px 0 4px;\n  min-height: 40px;\n  font-family: var(--%NS%font-sans);\n  font-weight: 700;\n  color: var(--%NS%foreground);\n}\n.product-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--%NS%muted-foreground);\n  margin-bottom: 12px;\n  line-height: 1.4;\n}\n.price[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 9px;\n  align-items: center;\n  margin-bottom: 14px;\n  margin-top: auto;\n}\n.price[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%primary, #5F0819);\n  font-size: 15px;\n  font-family: var(--%NS%font-display);\n  font-weight: 700;\n}\n.price[_ngcontent-%COMP%]   del[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: var(--%NS%muted-foreground);\n}\n.add-button[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 40px;\n  text-transform: uppercase;\n  font-size: 10px;\n  letter-spacing: 0.06em;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border-radius: 4px;\n  border: 0;\n  cursor: pointer;\n  background: var(--%NS%primary, #5F0819);\n  color: #FAF7F2;\n  transition: background 0.2s ease, transform 0.15s ease;\n}\n.add-button[_ngcontent-%COMP%]:hover {\n  background: #4A0614;\n  transform: translateY(-1px);\n}\n.wholesale[_ngcontent-%COMP%] {\n  background: var(--%NS%secondary, #F4ECE7);\n  padding: 46px 0;\n}\n.wholesale[_ngcontent-%COMP%]    > .wrap[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 30px;\n}\n.wholesale[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 42px;\n  margin-top: 4px;\n}\n.wholesale[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--%NS%muted-foreground);\n  max-width: 580px;\n  font-size: 15px;\n  line-height: 1.6;\n}\n.wholesale-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-shrink: 0;\n}\n.wholesale-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  height: 46px;\n  padding: 0 24px;\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  font-weight: 700;\n  border-radius: 4px;\n  text-decoration: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.wholesale-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%] {\n  background: #5F0819;\n  color: #FAF7F2;\n}\n.wholesale-actions[_ngcontent-%COMP%]   .btn-primary[_ngcontent-%COMP%]:hover {\n  background: #4A0614;\n}\n.wholesale-quote-btn[_ngcontent-%COMP%] {\n  border: 1px solid #5F0819 !important;\n  color: #5F0819 !important;\n  background: transparent;\n}\n.wholesale-quote-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(95, 8, 25, 0.06);\n}\n[_ngcontent-%COMP%]:root {\n  --%NS%bestseller-cards-visible: 4;\n  --%NS%bestseller-gap: 18px;\n  --%NS%bestseller-card-width: calc((100% - (var(--%NS%bestseller-cards-visible) - 1) * var(--%NS%bestseller-gap)) / var(--%NS%bestseller-cards-visible));\n}\n.bestsellers-section[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n.bestsellers-header-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  margin-bottom: 24px;\n}\n.bestsellers-arrows[_ngcontent-%COMP%] {\n  display: inline-flex !important;\n  gap: 10px;\n  align-items: center;\n  flex-shrink: 0;\n  margin-bottom: 6px;\n}\n.bestsellers-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  border: 1px solid var(--%NS%border);\n  background: var(--%NS%card);\n  color: var(--%NS%foreground);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);\n}\n.bestsellers-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 17px;\n  height: 17px;\n  transition: transform 0.2s ease;\n}\n.bestsellers-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover:not(:disabled) {\n  border-color: var(--%NS%primary, #5F0819);\n  color: var(--%NS%primary, #5F0819);\n  background: var(--%NS%secondary);\n  box-shadow: 0 4px 12px rgba(95, 8, 25, 0.08);\n}\n.bestsellers-arrows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.32;\n  cursor: not-allowed;\n  pointer-events: none;\n  border-color: var(--%NS%border);\n  background: var(--%NS%card);\n  color: var(--%NS%muted-foreground);\n  box-shadow: none;\n}\n.bestsellers-carousel-viewport[_ngcontent-%COMP%] {\n  overflow: hidden;\n  width: 100%;\n  position: relative;\n  padding-block: 8px 16px;\n  margin-block: -8px -16px;\n}\n.bestsellers-carousel-track[_ngcontent-%COMP%] {\n  display: flex;\n  gap: var(--%NS%bestseller-gap, 18px);\n  width: 100%;\n  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);\n  will-change: transform;\n}\n.bestseller-slide-item[_ngcontent-%COMP%] {\n  flex: 0 0 var(--%NS%bestseller-card-width);\n  width: var(--%NS%bestseller-card-width);\n  min-width: 0;\n  display: flex;\n}\n.bestseller-slide-item[_ngcontent-%COMP%]    > .product-card[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.service-strip[_ngcontent-%COMP%] {\n  background: var(--%NS%primary, #5F0819);\n  color: #FAF7F2;\n  padding: 42px 0;\n}\n.service-strip[_ngcontent-%COMP%]    > .wrap[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n}\n.service-strip[_ngcontent-%COMP%]   .wrap[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 15px;\n  padding: 0 26px;\n  border-right: 1px solid oklch(1 0 0 / 0.18);\n}\n.service-strip[_ngcontent-%COMP%]   .wrap[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:last-child {\n  border: 0;\n}\n.service-strip[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  flex-shrink: 0;\n  color: #E2B29F;\n}\n.service-strip[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%], \n.service-strip[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n}\n.service-strip[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  font-weight: 700;\n  color: #FAF7F2;\n}\n.service-strip[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  opacity: 0.75;\n  margin-top: 5px;\n  font-size: 12px;\n}\n.testimonial[_ngcontent-%COMP%] {\n  text-align: center;\n  padding-block: 110px;\n  position: relative;\n}\n.quote-mark[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 8%;\n  top: 40px;\n  font: 180px var(--%NS%font-display);\n  color: var(--%NS%secondary, #F4ECE7);\n  z-index: 0;\n  pointer-events: none;\n  -webkit-user-select: none;\n  user-select: none;\n  line-height: 1;\n}\n.testimonial[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%]:not(.quote-mark) {\n  position: relative;\n}\n.testimonial-slide[_ngcontent-%COMP%] {\n  opacity: 1;\n  transform: translateY(0);\n  transition: opacity 0.24s cubic-bezier(0.16, 1, 0.3, 1), transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);\n  min-height: 220px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.testimonial-slide.is-fading[_ngcontent-%COMP%] {\n  opacity: 0;\n  transform: translateY(4px);\n}\n.testimonial[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: clamp(32px, 3.8vw, 48px);\n  margin-bottom: 0;\n}\n.testimonial[_ngcontent-%COMP%]   blockquote[_ngcontent-%COMP%] {\n  font-size: clamp(22px, 2.8vw, 36px);\n  line-height: 1.35;\n  max-width: 900px;\n  margin: 20px auto 28px;\n  font-style: italic;\n  color: var(--%NS%foreground);\n}\n.testimonial-meta[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 16px;\n  justify-content: center;\n  align-items: center;\n  font-size: 12px;\n}\n.testimonial-meta[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%primary, #5F0819);\n  letter-spacing: 0.12em;\n  font-weight: 700;\n}\n.testimonial-meta[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: var(--%NS%muted-foreground);\n}\n.testimonial-controls[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 24px;\n  bottom: 30px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  z-index: 5;\n}\n.testimonial-nav-btn[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  border: 1px solid rgba(95, 8, 25, 0.2);\n  background: var(--%NS%card);\n  color: #5F0819;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  padding: 0;\n  box-shadow: 0 2px 8px rgba(95, 8, 25, 0.08);\n  transition: all 0.2s ease;\n}\n.testimonial-nav-btn[_ngcontent-%COMP%]:hover {\n  background: #5F0819;\n  color: #FAF7F2;\n  border-color: #5F0819;\n  transform: translateY(-2px);\n  box-shadow: 0 6px 18px rgba(95, 8, 25, 0.2);\n}\n.partner[_ngcontent-%COMP%] {\n  background: var(--%NS%primary, #5F0819);\n  color: #FAF7F2;\n  padding: 86px 0;\n}\n.partner[_ngcontent-%COMP%]    > .wrap[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.25fr 1fr;\n  gap: 90px;\n  align-items: center;\n}\n.partner[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] {\n  color: #E2B29F;\n}\n.partner[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  color: #FAF7F2;\n}\n.partner[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  max-width: 580px;\n  line-height: 1.7;\n  margin-bottom: 28px;\n  color: rgba(250, 247, 242, 0.85);\n  font-size: 15px;\n}\n.btn-partner-cta[_ngcontent-%COMP%] {\n  background: #FAF7F2 !important;\n  color: #5F0819 !important;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 24px;\n  border-radius: 4px;\n  text-decoration: none;\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  transition: transform 0.2s ease;\n}\n.btn-partner-cta[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n.partner[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n}\n.partner[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 18px 0;\n  border-bottom: 1px solid oklch(1 0 0 / 0.18);\n  font-family: var(--%NS%font-display);\n  font-size: 20px;\n  color: #FAF7F2;\n}\n.editorial-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1.2fr 1fr;\n  gap: 20px;\n}\n.editorial-feature[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 520px;\n  overflow: hidden;\n  display: block;\n  text-decoration: none;\n  border-radius: 4px;\n  background: #2D0A10;\n  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;\n  cursor: pointer;\n}\n.editorial-feature[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;\n  opacity: 0.92;\n}\n.editorial-feature[_ngcontent-%COMP%]:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 18px 40px -8px rgba(45, 10, 16, 0.22);\n}\n.editorial-feature[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.035);\n  opacity: 1;\n}\n.editorial-feature[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: auto 0 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(30, 4, 8, 0.95) 0%,\n      rgba(30, 4, 8, 0.75) 60%,\n      transparent 100%);\n  padding: 80px 32px 32px;\n  color: #FAF7F2;\n  transition: background 0.3s ease;\n}\n.editorial-feature[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]:first-child {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  color: #E2B29F;\n  display: inline-block;\n  margin-bottom: 6px;\n}\n.editorial-feature[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font: 30px var(--%NS%font-display);\n  margin: 6px 0 14px;\n  color: #FAF7F2;\n  line-height: 1.25;\n}\n.editorial-read-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: #FAF7F2;\n  font-size: 13px;\n  font-weight: 500;\n  letter-spacing: 0.02em;\n  transition: color 0.2s ease;\n}\n.editorial-read-link[_ngcontent-%COMP%]   .editorial-arrow-icon[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.editorial-feature[_ngcontent-%COMP%]:hover   .editorial-read-link[_ngcontent-%COMP%]   .editorial-arrow-icon[_ngcontent-%COMP%] {\n  transform: translate(5px, -5px);\n  color: #E2B29F;\n}\n.topic-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n.topic-card-item[_ngcontent-%COMP%] {\n  background: var(--%NS%muted, #F4ECE7);\n  padding: 24px;\n  min-height: 150px;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  text-decoration: none;\n  border-radius: 4px;\n  border: 1px solid transparent;\n  transition:\n    background-color 0.25s ease,\n    transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),\n    box-shadow 0.25s ease,\n    border-color 0.25s ease;\n  cursor: pointer;\n}\n.topic-card-item[_ngcontent-%COMP%]:hover {\n  background: #F4ECE7;\n  border-color: rgba(95, 8, 25, 0.15);\n  transform: translateY(-3px);\n  box-shadow: 0 12px 28px -6px rgba(95, 8, 25, 0.1);\n}\n.topic-card-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%primary, #5F0819);\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n}\n.topic-card-item[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font: 18px var(--%NS%font-display);\n  margin: 12px 0 8px;\n  color: var(--%NS%foreground);\n  line-height: 1.25;\n  transition: color 0.2s ease;\n}\n.topic-card-item[_ngcontent-%COMP%]:hover   h3[_ngcontent-%COMP%] {\n  color: var(--%NS%primary, #5F0819);\n}\n.topic-card-item[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--%NS%muted-foreground);\n  margin: 0 0 20px 0;\n}\n.topic-card-item[_ngcontent-%COMP%]   .editorial-arrow-icon[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 20px;\n  bottom: 20px;\n  width: 18px;\n  height: 18px;\n  color: var(--%NS%foreground);\n  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), color 0.25s ease;\n}\n.topic-card-item[_ngcontent-%COMP%]:hover   .editorial-arrow-icon[_ngcontent-%COMP%] {\n  transform: translate(5px, -5px);\n  color: var(--%NS%primary, #5F0819);\n}\n.newsletter[_ngcontent-%COMP%] {\n  background: var(--%NS%card, #FFFFFF);\n  padding: 86px 0;\n  border-top: 1px solid var(--%NS%border);\n}\n.newsletter[_ngcontent-%COMP%]    > .wrap[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 60px;\n  align-items: center;\n}\n.newsletter[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--%NS%muted-foreground);\n  font-size: 15px;\n  line-height: 1.6;\n}\n.newsletter-form[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  width: 100%;\n}\n.newsletter-input[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 48px;\n  padding: 0 16px;\n  border-radius: var(--%NS%radius-sm, 4px);\n  border: 1px solid var(--%NS%border);\n  background: var(--%NS%background, #FAF7F2);\n  color: var(--%NS%foreground);\n  font-size: 14px;\n  outline: none;\n  font-family: var(--%NS%font-sans);\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.newsletter-input[_ngcontent-%COMP%]:focus {\n  border-color: #5F0819;\n  box-shadow: 0 0 0 2px rgba(95, 8, 25, 0.12);\n}\n.toast[_ngcontent-%COMP%] {\n  position: fixed;\n  bottom: 28px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: #1A0810;\n  color: #FAF7F2;\n  padding: 12px 24px;\n  border-radius: 9999px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  z-index: 99999;\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);\n  animation: _ngcontent-%COMP%_slideToast 0.3s ease;\n}\n.toast[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  color: #E2B29F;\n}\n@keyframes _ngcontent-%COMP%_slideToast {\n  from {\n    opacity: 0;\n    transform: translate(-50%, 12px);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, 0);\n  }\n}\n@media (max-width: 900px) {\n  [_ngcontent-%COMP%]:root {\n    --%NS%bestseller-cards-visible: 2;\n  }\n  .bestsellers-carousel-viewport[_ngcontent-%COMP%] {\n    --%NS%bestseller-cards-visible: 2;\n  }\n  .hero[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .hero-copy[_ngcontent-%COMP%] {\n    padding: 70px 30px 54px;\n  }\n  .hero-image[_ngcontent-%COMP%] {\n    min-height: 450px;\n  }\n  .category-circular-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n    gap: 28px 16px;\n  }\n  .category-circle-wrapper[_ngcontent-%COMP%] {\n    max-width: 144px;\n  }\n  .campaign[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .campaign[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n    padding: 45px;\n  }\n  .campaign[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    height: 420px;\n  }\n  .product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .wholesale[_ngcontent-%COMP%]    > .wrap[_ngcontent-%COMP%], \n   .newsletter[_ngcontent-%COMP%]    > .wrap[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    display: grid;\n  }\n  .partner[_ngcontent-%COMP%]    > .wrap[_ngcontent-%COMP%], \n   .editorial-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .service-strip[_ngcontent-%COMP%]    > .wrap[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n    gap: 28px;\n  }\n  .service-strip[_ngcontent-%COMP%]   .wrap[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:nth-child(2) {\n    border: 0;\n  }\n}\n@media (max-width: 640px) {\n  [_ngcontent-%COMP%]:root {\n    --%NS%bestseller-cards-visible: 1;\n    --%NS%bestseller-gap: 12px;\n  }\n  .bestsellers-carousel-viewport[_ngcontent-%COMP%] {\n    --%NS%bestseller-cards-visible: 1;\n    --%NS%bestseller-gap: 12px;\n  }\n  .bestsellers-header-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 16px;\n  }\n  .bestsellers-arrows[_ngcontent-%COMP%] {\n    align-self: flex-start;\n  }\n  .category-circular-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 20px 12px;\n  }\n  .product-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .topic-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .service-strip[_ngcontent-%COMP%]    > .wrap[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 20px;\n  }\n  .service-strip[_ngcontent-%COMP%]   .wrap[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n    border-right: 0;\n    border-bottom: 1px solid oklch(1 0 0 / 0.18);\n    padding-bottom: 16px;\n  }\n  .service-strip[_ngcontent-%COMP%]   .wrap[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:last-child {\n    border-bottom: 0;\n  }\n}\n/*# sourceMappingURL=home.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(HomeComponent, [{
    type: Component,
    args: [{ selector: "app-home", standalone: true, imports: [RouterLink, CommonModule, FormsModule], template: `<main>
  <!-- ===== 1. HERO ===== -->
  <section class="hero">
    <div class="hero-copy">
      <span class="eyebrow">Premium intimate wellness</span>
      <h1>
        Confidence<br />
        starts with<br />
        <em>care.</em>
      </h1>
      <p>Discover premium intimate wellness products designed for comfort, confidence and everyday well-being.</p>
      <div class="hero-actions">
        <a routerLink="/shop" class="btn btn-primary btn-lg">
          Shop now
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
        <button type="button" (click)="scrollTo('story')" class="btn btn-outline btn-lg">Explore XYRAA</button>
      </div>
      <div class="trust-inline">
        <span>
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 2 2 4-4"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
          Discreet Delivery
        </span>
        <span>
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          Secure Payments
        </span>
        <span>
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          Premium Quality
        </span>
      </div>
    </div>
    <div class="hero-image">
      <img src="assets/xyraa-hero.jpg" alt="Premium XYRAA wellness collection arranged with burgundy silk" loading="eager" />
      <span class="hero-note">Care, thoughtfully made.</span>
    </div>
  </section>

  <!-- ===== 2. CATEGORY CIRCLES ===== -->
  <section id="categories" class="section category-section wrap">
    <div class="section-heading">
      <div>
        <span class="eyebrow">Curated Collections</span>
        <h2>Shop by category</h2>
        <p>Premium care designed around confidence, comfort and connection.</p>
      </div>
      <a routerLink="/shop" class="section-heading-link">
        View all
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
    <div class="category-circular-grid">
      @for (cat of categories; track cat.id) {
        <a [routerLink]="['/shop']" [queryParams]="{category: cat.id}" class="category-circle-item" [attr.aria-label]="'Shop ' + cat.name">
          <div class="category-circle-wrapper">
            <img [src]="cat.image" [alt]="cat.name" class="category-circle-image" loading="lazy" />
            <span class="category-circle-ring" aria-hidden="true"></span>
          </div>
          <div class="category-circle-caption">
            <span class="category-circle-name">{{ cat.name }}</span>
            <span class="category-circle-arrow" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </span>
          </div>
        </a>
      }
    </div>
  </section>

  <!-- ===== 3. CAMPAIGN (The XYRAA Standard) ===== -->
  <section id="story" class="campaign wrap">
    <div>
      <span class="eyebrow">The XYRAA standard</span>
      <h2>Confidence is personal.</h2>
      <p>Intimate wellness designed with comfort, care and discretion in mind.</p>
      <a routerLink="/shop" class="btn btn-campaign-cta">
        Shop XYRAA
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
    <img src="assets/xyraa-wellness.jpg" alt="An elegant and discreet wellness ritual" loading="lazy" />
  </section>

  <!-- ===== 4. FLASH SALE (Dark Section) ===== -->
  <section id="sale" class="dark-section">
    <div class="wrap">
      <div class="section-heading">
        <div>
          <span class="eyebrow">Limited time</span>
          <h2>Flash sale</h2>
          <p>Premium care, thoughtfully priced for a limited time.</p>
        </div>
        <a routerLink="/shop" class="section-heading-link" style="color:#FAF7F2;">
          View all
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
      <div class="product-grid">
        @for (p of flashSaleProducts(); track p.slug) {
          <article class="product-card">
            <div class="product-media">
              @if (p.badge) { <span class="badge">{{ p.badge }}</span> }
              <button type="button" class="wish" [class.is-wished]="isWished(p.slug)" (click)="toggleWish(p)" [attr.aria-label]="'Save ' + p.name">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" [attr.fill]="isWished(p.slug) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </button>
              <a [routerLink]="['/product', p.slug]" class="product-card-link">
                <img [src]="productImage(p)" [alt]="p.name" class="product-card-img" loading="lazy" />
              </a>
            </div>
            <div class="product-info">
              <div class="rating">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <span>{{ p.rating }}</span>
              </div>
              <a [routerLink]="['/product', p.slug]" class="product-card-link"><h3>{{ p.name }}</h3></a>
              <p>{{ p.descriptor }}</p>
              <div class="price">
                <strong>{{ money(p.price) }}</strong>
                <del>{{ money(p.original) }}</del>
              </div>
              <button type="button" class="btn btn-primary add-button" (click)="addToCart(p)">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                Add to cart
              </button>
            </div>
          </article>
        }
      </div>
    </div>
  </section>

  <!-- ===== 5. WHOLESALE CALLOUT ===== -->
  <section id="wholesale" class="wholesale">
    <div class="wrap">
      <div>
        <span class="eyebrow">For business</span>
        <h2>Grow with XYRAA.</h2>
        <p>Premium intimate wellness products for retailers, pharmacies, hospitality businesses and distributors.</p>
      </div>
      <div class="wholesale-actions">
        <a routerLink="/partner" class="btn btn-primary">Shop wholesale</a>
        <a routerLink="/request-a-quote" class="btn btn-outline wholesale-quote-btn">Request a quote</a>
      </div>
    </div>
  </section>

  <!-- ===== 6. NEW ARRIVALS ===== -->
  <section id="arrivals" class="section wrap">
    <div class="section-heading">
      <div>
        <span class="eyebrow">Just arrived</span>
        <h2>New arrivals</h2>
        <p>Discover the latest additions to the XYRAA wellness collection.</p>
      </div>
      <a routerLink="/shop" [queryParams]="{sort:'newest'}" class="section-heading-link">
        View all
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
    <div class="product-grid">
      @for (p of newArrivals(); track p.slug) {
        <article class="product-card">
          <div class="product-media">
            @if (p.badge) { <span class="badge">{{ p.badge }}</span> }
            <button type="button" class="wish" [class.is-wished]="isWished(p.slug)" (click)="toggleWish(p)" [attr.aria-label]="'Save ' + p.name">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" [attr.fill]="isWished(p.slug) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <a [routerLink]="['/product', p.slug]" class="product-card-link">
              <img [src]="productImage(p)" [alt]="p.name" class="product-card-img" loading="lazy" />
            </a>
          </div>
          <div class="product-info">
            <div class="rating">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span>{{ p.rating }}</span>
            </div>
            <a [routerLink]="['/product', p.slug]" class="product-card-link"><h3>{{ p.name }}</h3></a>
            <p>{{ p.descriptor }}</p>
            <div class="price">
              <strong>{{ money(p.price) }}</strong>
              <del>{{ money(p.original) }}</del>
            </div>
            <button type="button" class="btn btn-primary add-button" (click)="addToCart(p)">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              Add to cart
            </button>
          </div>
        </article>
      }
    </div>
  </section>

  <!-- ===== 7. BEST SELLERS CAROUSEL ===== -->
  <section id="bestsellers" class="section muted-band bestsellers-section">
    <div class="wrap">
      <div class="arrows bestsellers-header-row">
        <div class="section-heading" style="margin-bottom:0;">
          <div>
            <span class="eyebrow">Customer favourites</span>
            <h2>Best sellers</h2>
            <p>Trusted essentials designed for comfort, confidence and everyday wellness.</p>
          </div>
        </div>
        <div class="bestsellers-arrows" role="group" aria-label="Best sellers carousel controls">
          <button type="button" (click)="prevBestSeller()" [disabled]="bestSellerOffset() === 0" aria-label="Previous best seller">
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          </button>
          <button type="button" (click)="nextBestSeller()" [disabled]="bestSellerOffset() >= maxOffset" aria-label="Next best seller">
            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </div>

      <div class="bestsellers-carousel-viewport" tabIndex="0" role="region" aria-label="Best sellers carousel">
        <div class="bestsellers-carousel-track" [style.transform]="'translateX(calc(-1 * ' + bestSellerOffset() + ' * (var(--bestseller-card-width) + var(--bestseller-gap))))'">
          @for (p of bestSellers(); track p.slug) {
            <div class="bestseller-slide-item">
              <article class="product-card">
                <div class="product-media">
                  @if (p.badge) { <span class="badge">{{ p.badge }}</span> }
                  <button type="button" class="wish" [class.is-wished]="isWished(p.slug)" (click)="toggleWish(p)" [attr.aria-label]="'Save ' + p.name">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" [attr.fill]="isWished(p.slug) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  </button>
                  <a [routerLink]="['/product', p.slug]" class="product-card-link">
                    <img [src]="productImage(p)" [alt]="p.name" class="product-card-img" loading="lazy" />
                  </a>
                </div>
                <div class="product-info">
                  <div class="rating">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                    <span>{{ p.rating }}</span>
                  </div>
                  <a [routerLink]="['/product', p.slug]" class="product-card-link"><h3>{{ p.name }}</h3></a>
                  <p>{{ p.descriptor }}</p>
                  <div class="price">
                    <strong>{{ money(p.price) }}</strong>
                    <del>{{ money(p.original) }}</del>
                  </div>
                  <button type="button" class="btn btn-primary add-button" (click)="addToCart(p)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                    Add to cart
                  </button>
                </div>
              </article>
            </div>
          }
        </div>
      </div>
    </div>
  </section>

  <!-- ===== 8. PERSONAL LUBRICANTS ===== -->
  <section id="lubricant" class="section collection wrap">
    <div class="section-heading">
      <div>
        <span class="eyebrow">Formulated for comfort</span>
        <h2>Personal lubricants</h2>
        <p>Comfort-focused formulas designed for a smoother, more confident experience.</p>
      </div>
      <a routerLink="/shop" [queryParams]="{category:'lubricant'}" class="section-heading-link">
        View all
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </a>
    </div>
    <div class="product-grid">
      @for (p of lubricantProducts(); track p.slug) {
        <article class="product-card">
          <div class="product-media">
            @if (p.badge) { <span class="badge">{{ p.badge }}</span> }
            <button type="button" class="wish" [class.is-wished]="isWished(p.slug)" (click)="toggleWish(p)" [attr.aria-label]="'Save ' + p.name">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" [attr.fill]="isWished(p.slug) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
            <a [routerLink]="['/product', p.slug]" class="product-card-link">
              <img [src]="productImage(p)" [alt]="p.name" class="product-card-img" loading="lazy" />
            </a>
          </div>
          <div class="product-info">
            <div class="rating">
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span>{{ p.rating }}</span>
            </div>
            <a [routerLink]="['/product', p.slug]" class="product-card-link"><h3>{{ p.name }}</h3></a>
            <p>{{ p.descriptor }}</p>
            <div class="price">
              <strong>{{ money(p.price) }}</strong>
              <del>{{ money(p.original) }}</del>
            </div>
            <button type="button" class="btn btn-primary add-button" (click)="addToCart(p)">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              Add to cart
            </button>
          </div>
        </article>
      }
    </div>
  </section>

  <!-- ===== 9. PROTECTION & CONDOMS ===== -->
  <section id="protection" class="section collection sand-band">
    <div class="wrap">
      <div class="section-heading">
        <div>
          <span class="eyebrow">Everyday peace of mind</span>
          <h2>Protection, with confidence.</h2>
          <p>Reliable protection designed with comfort, confidence and discretion in mind.</p>
        </div>
        <a routerLink="/shop" [queryParams]="{category:'protection'}" class="section-heading-link">
          View all
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
      <div class="product-grid">
        @for (p of protectionProducts(); track p.slug) {
          <article class="product-card">
            <div class="product-media">
              @if (p.badge) { <span class="badge">{{ p.badge }}</span> }
              <button type="button" class="wish" [class.is-wished]="isWished(p.slug)" (click)="toggleWish(p)" [attr.aria-label]="'Save ' + p.name">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" [attr.fill]="isWished(p.slug) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </button>
              <a [routerLink]="['/product', p.slug]" class="product-card-link">
                <img [src]="productImage(p)" [alt]="p.name" class="product-card-img" loading="lazy" />
              </a>
            </div>
            <div class="product-info">
              <div class="rating">
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                <span>{{ p.rating }}</span>
              </div>
              <a [routerLink]="['/product', p.slug]" class="product-card-link"><h3>{{ p.name }}</h3></a>
              <p>{{ p.descriptor }}</p>
              <div class="price">
                <strong>{{ money(p.price) }}</strong>
                <del>{{ money(p.original) }}</del>
              </div>
              <button type="button" class="btn btn-primary add-button" (click)="addToCart(p)">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                Add to cart
              </button>
            </div>
          </article>
        }
      </div>
    </div>
  </section>

  <!-- ===== 10. SERVICE STRIP ===== -->
  <section class="service-strip">
    <div class="wrap">
      <div>
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 2 2 4-4"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
        <span>
          <strong>Discreet delivery</strong>
          <small>Private and reliable delivery.</small>
        </span>
      </div>
      <div>
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
        <span>
          <strong>Secure payments</strong>
          <small>Safe and protected checkout.</small>
        </span>
      </div>
      <div>
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/><rect width="7" height="7" x="14" y="10" rx="1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
        <span>
          <strong>Easy returns</strong>
          <small>Simple and transparent returns.</small>
        </span>
      </div>
      <div>
        <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
        <span>
          <strong>Customer support</strong>
          <small>We're here to help.</small>
        </span>
      </div>
    </div>
  </section>

  <!-- ===== 11. TESTIMONIALS ===== -->
  <section class="testimonial wrap" (mouseenter)="isPaused.set(true)" (mouseleave)="isPaused.set(false)" aria-label="Customer stories">
    <div class="quote-mark" aria-hidden="true">\u201C</div>
    <span class="eyebrow">Customer stories</span>
    <div class="testimonial-slide" [class.is-fading]="isFading()">
      <h2>{{ testimonial.headline }}</h2>
      <blockquote>\u201C{{ testimonial.quote }}\u201D</blockquote>
      <div class="testimonial-meta">
        <span aria-label="5 stars">\u2605\u2605\u2605\u2605\u2605</span>
        <strong>{{ testimonial.name }}</strong>
        <small>Verified customer \xB7 {{ testimonial.location }}</small>
      </div>
    </div>
    <div class="testimonial-controls" aria-label="Customer stories navigation">
      <button type="button" class="testimonial-nav-btn" (click)="prevTestimonial()" aria-label="Previous customer story" title="Previous story">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
      </button>
      <button type="button" class="testimonial-nav-btn" (click)="nextTestimonial()" aria-label="Next customer story" title="Next story">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </button>
    </div>
  </section>

  <!-- ===== 12. PARTNER / DISTRIBUTOR ===== -->
  <section id="partner" class="partner">
    <div class="wrap">
      <div>
        <span class="eyebrow">Partnerships</span>
        <h2>Become a XYRAA distributor.</h2>
        <p>Partner with XYRAA and bring premium intimate wellness products to more customers across Nigeria.</p>
        <a routerLink="/partner" class="btn btn-partner-cta">
          Become a partner
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
      <ul>
        <li>Exclusive pricing</li>
        <li>Reliable supply</li>
        <li>Marketing support</li>
        <li>Dedicated partnership support</li>
      </ul>
    </div>
  </section>

  <!-- ===== 13. JOURNAL / EDITORIAL ===== -->
  @if (featuredArticle()) {
    <section class="section wrap">
      <div class="section-heading">
        <div>
          <span class="eyebrow">The journal</span>
          <h2>Wellness, without the awkwardness.</h2>
          <p>Thoughtful guidance for confident, informed everyday care.</p>
        </div>
        <a routerLink="/journal" class="section-heading-link">
          View all
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </a>
      </div>
      <div class="editorial-grid">
        <!-- Featured Article -->
        <a [routerLink]="['/journal', featuredArticle()!.slug]" class="editorial-feature" [attr.aria-label]="'Read featured story: ' + featuredArticle()!.title">
          <img src="assets/xyraa-wellness.jpg" [alt]="featuredArticle()!.title" loading="lazy" />
          <div>
            <span>{{ featuredArticle()!.category }}</span>
            <h3>{{ featuredArticle()!.title }}</h3>
            <span class="editorial-read-link">
              Read the story
              <svg xmlns="http://www.w3.org/2000/svg" class="editorial-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
            </span>
          </div>
        </a>

        <!-- Topic Cards -->
        <div class="topic-grid">
          @for (item of topicArticles(); track item.slug; let i = $index) {
            <a [routerLink]="['/journal', item.slug]" class="topic-card-item" [attr.aria-label]="'Read article: ' + item.title">
              <span>0{{ i + 2 }}</span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.excerpt || 'Clear, responsible guidance for confident choices.' }}</p>
              <svg xmlns="http://www.w3.org/2000/svg" class="editorial-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
            </a>
          }
        </div>
      </div>
    </section>
  }

  <!-- ===== 14. NEWSLETTER ===== -->
  <section class="newsletter">
    <div class="wrap">
      <div>
        <span class="eyebrow">Private notes from XYRAA</span>
        <h2>Stay in the know.</h2>
        <p>Get wellness insights, product updates and exclusive XYRAA offers delivered discreetly to your inbox.</p>
      </div>
      <form (submit)="handleNewsletter($event)" class="newsletter-form">
        <input type="email" [(ngModel)]="newsletterEmail" name="email" required placeholder="Enter your email address" aria-label="Email address" class="newsletter-input" />
        <button type="submit" class="btn btn-primary" style="height:48px;padding-inline:28px;text-transform:uppercase;font-size:11px;letter-spacing:.08em;font-weight:700;">Subscribe</button>
      </form>
    </div>
  </section>

  <!-- ===== ADD TO CART / FEEDBACK TOAST ===== -->
  @if (notice()) {
    <div class="toast" role="status">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 2 2 4-4"/><path d="M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
      <span>{{ notice() }}</span>
    </div>
  }
</main>
`, styles: ['/* projects/marketing/src/app/home/home.component.css */\nh1,\nh2,\nblockquote {\n  font-family: var(--font-display, "Playfair Display", serif);\n}\n.wrap {\n  width: min(1180px, calc(100% - 40px));\n  margin-inline: auto;\n}\n.eyebrow {\n  text-transform: uppercase;\n  color: var(--primary, #5F0819);\n  font-size: 11px;\n  font-weight: 800;\n  letter-spacing: 0.18em;\n  display: block;\n}\n.section {\n  padding-block: 92px;\n}\n.section-pad {\n  padding-block: 92px;\n}\n.section-heading {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  margin-bottom: 34px;\n  gap: 20px;\n}\n.section-heading h2,\n.campaign h2,\n.wholesale h2,\n.partner h2,\n.newsletter h2 {\n  font-size: clamp(38px, 4vw, 58px);\n  line-height: 1.05;\n  margin: 8px 0 10px;\n  text-transform: capitalize;\n  font-family: var(--font-display);\n  color: var(--foreground);\n}\n.section-heading p {\n  color: var(--muted-foreground);\n  max-width: 580px;\n  font-size: 15px;\n  line-height: 1.6;\n}\n.section-heading-link {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  color: var(--primary, #5F0819);\n  text-decoration: none;\n  transition: transform 0.2s ease, opacity 0.2s ease;\n  flex-shrink: 0;\n  margin-bottom: 6px;\n}\n.section-heading-link:hover {\n  transform: translateX(4px);\n  opacity: 0.85;\n}\n.hero {\n  min-height: 670px;\n  display: grid;\n  grid-template-columns: 45% 55%;\n  background: var(--secondary, #F4ECE7);\n}\n.hero-copy {\n  padding: 90px max(40px, calc((100vw - 1180px)/2));\n  padding-right: 60px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n.hero h1 {\n  font-size: clamp(54px, 6vw, 88px);\n  line-height: 0.93;\n  margin: 18px 0 26px;\n  font-weight: 500;\n  font-family: var(--font-display);\n}\n.hero h1 em {\n  color: var(--primary, #5F0819);\n  font-style: italic;\n}\n.hero-copy > p {\n  max-width: 500px;\n  color: var(--muted-foreground);\n  font-size: 16px;\n  line-height: 1.75;\n}\n.hero-actions {\n  display: flex;\n  gap: 12px;\n  margin-top: 30px;\n  flex-wrap: wrap;\n}\n.hero-actions .btn {\n  height: 48px;\n  text-transform: uppercase;\n  font-size: 11px;\n  letter-spacing: 0.08em;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 0 26px;\n  border-radius: 4px;\n  cursor: pointer;\n  text-decoration: none;\n  transition: all 0.2s ease;\n}\n.hero-actions .btn-primary {\n  background: #5F0819;\n  color: #FAF7F2;\n  border: 1px solid #5F0819;\n}\n.hero-actions .btn-primary:hover {\n  background: #4A0614;\n  transform: translateY(-1px);\n  box-shadow: 0 4px 14px rgba(95, 8, 25, 0.25);\n}\n.hero-actions .btn-outline {\n  background: transparent;\n  color: var(--foreground);\n  border: 1px solid var(--border);\n}\n.hero-actions .btn-outline:hover {\n  border-color: #5F0819;\n  color: #5F0819;\n}\n.trust-inline {\n  display: flex;\n  gap: 24px;\n  margin-top: 38px;\n  flex-wrap: wrap;\n}\n.trust-inline span {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  font-size: 10px;\n  text-transform: uppercase;\n  font-weight: 700;\n  letter-spacing: 0.06em;\n  color: var(--foreground);\n}\n.trust-inline svg {\n  color: var(--primary, #5F0819);\n}\n.hero-image {\n  position: relative;\n  min-height: 670px;\n  overflow: hidden;\n}\n.hero-image img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.hero-note {\n  position: absolute;\n  right: 28px;\n  bottom: 25px;\n  background: var(--background, #FAF7F2);\n  padding: 10px 16px;\n  font: italic 16px var(--font-display);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);\n}\n.category-section {\n  padding-block: 84px 96px;\n}\n.category-circular-grid {\n  display: grid;\n  grid-template-columns: repeat(6, 1fr);\n  gap: 24px;\n  align-items: start;\n  justify-content: space-between;\n  width: 100%;\n  margin-top: 14px;\n}\n.category-circle-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-decoration: none;\n  color: var(--foreground);\n  cursor: pointer;\n  outline: none;\n  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);\n  width: 100%;\n}\n.category-circle-wrapper {\n  position: relative;\n  width: 100%;\n  max-width: 162px;\n  aspect-ratio: 1 / 1;\n  border-radius: 50%;\n  overflow: hidden;\n  background: #FAF7F2;\n  border: 1.5px solid oklch(0.32 0.135 20 / 0.12);\n  box-shadow: 0 10px 24px -6px oklch(0.24 0.095 20 / 0.1), 0 0 0 4px #FAF7F2;\n  transition:\n    border-color 0.35s ease,\n    box-shadow 0.35s ease,\n    transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.category-circle-image {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  border-radius: 50%;\n  transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), filter 0.3s ease;\n  filter: saturate(1.02) brightness(0.99);\n}\n.category-circle-ring {\n  position: absolute;\n  inset: 0;\n  border-radius: 50%;\n  pointer-events: none;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.4);\n  transition: box-shadow 0.3s ease;\n}\n.category-circle-item:hover .category-circle-wrapper {\n  border-color: #5F0819;\n  box-shadow: 0 18px 36px -6px oklch(0.24 0.095 20 / 0.22), 0 0 0 5px oklch(0.96 0.015 80);\n  transform: translateY(-4px);\n}\n.category-circle-item:hover .category-circle-image {\n  transform: scale(1.08);\n}\n.category-circle-caption {\n  margin-top: 18px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 5px;\n  text-align: center;\n  width: 100%;\n  padding-inline: 4px;\n}\n.category-circle-name {\n  font-family: var(--font-sans);\n  font-size: 13.5px;\n  font-weight: 700;\n  line-height: 1.35;\n  color: var(--foreground);\n  text-align: center;\n  letter-spacing: -0.01em;\n  transition: color 0.25s ease;\n}\n.category-circle-arrow {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  color: #5F0819;\n  opacity: 0.4;\n  transform: translateX(0);\n  transition:\n    transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),\n    opacity 0.25s ease,\n    color 0.25s ease;\n  flex-shrink: 0;\n}\n.category-circle-arrow svg {\n  width: 13px;\n  height: 13px;\n  stroke-width: 2.2;\n}\n.category-circle-item:hover .category-circle-name {\n  color: #5F0819;\n}\n.category-circle-item:hover .category-circle-arrow {\n  opacity: 1;\n  color: #5F0819;\n  transform: translateX(3px);\n}\n.campaign {\n  display: grid;\n  grid-template-columns: 1fr 1.25fr;\n  min-height: 530px;\n  background: var(--primary, #5F0819);\n  color: #FAF7F2;\n  border-radius: var(--radius, 8px);\n  overflow: hidden;\n  margin-bottom: 92px;\n}\n.campaign > div {\n  padding: 68px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n}\n.campaign .eyebrow {\n  color: #E2B29F;\n  margin-bottom: 6px;\n}\n.campaign h2 {\n  color: #FAF7F2;\n}\n.campaign p {\n  line-height: 1.7;\n  max-width: 380px;\n  margin-bottom: 26px;\n  color: rgba(250, 247, 242, 0.85);\n  font-size: 15px;\n}\n.btn-campaign-cta {\n  align-self: flex-start;\n  background: #FAF7F2 !important;\n  color: #5F0819 !important;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 24px;\n  border-radius: 4px;\n  text-decoration: none;\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  transition: transform 0.2s ease, box-shadow 0.2s ease;\n}\n.btn-campaign-cta:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);\n}\n.campaign img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n.dark-section {\n  background: var(--primary, #5F0819);\n  padding-block: 88px;\n  color: #FAF7F2;\n}\n.dark-section .eyebrow,\n.dark-section .section-heading p {\n  color: #E2B29F;\n}\n.dark-section .section-heading h2 {\n  color: #FAF7F2;\n}\n.muted-band {\n  background: var(--muted, #F4ECE7);\n}\n.sand-band {\n  background: var(--secondary, #F4ECE7);\n}\n.product-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 18px;\n}\n.product-card {\n  background: var(--card, #FFFFFF);\n  border: 1px solid var(--border);\n  border-radius: var(--radius, 8px);\n  overflow: hidden;\n  color: var(--foreground);\n  transition: transform 0.2s, box-shadow 0.2s;\n  display: flex;\n  flex-direction: column;\n}\n.product-card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 16px 34px oklch(0.25 0.04 40 / 0.1);\n}\n.product-media {\n  position: relative;\n  height: 280px;\n  overflow: hidden;\n  background: var(--muted);\n}\n.product-card-img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  transition: transform 0.35s ease;\n}\n.product-card:hover .product-card-img {\n  transform: scale(1.03);\n}\n.product-media .badge {\n  position: absolute;\n  z-index: 2;\n  left: 12px;\n  top: 12px;\n  background: var(--primary, #5F0819);\n  color: #FAF7F2;\n  padding: 6px 8px;\n  font-size: 9px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  border-radius: 2px;\n}\n.product-media .wish {\n  position: absolute;\n  z-index: 2;\n  right: 10px;\n  top: 9px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 50%;\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  color: var(--muted-foreground);\n  transition: color 0.2s, transform 0.2s;\n}\n.product-media .wish:hover {\n  transform: scale(1.1);\n}\n.product-media .wish.is-wished {\n  color: var(--primary, #5F0819);\n}\n.product-info {\n  padding: 18px;\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n}\n.product-info .rating {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  color: var(--primary, #5F0819);\n  font-size: 11px;\n  font-weight: 700;\n}\n.product-card-link {\n  text-decoration: none;\n  color: inherit;\n}\n.product-info h3 {\n  font-size: 14px;\n  line-height: 1.45;\n  margin: 9px 0 4px;\n  min-height: 40px;\n  font-family: var(--font-sans);\n  font-weight: 700;\n  color: var(--foreground);\n}\n.product-info p {\n  font-size: 11px;\n  color: var(--muted-foreground);\n  margin-bottom: 12px;\n  line-height: 1.4;\n}\n.price {\n  display: flex;\n  gap: 9px;\n  align-items: center;\n  margin-bottom: 14px;\n  margin-top: auto;\n}\n.price strong {\n  color: var(--primary, #5F0819);\n  font-size: 15px;\n  font-family: var(--font-display);\n  font-weight: 700;\n}\n.price del {\n  font-size: 11px;\n  color: var(--muted-foreground);\n}\n.add-button {\n  width: 100%;\n  height: 40px;\n  text-transform: uppercase;\n  font-size: 10px;\n  letter-spacing: 0.06em;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border-radius: 4px;\n  border: 0;\n  cursor: pointer;\n  background: var(--primary, #5F0819);\n  color: #FAF7F2;\n  transition: background 0.2s ease, transform 0.15s ease;\n}\n.add-button:hover {\n  background: #4A0614;\n  transform: translateY(-1px);\n}\n.wholesale {\n  background: var(--secondary, #F4ECE7);\n  padding: 46px 0;\n}\n.wholesale > .wrap {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 30px;\n}\n.wholesale h2 {\n  font-size: 42px;\n  margin-top: 4px;\n}\n.wholesale p {\n  color: var(--muted-foreground);\n  max-width: 580px;\n  font-size: 15px;\n  line-height: 1.6;\n}\n.wholesale-actions {\n  display: flex;\n  gap: 12px;\n  flex-shrink: 0;\n}\n.wholesale-actions .btn {\n  height: 46px;\n  padding: 0 24px;\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  font-weight: 700;\n  border-radius: 4px;\n  text-decoration: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n}\n.wholesale-actions .btn-primary {\n  background: #5F0819;\n  color: #FAF7F2;\n}\n.wholesale-actions .btn-primary:hover {\n  background: #4A0614;\n}\n.wholesale-quote-btn {\n  border: 1px solid #5F0819 !important;\n  color: #5F0819 !important;\n  background: transparent;\n}\n.wholesale-quote-btn:hover {\n  background: rgba(95, 8, 25, 0.06);\n}\n:root {\n  --bestseller-cards-visible: 4;\n  --bestseller-gap: 18px;\n  --bestseller-card-width: calc((100% - (var(--bestseller-cards-visible) - 1) * var(--bestseller-gap)) / var(--bestseller-cards-visible));\n}\n.bestsellers-section {\n  overflow: hidden;\n}\n.bestsellers-header-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-end;\n  margin-bottom: 24px;\n}\n.bestsellers-arrows {\n  display: inline-flex !important;\n  gap: 10px;\n  align-items: center;\n  flex-shrink: 0;\n  margin-bottom: 6px;\n}\n.bestsellers-arrows button {\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  border: 1px solid var(--border);\n  background: var(--card);\n  color: var(--foreground);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);\n}\n.bestsellers-arrows button svg {\n  width: 17px;\n  height: 17px;\n  transition: transform 0.2s ease;\n}\n.bestsellers-arrows button:hover:not(:disabled) {\n  border-color: var(--primary, #5F0819);\n  color: var(--primary, #5F0819);\n  background: var(--secondary);\n  box-shadow: 0 4px 12px rgba(95, 8, 25, 0.08);\n}\n.bestsellers-arrows button:disabled {\n  opacity: 0.32;\n  cursor: not-allowed;\n  pointer-events: none;\n  border-color: var(--border);\n  background: var(--card);\n  color: var(--muted-foreground);\n  box-shadow: none;\n}\n.bestsellers-carousel-viewport {\n  overflow: hidden;\n  width: 100%;\n  position: relative;\n  padding-block: 8px 16px;\n  margin-block: -8px -16px;\n}\n.bestsellers-carousel-track {\n  display: flex;\n  gap: var(--bestseller-gap, 18px);\n  width: 100%;\n  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);\n  will-change: transform;\n}\n.bestseller-slide-item {\n  flex: 0 0 var(--bestseller-card-width);\n  width: var(--bestseller-card-width);\n  min-width: 0;\n  display: flex;\n}\n.bestseller-slide-item > .product-card {\n  width: 100%;\n}\n.service-strip {\n  background: var(--primary, #5F0819);\n  color: #FAF7F2;\n  padding: 42px 0;\n}\n.service-strip > .wrap {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n}\n.service-strip .wrap > div {\n  display: flex;\n  align-items: center;\n  gap: 15px;\n  padding: 0 26px;\n  border-right: 1px solid oklch(1 0 0 / 0.18);\n}\n.service-strip .wrap > div:last-child {\n  border: 0;\n}\n.service-strip svg {\n  width: 26px;\n  height: 26px;\n  flex-shrink: 0;\n  color: #E2B29F;\n}\n.service-strip strong,\n.service-strip small {\n  display: block;\n}\n.service-strip strong {\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  font-weight: 700;\n  color: #FAF7F2;\n}\n.service-strip small {\n  opacity: 0.75;\n  margin-top: 5px;\n  font-size: 12px;\n}\n.testimonial {\n  text-align: center;\n  padding-block: 110px;\n  position: relative;\n}\n.quote-mark {\n  position: absolute;\n  left: 8%;\n  top: 40px;\n  font: 180px var(--font-display);\n  color: var(--secondary, #F4ECE7);\n  z-index: 0;\n  pointer-events: none;\n  -webkit-user-select: none;\n  user-select: none;\n  line-height: 1;\n}\n.testimonial > *:not(.quote-mark) {\n  position: relative;\n}\n.testimonial-slide {\n  opacity: 1;\n  transform: translateY(0);\n  transition: opacity 0.24s cubic-bezier(0.16, 1, 0.3, 1), transform 0.24s cubic-bezier(0.16, 1, 0.3, 1);\n  min-height: 220px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.testimonial-slide.is-fading {\n  opacity: 0;\n  transform: translateY(4px);\n}\n.testimonial h2 {\n  font-size: clamp(32px, 3.8vw, 48px);\n  margin-bottom: 0;\n}\n.testimonial blockquote {\n  font-size: clamp(22px, 2.8vw, 36px);\n  line-height: 1.35;\n  max-width: 900px;\n  margin: 20px auto 28px;\n  font-style: italic;\n  color: var(--foreground);\n}\n.testimonial-meta {\n  display: flex;\n  gap: 16px;\n  justify-content: center;\n  align-items: center;\n  font-size: 12px;\n}\n.testimonial-meta span {\n  color: var(--primary, #5F0819);\n  letter-spacing: 0.12em;\n  font-weight: 700;\n}\n.testimonial-meta small {\n  color: var(--muted-foreground);\n}\n.testimonial-controls {\n  position: absolute;\n  right: 24px;\n  bottom: 30px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  z-index: 5;\n}\n.testimonial-nav-btn {\n  width: 42px;\n  height: 42px;\n  border-radius: 50%;\n  border: 1px solid rgba(95, 8, 25, 0.2);\n  background: var(--card);\n  color: #5F0819;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  padding: 0;\n  box-shadow: 0 2px 8px rgba(95, 8, 25, 0.08);\n  transition: all 0.2s ease;\n}\n.testimonial-nav-btn:hover {\n  background: #5F0819;\n  color: #FAF7F2;\n  border-color: #5F0819;\n  transform: translateY(-2px);\n  box-shadow: 0 6px 18px rgba(95, 8, 25, 0.2);\n}\n.partner {\n  background: var(--primary, #5F0819);\n  color: #FAF7F2;\n  padding: 86px 0;\n}\n.partner > .wrap {\n  display: grid;\n  grid-template-columns: 1.25fr 1fr;\n  gap: 90px;\n  align-items: center;\n}\n.partner .eyebrow {\n  color: #E2B29F;\n}\n.partner h2 {\n  color: #FAF7F2;\n}\n.partner p {\n  max-width: 580px;\n  line-height: 1.7;\n  margin-bottom: 28px;\n  color: rgba(250, 247, 242, 0.85);\n  font-size: 15px;\n}\n.btn-partner-cta {\n  background: #FAF7F2 !important;\n  color: #5F0819 !important;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 24px;\n  border-radius: 4px;\n  text-decoration: none;\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  transition: transform 0.2s ease;\n}\n.btn-partner-cta:hover {\n  transform: translateY(-2px);\n}\n.partner ul {\n  list-style: none;\n  padding: 0;\n}\n.partner li {\n  padding: 18px 0;\n  border-bottom: 1px solid oklch(1 0 0 / 0.18);\n  font-family: var(--font-display);\n  font-size: 20px;\n  color: #FAF7F2;\n}\n.editorial-grid {\n  display: grid;\n  grid-template-columns: 1.2fr 1fr;\n  gap: 20px;\n}\n.editorial-feature {\n  position: relative;\n  min-height: 520px;\n  overflow: hidden;\n  display: block;\n  text-decoration: none;\n  border-radius: 4px;\n  background: #2D0A10;\n  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;\n  cursor: pointer;\n}\n.editorial-feature img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;\n  opacity: 0.92;\n}\n.editorial-feature:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 18px 40px -8px rgba(45, 10, 16, 0.22);\n}\n.editorial-feature:hover img {\n  transform: scale(1.035);\n  opacity: 1;\n}\n.editorial-feature > div {\n  position: absolute;\n  inset: auto 0 0;\n  background:\n    linear-gradient(\n      to top,\n      rgba(30, 4, 8, 0.95) 0%,\n      rgba(30, 4, 8, 0.75) 60%,\n      transparent 100%);\n  padding: 80px 32px 32px;\n  color: #FAF7F2;\n  transition: background 0.3s ease;\n}\n.editorial-feature span:first-child {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  color: #E2B29F;\n  display: inline-block;\n  margin-bottom: 6px;\n}\n.editorial-feature h3 {\n  font: 30px var(--font-display);\n  margin: 6px 0 14px;\n  color: #FAF7F2;\n  line-height: 1.25;\n}\n.editorial-read-link {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  color: #FAF7F2;\n  font-size: 13px;\n  font-weight: 500;\n  letter-spacing: 0.02em;\n  transition: color 0.2s ease;\n}\n.editorial-read-link .editorial-arrow-icon {\n  width: 16px;\n  height: 16px;\n  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);\n}\n.editorial-feature:hover .editorial-read-link .editorial-arrow-icon {\n  transform: translate(5px, -5px);\n  color: #E2B29F;\n}\n.topic-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 14px;\n}\n.topic-card-item {\n  background: var(--muted, #F4ECE7);\n  padding: 24px;\n  min-height: 150px;\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  text-decoration: none;\n  border-radius: 4px;\n  border: 1px solid transparent;\n  transition:\n    background-color 0.25s ease,\n    transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),\n    box-shadow 0.25s ease,\n    border-color 0.25s ease;\n  cursor: pointer;\n}\n.topic-card-item:hover {\n  background: #F4ECE7;\n  border-color: rgba(95, 8, 25, 0.15);\n  transform: translateY(-3px);\n  box-shadow: 0 12px 28px -6px rgba(95, 8, 25, 0.1);\n}\n.topic-card-item span {\n  color: var(--primary, #5F0819);\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n}\n.topic-card-item h3 {\n  font: 18px var(--font-display);\n  margin: 12px 0 8px;\n  color: var(--foreground);\n  line-height: 1.25;\n  transition: color 0.2s ease;\n}\n.topic-card-item:hover h3 {\n  color: var(--primary, #5F0819);\n}\n.topic-card-item p {\n  font-size: 12px;\n  line-height: 1.5;\n  color: var(--muted-foreground);\n  margin: 0 0 20px 0;\n}\n.topic-card-item .editorial-arrow-icon {\n  position: absolute;\n  right: 20px;\n  bottom: 20px;\n  width: 18px;\n  height: 18px;\n  color: var(--foreground);\n  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), color 0.25s ease;\n}\n.topic-card-item:hover .editorial-arrow-icon {\n  transform: translate(5px, -5px);\n  color: var(--primary, #5F0819);\n}\n.newsletter {\n  background: var(--card, #FFFFFF);\n  padding: 86px 0;\n  border-top: 1px solid var(--border);\n}\n.newsletter > .wrap {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 60px;\n  align-items: center;\n}\n.newsletter p {\n  color: var(--muted-foreground);\n  font-size: 15px;\n  line-height: 1.6;\n}\n.newsletter-form {\n  display: flex;\n  gap: 12px;\n  width: 100%;\n}\n.newsletter-input {\n  flex: 1;\n  height: 48px;\n  padding: 0 16px;\n  border-radius: var(--radius-sm, 4px);\n  border: 1px solid var(--border);\n  background: var(--background, #FAF7F2);\n  color: var(--foreground);\n  font-size: 14px;\n  outline: none;\n  font-family: var(--font-sans);\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.newsletter-input:focus {\n  border-color: #5F0819;\n  box-shadow: 0 0 0 2px rgba(95, 8, 25, 0.12);\n}\n.toast {\n  position: fixed;\n  bottom: 28px;\n  left: 50%;\n  transform: translateX(-50%);\n  background: #1A0810;\n  color: #FAF7F2;\n  padding: 12px 24px;\n  border-radius: 9999px;\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13px;\n  font-weight: 600;\n  z-index: 99999;\n  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);\n  animation: slideToast 0.3s ease;\n}\n.toast svg {\n  color: #E2B29F;\n}\n@keyframes slideToast {\n  from {\n    opacity: 0;\n    transform: translate(-50%, 12px);\n  }\n  to {\n    opacity: 1;\n    transform: translate(-50%, 0);\n  }\n}\n@media (max-width: 900px) {\n  :root {\n    --bestseller-cards-visible: 2;\n  }\n  .bestsellers-carousel-viewport {\n    --bestseller-cards-visible: 2;\n  }\n  .hero {\n    grid-template-columns: 1fr;\n  }\n  .hero-copy {\n    padding: 70px 30px 54px;\n  }\n  .hero-image {\n    min-height: 450px;\n  }\n  .category-circular-grid {\n    grid-template-columns: repeat(3, 1fr);\n    gap: 28px 16px;\n  }\n  .category-circle-wrapper {\n    max-width: 144px;\n  }\n  .campaign {\n    grid-template-columns: 1fr;\n  }\n  .campaign > div {\n    padding: 45px;\n  }\n  .campaign img {\n    height: 420px;\n  }\n  .product-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n  .wholesale > .wrap,\n  .newsletter > .wrap {\n    grid-template-columns: 1fr;\n    display: grid;\n  }\n  .partner > .wrap,\n  .editorial-grid {\n    grid-template-columns: 1fr;\n  }\n  .service-strip > .wrap {\n    grid-template-columns: 1fr 1fr;\n    gap: 28px;\n  }\n  .service-strip .wrap > div:nth-child(2) {\n    border: 0;\n  }\n}\n@media (max-width: 640px) {\n  :root {\n    --bestseller-cards-visible: 1;\n    --bestseller-gap: 12px;\n  }\n  .bestsellers-carousel-viewport {\n    --bestseller-cards-visible: 1;\n    --bestseller-gap: 12px;\n  }\n  .bestsellers-header-row {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 16px;\n  }\n  .bestsellers-arrows {\n    align-self: flex-start;\n  }\n  .category-circular-grid {\n    grid-template-columns: repeat(2, 1fr);\n    gap: 20px 12px;\n  }\n  .product-grid {\n    grid-template-columns: 1fr;\n  }\n  .topic-grid {\n    grid-template-columns: 1fr;\n  }\n  .service-strip > .wrap {\n    grid-template-columns: 1fr;\n    gap: 20px;\n  }\n  .service-strip .wrap > div {\n    border-right: 0;\n    border-bottom: 1px solid oklch(1 0 0 / 0.18);\n    padding-bottom: 16px;\n  }\n  .service-strip .wrap > div:last-child {\n    border-bottom: 0;\n  }\n}\n/*# sourceMappingURL=home.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(HomeComponent, { className: "HomeComponent", filePath: "projects/marketing/src/app/home/home.component.ts", lineNumber: 68 });
})();

// projects/marketing/src/app/about/about.component.ts
import { Component as Component2 } from "@angular/core";
import { RouterLink as RouterLink2 } from "@angular/router";
import * as i03 from "@angular/core";
var _forTrack02 = ($index, $item) => $item.title;
var _forTrack12 = ($index, $item) => $item.year;
function AboutComponent_For_43_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(0, "svg", 33);
    i03.\u0275\u0275element(1, "path", 34)(2, "path", 35);
    i03.\u0275\u0275elementEnd();
  }
}
function AboutComponent_For_43_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(0, "svg", 33);
    i03.\u0275\u0275element(1, "rect", 36)(2, "path", 37);
    i03.\u0275\u0275elementEnd();
  }
}
function AboutComponent_For_43_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(0, "svg", 33);
    i03.\u0275\u0275element(1, "path", 38);
    i03.\u0275\u0275elementEnd();
  }
}
function AboutComponent_For_43_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(0, "svg", 33);
    i03.\u0275\u0275element(1, "circle", 39)(2, "line", 40)(3, "path", 41);
    i03.\u0275\u0275elementEnd();
  }
}
function AboutComponent_For_43_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 22)(1, "div", 32);
    i03.\u0275\u0275conditionalCreate(2, AboutComponent_For_43_Conditional_2_Template, 3, 0, "svg", 33);
    i03.\u0275\u0275conditionalCreate(3, AboutComponent_For_43_Conditional_3_Template, 3, 0, "svg", 33);
    i03.\u0275\u0275conditionalCreate(4, AboutComponent_For_43_Conditional_4_Template, 2, 0, "svg", 33);
    i03.\u0275\u0275conditionalCreate(5, AboutComponent_For_43_Conditional_5_Template, 4, 0, "svg", 33);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(6, "h3");
    i03.\u0275\u0275text(7);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(8, "p");
    i03.\u0275\u0275text(9);
    i03.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const v_r1 = ctx.$implicit;
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275conditional(v_r1.icon === "leaf" ? 2 : -1);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275conditional(v_r1.icon === "lock" ? 3 : -1);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275conditional(v_r1.icon === "heart" ? 4 : -1);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275conditional(v_r1.icon === "globe" ? 5 : -1);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(v_r1.title);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(v_r1.desc);
  }
}
function AboutComponent_For_53_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 24)(1, "div", 42);
    i03.\u0275\u0275text(2);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275element(3, "div", 43);
    i03.\u0275\u0275elementStart(4, "div", 44);
    i03.\u0275\u0275text(5);
    i03.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r2 = ctx.$implicit;
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(m_r2.year);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(m_r2.event);
  }
}
var AboutComponent = class _AboutComponent {
  constructor() {
    this.values = [
      { icon: "leaf", title: "Body-Safe Formulas", desc: "Every XYRAA product is developed with NAFDAC guidelines in mind, using ingredients that are gentle, tested and safe." },
      { icon: "lock", title: "Privacy First", desc: "100% discreet packaging with no brand markings \u2014 your privacy is our highest priority." },
      { icon: "heart", title: "Dignity & Wellness", desc: "We believe intimate wellness should be accessible, judgment-free and elevated for everyone." },
      { icon: "globe", title: "Made for Nigeria", desc: "Formulated for Nigerian skin tones, preferences and climate \u2014 wellness that truly fits your life." }
    ];
    this.milestones = [
      { year: "2020", event: "XYRAA founded in Lagos by Crave Lab Cosmetics Limited" },
      { year: "2021", event: "NAFDAC registration of first product line completed" },
      { year: "2022", event: "Nationwide distribution launched across 15 states" },
      { year: "2023", event: "Personal lubricant line expanded \u2014 50,000 units sold" },
      { year: "2024", event: "Partner programme launched with 200+ distributors" },
      { year: "2025", event: "XYRAA Premium Reimagined \u2014 complete product portfolio rebrand" }
    ];
  }
  static {
    this.\u0275fac = function AboutComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AboutComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _AboutComponent, selectors: [["app-about"]], decls: 67, vars: 0, consts: [[1, "page-header"], [1, "wrap"], [1, "eyebrow"], [1, "section-pad"], [1, "wrap", "about-grid"], [2, "font-family", "var(--font-display)", "font-size", "clamp(1.5rem,3vw,2rem)", "font-weight", "600", "margin", "0.5rem 0 1rem"], [2, "color", "var(--muted-foreground)", "line-height", "1.8", "margin-bottom", "1rem"], [2, "color", "var(--muted-foreground)", "line-height", "1.8"], [2, "display", "flex", "gap", "1rem", "margin-top", "2rem", "flex-wrap", "wrap"], ["routerLink", "/shop", 1, "btn", "btn-primary"], ["routerLink", "/partner", 1, "btn", "btn-outline"], [1, "about-image-block"], [2, "position", "relative", "border-radius", "8px", "overflow", "hidden", "min-height", "440px", "background", "#2D0A10"], ["src", "assets/xyraa-hero.jpg", "alt", "XYRAA products crafted with care", "loading", "lazy", 2, "width", "100%", "height", "100%", "object-fit", "cover", "min-height", "440px"], [2, "position", "absolute", "inset", "0", "background", "linear-gradient(to top,rgba(30,4,8,.5) 0%,transparent 60%)"], [2, "position", "absolute", "bottom", "22px", "left", "22px", "background", "var(--card)", "padding", "16px 20px", "border-radius", "6px", "box-shadow", "0 8px 24px rgba(0,0,0,.12)"], [2, "display", "block", "font-size", "2rem", "font-weight", "800", "color", "#5F0819", "line-height", "1"], [2, "font-size", "12px", "color", "var(--muted-foreground)"], [2, "background", "var(--xyraa-cream)", "padding", "5rem 0"], [2, "text-align", "center", "margin-bottom", "3rem"], [2, "font-family", "var(--font-display)", "font-size", "clamp(1.5rem,3vw,2rem)", "font-weight", "600", "margin-top", "0.5rem"], [1, "feature-grid"], [1, "feature-card"], [1, "timeline"], [1, "timeline-item"], [2, "background", "oklch(0.32 0.135 20)", "padding", "5rem 0", "text-align", "center"], [1, "eyebrow", 2, "color", "var(--xyraa-gold)"], [2, "font-family", "var(--font-display)", "font-size", "clamp(1.75rem,4vw,2.5rem)", "font-weight", "600", "color", "white", "margin", "0.75rem 0 1rem"], [2, "color", "oklch(1 0 0 / 0.7)", "max-width", "520px", "margin", "0 auto 2rem", "line-height", "1.7"], [2, "display", "flex", "justify-content", "center", "gap", "1rem", "flex-wrap", "wrap"], ["routerLink", "/shop", 1, "btn", "btn-primary", "btn-lg"], ["routerLink", "/contact", 1, "btn", "btn-outline", "btn-lg", 2, "color", "white", "border-color", "oklch(1 0 0 / 0.3)"], [1, "feature-icon"], ["xmlns", "http://www.w3.org/2000/svg", "width", "22", "height", "22", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"], ["d", "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"], ["width", "18", "height", "11", "x", "3", "y", "11", "rx", "2", "ry", "2"], ["d", "M7 11V7a5 5 0 0 1 10 0v4"], ["d", "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"], ["cx", "12", "cy", "12", "r", "10"], ["x1", "2", "x2", "22", "y1", "12", "y2", "12"], ["d", "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"], [1, "timeline-year"], [1, "timeline-dot"], [1, "timeline-text"]], template: function AboutComponent_Template(rf, ctx) {
      if (rf & 1) {
        i03.\u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "div", 1)(3, "span", 2);
        i03.\u0275\u0275text(4, "Our story");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(5, "h1");
        i03.\u0275\u0275text(6, "Redefining Intimate Wellness in Nigeria");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(7, "p");
        i03.\u0275\u0275text(8, "XYRAA is Crave Lab Cosmetics Limited's commitment to premium, discreet and dignified intimate care for every Nigerian.");
        i03.\u0275\u0275elementEnd()()();
        i03.\u0275\u0275elementStart(9, "section", 3)(10, "div", 4)(11, "div")(12, "span", 2);
        i03.\u0275\u0275text(13, "Our mission");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(14, "h2", 5);
        i03.\u0275\u0275text(15, "Confidence starts with care.");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(16, "p", 6);
        i03.\u0275\u0275text(17, " At XYRAA, we believe intimate wellness should feel as premium as any other aspect of personal care. We set out to create products that are effective, safe, discreet and beautifully made \u2014 with deep respect for your privacy. ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(18, "p", 7);
        i03.\u0275\u0275text(19, " Every formula is developed with NAFDAC guidelines, rigorously tested and crafted from body-safe ingredients. We're not just selling products \u2014 we're building a culture of confident, open and dignified wellness. ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(20, "div", 8)(21, "a", 9);
        i03.\u0275\u0275text(22, "Shop Collection");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(23, "a", 10);
        i03.\u0275\u0275text(24, "Partner With Us");
        i03.\u0275\u0275elementEnd()()();
        i03.\u0275\u0275elementStart(25, "div", 11)(26, "div", 12);
        i03.\u0275\u0275element(27, "img", 13)(28, "div", 14);
        i03.\u0275\u0275elementStart(29, "div", 15)(30, "strong", 16);
        i03.\u0275\u0275text(31, "200+");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(32, "span", 17);
        i03.\u0275\u0275text(33, "Distributors nationwide");
        i03.\u0275\u0275elementEnd()()()()()();
        i03.\u0275\u0275elementStart(34, "section", 18)(35, "div", 1)(36, "div", 19)(37, "span", 2);
        i03.\u0275\u0275text(38, "Our principles");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(39, "h2", 20);
        i03.\u0275\u0275text(40, "What we stand for");
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(41, "div", 21);
        i03.\u0275\u0275repeaterCreate(42, AboutComponent_For_43_Template, 10, 6, "div", 22, _forTrack02);
        i03.\u0275\u0275elementEnd()()();
        i03.\u0275\u0275elementStart(44, "section", 3)(45, "div", 1)(46, "div", 19)(47, "span", 2);
        i03.\u0275\u0275text(48, "Our journey");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(49, "h2", 20);
        i03.\u0275\u0275text(50, "Milestones");
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(51, "div", 23);
        i03.\u0275\u0275repeaterCreate(52, AboutComponent_For_53_Template, 6, 2, "div", 24, _forTrack12);
        i03.\u0275\u0275elementEnd()()();
        i03.\u0275\u0275elementStart(54, "section", 25)(55, "div", 1)(56, "span", 26);
        i03.\u0275\u0275text(57, "Join us");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(58, "h2", 27);
        i03.\u0275\u0275text(59, "Experience the XYRAA difference");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(60, "p", 28);
        i03.\u0275\u0275text(61, " Join thousands of Nigerians who have made XYRAA their trusted intimate wellness brand. ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(62, "div", 29)(63, "a", 30);
        i03.\u0275\u0275text(64, "Shop Now");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(65, "a", 31);
        i03.\u0275\u0275text(66, "Get in Touch");
        i03.\u0275\u0275elementEnd()()()()();
      }
      if (rf & 2) {
        i03.\u0275\u0275advance(42);
        i03.\u0275\u0275repeater(ctx.values);
        i03.\u0275\u0275advance(10);
        i03.\u0275\u0275repeater(ctx.milestones);
      }
    }, dependencies: [RouterLink2], styles: ['\n.about-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4rem;\n  align-items: center;\n}\n@media (max-width: 768px) {\n  .about-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n  }\n}\n.about-image-block[_ngcontent-%COMP%] {\n  position: relative;\n}\n.about-img-placeholder[_ngcontent-%COMP%] {\n  width: 100%;\n  aspect-ratio: 4/5;\n  background:\n    linear-gradient(\n      135deg,\n      color(xyz 0.056 0.028 0.009),\n      color(xyz 0.01 0.005 0.001));\n  border-radius: var(--%NS%radius);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.about-stat-card[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: -1.5rem;\n  left: -1.5rem;\n  background: white;\n  border: 1px solid var(--%NS%border);\n  border-radius: var(--%NS%radius);\n  padding: 1.25rem 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  box-shadow: 0 8px 24px oklch(0 0 0 / 0.1);\n}\n.timeline[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n  position: relative;\n  max-width: 640px;\n  margin: 0 auto;\n}\n.timeline[_ngcontent-%COMP%]::before {\n  content: "";\n  position: absolute;\n  left: 80px;\n  top: 0;\n  bottom: 0;\n  width: 1px;\n  background: var(--%NS%border);\n}\n.timeline-item[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 80px 20px 1fr;\n  gap: 0 1.5rem;\n  align-items: start;\n  padding: 1rem 0;\n}\n.timeline-year[_ngcontent-%COMP%] {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--%NS%xyraa-burgundy);\n  text-align: right;\n  padding-top: 0.15rem;\n}\n.timeline-dot[_ngcontent-%COMP%] {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--%NS%xyraa-burgundy);\n  border: 2px solid white;\n  outline: 2px solid var(--%NS%xyraa-burgundy);\n  margin-top: 0.2rem;\n  z-index: 1;\n  position: relative;\n}\n.timeline-text[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: var(--%NS%foreground);\n  line-height: 1.5;\n}\n/*# sourceMappingURL=about.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(AboutComponent, [{
    type: Component2,
    args: [{ selector: "app-about", standalone: true, imports: [RouterLink2], template: `<div>
  <!-- Page Header -->
  <div class="page-header">
    <div class="wrap">
      <span class="eyebrow">Our story</span>
      <h1>Redefining Intimate Wellness in Nigeria</h1>
      <p>XYRAA is Crave Lab Cosmetics Limited's commitment to premium, discreet and dignified intimate care for every Nigerian.</p>
    </div>
  </div>

  <!-- Mission -->
  <section class="section-pad">
    <div class="wrap about-grid">
      <div>
        <span class="eyebrow">Our mission</span>
        <h2 style="font-family:var(--font-display);font-size:clamp(1.5rem,3vw,2rem);font-weight:600;margin:0.5rem 0 1rem;">Confidence starts with care.</h2>
        <p style="color:var(--muted-foreground);line-height:1.8;margin-bottom:1rem;">
          At XYRAA, we believe intimate wellness should feel as premium as any other aspect of personal care. We set out to create products that are effective, safe, discreet and beautifully made \u2014 with deep respect for your privacy.
        </p>
        <p style="color:var(--muted-foreground);line-height:1.8;">
          Every formula is developed with NAFDAC guidelines, rigorously tested and crafted from body-safe ingredients. We're not just selling products \u2014 we're building a culture of confident, open and dignified wellness.
        </p>
        <div style="display:flex;gap:1rem;margin-top:2rem;flex-wrap:wrap;">
          <a routerLink="/shop" class="btn btn-primary">Shop Collection</a>
          <a routerLink="/partner" class="btn btn-outline">Partner With Us</a>
        </div>
      </div>
      <div class="about-image-block">
        <div style="position:relative;border-radius:8px;overflow:hidden;min-height:440px;background:#2D0A10;">
          <img src="assets/xyraa-hero.jpg" alt="XYRAA products crafted with care" style="width:100%;height:100%;object-fit:cover;min-height:440px;" loading="lazy" />
          <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(30,4,8,.5) 0%,transparent 60%);"></div>
          <div style="position:absolute;bottom:22px;left:22px;background:var(--card);padding:16px 20px;border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.12);">
            <strong style="display:block;font-size:2rem;font-weight:800;color:#5F0819;line-height:1;">200+</strong>
            <span style="font-size:12px;color:var(--muted-foreground);">Distributors nationwide</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Values -->
  <section style="background:var(--xyraa-cream);padding:5rem 0;">
    <div class="wrap">
      <div style="text-align:center;margin-bottom:3rem;">
        <span class="eyebrow">Our principles</span>
        <h2 style="font-family:var(--font-display);font-size:clamp(1.5rem,3vw,2rem);font-weight:600;margin-top:0.5rem;">What we stand for</h2>
      </div>
      <div class="feature-grid">
        @for (v of values; track v.title) {
          <div class="feature-card">
            <div class="feature-icon">
              @if (v.icon === 'leaf') {
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>
              }
              @if (v.icon === 'lock') {
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              }
              @if (v.icon === 'heart') {
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              }
              @if (v.icon === 'globe') {
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              }
            </div>
            <h3>{{ v.title }}</h3>
            <p>{{ v.desc }}</p>
          </div>
        }
      </div>
    </div>
  </section>

  <!-- Timeline -->
  <section class="section-pad">
    <div class="wrap">
      <div style="text-align:center;margin-bottom:3rem;">
        <span class="eyebrow">Our journey</span>
        <h2 style="font-family:var(--font-display);font-size:clamp(1.5rem,3vw,2rem);font-weight:600;margin-top:0.5rem;">Milestones</h2>
      </div>
      <div class="timeline">
        @for (m of milestones; track m.year) {
          <div class="timeline-item">
            <div class="timeline-year">{{ m.year }}</div>
            <div class="timeline-dot"></div>
            <div class="timeline-text">{{ m.event }}</div>
          </div>
        }
      </div>
    </div>
  </section>

  <!-- Bottom CTA -->
  <section style="background:oklch(0.32 0.135 20);padding:5rem 0;text-align:center;">
    <div class="wrap">
      <span class="eyebrow" style="color:var(--xyraa-gold);">Join us</span>
      <h2 style="font-family:var(--font-display);font-size:clamp(1.75rem,4vw,2.5rem);font-weight:600;color:white;margin:0.75rem 0 1rem;">Experience the XYRAA difference</h2>
      <p style="color:oklch(1 0 0 / 0.7);max-width:520px;margin:0 auto 2rem;line-height:1.7;">
        Join thousands of Nigerians who have made XYRAA their trusted intimate wellness brand.
      </p>
      <div style="display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;">
        <a routerLink="/shop" class="btn btn-primary btn-lg">Shop Now</a>
        <a routerLink="/contact" class="btn btn-outline btn-lg" style="color:white;border-color:oklch(1 0 0 / 0.3);">Get in Touch</a>
      </div>
    </div>
  </section>
</div>
`, styles: ['/* projects/marketing/src/app/about/about.component.css */\n.about-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4rem;\n  align-items: center;\n}\n@media (max-width: 768px) {\n  .about-grid {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n  }\n}\n.about-image-block {\n  position: relative;\n}\n.about-img-placeholder {\n  width: 100%;\n  aspect-ratio: 4/5;\n  background:\n    linear-gradient(\n      135deg,\n      color(xyz 0.056 0.028 0.009),\n      color(xyz 0.01 0.005 0.001));\n  border-radius: var(--radius);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.about-stat-card {\n  position: absolute;\n  bottom: -1.5rem;\n  left: -1.5rem;\n  background: white;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 1.25rem 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.25rem;\n  box-shadow: 0 8px 24px oklch(0 0 0 / 0.1);\n}\n.timeline {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n  position: relative;\n  max-width: 640px;\n  margin: 0 auto;\n}\n.timeline::before {\n  content: "";\n  position: absolute;\n  left: 80px;\n  top: 0;\n  bottom: 0;\n  width: 1px;\n  background: var(--border);\n}\n.timeline-item {\n  display: grid;\n  grid-template-columns: 80px 20px 1fr;\n  gap: 0 1.5rem;\n  align-items: start;\n  padding: 1rem 0;\n}\n.timeline-year {\n  font-size: 0.82rem;\n  font-weight: 700;\n  color: var(--xyraa-burgundy);\n  text-align: right;\n  padding-top: 0.15rem;\n}\n.timeline-dot {\n  width: 10px;\n  height: 10px;\n  border-radius: 50%;\n  background: var(--xyraa-burgundy);\n  border: 2px solid white;\n  outline: 2px solid var(--xyraa-burgundy);\n  margin-top: 0.2rem;\n  z-index: 1;\n  position: relative;\n}\n.timeline-text {\n  font-size: 0.9rem;\n  color: var(--foreground);\n  line-height: 1.5;\n}\n/*# sourceMappingURL=about.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(AboutComponent, { className: "AboutComponent", filePath: "projects/marketing/src/app/about/about.component.ts", lineNumber: 11 });
})();

// projects/marketing/src/app/contact/contact.component.ts
import { Component as Component3, signal as signal3 } from "@angular/core";
import { FormsModule as FormsModule2 } from "@angular/forms";
import { CommonModule as CommonModule2 } from "@angular/common";
import * as i04 from "@angular/core";
import * as i12 from "@angular/forms";
var _forTrack03 = ($index, $item) => $item.label;
var _forTrack13 = ($index, $item) => $item.q;
function ContactComponent_Conditional_27_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275text(0, " Sending\u2026 ");
  }
}
function ContactComponent_Conditional_27_Conditional_40_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275text(0, " Send Message ");
  }
}
function ContactComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275elementStart(0, "form", 29);
    i04.\u0275\u0275listener("ngSubmit", function ContactComponent_Conditional_27_Template_form_ngSubmit_0_listener($event) {
      i04.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.handleSubmit($event));
    });
    i04.\u0275\u0275elementStart(1, "div", 30)(2, "div", 31)(3, "label", 32);
    i04.\u0275\u0275text(4, "Full Name");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(5, "input", 33);
    i04.\u0275\u0275controlCreate();
    i04.\u0275\u0275twoWayListener("ngModelChange", function ContactComponent_Conditional_27_Template_input_ngModelChange_5_listener($event) {
      i04.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      i04.\u0275\u0275twoWayBindingSet(ctx_r1.form.name, $event) || (ctx_r1.form.name = $event);
      return i04.\u0275\u0275resetView($event);
    });
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(6, "div", 31)(7, "label", 34);
    i04.\u0275\u0275text(8, "Email Address");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(9, "input", 35);
    i04.\u0275\u0275controlCreate();
    i04.\u0275\u0275twoWayListener("ngModelChange", function ContactComponent_Conditional_27_Template_input_ngModelChange_9_listener($event) {
      i04.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      i04.\u0275\u0275twoWayBindingSet(ctx_r1.form.email, $event) || (ctx_r1.form.email = $event);
      return i04.\u0275\u0275resetView($event);
    });
    i04.\u0275\u0275elementEnd()()();
    i04.\u0275\u0275elementStart(10, "div", 31)(11, "label", 36);
    i04.\u0275\u0275text(12, "Phone (optional)");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(13, "input", 37);
    i04.\u0275\u0275controlCreate();
    i04.\u0275\u0275twoWayListener("ngModelChange", function ContactComponent_Conditional_27_Template_input_ngModelChange_13_listener($event) {
      i04.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      i04.\u0275\u0275twoWayBindingSet(ctx_r1.form.phone, $event) || (ctx_r1.form.phone = $event);
      return i04.\u0275\u0275resetView($event);
    });
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(14, "div", 31)(15, "label", 38);
    i04.\u0275\u0275text(16, "Subject");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(17, "select", 39);
    i04.\u0275\u0275controlCreate();
    i04.\u0275\u0275twoWayListener("ngModelChange", function ContactComponent_Conditional_27_Template_select_ngModelChange_17_listener($event) {
      i04.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      i04.\u0275\u0275twoWayBindingSet(ctx_r1.form.subject, $event) || (ctx_r1.form.subject = $event);
      return i04.\u0275\u0275resetView($event);
    });
    i04.\u0275\u0275elementStart(18, "option");
    i04.\u0275\u0275text(19, "Order & Delivery Inquiry");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(20, "option");
    i04.\u0275\u0275text(21, "Product Questions");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(22, "option");
    i04.\u0275\u0275text(23, "Wholesale / B2B Inquiry");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(24, "option");
    i04.\u0275\u0275text(25, "Returns & Refunds");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(26, "option");
    i04.\u0275\u0275text(27, "Privacy & Data");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(28, "option");
    i04.\u0275\u0275text(29, "Other");
    i04.\u0275\u0275elementEnd()()();
    i04.\u0275\u0275elementStart(30, "div", 31)(31, "label", 40);
    i04.\u0275\u0275text(32, "Message");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(33, "textarea", 41);
    i04.\u0275\u0275controlCreate();
    i04.\u0275\u0275twoWayListener("ngModelChange", function ContactComponent_Conditional_27_Template_textarea_ngModelChange_33_listener($event) {
      i04.\u0275\u0275restoreView(_r1);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      i04.\u0275\u0275twoWayBindingSet(ctx_r1.form.message, $event) || (ctx_r1.form.message = $event);
      return i04.\u0275\u0275resetView($event);
    });
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(34, "div")(35, "button", 42);
    i04.\u0275\u0275namespaceSVG();
    i04.\u0275\u0275elementStart(36, "svg", 43);
    i04.\u0275\u0275element(37, "path", 44)(38, "path", 45);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275conditionalCreate(39, ContactComponent_Conditional_27_Conditional_39_Template, 1, 0)(40, ContactComponent_Conditional_27_Conditional_40_Template, 1, 0);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275namespaceHTML();
    i04.\u0275\u0275elementStart(41, "p", 46);
    i04.\u0275\u0275namespaceSVG();
    i04.\u0275\u0275elementStart(42, "svg", 47);
    i04.\u0275\u0275element(43, "path", 48);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275text(44, " Your message is strictly private and confidential. ");
    i04.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance(5);
    i04.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.name);
    i04.\u0275\u0275control();
    i04.\u0275\u0275advance(4);
    i04.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.email);
    i04.\u0275\u0275control();
    i04.\u0275\u0275advance(4);
    i04.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.phone);
    i04.\u0275\u0275control();
    i04.\u0275\u0275advance(4);
    i04.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.subject);
    i04.\u0275\u0275control();
    i04.\u0275\u0275advance(16);
    i04.\u0275\u0275twoWayProperty("ngModel", ctx_r1.form.message);
    i04.\u0275\u0275control();
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275property("disabled", ctx_r1.submitting());
    i04.\u0275\u0275advance(4);
    i04.\u0275\u0275conditional(ctx_r1.submitting() ? 39 : 40);
  }
}
function ContactComponent_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275elementStart(0, "div", 19)(1, "div", 49);
    i04.\u0275\u0275namespaceSVG();
    i04.\u0275\u0275elementStart(2, "svg", 50);
    i04.\u0275\u0275element(3, "polyline", 51);
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275namespaceHTML();
    i04.\u0275\u0275elementStart(4, "h3", 52);
    i04.\u0275\u0275text(5, "Message sent!");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(6, "p", 53);
    i04.\u0275\u0275text(7);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(8, "button", 54);
    i04.\u0275\u0275listener("click", function ContactComponent_Conditional_28_Template_button_click_8_listener() {
      i04.\u0275\u0275restoreView(_r3);
      const ctx_r1 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r1.resetForm());
    });
    i04.\u0275\u0275text(9, "Send another message");
    i04.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance(7);
    i04.\u0275\u0275textInterpolate1("Thank you for reaching out, ", ctx_r1.form.name, ". We'll respond within 24 hours on business days.");
  }
}
function ContactComponent_For_36_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275namespaceSVG();
    i04.\u0275\u0275elementStart(0, "svg", 56);
    i04.\u0275\u0275element(1, "rect", 8)(2, "path", 9);
    i04.\u0275\u0275elementEnd();
  }
}
function ContactComponent_For_36_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275namespaceSVG();
    i04.\u0275\u0275elementStart(0, "svg", 56);
    i04.\u0275\u0275element(1, "path", 60);
    i04.\u0275\u0275elementEnd();
  }
}
function ContactComponent_For_36_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275namespaceSVG();
    i04.\u0275\u0275elementStart(0, "svg", 57);
    i04.\u0275\u0275element(1, "path", 12);
    i04.\u0275\u0275elementEnd();
  }
}
function ContactComponent_For_36_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275namespaceSVG();
    i04.\u0275\u0275elementStart(0, "svg", 56);
    i04.\u0275\u0275element(1, "path", 61)(2, "circle", 62);
    i04.\u0275\u0275elementEnd();
  }
}
function ContactComponent_For_36_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275namespaceSVG();
    i04.\u0275\u0275elementStart(0, "svg", 56);
    i04.\u0275\u0275element(1, "circle", 24)(2, "polyline", 63);
    i04.\u0275\u0275elementEnd();
  }
}
function ContactComponent_For_36_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementStart(0, "a", 21)(1, "div", 55);
    i04.\u0275\u0275conditionalCreate(2, ContactComponent_For_36_Conditional_2_Template, 3, 0, "svg", 56);
    i04.\u0275\u0275conditionalCreate(3, ContactComponent_For_36_Conditional_3_Template, 2, 0, "svg", 56);
    i04.\u0275\u0275conditionalCreate(4, ContactComponent_For_36_Conditional_4_Template, 2, 0, "svg", 57);
    i04.\u0275\u0275conditionalCreate(5, ContactComponent_For_36_Conditional_5_Template, 3, 0, "svg", 56);
    i04.\u0275\u0275conditionalCreate(6, ContactComponent_For_36_Conditional_6_Template, 3, 0, "svg", 56);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(7, "div")(8, "div", 58);
    i04.\u0275\u0275text(9);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(10, "div", 59);
    i04.\u0275\u0275text(11);
    i04.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const info_r4 = ctx.$implicit;
    i04.\u0275\u0275property("href", info_r4.link, i04.\u0275\u0275sanitizeUrl);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275conditional(info_r4.icon === "mail" ? 2 : -1);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275conditional(info_r4.icon === "phone" ? 3 : -1);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275conditional(info_r4.icon === "whatsapp" ? 4 : -1);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275conditional(info_r4.icon === "map" ? 5 : -1);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275conditional(info_r4.icon === "clock" ? 6 : -1);
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275textInterpolate(info_r4.label);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate(info_r4.value);
  }
}
function ContactComponent_For_46_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementStart(0, "li", 28)(1, "div", 64);
    i04.\u0275\u0275text(2);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(3, "div", 65);
    i04.\u0275\u0275text(4);
    i04.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const faq_r5 = ctx.$implicit;
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate(faq_r5.q);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate(faq_r5.a);
  }
}
var ContactComponent = class _ContactComponent {
  constructor() {
    this.form = {
      name: "",
      email: "",
      phone: "",
      subject: "Order & Delivery Inquiry",
      message: ""
    };
    this.submitted = signal3(
      false,
      ...ngDevMode ? [{ debugName: "submitted" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.submitting = signal3(
      false,
      ...ngDevMode ? [{ debugName: "submitting" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.contactInfo = [
      { icon: "mail", label: "Email", value: "hello@xyraa.ng", link: "mailto:hello@xyraa.ng" },
      { icon: "whatsapp", label: "WhatsApp", value: "+234 800 000 0000", link: "https://wa.me/2348000000000" },
      { icon: "phone", label: "Phone", value: "+234 800 XYRAA NG", link: "tel:+2348009972264" },
      { icon: "map", label: "Office", value: "Lagos, Nigeria", link: "#" },
      { icon: "clock", label: "Support Hours", value: "Mon\u2013Sat, 9am\u20136pm WAT", link: "#" }
    ];
    this.faqs = [
      { q: "How long does delivery take?", a: "Orders ship within 24\u201348 hours on business days. Lagos delivery is 1\u20132 days." },
      { q: "Is my packaging really discreet?", a: "Yes \u2014 100% plain packaging, no labels or branding visible on the outside." },
      { q: "Can I return a product?", a: "We accept returns within 7 days for unopened and sealed items." },
      { q: "What payment methods do you accept?", a: "Card, bank transfer, USSD, and Paystack-powered checkout." }
    ];
  }
  handleSubmit(e) {
    e.preventDefault();
    this.submitting.set(true);
    setTimeout(() => {
      this.submitting.set(false);
      this.submitted.set(true);
    }, 1400);
  }
  resetForm() {
    this.form = { name: "", email: "", phone: "", subject: "Order & Delivery Inquiry", message: "" };
    this.submitted.set(false);
  }
  static {
    this.\u0275fac = function ContactComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ContactComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _ContactComponent, selectors: [["app-contact"]], decls: 47, vars: 1, consts: [[2, "padding", "72px 0 60px", "background", "var(--card)", "border-bottom", "1px solid var(--border)"], [1, "wrap", 2, "text-align", "center"], [1, "eyebrow"], [2, "font-size", "clamp(38px,5vw,62px)", "line-height", "1.1", "margin", "16px 0 18px"], [2, "font-size", "16px", "color", "var(--muted-foreground)", "max-width", "560px", "margin", "0 auto 32px", "line-height", "1.7"], [2, "display", "flex", "justify-content", "center", "gap", "12px", "flex-wrap", "wrap"], ["href", "mailto:hello@xyraa.ng", 1, "channel-pill", 2, "display", "inline-flex", "align-items", "center", "gap", "8px", "padding", "10px 20px", "background", "var(--muted)", "border", "1px solid var(--border)", "border-radius", "9999px", "font-size", "13px", "font-weight", "600", "text-decoration", "none", "color", "var(--foreground)", "transition", "all .2s ease"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#5F0819", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["width", "20", "height", "16", "x", "2", "y", "4", "rx", "2"], ["d", "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"], ["href", "https://wa.me/2348000000000", "target", "_blank", "rel", "noopener noreferrer", 1, "channel-pill", 2, "display", "inline-flex", "align-items", "center", "gap", "8px", "padding", "10px 20px", "background", "#25D366", "border", "1px solid #25D366", "border-radius", "9999px", "font-size", "13px", "font-weight", "600", "text-decoration", "none", "color", "#fff"], ["viewBox", "0 0 24 24", "width", "16", "height", "16", "fill", "currentColor"], ["d", "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"], [2, "padding", "72px 0 80px"], [1, "wrap"], [1, "contact-layout"], [2, "font", "36px var(--font-display)", "margin-bottom", "8px"], [2, "color", "var(--muted-foreground)", "margin-bottom", "32px"], [2, "display", "flex", "flex-direction", "column", "gap", "20px"], [2, "text-align", "center", "padding", "60px 20px", "background", "var(--muted)", "border-radius", "12px", "border", "1px solid var(--border)"], [2, "display", "flex", "flex-direction", "column", "gap", "12px", "margin-bottom", "32px"], [1, "contact-info-item", 2, "display", "flex", "align-items", "center", "gap", "16px", "padding", "16px 20px", "background", "var(--card)", "border", "1px solid var(--border)", "border-radius", "8px", "text-decoration", "none", "color", "inherit", "transition", "border-color .2s ease,box-shadow .2s ease", 3, "href"], [2, "background", "var(--muted)", "border-radius", "8px", "padding", "24px"], [2, "font-weight", "700", "font-size", "14px", "margin-bottom", "16px", "display", "flex", "align-items", "center", "gap", "8px"], ["cx", "12", "cy", "12", "r", "10"], ["d", "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"], ["d", "M12 17h.01"], [2, "display", "flex", "flex-direction", "column", "gap", "10px", "list-style", "none"], [2, "font-size", "13px"], [2, "display", "flex", "flex-direction", "column", "gap", "20px", 3, "ngSubmit"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "16px"], [1, "form-group"], ["for", "contact-name"], ["id", "contact-name", "type", "text", "name", "name", "placeholder", "Amara Okafor", "required", "", 3, "ngModelChange", "ngModel"], ["for", "contact-email"], ["id", "contact-email", "type", "email", "name", "email", "placeholder", "amara@example.com", "required", "", 3, "ngModelChange", "ngModel"], ["for", "contact-phone"], ["id", "contact-phone", "type", "tel", "name", "phone", "placeholder", "+234 800 000 0000", 3, "ngModelChange", "ngModel"], ["for", "contact-subject"], ["id", "contact-subject", "name", "subject", 2, "width", "100%", "height", "48px", "padding", "0 16px", "border", "1.5px solid var(--border)", "border-radius", "4px", "background", "var(--card)", "font-family", "var(--font-sans)", "font-size", "14px", "color", "var(--foreground)", "outline", "none", 3, "ngModelChange", "ngModel"], ["for", "contact-message"], ["id", "contact-message", "name", "message", "rows", "5", "placeholder", "Tell us how we can help you...", "required", "", 2, "width", "100%", "padding", "14px 16px", "border", "1.5px solid var(--border)", "border-radius", "4px", "background", "var(--card)", "font-family", "var(--font-sans)", "font-size", "14px", "color", "var(--foreground)", "outline", "none", "resize", "vertical", "transition", "border-color .2s ease", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg", 2, "width", "100%", 3, "disabled"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "m22 2-7 20-4-9-9-4Z"], ["d", "M22 2 11 13"], [2, "font-size", "11px", "color", "var(--muted-foreground)", "margin-top", "10px", "text-align", "center", "display", "flex", "align-items", "center", "justify-content", "center", "gap", "6px"], ["xmlns", "http://www.w3.org/2000/svg", "width", "12", "height", "12", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], [2, "width", "64px", "height", "64px", "background", "#5F0819", "border-radius", "50%", "display", "flex", "align-items", "center", "justify-content", "center", "margin", "0 auto 20px"], ["xmlns", "http://www.w3.org/2000/svg", "width", "28", "height", "28", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#FAF7F2", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"], ["points", "20 6 9 17 4 12"], [2, "font", "28px var(--font-display)", "margin-bottom", "10px"], [2, "color", "var(--muted-foreground)", "margin-bottom", "24px", "max-width", "380px", "margin-inline", "auto"], ["type", "button", 1, "btn", "btn-primary", 3, "click"], [2, "width", "44px", "height", "44px", "border-radius", "10px", "background", "oklch(0.32 0.135 20 / .08)", "display", "flex", "align-items", "center", "justify-content", "center", "flex-shrink", "0", "color", "#5F0819"], ["xmlns", "http://www.w3.org/2000/svg", "width", "20", "height", "20", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["viewBox", "0 0 24 24", "width", "20", "height", "20", "fill", "currentColor"], [2, "font-size", "11px", "font-weight", "700", "text-transform", "uppercase", "letter-spacing", ".08em", "color", "var(--muted-foreground)"], [2, "font-size", "14px", "font-weight", "500", "color", "var(--foreground)", "margin-top", "2px"], ["d", "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"], ["d", "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"], ["cx", "12", "cy", "10", "r", "3"], ["points", "12 6 12 12 16 14"], [2, "font-weight", "600", "color", "var(--foreground)", "margin-bottom", "2px"], [2, "color", "var(--muted-foreground)"]], template: function ContactComponent_Template(rf, ctx) {
      if (rf & 1) {
        i04.\u0275\u0275elementStart(0, "div")(1, "section", 0)(2, "div", 1)(3, "span", 2);
        i04.\u0275\u0275text(4, "Discreet inquiries");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(5, "h1", 3);
        i04.\u0275\u0275text(6, "We're Here For You.");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(7, "p", 4);
        i04.\u0275\u0275text(8, " Private, compassionate assistance for all your XYRAA intimate wellness questions. Everything you share with us stays confidential. ");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(9, "div", 5)(10, "a", 6);
        i04.\u0275\u0275namespaceSVG();
        i04.\u0275\u0275elementStart(11, "svg", 7);
        i04.\u0275\u0275element(12, "rect", 8)(13, "path", 9);
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275text(14, " hello@xyraa.ng ");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275namespaceHTML();
        i04.\u0275\u0275elementStart(15, "a", 10);
        i04.\u0275\u0275namespaceSVG();
        i04.\u0275\u0275elementStart(16, "svg", 11);
        i04.\u0275\u0275element(17, "path", 12);
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275text(18, " Chat on WhatsApp ");
        i04.\u0275\u0275elementEnd()()()();
        i04.\u0275\u0275namespaceHTML();
        i04.\u0275\u0275elementStart(19, "section", 13)(20, "div", 14)(21, "div", 15)(22, "div")(23, "h2", 16);
        i04.\u0275\u0275text(24, "Send us a message");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(25, "p", 17);
        i04.\u0275\u0275text(26, "We respond to every enquiry within 24 hours on business days.");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275conditionalCreate(27, ContactComponent_Conditional_27_Template, 45, 7, "form", 18)(28, ContactComponent_Conditional_28_Template, 10, 1, "div", 19);
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(29, "div")(30, "h2", 16);
        i04.\u0275\u0275text(31, "Other ways to reach us");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(32, "p", 17);
        i04.\u0275\u0275text(33, "Our support team is available 7 days a week.");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(34, "div", 20);
        i04.\u0275\u0275repeaterCreate(35, ContactComponent_For_36_Template, 12, 8, "a", 21, _forTrack03);
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(37, "div", 22)(38, "h4", 23);
        i04.\u0275\u0275namespaceSVG();
        i04.\u0275\u0275elementStart(39, "svg", 7);
        i04.\u0275\u0275element(40, "circle", 24)(41, "path", 25)(42, "path", 26);
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275text(43, " Quick answers ");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275namespaceHTML();
        i04.\u0275\u0275elementStart(44, "ul", 27);
        i04.\u0275\u0275repeaterCreate(45, ContactComponent_For_46_Template, 5, 2, "li", 28, _forTrack13);
        i04.\u0275\u0275elementEnd()()()()()()();
      }
      if (rf & 2) {
        i04.\u0275\u0275advance(27);
        i04.\u0275\u0275conditional(!ctx.submitted() ? 27 : 28);
        i04.\u0275\u0275advance(8);
        i04.\u0275\u0275repeater(ctx.contactInfo);
        i04.\u0275\u0275advance(10);
        i04.\u0275\u0275repeater(ctx.faqs);
      }
    }, dependencies: [FormsModule2, i12.\u0275NgNoValidate, i12.NgSelectOption, i12.\u0275NgSelectMultipleOption, i12.DefaultValueAccessor, i12.SelectControlValueAccessor, i12.NgControlStatus, i12.NgControlStatusGroup, i12.RequiredValidator, i12.NgModel, i12.NgForm, CommonModule2], styles: ["\n.contact-form-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n@media (max-width: 640px) {\n  .contact-form-row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.contact-info-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-bottom: 2rem;\n}\n.contact-info-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem;\n  background: var(--%NS%card);\n  border: 1px solid var(--%NS%border);\n  border-radius: var(--%NS%radius);\n  text-decoration: none;\n  transition: box-shadow 0.15s;\n}\n.contact-info-item[_ngcontent-%COMP%]:hover {\n  box-shadow: 0 4px 12px oklch(0 0 0 / 0.06);\n}\n.contact-info-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background: oklch(0.32 0.135 20 / 0.08);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--%NS%xyraa-burgundy);\n  flex-shrink: 0;\n}\n.faq-box[_ngcontent-%COMP%] {\n  background: var(--%NS%xyraa-cream);\n  border: 1px solid var(--%NS%border);\n  border-radius: var(--%NS%radius);\n  padding: 1.5rem;\n}\n.success-state[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 2rem;\n  border: 1px solid var(--%NS%border);\n  border-radius: var(--%NS%radius);\n  background: var(--%NS%card);\n}\n.success-icon[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: #dcfce7;\n  color: #16a34a;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 1.5rem;\n}\n.success-state[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-family: var(--%NS%font-display);\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin-bottom: 0.5rem;\n}\n.success-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--%NS%muted-foreground);\n  font-size: 0.9rem;\n}\n/*# sourceMappingURL=contact.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassMetadata(ContactComponent, [{
    type: Component3,
    args: [{ selector: "app-contact", standalone: true, imports: [FormsModule2, CommonModule2], template: `<div>
  <!-- HERO -->
  <section style="padding:72px 0 60px;background:var(--card);border-bottom:1px solid var(--border);">
    <div class="wrap" style="text-align:center;">
      <span class="eyebrow">Discreet inquiries</span>
      <h1 style="font-size:clamp(38px,5vw,62px);line-height:1.1;margin:16px 0 18px;">We're Here For You.</h1>
      <p style="font-size:16px;color:var(--muted-foreground);max-width:560px;margin:0 auto 32px;line-height:1.7;">
        Private, compassionate assistance for all your XYRAA intimate wellness questions.
        Everything you share with us stays confidential.
      </p>
      <!-- Channel Pills -->
      <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
        <a href="mailto:hello@xyraa.ng" style="display:inline-flex;align-items:center;gap:8px;padding:10px 20px;background:var(--muted);border:1px solid var(--border);border-radius:9999px;font-size:13px;font-weight:600;text-decoration:none;color:var(--foreground);transition:all .2s ease;" class="channel-pill">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          hello&#64;xyraa.ng
        </a>
        <a href="https://wa.me/2348000000000" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:8px;padding:10px 20px;background:#25D366;border:1px solid #25D366;border-radius:9999px;font-size:13px;font-weight:600;text-decoration:none;color:#fff;" class="channel-pill">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Chat on WhatsApp
        </a>
      </div>
    </div>
  </section>

  <!-- CONTACT GRID -->
  <section style="padding:72px 0 80px;">
    <div class="wrap">
      <div class="contact-layout">
        <!-- FORM -->
        <div>
          <h2 style="font:36px var(--font-display);margin-bottom:8px;">Send us a message</h2>
          <p style="color:var(--muted-foreground);margin-bottom:32px;">We respond to every enquiry within 24 hours on business days.</p>

          @if (!submitted()) {
            <form (ngSubmit)="handleSubmit($event)" style="display:flex;flex-direction:column;gap:20px;">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
                <div class="form-group">
                  <label for="contact-name">Full Name</label>
                  <input id="contact-name" type="text" [(ngModel)]="form.name" name="name" placeholder="Amara Okafor" required />
                </div>
                <div class="form-group">
                  <label for="contact-email">Email Address</label>
                  <input id="contact-email" type="email" [(ngModel)]="form.email" name="email" placeholder="amara@example.com" required />
                </div>
              </div>
              <div class="form-group">
                <label for="contact-phone">Phone (optional)</label>
                <input id="contact-phone" type="tel" [(ngModel)]="form.phone" name="phone" placeholder="+234 800 000 0000" />
              </div>
              <div class="form-group">
                <label for="contact-subject">Subject</label>
                <select id="contact-subject" [(ngModel)]="form.subject" name="subject" style="width:100%;height:48px;padding:0 16px;border:1.5px solid var(--border);border-radius:4px;background:var(--card);font-family:var(--font-sans);font-size:14px;color:var(--foreground);outline:none;">
                  <option>Order &amp; Delivery Inquiry</option>
                  <option>Product Questions</option>
                  <option>Wholesale / B2B Inquiry</option>
                  <option>Returns &amp; Refunds</option>
                  <option>Privacy &amp; Data</option>
                  <option>Other</option>
                </select>
              </div>
              <div class="form-group">
                <label for="contact-message">Message</label>
                <textarea id="contact-message" [(ngModel)]="form.message" name="message" rows="5" placeholder="Tell us how we can help you..." required style="width:100%;padding:14px 16px;border:1.5px solid var(--border);border-radius:4px;background:var(--card);font-family:var(--font-sans);font-size:14px;color:var(--foreground);outline:none;resize:vertical;transition:border-color .2s ease;"></textarea>
              </div>
              <div>
                <button type="submit" class="btn btn-primary btn-lg" style="width:100%;" [disabled]="submitting()">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
                  @if (submitting()) { Sending\u2026 } @else { Send Message }
                </button>
                <p style="font-size:11px;color:var(--muted-foreground);margin-top:10px;text-align:center;display:flex;align-items:center;justify-content:center;gap:6px;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                  Your message is strictly private and confidential.
                </p>
              </div>
            </form>
          } @else {
            <div style="text-align:center;padding:60px 20px;background:var(--muted);border-radius:12px;border:1px solid var(--border);">
              <div style="width:64px;height:64px;background:#5F0819;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FAF7F2" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
              <h3 style="font:28px var(--font-display);margin-bottom:10px;">Message sent!</h3>
              <p style="color:var(--muted-foreground);margin-bottom:24px;max-width:380px;margin-inline:auto;">Thank you for reaching out, {{ form.name }}. We'll respond within 24 hours on business days.</p>
              <button type="button" class="btn btn-primary" (click)="resetForm()">Send another message</button>
            </div>
          }
        </div>

        <!-- CONTACT INFO -->
        <div>
          <h2 style="font:36px var(--font-display);margin-bottom:8px;">Other ways to reach us</h2>
          <p style="color:var(--muted-foreground);margin-bottom:32px;">Our support team is available 7 days a week.</p>

          <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:32px;">
            @for (info of contactInfo; track info.label) {
              <a [href]="info.link" style="display:flex;align-items:center;gap:16px;padding:16px 20px;background:var(--card);border:1px solid var(--border);border-radius:8px;text-decoration:none;color:inherit;transition:border-color .2s ease,box-shadow .2s ease;" class="contact-info-item">
                <div style="width:44px;height:44px;border-radius:10px;background:oklch(0.32 0.135 20 / .08);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:#5F0819;">
                  @if (info.icon === 'mail') {
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  }
                  @if (info.icon === 'phone') {
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.07 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3 1.18h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  }
                  @if (info.icon === 'whatsapp') {
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  }
                  @if (info.icon === 'map') {
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                  }
                  @if (info.icon === 'clock') {
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  }
                </div>
                <div>
                  <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--muted-foreground);">{{ info.label }}</div>
                  <div style="font-size:14px;font-weight:500;color:var(--foreground);margin-top:2px;">{{ info.value }}</div>
                </div>
              </a>
            }
          </div>

          <!-- FAQ Quick Answers -->
          <div style="background:var(--muted);border-radius:8px;padding:24px;">
            <h4 style="font-weight:700;font-size:14px;margin-bottom:16px;display:flex;align-items:center;gap:8px;">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
              Quick answers
            </h4>
            <ul style="display:flex;flex-direction:column;gap:10px;list-style:none;">
              @for (faq of faqs; track faq.q) {
                <li style="font-size:13px;">
                  <div style="font-weight:600;color:var(--foreground);margin-bottom:2px;">{{ faq.q }}</div>
                  <div style="color:var(--muted-foreground);">{{ faq.a }}</div>
                </li>
              }
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>
`, styles: ["/* projects/marketing/src/app/contact/contact.component.css */\n.contact-form-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 1rem;\n}\n@media (max-width: 640px) {\n  .contact-form-row {\n    grid-template-columns: 1fr;\n  }\n}\n.contact-info-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  margin-bottom: 2rem;\n}\n.contact-info-item {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  text-decoration: none;\n  transition: box-shadow 0.15s;\n}\n.contact-info-item:hover {\n  box-shadow: 0 4px 12px oklch(0 0 0 / 0.06);\n}\n.contact-info-icon {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background: oklch(0.32 0.135 20 / 0.08);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--xyraa-burgundy);\n  flex-shrink: 0;\n}\n.faq-box {\n  background: var(--xyraa-cream);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 1.5rem;\n}\n.success-state {\n  text-align: center;\n  padding: 3rem 2rem;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--card);\n}\n.success-icon {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  background: #dcfce7;\n  color: #16a34a;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 1.5rem;\n}\n.success-state h3 {\n  font-family: var(--font-display);\n  font-size: 1.5rem;\n  font-weight: 600;\n  margin-bottom: 0.5rem;\n}\n.success-state p {\n  color: var(--muted-foreground);\n  font-size: 0.9rem;\n}\n/*# sourceMappingURL=contact.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(ContactComponent, { className: "ContactComponent", filePath: "projects/marketing/src/app/contact/contact.component.ts", lineNumber: 12 });
})();

// projects/marketing/src/app/partner/partner.component.ts
import { Component as Component4, signal as signal4 } from "@angular/core";
import { FormsModule as FormsModule3 } from "@angular/forms";
import * as i05 from "@angular/core";
import * as i13 from "@angular/forms";
var _forTrack04 = ($index, $item) => $item.title;
function PartnerComponent_For_43_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275elementStart(0, "div", 17)(1, "div", 27);
    i05.\u0275\u0275namespaceSVG();
    i05.\u0275\u0275elementStart(2, "svg", 28);
    i05.\u0275\u0275element(3, "rect", 29)(4, "path", 30);
    i05.\u0275\u0275elementEnd()();
    i05.\u0275\u0275namespaceHTML();
    i05.\u0275\u0275elementStart(5, "h3");
    i05.\u0275\u0275text(6);
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(7, "p");
    i05.\u0275\u0275text(8);
    i05.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const b_r1 = ctx.$implicit;
    i05.\u0275\u0275advance(6);
    i05.\u0275\u0275textInterpolate(b_r1.title);
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate(b_r1.desc);
  }
}
function PartnerComponent_Conditional_53_For_27_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275elementStart(0, "option", 41);
    i05.\u0275\u0275text(1);
    i05.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r4 = ctx.$implicit;
    i05.\u0275\u0275property("value", s_r4);
    i05.\u0275\u0275advance();
    i05.\u0275\u0275textInterpolate(s_r4);
  }
}
function PartnerComponent_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = i05.\u0275\u0275getCurrentView();
    i05.\u0275\u0275elementStart(0, "form", 31);
    i05.\u0275\u0275listener("ngSubmit", function PartnerComponent_Conditional_53_Template_form_ngSubmit_0_listener($event) {
      i05.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i05.\u0275\u0275nextContext();
      return i05.\u0275\u0275resetView(ctx_r2.handleSubmit($event));
    });
    i05.\u0275\u0275elementStart(1, "div", 32)(2, "div", 33)(3, "label", 34);
    i05.\u0275\u0275text(4, "Company Name");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(5, "input", 35);
    i05.\u0275\u0275controlCreate();
    i05.\u0275\u0275twoWayListener("ngModelChange", function PartnerComponent_Conditional_53_Template_input_ngModelChange_5_listener($event) {
      i05.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i05.\u0275\u0275nextContext();
      i05.\u0275\u0275twoWayBindingSet(ctx_r2.form.company, $event) || (ctx_r2.form.company = $event);
      return i05.\u0275\u0275resetView($event);
    });
    i05.\u0275\u0275elementEnd()();
    i05.\u0275\u0275elementStart(6, "div", 33)(7, "label", 34);
    i05.\u0275\u0275text(8, "Contact Name");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(9, "input", 36);
    i05.\u0275\u0275controlCreate();
    i05.\u0275\u0275twoWayListener("ngModelChange", function PartnerComponent_Conditional_53_Template_input_ngModelChange_9_listener($event) {
      i05.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i05.\u0275\u0275nextContext();
      i05.\u0275\u0275twoWayBindingSet(ctx_r2.form.name, $event) || (ctx_r2.form.name = $event);
      return i05.\u0275\u0275resetView($event);
    });
    i05.\u0275\u0275elementEnd()()();
    i05.\u0275\u0275elementStart(10, "div", 32)(11, "div", 33)(12, "label", 34);
    i05.\u0275\u0275text(13, "Email Address");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(14, "input", 37);
    i05.\u0275\u0275controlCreate();
    i05.\u0275\u0275twoWayListener("ngModelChange", function PartnerComponent_Conditional_53_Template_input_ngModelChange_14_listener($event) {
      i05.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i05.\u0275\u0275nextContext();
      i05.\u0275\u0275twoWayBindingSet(ctx_r2.form.email, $event) || (ctx_r2.form.email = $event);
      return i05.\u0275\u0275resetView($event);
    });
    i05.\u0275\u0275elementEnd()();
    i05.\u0275\u0275elementStart(15, "div", 33)(16, "label", 34);
    i05.\u0275\u0275text(17, "Phone Number");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(18, "input", 38);
    i05.\u0275\u0275controlCreate();
    i05.\u0275\u0275twoWayListener("ngModelChange", function PartnerComponent_Conditional_53_Template_input_ngModelChange_18_listener($event) {
      i05.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i05.\u0275\u0275nextContext();
      i05.\u0275\u0275twoWayBindingSet(ctx_r2.form.phone, $event) || (ctx_r2.form.phone = $event);
      return i05.\u0275\u0275resetView($event);
    });
    i05.\u0275\u0275elementEnd()()();
    i05.\u0275\u0275elementStart(19, "div", 32)(20, "div", 33)(21, "label", 34);
    i05.\u0275\u0275text(22, "State");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(23, "select", 39);
    i05.\u0275\u0275controlCreate();
    i05.\u0275\u0275twoWayListener("ngModelChange", function PartnerComponent_Conditional_53_Template_select_ngModelChange_23_listener($event) {
      i05.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i05.\u0275\u0275nextContext();
      i05.\u0275\u0275twoWayBindingSet(ctx_r2.form.state, $event) || (ctx_r2.form.state = $event);
      return i05.\u0275\u0275resetView($event);
    });
    i05.\u0275\u0275elementStart(24, "option", 40);
    i05.\u0275\u0275text(25, "Select state");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275repeaterCreate(26, PartnerComponent_Conditional_53_For_27_Template, 2, 2, "option", 41, i05.\u0275\u0275repeaterTrackByIdentity);
    i05.\u0275\u0275elementEnd()();
    i05.\u0275\u0275elementStart(28, "div", 33)(29, "label", 34);
    i05.\u0275\u0275text(30, "Business Type");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(31, "select", 42);
    i05.\u0275\u0275controlCreate();
    i05.\u0275\u0275twoWayListener("ngModelChange", function PartnerComponent_Conditional_53_Template_select_ngModelChange_31_listener($event) {
      i05.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i05.\u0275\u0275nextContext();
      i05.\u0275\u0275twoWayBindingSet(ctx_r2.form.type, $event) || (ctx_r2.form.type = $event);
      return i05.\u0275\u0275resetView($event);
    });
    i05.\u0275\u0275elementStart(32, "option", 40);
    i05.\u0275\u0275text(33, "Select type");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(34, "option", 43);
    i05.\u0275\u0275text(35, "Pharmacy");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(36, "option", 44);
    i05.\u0275\u0275text(37, "Retail Store");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(38, "option", 45);
    i05.\u0275\u0275text(39, "Online Shop");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(40, "option", 46);
    i05.\u0275\u0275text(41, "Distributor/Wholesaler");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(42, "option", 47);
    i05.\u0275\u0275text(43, "Other");
    i05.\u0275\u0275elementEnd()()()();
    i05.\u0275\u0275elementStart(44, "div", 33)(45, "label", 34);
    i05.\u0275\u0275text(46, "Tell us about your business");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(47, "textarea", 48);
    i05.\u0275\u0275controlCreate();
    i05.\u0275\u0275twoWayListener("ngModelChange", function PartnerComponent_Conditional_53_Template_textarea_ngModelChange_47_listener($event) {
      i05.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i05.\u0275\u0275nextContext();
      i05.\u0275\u0275twoWayBindingSet(ctx_r2.form.message, $event) || (ctx_r2.form.message = $event);
      return i05.\u0275\u0275resetView($event);
    });
    i05.\u0275\u0275elementEnd()();
    i05.\u0275\u0275elementStart(48, "button", 49);
    i05.\u0275\u0275text(49);
    i05.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = i05.\u0275\u0275nextContext();
    i05.\u0275\u0275advance(5);
    i05.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.company);
    i05.\u0275\u0275control();
    i05.\u0275\u0275advance(4);
    i05.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.name);
    i05.\u0275\u0275control();
    i05.\u0275\u0275advance(5);
    i05.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.email);
    i05.\u0275\u0275control();
    i05.\u0275\u0275advance(4);
    i05.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.phone);
    i05.\u0275\u0275control();
    i05.\u0275\u0275advance(5);
    i05.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.state);
    i05.\u0275\u0275control();
    i05.\u0275\u0275advance(3);
    i05.\u0275\u0275repeater(ctx_r2.states);
    i05.\u0275\u0275advance(5);
    i05.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.type);
    i05.\u0275\u0275control();
    i05.\u0275\u0275advance(16);
    i05.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.message);
    i05.\u0275\u0275control();
    i05.\u0275\u0275advance();
    i05.\u0275\u0275property("disabled", ctx_r2.submitting());
    i05.\u0275\u0275advance();
    i05.\u0275\u0275textInterpolate1(" ", ctx_r2.submitting() ? "Submitting\u2026" : "Submit Application", " ");
  }
}
function PartnerComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275elementStart(0, "div", 24)(1, "div", 50);
    i05.\u0275\u0275namespaceSVG();
    i05.\u0275\u0275elementStart(2, "svg", 51);
    i05.\u0275\u0275element(3, "path", 52);
    i05.\u0275\u0275elementEnd()();
    i05.\u0275\u0275namespaceHTML();
    i05.\u0275\u0275elementStart(4, "h3", 53);
    i05.\u0275\u0275text(5, "Application received!");
    i05.\u0275\u0275elementEnd();
    i05.\u0275\u0275elementStart(6, "p", 54);
    i05.\u0275\u0275text(7, "Our partnership team will contact you within 2 business days. Welcome to the XYRAA family!");
    i05.\u0275\u0275elementEnd()();
  }
}
var PartnerComponent = class _PartnerComponent {
  constructor() {
    this.form = { company: "", name: "", email: "", phone: "", state: "", type: "", message: "" };
    this.submitted = signal4(
      false,
      ...ngDevMode ? [{ debugName: "submitted" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.submitting = signal4(
      false,
      ...ngDevMode ? [{ debugName: "submitting" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.benefits = [
      { icon: "package", title: "Wholesale Pricing", desc: "Access exclusive distributor pricing with margins up to 40% on the full XYRAA catalogue." },
      { icon: "truck", title: "Priority Fulfillment", desc: "Dedicated logistics support with 24-hour dispatch for partner orders." },
      { icon: "users", title: "Marketing Support", desc: "Co-branded materials, social assets and dedicated account management." },
      { icon: "bar-chart", title: "Sales Analytics", desc: "Real-time sales dashboard and quarterly business reviews." }
    ];
    this.states = ["Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara"];
  }
  handleSubmit(e) {
    e.preventDefault();
    this.submitting.set(true);
    setTimeout(() => {
      this.submitting.set(false);
      this.submitted.set(true);
    }, 1400);
  }
  static {
    this.\u0275fac = function PartnerComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PartnerComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i05.\u0275\u0275defineComponent({ type: _PartnerComponent, selectors: [["app-partner"]], decls: 65, vars: 1, consts: [[1, "partner-hero"], [1, "wrap", "partner-hero-grid"], [1, "partner-hero-copy"], [1, "partner-badge"], [1, "partner-trust"], [1, "partner-actions"], ["href", "#apply", 1, "btn", "btn-primary", "btn-lg"], ["routerLink", "/about", 1, "btn", "btn-outline", "btn-lg"], [1, "partner-hero-visual"], ["src", "assets/xyraa-hero.jpg", "alt", "XYRAA products for commercial distribution"], [1, "partner-visual-caption"], [1, "section-pad", 2, "background", "var(--xyraa-cream)"], [1, "wrap"], [2, "text-align", "center", "margin-bottom", "3rem"], [1, "eyebrow"], [2, "font-family", "var(--font-display)", "font-size", "clamp(1.5rem,3vw,2rem)", "font-weight", "600", "margin-top", "0.5rem"], [1, "feature-grid"], [1, "feature-card"], ["id", "apply", 1, "section-pad"], [1, "wrap", 2, "max-width", "640px", "margin", "0 auto"], [2, "text-align", "center", "margin-bottom", "2.5rem"], [2, "font-family", "var(--font-display)", "font-size", "1.75rem", "font-weight", "600", "margin-top", "0.5rem"], [2, "color", "var(--muted-foreground)", "margin-top", "0.5rem"], [2, "display", "flex", "flex-direction", "column", "gap", "1rem"], [2, "text-align", "center", "padding", "3rem", "border", "1px solid var(--border)", "border-radius", "var(--radius)", "background", "var(--card)"], [1, "partner-bottom-cta"], [1, "eyebrow", 2, "color", "var(--xyraa-gold)"], [1, "feature-icon"], ["xmlns", "http://www.w3.org/2000/svg", "width", "22", "height", "22", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["x", "2", "y", "7", "width", "20", "height", "14", "rx", "2"], ["d", "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"], [2, "display", "flex", "flex-direction", "column", "gap", "1rem", 3, "ngSubmit"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "1rem"], [1, "form-group"], [1, "form-label"], ["type", "text", "name", "company", "required", "", "placeholder", "Your business name", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "name", "required", "", "placeholder", "Full name", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "email", "name", "email", "required", "", "placeholder", "business@email.com", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "tel", "name", "phone", "placeholder", "+234 800 000 0000", 1, "input", 3, "ngModelChange", "ngModel"], ["name", "state", 1, "input", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value"], ["name", "type", 1, "input", 3, "ngModelChange", "ngModel"], ["value", "pharmacy"], ["value", "retail"], ["value", "online"], ["value", "distributor"], ["value", "other"], ["rows", "4", "name", "message", "placeholder", "Brief description of your business and distribution reach\u2026", 1, "input", 2, "resize", "vertical", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg", 3, "disabled"], [2, "width", "64px", "height", "64px", "border-radius", "50%", "background", "#dcfce7", "color", "#16a34a", "display", "flex", "align-items", "center", "justify-content", "center", "margin", "0 auto 1.5rem"], ["xmlns", "http://www.w3.org/2000/svg", "width", "28", "height", "28", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M20 6 9 17l-5-5"], [2, "font-family", "var(--font-display)", "font-size", "1.5rem", "margin-bottom", "0.5rem"], [2, "color", "var(--muted-foreground)"]], template: function PartnerComponent_Template(rf, ctx) {
      if (rf & 1) {
        i05.\u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "div", 1)(3, "div", 2)(4, "span", 3);
        i05.\u0275\u0275element(5, "span");
        i05.\u0275\u0275text(6, " Partner programme");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(7, "h1");
        i05.\u0275\u0275text(8, "Become a XYRAA Partner");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(9, "h2");
        i05.\u0275\u0275text(10, "Grow your business with premium intimate wellness.");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(11, "p");
        i05.\u0275\u0275text(12, "Join our nationwide distributor network and bring trusted, discreet care to your community.");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(13, "div", 4)(14, "span");
        i05.\u0275\u0275text(15, "\u2713 Premium product portfolio");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(16, "span");
        i05.\u0275\u0275text(17, "\u2713 Reliable product supply");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(18, "span");
        i05.\u0275\u0275text(19, "\u2713 Dedicated support");
        i05.\u0275\u0275elementEnd()();
        i05.\u0275\u0275elementStart(20, "div", 5)(21, "a", 6);
        i05.\u0275\u0275text(22, "Apply for Partnership");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(23, "a", 7);
        i05.\u0275\u0275text(24, "About XYRAA");
        i05.\u0275\u0275elementEnd()()();
        i05.\u0275\u0275elementStart(25, "div", 8);
        i05.\u0275\u0275element(26, "img", 9);
        i05.\u0275\u0275elementStart(27, "div", 10)(28, "span");
        i05.\u0275\u0275text(29, "B2B OPPORTUNITY");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(30, "strong");
        i05.\u0275\u0275text(31, "Commercial Distribution");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(32, "small");
        i05.\u0275\u0275text(33, "Build a category that customers trust.");
        i05.\u0275\u0275elementEnd()()()()();
        i05.\u0275\u0275elementStart(34, "section", 11)(35, "div", 12)(36, "div", 13)(37, "span", 14);
        i05.\u0275\u0275text(38, "Why partner with us");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(39, "h2", 15);
        i05.\u0275\u0275text(40, "Partner Benefits");
        i05.\u0275\u0275elementEnd()();
        i05.\u0275\u0275elementStart(41, "div", 16);
        i05.\u0275\u0275repeaterCreate(42, PartnerComponent_For_43_Template, 9, 2, "div", 17, _forTrack04);
        i05.\u0275\u0275elementEnd()()();
        i05.\u0275\u0275elementStart(44, "section", 18)(45, "div", 19)(46, "div", 20)(47, "span", 14);
        i05.\u0275\u0275text(48, "Get started");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(49, "h2", 21);
        i05.\u0275\u0275text(50, "Distributor Application");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(51, "p", 22);
        i05.\u0275\u0275text(52, "Complete the form below and our team will respond within 2 business days.");
        i05.\u0275\u0275elementEnd()();
        i05.\u0275\u0275conditionalCreate(53, PartnerComponent_Conditional_53_Template, 50, 9, "form", 23)(54, PartnerComponent_Conditional_54_Template, 8, 0, "div", 24);
        i05.\u0275\u0275elementEnd()();
        i05.\u0275\u0275elementStart(55, "section", 25)(56, "div", 12)(57, "span", 26);
        i05.\u0275\u0275text(58, "Commercial inquiries");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(59, "h2");
        i05.\u0275\u0275text(60, "Ready to grow with XYRAA?");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(61, "p");
        i05.\u0275\u0275text(62, "Our partnership team is ready to help you build a profitable intimate wellness category.");
        i05.\u0275\u0275elementEnd();
        i05.\u0275\u0275elementStart(63, "a", 6);
        i05.\u0275\u0275text(64, "Start Your Application");
        i05.\u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        i05.\u0275\u0275advance(42);
        i05.\u0275\u0275repeater(ctx.benefits);
        i05.\u0275\u0275advance(11);
        i05.\u0275\u0275conditional(!ctx.submitted() ? 53 : 54);
      }
    }, dependencies: [FormsModule3, i13.\u0275NgNoValidate, i13.NgSelectOption, i13.\u0275NgSelectMultipleOption, i13.DefaultValueAccessor, i13.SelectControlValueAccessor, i13.NgControlStatus, i13.NgControlStatusGroup, i13.RequiredValidator, i13.NgModel, i13.NgForm], styles: ['\n.partner-hero[_ngcontent-%COMP%] {\n  background: var(--%NS%xyraa-cream);\n  padding: 5.5rem 0;\n}\n.partner-hero-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 0.9fr;\n  gap: 4rem;\n  align-items: center;\n}\n.partner-hero-copy[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font: 700 clamp(2.5rem, 5vw, 4.25rem)/1.05 var(--%NS%font-display);\n  color: var(--%NS%foreground);\n  margin: 1rem 0 .75rem;\n}\n.partner-hero-copy[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font: 600 clamp(1.25rem, 2vw, 1.7rem)/1.25 var(--%NS%font-display);\n  margin: 0 0 1rem;\n}\n.partner-hero-copy[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--%NS%muted-foreground);\n  max-width: 500px;\n  line-height: 1.75;\n}\n.partner-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: .5rem;\n  color: var(--%NS%xyraa-burgundy);\n  font-size: .75rem;\n  font-weight: 700;\n  letter-spacing: .12em;\n  text-transform: uppercase;\n}\n.partner-badge[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--%NS%xyraa-gold);\n}\n.partner-trust[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n  margin: 1.75rem 0;\n  color: var(--%NS%muted-foreground);\n  font-size: .78rem;\n}\n.partner-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: .75rem;\n  flex-wrap: wrap;\n}\n.partner-hero-visual[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 420px;\n  border-radius: 12px;\n  overflow: hidden;\n  background: #2d0a10;\n  box-shadow: 0 18px 45px rgba(45, 10, 16, .16);\n}\n.partner-hero-visual[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  min-height: 420px;\n  object-fit: cover;\n}\n.partner-hero-visual[_ngcontent-%COMP%]:after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      0deg,\n      rgba(20, 4, 8, .7),\n      transparent 60%);\n}\n.partner-visual-caption[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 1;\n  left: 1.5rem;\n  bottom: 1.5rem;\n  color: #fff;\n  display: flex;\n  flex-direction: column;\n  gap: .3rem;\n}\n.partner-visual-caption[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: var(--%NS%xyraa-gold);\n  font-size: .68rem;\n  font-weight: 700;\n  letter-spacing: .14em;\n}\n.partner-visual-caption[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font: 600 1.55rem var(--%NS%font-display);\n}\n.partner-visual-caption[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  opacity: .78;\n}\n.partner-bottom-cta[_ngcontent-%COMP%] {\n  padding: 5rem 0;\n  background: var(--%NS%xyraa-burgundy);\n  text-align: center;\n  color: #fff;\n}\n.partner-bottom-cta[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font: 600 clamp(1.8rem, 4vw, 2.8rem) var(--%NS%font-display);\n  margin: .75rem 0;\n}\n.partner-bottom-cta[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: rgba(255, 255, 255, .72);\n  margin: 0 auto 1.75rem;\n}\n@media (max-width: 760px) {\n  .partner-hero[_ngcontent-%COMP%] {\n    padding: 3.5rem 0;\n  }\n  .partner-hero-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n  }\n  .partner-hero-visual[_ngcontent-%COMP%], \n   .partner-hero-visual[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n    min-height: 320px;\n  }\n}\n/*# sourceMappingURL=partner.component.css.map */'] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassMetadata(PartnerComponent, [{
    type: Component4,
    args: [{ selector: "app-partner", standalone: true, imports: [FormsModule3], template: `<div>
  <div class="partner-hero">
    <div class="wrap partner-hero-grid">
      <div class="partner-hero-copy">
        <span class="partner-badge"><span></span> Partner programme</span>
        <h1>Become a XYRAA Partner</h1>
        <h2>Grow your business with premium intimate wellness.</h2>
        <p>Join our nationwide distributor network and bring trusted, discreet care to your community.</p>
        <div class="partner-trust">
          <span>\u2713 Premium product portfolio</span><span>\u2713 Reliable product supply</span><span>\u2713 Dedicated support</span>
        </div>
        <div class="partner-actions">
          <a href="#apply" class="btn btn-primary btn-lg">Apply for Partnership</a>
          <a routerLink="/about" class="btn btn-outline btn-lg">About XYRAA</a>
        </div>
      </div>
      <div class="partner-hero-visual">
        <img src="assets/xyraa-hero.jpg" alt="XYRAA products for commercial distribution" />
        <div class="partner-visual-caption"><span>B2B OPPORTUNITY</span><strong>Commercial Distribution</strong><small>Build a category that customers trust.</small></div>
      </div>
    </div>
  </div>

  <section class="section-pad" style="background:var(--xyraa-cream);">
    <div class="wrap">
      <div style="text-align:center;margin-bottom:3rem;">
        <span class="eyebrow">Why partner with us</span>
        <h2 style="font-family:var(--font-display);font-size:clamp(1.5rem,3vw,2rem);font-weight:600;margin-top:0.5rem;">Partner Benefits</h2>
      </div>
      <div class="feature-grid">
        @for (b of benefits; track b.title) {
          <div class="feature-card">
            <div class="feature-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
            </div>
            <h3>{{ b.title }}</h3>
            <p>{{ b.desc }}</p>
          </div>
        }
      </div>
    </div>
  </section>

  <section id="apply" class="section-pad">
    <div class="wrap" style="max-width:640px;margin:0 auto;">
      <div style="text-align:center;margin-bottom:2.5rem;">
        <span class="eyebrow">Get started</span>
        <h2 style="font-family:var(--font-display);font-size:1.75rem;font-weight:600;margin-top:0.5rem;">Distributor Application</h2>
        <p style="color:var(--muted-foreground);margin-top:0.5rem;">Complete the form below and our team will respond within 2 business days.</p>
      </div>
      @if (!submitted()) {
        <form (ngSubmit)="handleSubmit($event)" style="display:flex;flex-direction:column;gap:1rem;">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
            <div class="form-group">
              <label class="form-label">Company Name</label>
              <input class="input" type="text" [(ngModel)]="form.company" name="company" required placeholder="Your business name" />
            </div>
            <div class="form-group">
              <label class="form-label">Contact Name</label>
              <input class="input" type="text" [(ngModel)]="form.name" name="name" required placeholder="Full name" />
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input class="input" type="email" [(ngModel)]="form.email" name="email" required placeholder="business@email.com" />
            </div>
            <div class="form-group">
              <label class="form-label">Phone Number</label>
              <input class="input" type="tel" [(ngModel)]="form.phone" name="phone" placeholder="+234 800 000 0000" />
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;">
            <div class="form-group">
              <label class="form-label">State</label>
              <select class="input" [(ngModel)]="form.state" name="state">
                <option value="">Select state</option>
                @for (s of states; track s) { <option [value]="s">{{ s }}</option> }
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Business Type</label>
              <select class="input" [(ngModel)]="form.type" name="type">
                <option value="">Select type</option>
                <option value="pharmacy">Pharmacy</option>
                <option value="retail">Retail Store</option>
                <option value="online">Online Shop</option>
                <option value="distributor">Distributor/Wholesaler</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Tell us about your business</label>
            <textarea class="input" rows="4" [(ngModel)]="form.message" name="message" placeholder="Brief description of your business and distribution reach\u2026" style="resize:vertical;"></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-lg" [disabled]="submitting()">
            {{ submitting() ? 'Submitting\u2026' : 'Submit Application' }}
          </button>
        </form>
      } @else {
        <div style="text-align:center;padding:3rem;border:1px solid var(--border);border-radius:var(--radius);background:var(--card);">
          <div style="width:64px;height:64px;border-radius:50%;background:#dcfce7;color:#16a34a;display:flex;align-items:center;justify-content:center;margin:0 auto 1.5rem;">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>
          </div>
          <h3 style="font-family:var(--font-display);font-size:1.5rem;margin-bottom:0.5rem;">Application received!</h3>
          <p style="color:var(--muted-foreground);">Our partnership team will contact you within 2 business days. Welcome to the XYRAA family!</p>
        </div>
      }
    </div>
  </section>
  <section class="partner-bottom-cta">
    <div class="wrap">
      <span class="eyebrow" style="color:var(--xyraa-gold);">Commercial inquiries</span>
      <h2>Ready to grow with XYRAA?</h2>
      <p>Our partnership team is ready to help you build a profitable intimate wellness category.</p>
      <a href="#apply" class="btn btn-primary btn-lg">Start Your Application</a>
    </div>
  </section>
</div>\r
`, styles: ['/* projects/marketing/src/app/partner/partner.component.css */\n.partner-hero {\n  background: var(--xyraa-cream);\n  padding: 5.5rem 0;\n}\n.partner-hero-grid {\n  display: grid;\n  grid-template-columns: 1fr 0.9fr;\n  gap: 4rem;\n  align-items: center;\n}\n.partner-hero-copy h1 {\n  font: 700 clamp(2.5rem, 5vw, 4.25rem)/1.05 var(--font-display);\n  color: var(--foreground);\n  margin: 1rem 0 .75rem;\n}\n.partner-hero-copy h2 {\n  font: 600 clamp(1.25rem, 2vw, 1.7rem)/1.25 var(--font-display);\n  margin: 0 0 1rem;\n}\n.partner-hero-copy p {\n  color: var(--muted-foreground);\n  max-width: 500px;\n  line-height: 1.75;\n}\n.partner-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: .5rem;\n  color: var(--xyraa-burgundy);\n  font-size: .75rem;\n  font-weight: 700;\n  letter-spacing: .12em;\n  text-transform: uppercase;\n}\n.partner-badge span {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: var(--xyraa-gold);\n}\n.partner-trust {\n  display: flex;\n  gap: 1rem;\n  flex-wrap: wrap;\n  margin: 1.75rem 0;\n  color: var(--muted-foreground);\n  font-size: .78rem;\n}\n.partner-actions {\n  display: flex;\n  gap: .75rem;\n  flex-wrap: wrap;\n}\n.partner-hero-visual {\n  position: relative;\n  min-height: 420px;\n  border-radius: 12px;\n  overflow: hidden;\n  background: #2d0a10;\n  box-shadow: 0 18px 45px rgba(45, 10, 16, .16);\n}\n.partner-hero-visual img {\n  width: 100%;\n  height: 100%;\n  min-height: 420px;\n  object-fit: cover;\n}\n.partner-hero-visual:after {\n  content: "";\n  position: absolute;\n  inset: 0;\n  background:\n    linear-gradient(\n      0deg,\n      rgba(20, 4, 8, .7),\n      transparent 60%);\n}\n.partner-visual-caption {\n  position: absolute;\n  z-index: 1;\n  left: 1.5rem;\n  bottom: 1.5rem;\n  color: #fff;\n  display: flex;\n  flex-direction: column;\n  gap: .3rem;\n}\n.partner-visual-caption span {\n  color: var(--xyraa-gold);\n  font-size: .68rem;\n  font-weight: 700;\n  letter-spacing: .14em;\n}\n.partner-visual-caption strong {\n  font: 600 1.55rem var(--font-display);\n}\n.partner-visual-caption small {\n  opacity: .78;\n}\n.partner-bottom-cta {\n  padding: 5rem 0;\n  background: var(--xyraa-burgundy);\n  text-align: center;\n  color: #fff;\n}\n.partner-bottom-cta h2 {\n  font: 600 clamp(1.8rem, 4vw, 2.8rem) var(--font-display);\n  margin: .75rem 0;\n}\n.partner-bottom-cta p {\n  color: rgba(255, 255, 255, .72);\n  margin: 0 auto 1.75rem;\n}\n@media (max-width: 760px) {\n  .partner-hero {\n    padding: 3.5rem 0;\n  }\n  .partner-hero-grid {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n  }\n  .partner-hero-visual,\n  .partner-hero-visual img {\n    min-height: 320px;\n  }\n}\n/*# sourceMappingURL=partner.component.css.map */\n'] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassDebugInfo(PartnerComponent, { className: "PartnerComponent", filePath: "projects/marketing/src/app/partner/partner.component.ts", lineNumber: 11 });
})();

// projects/marketing/src/app/app.routes.ts
var ABOUT_ROUTES = [
  { path: "", component: AboutComponent },
  { path: "about", component: AboutComponent }
];
var CONTACT_ROUTES = [
  { path: "", component: ContactComponent },
  { path: "contact", component: ContactComponent }
];
var PARTNER_ROUTES = [
  { path: "", component: PartnerComponent },
  { path: "partner", component: PartnerComponent }
];
var MARKETING_ROUTES = [
  { path: "", component: HomeComponent },
  { path: "about", component: AboutComponent },
  { path: "contact", component: ContactComponent },
  { path: "partner", component: PartnerComponent }
];
export {
  ABOUT_ROUTES,
  CONTACT_ROUTES,
  MARKETING_ROUTES,
  PARTNER_ROUTES
};
//# sourceMappingURL=Module.js.map
