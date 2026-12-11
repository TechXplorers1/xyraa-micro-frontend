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

// projects/shop/src/app/shop/shop.component.ts
import { Component, signal as signal2, inject } from "@angular/core";
import { RouterLink, ActivatedRoute, Router } from "@angular/router";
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
var CATEGORIES = [
  {
    id: "all",
    label: "All Products"
  },
  {
    id: "lubricant",
    label: "Personal Lubricants"
  },
  {
    id: "protection",
    label: "Condoms & Protection"
  },
  {
    id: "women",
    label: "Women's Intimate Care"
  },
  {
    id: "men",
    label: "Men's Intimate Care"
  },
  {
    id: "desire",
    label: "Desire Collection"
  },
  {
    id: "mouthwash",
    label: "Mouthwash"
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
function galleryImages(product) {
  return [
    productImage(product),
    "assets/xyraa-hero.jpg",
    "assets/xyraa-wellness.jpg",
    "assets/xyraa-protection.jpg"
  ];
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

// projects/shop/src/app/shop/shop.component.ts
import * as i02 from "@angular/core";
import * as i1 from "@angular/forms";
var _c0 = (a0) => ["/product", a0];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.slug;
function ShopComponent_For_19_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 41);
    i02.\u0275\u0275element(1, "polyline", 42);
    i02.\u0275\u0275elementEnd();
  }
}
function ShopComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 39);
    i02.\u0275\u0275listener("click", function ShopComponent_For_19_Template_button_click_0_listener() {
      const cat_r2 = i02.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.setCategory(cat_r2.id));
    });
    i02.\u0275\u0275elementStart(1, "span", 40)(2, "span");
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275conditionalCreate(4, ShopComponent_For_19_Conditional_4_Template, 2, 0, "svg", 41);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const cat_r2 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275classProp("active", ctx_r2.selectedCategory() === cat_r2.id);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(cat_r2.label);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(ctx_r2.selectedCategory() === cat_r2.id ? 4 : -1);
  }
}
function ShopComponent_Conditional_62_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " in ");
    i02.\u0275\u0275elementStart(1, "strong", 43);
    i02.\u0275\u0275text(2);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r2.categoryLabel(ctx_r2.selectedCategory()));
  }
}
function ShopComponent_Conditional_63_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, ' for "');
    i02.\u0275\u0275elementStart(1, "strong");
    i02.\u0275\u0275text(2);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(3, '" ');
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r2.searchQuery());
  }
}
function ShopComponent_Conditional_70_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 46);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r5 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(p_r5.badge);
  }
}
function ShopComponent_Conditional_70_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "article", 44)(1, "div", 45);
    i02.\u0275\u0275conditionalCreate(2, ShopComponent_Conditional_70_For_2_Conditional_2_Template, 2, 1, "span", 46);
    i02.\u0275\u0275elementStart(3, "button", 47);
    i02.\u0275\u0275listener("click", function ShopComponent_Conditional_70_For_2_Template_button_click_3_listener() {
      const p_r5 = i02.\u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.toggleWish(p_r5));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(4, "svg", 48);
    i02.\u0275\u0275element(5, "path", 49);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(6, "a", 50);
    i02.\u0275\u0275element(7, "img", 51);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "div", 52)(9, "div", 53);
    i02.\u0275\u0275text(10, "\u2605\u2605\u2605\u2605\u2605 ");
    i02.\u0275\u0275elementStart(11, "span");
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(13, "span", 54);
    i02.\u0275\u0275text(14);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(15, "a", 50)(16, "h3");
    i02.\u0275\u0275text(17);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(18, "p");
    i02.\u0275\u0275text(19);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "div", 55)(21, "strong");
    i02.\u0275\u0275text(22);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(23, "del");
    i02.\u0275\u0275text(24);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(25, "button", 56);
    i02.\u0275\u0275listener("click", function ShopComponent_Conditional_70_For_2_Template_button_click_25_listener() {
      const p_r5 = i02.\u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.addToCart(p_r5));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(26, "svg", 57);
    i02.\u0275\u0275element(27, "path", 58)(28, "line", 59)(29, "path", 60);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(30, " Add to cart ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r5 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275conditional(p_r5.badge ? 2 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275classProp("is-wished", ctx_r2.isWished(p_r5.slug));
    i02.\u0275\u0275attribute("aria-label", "Save " + p_r5.name);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275attribute("fill", ctx_r2.isWished(p_r5.slug) ? "currentColor" : "none");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(15, _c0, p_r5.slug));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("src", ctx_r2.productImage(p_r5))("alt", p_r5.name);
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate(p_r5.rating);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1("(", p_r5.reviews, ")");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(17, _c0, p_r5.slug));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r5.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r5.descriptor);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r2.money(p_r5.price));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r2.money(p_r5.original));
  }
}
function ShopComponent_Conditional_70_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 36);
    i02.\u0275\u0275repeaterCreate(1, ShopComponent_Conditional_70_For_2_Template, 31, 19, "article", 44, _forTrack1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275repeater(ctx_r2.products());
  }
}
function ShopComponent_Conditional_71_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 37);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(1, "svg", 61);
    i02.\u0275\u0275element(2, "circle", 33)(3, "path", 34);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(4, "h3", 62);
    i02.\u0275\u0275text(5, "No products found");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "p", 63);
    i02.\u0275\u0275text(7, "Try adjusting your filters or search terms.");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(8, "button", 64);
    i02.\u0275\u0275listener("click", function ShopComponent_Conditional_71_Template_button_click_8_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.resetFilters());
    });
    i02.\u0275\u0275text(9, "Clear all filters");
    i02.\u0275\u0275elementEnd()();
  }
}
function ShopComponent_Conditional_72_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 38);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(1, "svg", 65);
    i02.\u0275\u0275element(2, "polyline", 42);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r2.notice(), " ");
  }
}
var ShopComponent = class _ShopComponent {
  constructor() {
    this.productService = inject(ProductService);
    this.cartService = inject(CartService);
    this.wishlistService = inject(WishlistService);
    this.route = inject(ActivatedRoute);
    this.router = inject(Router);
    this.money = money;
    this.productImage = productImage;
    this.categories = CATEGORIES;
    this.selectedCategory = signal2(
      "all",
      ...ngDevMode ? [{ debugName: "selectedCategory" }] : (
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
    this.sortByValue = "featured";
    this.products = signal2(
      [],
      ...ngDevMode ? [{ debugName: "products" }] : (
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
  }
  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.selectedCategory.set(params["category"] || "all");
      this.searchQuery.set(params["q"] || "");
      this.sortByValue = params["sort"] || "featured";
      this.applyFilters();
    });
  }
  categoryLabel(id) {
    return CATEGORIES.find((c) => c.id === id)?.label || id;
  }
  applyFilters() {
    let list = this.productService.getByCategory(this.selectedCategory());
    const q = this.searchQuery().toLowerCase().trim();
    if (q)
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.descriptor.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    if (this.sortByValue === "price-asc")
      list = [...list].sort((a, b) => a.price - b.price);
    else if (this.sortByValue === "price-desc")
      list = [...list].sort((a, b) => b.price - a.price);
    else if (this.sortByValue === "rating")
      list = [...list].sort((a, b) => b.rating - a.rating);
    else if (this.sortByValue === "bestselling")
      list = [...list].sort((a, b) => b.reviews - a.reviews);
    else if (this.sortByValue === "newest")
      list = [...list].reverse();
    this.products.set(list);
  }
  setCategory(id) {
    this.selectedCategory.set(id);
    this.router.navigate(["/shop"], {
      queryParams: { category: id === "all" ? null : id },
      queryParamsHandling: "merge"
    });
    this.applyFilters();
  }
  onSortChange() {
    this.applyFilters();
  }
  onSearch(e) {
    this.searchQuery.set(e.target.value);
    this.applyFilters();
  }
  resetFilters() {
    this.selectedCategory.set("all");
    this.searchQuery.set("");
    this.sortByValue = "featured";
    this.router.navigate(["/shop"]);
    this.applyFilters();
  }
  isWished(slug) {
    return this.wishlistService.isInWishlist(slug);
  }
  toggleWish(p) {
    this.wishlistService.toggle(p.slug, p.name);
  }
  addToCart(p) {
    this.cartService.addItem(p.slug, p.name, p.price, this.productImage(p), p.category);
    this.notice.set(`${p.name} added to your bag`);
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => this.notice.set(""), 2200);
  }
  static {
    this.\u0275fac = function ShopComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ShopComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _ShopComponent, selectors: [["app-shop"]], decls: 73, vars: 7, consts: [[2, "background", "var(--secondary)", "padding", "52px 0 44px"], [1, "wrap"], [1, "eyebrow"], [2, "font-size", "clamp(36px,4vw,54px)", "line-height", "1.1", "margin", "12px 0 14px"], [2, "color", "var(--muted-foreground)", "max-width", "580px", "font-size", "16px", "line-height", "1.7"], [1, "shop-layout", 2, "padding-block", "40px 80px"], [2, "margin-bottom", "32px"], [2, "font-size", "11px", "font-weight", "800", "text-transform", "uppercase", "letter-spacing", ".1em", "color", "var(--muted-foreground)", "margin-bottom", "12px"], [2, "display", "flex", "flex-direction", "column", "gap", "4px"], [1, "filter-btn", 3, "active"], [2, "width", "100%", "height", "40px", "padding", "0 12px", "border", "1px solid var(--border)", "border-radius", "4px", "background", "var(--card)", "font-family", "var(--font-sans)", "font-size", "13px", "color", "var(--foreground)", "cursor", "pointer", "outline", "none", 3, "ngModelChange", "change", "ngModel"], ["value", "featured"], ["value", "bestselling"], ["value", "newest"], ["value", "price-asc"], ["value", "price-desc"], ["value", "rating"], [2, "background", "var(--muted)", "border-radius", "8px", "padding", "20px", "display", "flex", "flex-direction", "column", "gap", "12px"], [2, "display", "flex", "align-items", "center", "gap", "10px", "font-size", "12px"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#5F0819", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"], ["width", "7", "height", "7", "x", "14", "y", "10", "rx", "1"], ["cx", "7.5", "cy", "17.5", "r", "2.5"], ["cx", "17.5", "cy", "17.5", "r", "2.5"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["d", "m9 12 2 2 4-4"], ["d", "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "margin-bottom", "24px", "flex-wrap", "wrap", "gap", "12px"], [2, "font-size", "13px", "color", "var(--muted-foreground)"], [2, "color", "var(--foreground)"], [2, "display", "flex", "gap", "10px", "align-items", "center"], [2, "position", "relative"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 2, "position", "absolute", "left", "10px", "top", "50%", "transform", "translateY(-50%)", "color", "var(--muted-foreground)"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], ["type", "search", "placeholder", "Search catalog...", 2, "height", "38px", "padding", "0 12px 0 32px", "border", "1px solid var(--border)", "border-radius", "4px", "background", "var(--card)", "font-family", "var(--font-sans)", "font-size", "13px", "color", "var(--foreground)", "width", "220px", "outline", "none", 3, "input", "value"], [1, "product-grid"], [2, "text-align", "center", "padding", "80px 20px", "background", "var(--muted)", "border-radius", "8px"], ["role", "status", 1, "notice"], [1, "filter-btn", 3, "click"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "width", "100%"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5"], ["points", "20 6 9 17 4 12"], [2, "color", "#5F0819"], [1, "product-card"], [1, "product-media"], [1, "badge"], ["type", "button", 1, "wish", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"], [1, "product-card-link", 3, "routerLink"], [1, "product-card-img", 2, "width", "100%", "height", "100%", "object-fit", "cover", "aspect-ratio", "1", "display", "block", 3, "src", "alt"], [1, "product-info"], [1, "rating"], [2, "color", "var(--muted-foreground)", "font-size", "10px"], [1, "price"], ["type", "button", 1, "btn", "btn-primary", "add-button", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"], ["x1", "3", "x2", "21", "y1", "6", "y2", "6"], ["d", "M16 10a4 4 0 0 1-8 0"], ["xmlns", "http://www.w3.org/2000/svg", "width", "48", "height", "48", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.5", 2, "margin", "0 auto 16px", "color", "var(--muted-foreground)"], [2, "font", "24px var(--font-display)", "margin-bottom", "8px"], [2, "color", "var(--muted-foreground)", "margin-bottom", "20px"], ["type", "button", 1, "btn", "btn-primary", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"]], template: function ShopComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "div", 1)(3, "span", 2);
        i02.\u0275\u0275text(4, "Our collection");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(5, "h1", 3);
        i02.\u0275\u0275text(6, "Everything for confidence,");
        i02.\u0275\u0275element(7, "br");
        i02.\u0275\u0275text(8, "wellness & connection");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(9, "p", 4);
        i02.\u0275\u0275text(10, " Explore the full XYRAA range \u2014 premium intimate wellness and personal care, delivered discreetly. ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(11, "div", 1)(12, "div", 5)(13, "aside")(14, "div", 6)(15, "h3", 7);
        i02.\u0275\u0275text(16, "Category");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(17, "div", 8);
        i02.\u0275\u0275repeaterCreate(18, ShopComponent_For_19_Template, 5, 4, "button", 9, _forTrack0);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(20, "div", 6)(21, "h3", 7);
        i02.\u0275\u0275text(22, "Sort by");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(23, "select", 10);
        i02.\u0275\u0275controlCreate();
        i02.\u0275\u0275twoWayListener("ngModelChange", function ShopComponent_Template_select_ngModelChange_23_listener($event) {
          i02.\u0275\u0275twoWayBindingSet(ctx.sortByValue, $event) || (ctx.sortByValue = $event);
          return $event;
        });
        i02.\u0275\u0275listener("change", function ShopComponent_Template_select_change_23_listener() {
          return ctx.onSortChange();
        });
        i02.\u0275\u0275elementStart(24, "option", 11);
        i02.\u0275\u0275text(25, "Featured");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(26, "option", 12);
        i02.\u0275\u0275text(27, "Best Selling");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(28, "option", 13);
        i02.\u0275\u0275text(29, "New Arrivals");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(30, "option", 14);
        i02.\u0275\u0275text(31, "Price: Low to High");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(32, "option", 15);
        i02.\u0275\u0275text(33, "Price: High to Low");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(34, "option", 16);
        i02.\u0275\u0275text(35, "Top Rated");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(36, "div", 17)(37, "div", 18);
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(38, "svg", 19);
        i02.\u0275\u0275element(39, "path", 20)(40, "rect", 21)(41, "circle", 22)(42, "circle", 23);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(43, "span");
        i02.\u0275\u0275text(44, "Discreet nationwide delivery");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(45, "div", 18);
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(46, "svg", 19);
        i02.\u0275\u0275element(47, "path", 24)(48, "path", 25);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(49, "span");
        i02.\u0275\u0275text(50, "Secure checkout always");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(51, "div", 18);
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(52, "svg", 19);
        i02.\u0275\u0275element(53, "path", 26);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(54, "span");
        i02.\u0275\u0275text(55, "NAFDAC-conscious products");
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275elementStart(56, "main")(57, "div", 27)(58, "p", 28)(59, "strong", 29);
        i02.\u0275\u0275text(60);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(61, " products ");
        i02.\u0275\u0275conditionalCreate(62, ShopComponent_Conditional_62_Template, 3, 1);
        i02.\u0275\u0275conditionalCreate(63, ShopComponent_Conditional_63_Template, 4, 1);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(64, "div", 30)(65, "div", 31);
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(66, "svg", 32);
        i02.\u0275\u0275element(67, "circle", 33)(68, "path", 34);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(69, "input", 35);
        i02.\u0275\u0275listener("input", function ShopComponent_Template_input_input_69_listener($event) {
          return ctx.onSearch($event);
        });
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275conditionalCreate(70, ShopComponent_Conditional_70_Template, 3, 0, "div", 36)(71, ShopComponent_Conditional_71_Template, 10, 0, "div", 37);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275conditionalCreate(72, ShopComponent_Conditional_72_Template, 4, 1, "div", 38);
        i02.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(18);
        i02.\u0275\u0275repeater(ctx.categories);
        i02.\u0275\u0275advance(5);
        i02.\u0275\u0275twoWayProperty("ngModel", ctx.sortByValue);
        i02.\u0275\u0275control();
        i02.\u0275\u0275advance(37);
        i02.\u0275\u0275textInterpolate(ctx.products().length);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275conditional(ctx.selectedCategory() !== "all" ? 62 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.searchQuery() ? 63 : -1);
        i02.\u0275\u0275advance(6);
        i02.\u0275\u0275property("value", ctx.searchQuery());
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.products().length > 0 ? 70 : 71);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275conditional(ctx.notice() ? 72 : -1);
      }
    }, dependencies: [RouterLink, CommonModule, FormsModule, i1.NgSelectOption, i1.\u0275NgSelectMultipleOption, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgModel], styles: ["\n.product-img-ph[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 220px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--%NS%muted),\n      var(--%NS%accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: var(--%NS%font-display);\n  font-size: 3rem;\n  font-weight: 600;\n  color: var(--%NS%xyraa-burgundy);\n  opacity: 0.45;\n}\n/*# sourceMappingURL=shop.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(ShopComponent, [{
    type: Component,
    args: [{ selector: "app-shop", standalone: true, imports: [RouterLink, CommonModule, FormsModule], template: `<div>
  <!-- Page Header -->
  <div style="background:var(--secondary);padding:52px 0 44px;">
    <div class="wrap">
      <span class="eyebrow">Our collection</span>
      <h1 style="font-size:clamp(36px,4vw,54px);line-height:1.1;margin:12px 0 14px;">Everything for confidence,<br/>wellness &amp; connection</h1>
      <p style="color:var(--muted-foreground);max-width:580px;font-size:16px;line-height:1.7;">
        Explore the full XYRAA range \u2014 premium intimate wellness and personal care, delivered discreetly.
      </p>
    </div>
  </div>

  <div class="wrap">
    <div class="shop-layout" style="padding-block:40px 80px;">

      <!-- ===== SIDEBAR FILTERS ===== -->
      <aside>
        <div style="margin-bottom:32px;">
          <h3 style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;color:var(--muted-foreground);margin-bottom:12px;">Category</h3>
          <div style="display:flex;flex-direction:column;gap:4px;">
            @for (cat of categories; track cat.id) {
              <button class="filter-btn" [class.active]="selectedCategory() === cat.id" (click)="setCategory(cat.id)">
                <span style="display:flex;align-items:center;justify-content:space-between;width:100%;">
                  <span>{{ cat.label }}</span>
                  @if (selectedCategory() === cat.id) {
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  }
                </span>
              </button>
            }
          </div>
        </div>

        <div style="margin-bottom:32px;">
          <h3 style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.1em;color:var(--muted-foreground);margin-bottom:12px;">Sort by</h3>
          <select style="width:100%;height:40px;padding:0 12px;border:1px solid var(--border);border-radius:4px;background:var(--card);font-family:var(--font-sans);font-size:13px;color:var(--foreground);cursor:pointer;outline:none;" [(ngModel)]="sortByValue" (change)="onSortChange()">
            <option value="featured">Featured</option>
            <option value="bestselling">Best Selling</option>
            <option value="newest">New Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <!-- Trust Badges -->
        <div style="background:var(--muted);border-radius:8px;padding:20px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;align-items:center;gap:10px;font-size:12px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/><rect width="7" height="7" x="14" y="10" rx="1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
            <span>Discreet nationwide delivery</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;font-size:12px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            <span>Secure checkout always</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px;font-size:12px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
            <span>NAFDAC-conscious products</span>
          </div>
        </div>
      </aside>

      <!-- ===== PRODUCT GRID ===== -->
      <main>
        <!-- Toolbar -->
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;flex-wrap:wrap;gap:12px;">
          <p style="font-size:13px;color:var(--muted-foreground);">
            <strong style="color:var(--foreground);">{{ products().length }}</strong> products
            @if (selectedCategory() !== 'all') { in <strong style="color:#5F0819;">{{ categoryLabel(selectedCategory()) }}</strong> }
            @if (searchQuery()) { for "<strong>{{ searchQuery() }}</strong>" }
          </p>

          <!-- Mobile Filter Toggle -->
          <div style="display:flex;gap:10px;align-items:center;">
            <!-- Search inline -->
            <div style="position:relative;">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--muted-foreground);"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input
                type="search"
                [value]="searchQuery()"
                (input)="onSearch($event)"
                placeholder="Search catalog..."
                style="height:38px;padding:0 12px 0 32px;border:1px solid var(--border);border-radius:4px;background:var(--card);font-family:var(--font-sans);font-size:13px;color:var(--foreground);width:220px;outline:none;"
              />
            </div>
          </div>
        </div>

        @if (products().length > 0) {
          <div class="product-grid">
            @for (p of products(); track p.slug) {
              <article class="product-card">
                <div class="product-media">
                  @if (p.badge) { <span class="badge">{{ p.badge }}</span> }
                  <button type="button" class="wish" [class.is-wished]="isWished(p.slug)" (click)="toggleWish(p)" [attr.aria-label]="'Save ' + p.name">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" [attr.fill]="isWished(p.slug) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  </button>
                  <a [routerLink]="['/product', p.slug]" class="product-card-link">
                    <img [src]="productImage(p)" [alt]="p.name" class="product-card-img" style="width:100%;height:100%;object-fit:cover;aspect-ratio:1;display:block;" />
                  </a>
                </div>
                <div class="product-info">
                  <div class="rating">\u2605\u2605\u2605\u2605\u2605 <span>{{ p.rating }}</span> <span style="color:var(--muted-foreground);font-size:10px;">({{ p.reviews }})</span></div>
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
        } @else {
          <div style="text-align:center;padding:80px 20px;background:var(--muted);border-radius:8px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto 16px;color:var(--muted-foreground)"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <h3 style="font:24px var(--font-display);margin-bottom:8px;">No products found</h3>
            <p style="color:var(--muted-foreground);margin-bottom:20px;">Try adjusting your filters or search terms.</p>
            <button type="button" class="btn btn-primary" (click)="resetFilters()">Clear all filters</button>
          </div>
        }
      </main>
    </div>
  </div>

  <!-- Cart notice toast -->
  @if (notice()) {
    <div class="notice" role="status">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      {{ notice() }}
    </div>
  }
</div>
`, styles: ["/* projects/shop/src/app/shop/shop.component.css */\n.product-img-ph {\n  width: 100%;\n  min-height: 220px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--muted),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: var(--font-display);\n  font-size: 3rem;\n  font-weight: 600;\n  color: var(--xyraa-burgundy);\n  opacity: 0.45;\n}\n/*# sourceMappingURL=shop.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(ShopComponent, { className: "ShopComponent", filePath: "projects/shop/src/app/shop/shop.component.ts", lineNumber: 16 });
})();

// projects/shop/src/app/product-detail/product-detail.component.ts
import { Component as Component2, signal as signal3, inject as inject2 } from "@angular/core";
import { ActivatedRoute as ActivatedRoute2, RouterLink as RouterLink2 } from "@angular/router";
import { CommonModule as CommonModule2 } from "@angular/common";
import * as i03 from "@angular/core";
var _c02 = () => [1, 2, 3, 4, 5];
var _c1 = (a0, a1, a2, a3, a4) => ({ product: a0, slug: a1, quantity: a2, price: a3, category: a4 });
var _c2 = (a0) => ["/product", a0];
var _forTrack02 = ($index, $item) => $item.slug;
function ProductDetailComponent_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "span", 13);
    i03.\u0275\u0275text(1);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r2 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate(p_r2.badge);
  }
}
function ProductDetailComponent_Conditional_1_For_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275elementStart(0, "button", 74);
    i03.\u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_For_21_Template_button_click_0_listener() {
      const img_r4 = i03.\u0275\u0275restoreView(_r3).$implicit;
      const ctx_r4 = i03.\u0275\u0275nextContext(2);
      return i03.\u0275\u0275resetView(ctx_r4.setImage(img_r4));
    });
    i03.\u0275\u0275element(1, "img", 14);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const img_r4 = ctx.$implicit;
    const p_r2 = i03.\u0275\u0275nextContext();
    const ctx_r4 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275styleProp("border-color", ctx_r4.selectedImage() === img_r4 ? "#5F0819" : "var(--border)");
    i03.\u0275\u0275advance();
    i03.\u0275\u0275property("src", img_r4)("alt", p_r2.name);
  }
}
function ProductDetailComponent_Conditional_1_For_30_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(0, "svg", 21);
    i03.\u0275\u0275element(1, "polygon", 75);
    i03.\u0275\u0275elementEnd();
  }
}
function ProductDetailComponent_Conditional_1_For_101_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "li", 64);
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(1, "svg", 76);
    i03.\u0275\u0275element(2, "polyline", 77);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275namespaceHTML();
    i03.\u0275\u0275elementStart(3, "span");
    i03.\u0275\u0275text(4);
    i03.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const feat_r6 = ctx.$implicit;
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275textInterpolate(feat_r6);
  }
}
function ProductDetailComponent_Conditional_1_Conditional_118_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 70)(1, "div")(2, "span");
    i03.\u0275\u0275text(3, "Product");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(4, "strong");
    i03.\u0275\u0275text(5);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(6, "div")(7, "span");
    i03.\u0275\u0275text(8, "Category");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(9, "strong");
    i03.\u0275\u0275text(10);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(11, "div")(12, "span");
    i03.\u0275\u0275text(13, "Availability");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(14, "strong");
    i03.\u0275\u0275text(15, "In stock and ready to dispatch");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(16, "div")(17, "span");
    i03.\u0275\u0275text(18, "Packaging");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(19, "strong");
    i03.\u0275\u0275text(20, "100% plain unmarked outer packaging");
    i03.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r2 = i03.\u0275\u0275nextContext();
    const ctx_r4 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance(5);
    i03.\u0275\u0275textInterpolate(p_r2.name);
    i03.\u0275\u0275advance(5);
    i03.\u0275\u0275textInterpolate(ctx_r4.categoryLabel(p_r2.category));
  }
}
function ProductDetailComponent_Conditional_1_Conditional_119_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "p");
    i03.\u0275\u0275text(1);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r2 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate1("", p_r2.description || p_r2.descriptor, ". Designed for everyday comfort, confidence and discreet personal care.");
  }
}
function ProductDetailComponent_Conditional_1_Conditional_120_For_2_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "li");
    i03.\u0275\u0275text(1);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const feature_r7 = ctx.$implicit;
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate1("\u2713 ", feature_r7);
  }
}
function ProductDetailComponent_Conditional_1_Conditional_120_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "ul", 71);
    i03.\u0275\u0275repeaterCreate(1, ProductDetailComponent_Conditional_1_Conditional_120_For_2_Template, 2, 1, "li", null, i03.\u0275\u0275repeaterTrackByIdentity);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = i03.\u0275\u0275nextContext(2);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275repeater(ctx_r4.features);
  }
}
function ProductDetailComponent_Conditional_1_Conditional_121_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275elementStart(0, "article", 82)(1, "div", 83)(2, "a", 84);
    i03.\u0275\u0275element(3, "img", 85);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(4, "div", 86)(5, "div", 87);
    i03.\u0275\u0275text(6, "\u2605\u2605\u2605\u2605\u2605 ");
    i03.\u0275\u0275elementStart(7, "span");
    i03.\u0275\u0275text(8);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(9, "a", 84)(10, "h3", 88);
    i03.\u0275\u0275text(11);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(12, "p", 89);
    i03.\u0275\u0275text(13);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(14, "div", 90)(15, "strong", 91);
    i03.\u0275\u0275text(16);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(17, "del", 92);
    i03.\u0275\u0275text(18);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(19, "button", 93);
    i03.\u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Conditional_121_For_11_Template_button_click_19_listener() {
      const rp_r9 = i03.\u0275\u0275restoreView(_r8).$implicit;
      const ctx_r4 = i03.\u0275\u0275nextContext(3);
      return i03.\u0275\u0275resetView(ctx_r4.cartService.addItem(rp_r9.slug, rp_r9.name, rp_r9.price, ctx_r4.productImage(rp_r9), rp_r9.category));
    });
    i03.\u0275\u0275text(20, " Add to cart ");
    i03.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const rp_r9 = ctx.$implicit;
    const ctx_r4 = i03.\u0275\u0275nextContext(3);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275property("routerLink", i03.\u0275\u0275pureFunction1(9, _c2, rp_r9.slug));
    i03.\u0275\u0275advance();
    i03.\u0275\u0275property("src", ctx_r4.productImage(rp_r9))("alt", rp_r9.name);
    i03.\u0275\u0275advance(5);
    i03.\u0275\u0275textInterpolate(rp_r9.rating);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275property("routerLink", i03.\u0275\u0275pureFunction1(11, _c2, rp_r9.slug));
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(rp_r9.name);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(rp_r9.descriptor);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(ctx_r4.money(rp_r9.price));
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(ctx_r4.money(rp_r9.original));
  }
}
function ProductDetailComponent_Conditional_1_Conditional_121_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 72)(1, "div", 78)(2, "div")(3, "span", 17);
    i03.\u0275\u0275text(4, "Complementary Care");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(5, "h2", 79);
    i03.\u0275\u0275text(6, "You may also like");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(7, "a", 80);
    i03.\u0275\u0275text(8, "View full collection \u2192");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(9, "div", 81);
    i03.\u0275\u0275repeaterCreate(10, ProductDetailComponent_Conditional_1_Conditional_121_For_11_Template, 21, 13, "article", 82, _forTrack02);
    i03.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r4 = i03.\u0275\u0275nextContext(2);
    i03.\u0275\u0275advance(10);
    i03.\u0275\u0275repeater(ctx_r4.relatedProducts());
  }
}
function ProductDetailComponent_Conditional_1_Conditional_122_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 73);
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(1, "svg", 94);
    i03.\u0275\u0275element(2, "polyline", 77);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275text(3);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r4 = i03.\u0275\u0275nextContext(2);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate1(" ", ctx_r4.notice(), " ");
  }
}
function ProductDetailComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275elementStart(0, "div", 1)(1, "div", 2)(2, "nav", 3)(3, "a", 4);
    i03.\u0275\u0275text(4, "Home");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(5, "svg", 5);
    i03.\u0275\u0275element(6, "path", 6);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275namespaceHTML();
    i03.\u0275\u0275elementStart(7, "a", 7);
    i03.\u0275\u0275text(8, "Shop");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(9, "svg", 5);
    i03.\u0275\u0275element(10, "path", 6);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275namespaceHTML();
    i03.\u0275\u0275elementStart(11, "span", 8);
    i03.\u0275\u0275text(12);
    i03.\u0275\u0275elementEnd()()()();
    i03.\u0275\u0275elementStart(13, "div", 9)(14, "div", 10)(15, "div", 11)(16, "div", 12);
    i03.\u0275\u0275conditionalCreate(17, ProductDetailComponent_Conditional_1_Conditional_17_Template, 2, 1, "span", 13);
    i03.\u0275\u0275element(18, "img", 14);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(19, "div", 15);
    i03.\u0275\u0275repeaterCreate(20, ProductDetailComponent_Conditional_1_For_21_Template, 2, 4, "button", 16, i03.\u0275\u0275repeaterTrackByIdentity);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(22, "div")(23, "span", 17);
    i03.\u0275\u0275text(24);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(25, "h1", 18);
    i03.\u0275\u0275text(26);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(27, "div", 19)(28, "div", 20);
    i03.\u0275\u0275repeaterCreate(29, ProductDetailComponent_Conditional_1_For_30_Template, 2, 0, "svg", 21, i03.\u0275\u0275repeaterTrackByIdentity);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(31, "span", 22);
    i03.\u0275\u0275text(32);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(33, "span", 23);
    i03.\u0275\u0275text(34);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(35, "div", 24)(36, "strong", 25);
    i03.\u0275\u0275text(37);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(38, "del", 26);
    i03.\u0275\u0275text(39);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(40, "span", 27);
    i03.\u0275\u0275text(41, " In Stock & Verified ");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(42, "p", 28);
    i03.\u0275\u0275text(43);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(44, "div", 29)(45, "div", 30)(46, "button", 31);
    i03.\u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_46_listener() {
      i03.\u0275\u0275restoreView(_r1);
      const ctx_r4 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r4.decreaseQty());
    });
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(47, "svg", 32);
    i03.\u0275\u0275element(48, "path", 33);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275namespaceHTML();
    i03.\u0275\u0275elementStart(49, "span");
    i03.\u0275\u0275text(50);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(51, "button", 34);
    i03.\u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_51_listener() {
      i03.\u0275\u0275restoreView(_r1);
      const ctx_r4 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r4.increaseQty());
    });
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(52, "svg", 32);
    i03.\u0275\u0275element(53, "path", 35);
    i03.\u0275\u0275elementEnd()()();
    i03.\u0275\u0275namespaceHTML();
    i03.\u0275\u0275elementStart(54, "button", 36);
    i03.\u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_54_listener() {
      i03.\u0275\u0275restoreView(_r1);
      const ctx_r4 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r4.addToCart());
    });
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(55, "svg", 37);
    i03.\u0275\u0275element(56, "path", 38)(57, "line", 39)(58, "path", 40);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275text(59);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275namespaceHTML();
    i03.\u0275\u0275elementStart(60, "button", 41);
    i03.\u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_60_listener() {
      i03.\u0275\u0275restoreView(_r1);
      const ctx_r4 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r4.toggleWish());
    });
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(61, "svg", 42);
    i03.\u0275\u0275element(62, "path", 43);
    i03.\u0275\u0275elementEnd()()();
    i03.\u0275\u0275namespaceHTML();
    i03.\u0275\u0275elementStart(63, "div", 44)(64, "a", 45);
    i03.\u0275\u0275text(65, "Request a quote");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(66, "a", 46);
    i03.\u0275\u0275text(67, "WhatsApp");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(68, "div", 47)(69, "div", 48);
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(70, "svg", 49);
    i03.\u0275\u0275element(71, "rect", 50)(72, "path", 51);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275namespaceHTML();
    i03.\u0275\u0275elementStart(73, "div", 52);
    i03.\u0275\u0275text(74, "Plain Carton");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(75, "div", 53);
    i03.\u0275\u0275text(76, "Zero branding outside");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(77, "div", 48);
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(78, "svg", 49);
    i03.\u0275\u0275element(79, "path", 54)(80, "path", 55);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275namespaceHTML();
    i03.\u0275\u0275elementStart(81, "div", 52);
    i03.\u0275\u0275text(82, "Secure Escrow");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(83, "div", 53);
    i03.\u0275\u0275text(84, "256-bit encrypted");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(85, "div", 48);
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(86, "svg", 49);
    i03.\u0275\u0275element(87, "circle", 56)(88, "path", 57)(89, "path", 58)(90, "path", 59)(91, "path", 60);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275namespaceHTML();
    i03.\u0275\u0275elementStart(92, "div", 52);
    i03.\u0275\u0275text(93, "Fast Dispatch");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(94, "div", 53);
    i03.\u0275\u0275text(95, "Dispatched in 24h");
    i03.\u0275\u0275elementEnd()()();
    i03.\u0275\u0275elementStart(96, "div", 61)(97, "h3", 62);
    i03.\u0275\u0275text(98, "Key Highlights");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(99, "ul", 63);
    i03.\u0275\u0275repeaterCreate(100, ProductDetailComponent_Conditional_1_For_101_Template, 5, 1, "li", 64, i03.\u0275\u0275repeaterTrackByIdentity);
    i03.\u0275\u0275elementEnd()()()();
    i03.\u0275\u0275elementStart(102, "section", 65)(103, "div", 66)(104, "span", 17);
    i03.\u0275\u0275text(105, "Product Information");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(106, "h2");
    i03.\u0275\u0275text(107, "Everything you need to know.");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(108, "div", 67)(109, "button", 68);
    i03.\u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_109_listener() {
      i03.\u0275\u0275restoreView(_r1);
      const ctx_r4 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r4.setTab("details"));
    });
    i03.\u0275\u0275text(110, "Details");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(111, "button", 68);
    i03.\u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_111_listener() {
      i03.\u0275\u0275restoreView(_r1);
      const ctx_r4 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r4.setTab("description"));
    });
    i03.\u0275\u0275text(112, "Description");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(113, "button", 68);
    i03.\u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_113_listener() {
      i03.\u0275\u0275restoreView(_r1);
      const ctx_r4 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r4.setTab("features"));
    });
    i03.\u0275\u0275text(114, "Features");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(115, "button", 68);
    i03.\u0275\u0275listener("click", function ProductDetailComponent_Conditional_1_Template_button_click_115_listener() {
      i03.\u0275\u0275restoreView(_r1);
      const ctx_r4 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r4.setTab("benefits"));
    });
    i03.\u0275\u0275text(116, "Benefits");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(117, "div", 69);
    i03.\u0275\u0275conditionalCreate(118, ProductDetailComponent_Conditional_1_Conditional_118_Template, 21, 2, "div", 70)(119, ProductDetailComponent_Conditional_1_Conditional_119_Template, 2, 1, "p")(120, ProductDetailComponent_Conditional_1_Conditional_120_Template, 3, 0, "ul", 71);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275conditionalCreate(121, ProductDetailComponent_Conditional_1_Conditional_121_Template, 12, 0, "div", 72);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275conditionalCreate(122, ProductDetailComponent_Conditional_1_Conditional_122_Template, 4, 1, "div", 73);
  }
  if (rf & 2) {
    const p_r2 = ctx;
    const ctx_r4 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance(12);
    i03.\u0275\u0275textInterpolate(p_r2.name);
    i03.\u0275\u0275advance(5);
    i03.\u0275\u0275conditional(p_r2.badge ? 17 : -1);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275property("src", ctx_r4.selectedImage() || ctx_r4.productImage(p_r2))("alt", p_r2.name);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275repeater(ctx_r4.gallery());
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275textInterpolate(ctx_r4.categoryLabel(p_r2.category));
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(p_r2.name);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275repeater(i03.\u0275\u0275pureFunction0(30, _c02));
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(p_r2.rating);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate1("(", p_r2.reviews, " verified reviews)");
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(ctx_r4.money(p_r2.price));
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(ctx_r4.money(p_r2.original));
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275textInterpolate1(" ", p_r2.descriptor, ". Formulated with pharmaceutical precision and designed for sensual confidence. 100% body-safe and dermatologically verified for gentle everyday intimacy. ");
    i03.\u0275\u0275advance(7);
    i03.\u0275\u0275textInterpolate(ctx_r4.qty());
    i03.\u0275\u0275advance(9);
    i03.\u0275\u0275textInterpolate1(" Add to cart \u2014 ", ctx_r4.money(p_r2.price * ctx_r4.qty()), " ");
    i03.\u0275\u0275advance();
    i03.\u0275\u0275classProp("is-wished", ctx_r4.isWished());
    i03.\u0275\u0275attribute("aria-label", "Save " + p_r2.name);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275attribute("fill", ctx_r4.isWished() ? "currentColor" : "none");
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275property("queryParams", i03.\u0275\u0275pureFunction5(31, _c1, p_r2.name, p_r2.slug, ctx_r4.qty(), p_r2.price, p_r2.category));
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275property("href", "https://wa.me/?text=" + ctx_r4.encodeURIComponent("Hello XYRAA, I would like to enquire about " + p_r2.name), i03.\u0275\u0275sanitizeUrl);
    i03.\u0275\u0275advance(34);
    i03.\u0275\u0275repeater(ctx_r4.features);
    i03.\u0275\u0275advance(9);
    i03.\u0275\u0275classProp("active", ctx_r4.activeTab() === "details");
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275classProp("active", ctx_r4.activeTab() === "description");
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275classProp("active", ctx_r4.activeTab() === "features");
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275classProp("active", ctx_r4.activeTab() === "benefits");
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275conditional(ctx_r4.activeTab() === "details" ? 118 : ctx_r4.activeTab() === "description" ? 119 : 120);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275conditional(ctx_r4.relatedProducts().length > 0 ? 121 : -1);
    i03.\u0275\u0275advance();
    i03.\u0275\u0275conditional(ctx_r4.notice() ? 122 : -1);
  }
}
function ProductDetailComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 0);
    i03.\u0275\u0275namespaceSVG();
    i03.\u0275\u0275elementStart(1, "svg", 95);
    i03.\u0275\u0275element(2, "circle", 56)(3, "line", 96)(4, "line", 97);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275namespaceHTML();
    i03.\u0275\u0275elementStart(5, "h3", 98);
    i03.\u0275\u0275text(6, "Product not found");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(7, "p", 99);
    i03.\u0275\u0275text(8, "The product you're looking for doesn't exist or may have been removed.");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(9, "a", 100);
    i03.\u0275\u0275text(10, "Back to Shop");
    i03.\u0275\u0275elementEnd()();
  }
}
var ProductDetailComponent = class _ProductDetailComponent {
  constructor() {
    this.productService = inject2(ProductService);
    this.cartService = inject2(CartService);
    this.wishlistService = inject2(WishlistService);
    this.route = inject2(ActivatedRoute2);
    this.money = money;
    this.categoryLabel = categoryLabel;
    this.productImage = productImage;
    this.encodeURIComponent = encodeURIComponent;
    this.product = signal3(
      null,
      ...ngDevMode ? [{ debugName: "product" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedImage = signal3(
      "",
      ...ngDevMode ? [{ debugName: "selectedImage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.gallery = signal3(
      [],
      ...ngDevMode ? [{ debugName: "gallery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.activeTab = signal3(
      "details",
      ...ngDevMode ? [{ debugName: "activeTab" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.qty = signal3(
      1,
      ...ngDevMode ? [{ debugName: "qty" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.notice = signal3(
      "",
      ...ngDevMode ? [{ debugName: "notice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.relatedProducts = signal3(
      [],
      ...ngDevMode ? [{ debugName: "relatedProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.features = [
      "NAFDAC-conscious formulation",
      "Body-safe medical-grade ingredients",
      "Dermatologically tested & balanced",
      "Discreet unmarked plain packaging",
      "Manufactured to international ISO standards"
    ];
    this.trustBadges = [
      { icon: "truck", label: "Discreet Delivery" },
      { icon: "shield", label: "Secure Payment" },
      { icon: "star", label: "Premium Quality" }
    ];
  }
  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get("slug") || "";
      const p = this.productService.getBySlug(slug) || null;
      this.product.set(p);
      if (p) {
        const imgs = galleryImages(p);
        this.gallery.set(imgs);
        this.selectedImage.set(imgs[0]);
        this.relatedProducts.set(PRODUCTS.filter((rp) => rp.category === p.category && rp.slug !== p.slug).slice(0, 4));
      }
    });
  }
  setImage(img) {
    this.selectedImage.set(img);
  }
  setTab(tab) {
    this.activeTab.set(tab);
  }
  increaseQty() {
    this.qty.update((v) => v + 1);
  }
  decreaseQty() {
    this.qty.update((v) => Math.max(1, v - 1));
  }
  addToCart() {
    const p = this.product();
    if (!p)
      return;
    for (let i = 0; i < this.qty(); i++) {
      this.cartService.addItem(p.slug, p.name, p.price, this.productImage(p), p.category);
    }
    this.notice.set(`${this.qty()} \xD7 ${p.name} added to cart`);
    clearTimeout(this.noticeTimer);
    this.noticeTimer = setTimeout(() => this.notice.set(""), 2200);
  }
  isWished() {
    return this.wishlistService.isInWishlist(this.product()?.slug || "");
  }
  toggleWish() {
    const p = this.product();
    if (p)
      this.wishlistService.toggle(p.slug, p.name);
  }
  static {
    this.\u0275fac = function ProductDetailComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProductDetailComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _ProductDetailComponent, selectors: [["app-product-detail"]], decls: 3, vars: 1, consts: [[1, "wrap", 2, "padding", "80px 0", "text-align", "center"], [2, "background", "var(--card)", "border-bottom", "1px solid var(--border)"], [1, "wrap", 2, "padding-block", "16px"], [2, "font-size", "12px", "color", "var(--muted-foreground)", "display", "flex", "gap", "6px", "align-items", "center"], ["routerLink", "/", 1, "breadcrumb-link", 2, "color", "inherit", "text-decoration", "none", "transition", "color .15s ease"], ["xmlns", "http://www.w3.org/2000/svg", "width", "12", "height", "12", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "m9 18 6-6-6-6"], ["routerLink", "/shop", 1, "breadcrumb-link", 2, "color", "inherit", "text-decoration", "none", "transition", "color .15s ease"], [2, "color", "var(--foreground)", "font-weight", "600"], [1, "wrap", 2, "padding-top", "44px", "padding-bottom", "60px"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "56px", "align-items", "start", "margin-bottom", "64px"], [2, "position", "sticky", "top", "140px"], [2, "position", "relative", "border-radius", "12px", "overflow", "hidden", "background", "var(--muted)", "aspect-ratio", "1", "border", "1px solid var(--border)", "box-shadow", "0 2px 8px rgba(0,0,0,0.04)"], [1, "badge", 2, "position", "absolute", "top", "16px", "left", "16px", "z-index", "2"], [2, "width", "100%", "height", "100%", "object-fit", "cover", "display", "block", 3, "src", "alt"], [2, "display", "flex", "gap", "12px", "margin-top", "16px"], ["type", "button", 2, "width", "72px", "height", "72px", "border-radius", "8px", "overflow", "hidden", "border", "2px solid", "background", "var(--muted)", "cursor", "pointer", "padding", "0", "transition", "all .15s ease", 3, "border-color"], [1, "eyebrow"], [2, "font-size", "clamp(28px,3.5vw,42px)", "line-height", "1.15", "margin", "12px 0 16px", "font-family", "var(--font-display)", "color", "var(--foreground)"], [2, "display", "flex", "align-items", "center", "gap", "10px", "margin-bottom", "20px"], [2, "display", "flex", "gap", "2px", "color", "#5F0819"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "currentColor"], [2, "font-weight", "700", "font-size", "15px"], [2, "font-size", "13px", "color", "var(--muted-foreground)"], [2, "display", "flex", "align-items", "center", "gap", "12px", "margin-bottom", "22px"], [2, "font-size", "32px", "font-weight", "700", "color", "#5F0819", "font-family", "var(--font-display)"], [2, "font-size", "18px", "color", "var(--muted-foreground)"], [2, "background", "rgba(22,163,74,.1)", "color", "#16a34a", "font-size", "12px", "font-weight", "700", "padding", "3px 10px", "border-radius", "9999px"], [2, "font-size", "15px", "line-height", "1.7", "color", "var(--muted-foreground)", "margin-bottom", "28px"], [2, "display", "flex", "gap", "12px", "align-items", "center", "margin-bottom", "28px", "flex-wrap", "wrap"], [1, "quantity"], ["type", "button", "aria-label", "Decrease quantity", 1, "btn-qty", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M5 12h14"], ["type", "button", "aria-label", "Increase quantity", 1, "btn-qty", 3, "click"], ["d", "M12 5v14M5 12h14"], ["type", "button", 1, "btn", "btn-primary", "btn-lg", 2, "flex", "1", "min-width", "200px", "display", "flex", "align-items", "center", "justify-content", "center", "gap", "8px", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"], ["x1", "3", "x2", "21", "y1", "6", "y2", "6"], ["d", "M16 10a4 4 0 0 1-8 0"], ["type", "button", 1, "wish", 2, "width", "48px", "height", "48px", "border", "1px solid var(--border)", "border-radius", "var(--radius)", "background", "var(--card)", "display", "flex", "align-items", "center", "justify-content", "center", "cursor", "pointer", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "20", "height", "20", "viewBox", "0 0 24 24", "stroke", "currentColor", "stroke-width", "2"], ["d", "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"], [1, "product-secondary-actions"], ["routerLink", "/request-a-quote", 1, "btn", "btn-outline", 3, "queryParams"], ["target", "_blank", "rel", "noreferrer", 1, "btn", "btn-ghost", 3, "href"], [2, "display", "grid", "grid-template-columns", "repeat(3,1fr)", "gap", "12px", "margin-bottom", "32px"], [2, "background", "var(--muted)", "border-radius", "8px", "padding", "14px", "text-align", "center"], ["xmlns", "http://www.w3.org/2000/svg", "width", "20", "height", "20", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#5F0819", "stroke-width", "2", 2, "margin", "0 auto 6px"], ["width", "20", "height", "16", "x", "2", "y", "4", "rx", "2"], ["d", "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"], [2, "font-size", "11px", "font-weight", "700"], [2, "font-size", "10px", "color", "var(--muted-foreground)"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["d", "m9 12 2 2 4-4"], ["cx", "12", "cy", "12", "r", "10"], ["d", "m4.93 4.93 4.24 4.24"], ["d", "m14.83 9.17 4.24-4.24"], ["d", "m14.83 14.83 4.24 4.24"], ["d", "m9.17 14.83-4.24 4.24"], [2, "border-top", "1px solid var(--border)", "padding-top", "24px"], [2, "font-size", "12px", "font-weight", "800", "letter-spacing", ".1em", "text-transform", "uppercase", "color", "var(--muted-foreground)", "margin-bottom", "14px"], [2, "list-style", "none", "display", "flex", "flex-direction", "column", "gap", "10px", "padding", "0"], [2, "display", "flex", "align-items", "center", "gap", "10px", "font-size", "13px"], [1, "product-information"], [1, "product-information-heading"], ["role", "tablist", 1, "product-tabs"], ["type", "button", 3, "click"], [1, "product-tab-panel"], [1, "product-details-grid"], [1, "product-feature-list"], [2, "border-top", "1px solid var(--border)", "padding-top", "56px"], ["role", "status", 1, "notice"], ["type", "button", 2, "width", "72px", "height", "72px", "border-radius", "8px", "overflow", "hidden", "border", "2px solid", "background", "var(--muted)", "cursor", "pointer", "padding", "0", "transition", "all .15s ease", 3, "click"], ["points", "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#16a34a", "stroke-width", "2.5"], ["points", "20 6 9 17 4 12"], [1, "section-heading", 2, "margin-bottom", "28px"], [2, "font-size", "28px", "font-family", "var(--font-display)", "margin-top", "6px"], ["routerLink", "/shop", 1, "btn", "btn-ghost", 2, "font-size", "12px", "color", "#5F0819", "font-weight", "700"], [1, "product-grid", 2, "grid-template-columns", "repeat(4,1fr)", "gap", "24px"], [1, "product-card"], [1, "product-media"], [1, "product-card-link", 3, "routerLink"], [2, "width", "100%", "height", "100%", "object-fit", "cover", "aspect-ratio", "1", "display", "block", 3, "src", "alt"], [1, "product-info"], [1, "rating"], [2, "font-size", "14px", "font-weight", "600", "margin", "6px 0"], [2, "font-size", "12px", "color", "var(--muted-foreground)", "margin-bottom", "10px"], [1, "price", 2, "margin-bottom", "12px"], [2, "color", "#5F0819", "font-weight", "700"], [2, "font-size", "12px", "color", "var(--muted-foreground)", "margin-left", "6px"], ["type", "button", 1, "btn", "btn-primary", "add-button", 2, "width", "100%", "font-size", "12px", "height", "36px", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"], ["xmlns", "http://www.w3.org/2000/svg", "width", "48", "height", "48", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.5", 2, "margin", "0 auto 16px", "color", "var(--muted-foreground)"], ["x1", "12", "x2", "12", "y1", "8", "y2", "12"], ["x1", "12", "x2", "12.01", "y1", "16", "y2", "16"], [2, "font", "28px var(--font-display)", "margin-bottom", "10px"], [2, "color", "var(--muted-foreground)", "margin-bottom", "24px"], ["routerLink", "/shop", 1, "btn", "btn-primary"]], template: function ProductDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        i03.\u0275\u0275elementStart(0, "div");
        i03.\u0275\u0275conditionalCreate(1, ProductDetailComponent_Conditional_1_Template, 123, 37)(2, ProductDetailComponent_Conditional_2_Template, 11, 0, "div", 0);
        i03.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        i03.\u0275\u0275advance();
        i03.\u0275\u0275conditional((tmp_0_0 = ctx.product()) ? 1 : 2, tmp_0_0);
      }
    }, dependencies: [RouterLink2, CommonModule2], styles: ["\n.pdp-layout[_ngcontent-%COMP%] {\n  max-width: 1100px;\n  margin: 0 auto;\n}\n.pdp-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4rem;\n  align-items: start;\n}\n@media (max-width: 768px) {\n  .pdp-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n  }\n}\n.pdp-image[_ngcontent-%COMP%] {\n  position: relative;\n}\n.pdp-img-placeholder[_ngcontent-%COMP%] {\n  width: 100%;\n  aspect-ratio: 4/5;\n  background:\n    linear-gradient(\n      135deg,\n      color(xyz 0.056 0.028 0.009 / 0.078),\n      color(xyz 0.056 0.028 0.009 / 0.18));\n  border-radius: var(--%NS%radius);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: var(--%NS%font-display);\n  font-size: 6rem;\n  font-weight: 600;\n  color: var(--%NS%xyraa-burgundy);\n  opacity: 0.5;\n}\n.pdp-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 1rem;\n  left: 1rem;\n  background: var(--%NS%xyraa-burgundy);\n  color: white;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0.35rem 0.85rem;\n  border-radius: 999px;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.product-img-ph[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 180px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--%NS%muted),\n      var(--%NS%accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: var(--%NS%font-display);\n  font-size: 2.5rem;\n  font-weight: 600;\n  color: var(--%NS%xyraa-burgundy);\n  opacity: 0.45;\n}\n.product-secondary-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 28px;\n}\n.product-secondary-actions[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: .08em;\n  font-weight: 700;\n}\n.product-information[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--%NS%border);\n  padding-top: 54px;\n  margin-bottom: 64px;\n}\n.product-information-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font: 500 32px/1.1 var(--%NS%font-display);\n  margin: 8px 0 24px;\n}\n.product-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  border-bottom: 1px solid var(--%NS%border);\n  overflow: auto;\n}\n.product-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: 0;\n  border-bottom: 2px solid transparent;\n  background: transparent;\n  padding: 12px 18px;\n  color: var(--%NS%muted-foreground);\n  font: 700 11px var(--%NS%font-sans);\n  letter-spacing: .1em;\n  text-transform: uppercase;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.product-tabs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n  border-bottom-color: var(--%NS%primary);\n}\n.product-tab-panel[_ngcontent-%COMP%] {\n  padding: 28px 0;\n  color: var(--%NS%muted-foreground);\n  font-size: 14px;\n  line-height: 1.8;\n}\n.product-details-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 20px;\n}\n.product-details-grid[_ngcontent-%COMP%]   div[_ngcontent-%COMP%] {\n  padding: 18px;\n  background: var(--%NS%muted);\n  border-radius: var(--%NS%radius);\n}\n.product-details-grid[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 10px;\n  text-transform: uppercase;\n  letter-spacing: .1em;\n  font-weight: 800;\n  margin-bottom: 5px;\n}\n.product-details-grid[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: var(--%NS%foreground);\n  font-size: 13px;\n}\n.product-feature-list[_ngcontent-%COMP%] {\n  list-style: none;\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n  color: var(--%NS%foreground);\n  padding: 0;\n}\n.product-feature-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 14px;\n  background: var(--%NS%muted);\n  border-radius: var(--%NS%radius);\n}\n@media (max-width: 640px) {\n  .product-details-grid[_ngcontent-%COMP%], \n   .product-feature-list[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .product-information-heading[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n    font-size: 26px;\n  }\n}\n/*# sourceMappingURL=product-detail.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(ProductDetailComponent, [{
    type: Component2,
    args: [{ selector: "app-product-detail", standalone: true, imports: [RouterLink2, CommonModule2], template: `<div>
  @if (product(); as p) {
    <!-- Breadcrumb -->
    <div style="background:var(--card);border-bottom:1px solid var(--border);">
      <div class="wrap" style="padding-block:16px;">
        <nav style="font-size:12px;color:var(--muted-foreground);display:flex;gap:6px;align-items:center;">
          <a routerLink="/" style="color:inherit;text-decoration:none;transition:color .15s ease;" class="breadcrumb-link">Home</a>
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
          <a routerLink="/shop" style="color:inherit;text-decoration:none;transition:color .15s ease;" class="breadcrumb-link">Shop</a>
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
          <span style="color:var(--foreground);font-weight:600;">{{ p.name }}</span>
        </nav>
      </div>
    </div>

    <div class="wrap" style="padding-top:44px;padding-bottom:60px;">
      <!-- PDP Grid -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start;margin-bottom:64px;">

        <!-- Product Image Gallery -->
        <div style="position:sticky;top:140px;">
          <div style="position:relative;border-radius:12px;overflow:hidden;background:var(--muted);aspect-ratio:1;border:1px solid var(--border);box-shadow:0 2px 8px rgba(0,0,0,0.04);">
            @if (p.badge) {
              <span class="badge" style="position:absolute;top:16px;left:16px;z-index:2;">{{ p.badge }}</span>
            }
            <img [src]="selectedImage() || productImage(p)" [alt]="p.name" style="width:100%;height:100%;object-fit:cover;display:block;" />
          </div>

          <!-- Thumbnail strip -->
          <div style="display:flex;gap:12px;margin-top:16px;">
            @for (img of gallery(); track img) {
              <button
                type="button"
                (click)="setImage(img)"
                [style.border-color]="selectedImage() === img ? '#5F0819' : 'var(--border)'"
                style="width:72px;height:72px;border-radius:8px;overflow:hidden;border:2px solid;background:var(--muted);cursor:pointer;padding:0;transition:all .15s ease;"
              >
                <img [src]="img" [alt]="p.name" style="width:100%;height:100%;object-fit:cover;display:block;" />
              </button>
            }
          </div>
        </div>

        <!-- Product Info -->
        <div>
          <span class="eyebrow">{{ categoryLabel(p.category) }}</span>
          <h1 style="font-size:clamp(28px,3.5vw,42px);line-height:1.15;margin:12px 0 16px;font-family:var(--font-display);color:var(--foreground);">{{ p.name }}</h1>

          <!-- Rating -->
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;">
            <div style="display:flex;gap:2px;color:#5F0819;">
              @for (s of [1,2,3,4,5]; track s) {
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              }
            </div>
            <span style="font-weight:700;font-size:15px;">{{ p.rating }}</span>
            <span style="font-size:13px;color:var(--muted-foreground);">({{ p.reviews }} verified reviews)</span>
          </div>

          <!-- Price -->
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:22px;">
            <strong style="font-size:32px;font-weight:700;color:#5F0819;font-family:var(--font-display);">{{ money(p.price) }}</strong>
            <del style="font-size:18px;color:var(--muted-foreground);">{{ money(p.original) }}</del>
            <span style="background:rgba(22,163,74,.1);color:#16a34a;font-size:12px;font-weight:700;padding:3px 10px;border-radius:9999px;">
              In Stock & Verified
            </span>
          </div>

          <p style="font-size:15px;line-height:1.7;color:var(--muted-foreground);margin-bottom:28px;">
            {{ p.descriptor }}. Formulated with pharmaceutical precision and designed for sensual confidence. 100% body-safe and dermatologically verified for gentle everyday intimacy.
          </p>

          <!-- Actions: Qty + Add to Cart + Wish -->
          <div style="display:flex;gap:12px;align-items:center;margin-bottom:28px;flex-wrap:wrap;">
            <div class="quantity">
              <button type="button" class="btn-qty" (click)="decreaseQty()" aria-label="Decrease quantity">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>
              </button>
              <span>{{ qty() }}</span>
              <button type="button" class="btn-qty" (click)="increaseQty()" aria-label="Increase quantity">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
              </button>
            </div>

            <button type="button" class="btn btn-primary btn-lg" style="flex:1;min-width:200px;display:flex;align-items:center;justify-content:center;gap:8px;" (click)="addToCart()">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              Add to cart \u2014 {{ money(p.price * qty()) }}
            </button>

            <button type="button" class="wish" [class.is-wished]="isWished()" (click)="toggleWish()" [attr.aria-label]="'Save ' + p.name" style="width:48px;height:48px;border:1px solid var(--border);border-radius:var(--radius);background:var(--card);display:flex;align-items:center;justify-content:center;cursor:pointer;">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" [attr.fill]="isWished() ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>

          <div class="product-secondary-actions">
            <a routerLink="/request-a-quote" [queryParams]="{ product: p.name, slug: p.slug, quantity: qty(), price: p.price, category: p.category }" class="btn btn-outline">Request a quote</a>
            <a [href]="'https://wa.me/?text=' + encodeURIComponent('Hello XYRAA, I would like to enquire about ' + p.name)" target="_blank" rel="noreferrer" class="btn btn-ghost">WhatsApp</a>
          </div>

          <!-- Trust Cards -->
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:32px;">
            <div style="background:var(--muted);border-radius:8px;padding:14px;text-align:center;">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2" style="margin:0 auto 6px;"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <div style="font-size:11px;font-weight:700;">Plain Carton</div>
              <div style="font-size:10px;color:var(--muted-foreground);">Zero branding outside</div>
            </div>
            <div style="background:var(--muted);border-radius:8px;padding:14px;text-align:center;">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2" style="margin:0 auto 6px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              <div style="font-size:11px;font-weight:700;">Secure Escrow</div>
              <div style="font-size:10px;color:var(--muted-foreground);">256-bit encrypted</div>
            </div>
            <div style="background:var(--muted);border-radius:8px;padding:14px;text-align:center;">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2" style="margin:0 auto 6px;"><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/></svg>
              <div style="font-size:11px;font-weight:700;">Fast Dispatch</div>
              <div style="font-size:10px;color:var(--muted-foreground);">Dispatched in 24h</div>
            </div>
          </div>

          <!-- Feature Bullets -->
          <div style="border-top:1px solid var(--border);padding-top:24px;">
            <h3 style="font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--muted-foreground);margin-bottom:14px;">Key Highlights</h3>
            <ul style="list-style:none;display:flex;flex-direction:column;gap:10px;padding:0;">
              @for (feat of features; track feat) {
                <li style="display:flex;align-items:center;gap:10px;font-size:13px;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>{{ feat }}</span>
                </li>
              }
            </ul>
          </div>
        </div>

      </div>

      <section class="product-information">
        <div class="product-information-heading"><span class="eyebrow">Product Information</span><h2>Everything you need to know.</h2></div>
        <div class="product-tabs" role="tablist">
          <button type="button" [class.active]="activeTab() === 'details'" (click)="setTab('details')">Details</button>
          <button type="button" [class.active]="activeTab() === 'description'" (click)="setTab('description')">Description</button>
          <button type="button" [class.active]="activeTab() === 'features'" (click)="setTab('features')">Features</button>
          <button type="button" [class.active]="activeTab() === 'benefits'" (click)="setTab('benefits')">Benefits</button>
        </div>
        <div class="product-tab-panel">
          @if (activeTab() === 'details') {
            <div class="product-details-grid"><div><span>Product</span><strong>{{ p.name }}</strong></div><div><span>Category</span><strong>{{ categoryLabel(p.category) }}</strong></div><div><span>Availability</span><strong>In stock and ready to dispatch</strong></div><div><span>Packaging</span><strong>100% plain unmarked outer packaging</strong></div></div>
          } @else if (activeTab() === 'description') {
            <p>{{ p.description || p.descriptor }}. Designed for everyday comfort, confidence and discreet personal care.</p>
          } @else {
            <ul class="product-feature-list">@for (feature of features; track feature) { <li>\u2713 {{ feature }}</li> }</ul>
          }
        </div>
      </section>

      <!-- Related Products -->
      @if (relatedProducts().length > 0) {
        <div style="border-top:1px solid var(--border);padding-top:56px;">
          <div class="section-heading" style="margin-bottom:28px;">
            <div>
              <span class="eyebrow">Complementary Care</span>
              <h2 style="font-size:28px;font-family:var(--font-display);margin-top:6px;">You may also like</h2>
            </div>
            <a routerLink="/shop" class="btn btn-ghost" style="font-size:12px;color:#5F0819;font-weight:700;">View full collection \u2192</a>
          </div>

          <div class="product-grid" style="grid-template-columns:repeat(4,1fr);gap:24px;">
            @for (rp of relatedProducts(); track rp.slug) {
              <article class="product-card">
                <div class="product-media">
                  <a [routerLink]="['/product', rp.slug]" class="product-card-link">
                    <img [src]="productImage(rp)" [alt]="rp.name" style="width:100%;height:100%;object-fit:cover;aspect-ratio:1;display:block;" />
                  </a>
                </div>
                <div class="product-info">
                  <div class="rating">\u2605\u2605\u2605\u2605\u2605 <span>{{ rp.rating }}</span></div>
                  <a [routerLink]="['/product', rp.slug]" class="product-card-link">
                    <h3 style="font-size:14px;font-weight:600;margin:6px 0;">{{ rp.name }}</h3>
                  </a>
                  <p style="font-size:12px;color:var(--muted-foreground);margin-bottom:10px;">{{ rp.descriptor }}</p>
                  <div class="price" style="margin-bottom:12px;">
                    <strong style="color:#5F0819;font-weight:700;">{{ money(rp.price) }}</strong>
                    <del style="font-size:12px;color:var(--muted-foreground);margin-left:6px;">{{ money(rp.original) }}</del>
                  </div>
                  <button type="button" class="btn btn-primary add-button" style="width:100%;font-size:12px;height:36px;" (click)="cartService.addItem(rp.slug, rp.name, rp.price, productImage(rp), rp.category)">
                    Add to cart
                  </button>
                </div>
              </article>
            }
          </div>
        </div>
      }
    </div>

    @if (notice()) {
      <div class="notice" role="status">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        {{ notice() }}
      </div>
    }

  } @else {
    <div class="wrap" style="padding:80px 0;text-align:center;">
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto 16px;color:var(--muted-foreground);"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>
      <h3 style="font:28px var(--font-display);margin-bottom:10px;">Product not found</h3>
      <p style="color:var(--muted-foreground);margin-bottom:24px;">The product you're looking for doesn't exist or may have been removed.</p>
      <a routerLink="/shop" class="btn btn-primary">Back to Shop</a>
    </div>
  }
</div>
`, styles: ["/* projects/shop/src/app/product-detail/product-detail.component.css */\n.pdp-layout {\n  max-width: 1100px;\n  margin: 0 auto;\n}\n.pdp-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 4rem;\n  align-items: start;\n}\n@media (max-width: 768px) {\n  .pdp-grid {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n  }\n}\n.pdp-image {\n  position: relative;\n}\n.pdp-img-placeholder {\n  width: 100%;\n  aspect-ratio: 4/5;\n  background:\n    linear-gradient(\n      135deg,\n      color(xyz 0.056 0.028 0.009 / 0.078),\n      color(xyz 0.056 0.028 0.009 / 0.18));\n  border-radius: var(--radius);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: var(--font-display);\n  font-size: 6rem;\n  font-weight: 600;\n  color: var(--xyraa-burgundy);\n  opacity: 0.5;\n}\n.pdp-badge {\n  position: absolute;\n  top: 1rem;\n  left: 1rem;\n  background: var(--xyraa-burgundy);\n  color: white;\n  font-size: 0.78rem;\n  font-weight: 700;\n  padding: 0.35rem 0.85rem;\n  border-radius: 999px;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n}\n.product-img-ph {\n  width: 100%;\n  min-height: 180px;\n  background:\n    linear-gradient(\n      135deg,\n      var(--muted),\n      var(--accent));\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-family: var(--font-display);\n  font-size: 2.5rem;\n  font-weight: 600;\n  color: var(--xyraa-burgundy);\n  opacity: 0.45;\n}\n.product-secondary-actions {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 28px;\n}\n.product-secondary-actions .btn {\n  font-size: 11px;\n  text-transform: uppercase;\n  letter-spacing: .08em;\n  font-weight: 700;\n}\n.product-information {\n  border-top: 1px solid var(--border);\n  padding-top: 54px;\n  margin-bottom: 64px;\n}\n.product-information-heading h2 {\n  font: 500 32px/1.1 var(--font-display);\n  margin: 8px 0 24px;\n}\n.product-tabs {\n  display: flex;\n  gap: 8px;\n  border-bottom: 1px solid var(--border);\n  overflow: auto;\n}\n.product-tabs button {\n  border: 0;\n  border-bottom: 2px solid transparent;\n  background: transparent;\n  padding: 12px 18px;\n  color: var(--muted-foreground);\n  font: 700 11px var(--font-sans);\n  letter-spacing: .1em;\n  text-transform: uppercase;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.product-tabs button.active {\n  color: var(--primary);\n  border-bottom-color: var(--primary);\n}\n.product-tab-panel {\n  padding: 28px 0;\n  color: var(--muted-foreground);\n  font-size: 14px;\n  line-height: 1.8;\n}\n.product-details-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 20px;\n}\n.product-details-grid div {\n  padding: 18px;\n  background: var(--muted);\n  border-radius: var(--radius);\n}\n.product-details-grid span {\n  display: block;\n  font-size: 10px;\n  text-transform: uppercase;\n  letter-spacing: .1em;\n  font-weight: 800;\n  margin-bottom: 5px;\n}\n.product-details-grid strong {\n  color: var(--foreground);\n  font-size: 13px;\n}\n.product-feature-list {\n  list-style: none;\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n  color: var(--foreground);\n  padding: 0;\n}\n.product-feature-list li {\n  padding: 14px;\n  background: var(--muted);\n  border-radius: var(--radius);\n}\n@media (max-width: 640px) {\n  .product-details-grid,\n  .product-feature-list {\n    grid-template-columns: 1fr;\n  }\n  .product-information-heading h2 {\n    font-size: 26px;\n  }\n}\n/*# sourceMappingURL=product-detail.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(ProductDetailComponent, { className: "ProductDetailComponent", filePath: "projects/shop/src/app/product-detail/product-detail.component.ts", lineNumber: 15 });
})();

// projects/shop/src/app/app.routes.ts
var SHOP_ROUTES = [
  { path: "", component: ShopComponent },
  { path: "shop", component: ShopComponent },
  { path: "catalog", redirectTo: "" },
  { path: "product/:slug", component: ProductDetailComponent }
];
var PRODUCT_ROUTES = [
  { path: ":slug", component: ProductDetailComponent },
  { path: "", redirectTo: "/shop", pathMatch: "full" }
];
export {
  PRODUCT_ROUTES,
  SHOP_ROUTES
};
//# sourceMappingURL=Module.js.map
