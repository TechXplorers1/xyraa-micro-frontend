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

// projects/cart/src/app/cart/cart.component.ts
import { Component, inject } from "@angular/core";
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

// projects/cart/src/app/cart/cart.component.ts
import * as i02 from "@angular/core";
var _c0 = (a0) => ["/product", a0];
var _forTrack0 = ($index, $item) => $item.slug;
function CartComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 3);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(1, "svg", 5);
    i02.\u0275\u0275element(2, "path", 6)(3, "line", 7)(4, "path", 8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(5, "h2");
    i02.\u0275\u0275text(6, "Your bag is waiting.");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "p");
    i02.\u0275\u0275text(8, "Explore premium, discreet care from the XYRAA collection.");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "a", 9);
    i02.\u0275\u0275text(10, "Continue shopping");
    i02.\u0275\u0275elementEnd()();
  }
}
function CartComponent_Conditional_7_For_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "article")(1, "a", 26);
    i02.\u0275\u0275element(2, "img", 27);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "div", 28)(4, "span", 2);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "a", 29)(7, "h2");
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(9, "strong");
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "div", 30)(12, "div", 31)(13, "button", 32);
    i02.\u0275\u0275listener("click", function CartComponent_Conditional_7_For_3_Template_button_click_13_listener() {
      const item_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r3.updateQty(item_r3.slug, item_r3.qty - 1));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(14, "svg", 19);
    i02.\u0275\u0275element(15, "path", 33);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(16, "span");
    i02.\u0275\u0275text(17);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(18, "button", 34);
    i02.\u0275\u0275listener("click", function CartComponent_Conditional_7_For_3_Template_button_click_18_listener() {
      const item_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r3.updateQty(item_r3.slug, item_r3.qty + 1));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(19, "svg", 19);
    i02.\u0275\u0275element(20, "path", 35);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(21, "button", 36);
    i02.\u0275\u0275listener("click", function CartComponent_Conditional_7_For_3_Template_button_click_21_listener() {
      const item_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r3.removeItem(item_r3.slug));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(22, "svg", 19);
    i02.\u0275\u0275element(23, "path", 37)(24, "line", 38)(25, "line", 39);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(26, " Remove ");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(27, "strong", 40);
    i02.\u0275\u0275text(28);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r3 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(9, _c0, item_r3.slug));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("src", ctx_r3.productImage(item_r3))("alt", item_r3.name);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r3.categoryLabel(item_r3.category || ""));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(11, _c0, item_r3.slug));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(item_r3.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(item_r3.price));
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275textInterpolate(item_r3.qty);
    i02.\u0275\u0275advance(11);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(item_r3.price * item_r3.qty));
  }
}
function CartComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 4)(1, "div", 10);
    i02.\u0275\u0275repeaterCreate(2, CartComponent_Conditional_7_For_3_Template, 29, 13, "article", null, _forTrack0);
    i02.\u0275\u0275elementStart(4, "div", 11)(5, "button", 12);
    i02.\u0275\u0275listener("click", function CartComponent_Conditional_7_Template_button_click_5_listener() {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.clearCart());
    });
    i02.\u0275\u0275text(6, " Clear cart ");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(7, "aside", 13)(8, "h2");
    i02.\u0275\u0275text(9, "Order summary");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(10, "dl")(11, "div")(12, "dt");
    i02.\u0275\u0275text(13, "Subtotal");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "dd");
    i02.\u0275\u0275text(15);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(16, "div")(17, "dt");
    i02.\u0275\u0275text(18, "Shipping");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "dd");
    i02.\u0275\u0275text(20);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(21, "div")(22, "dt");
    i02.\u0275\u0275text(23, "Discount");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(24, "dd");
    i02.\u0275\u0275text(25, "\u2014");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(26, "div", 14)(27, "dt");
    i02.\u0275\u0275text(28, "Total");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(29, "dd");
    i02.\u0275\u0275text(30);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(31, "a", 15);
    i02.\u0275\u0275text(32, " Proceed to checkout ");
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(33, "svg", 16);
    i02.\u0275\u0275element(34, "path", 17);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(35, "a", 18);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(36, "svg", 19);
    i02.\u0275\u0275element(37, "path", 20);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(38, " Continue shopping ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(39, "div", 21)(40, "span");
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(41, "svg", 16);
    i02.\u0275\u0275element(42, "path", 22)(43, "path", 23);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(44, " Discreet Delivery ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(45, "span");
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(46, "svg", 16);
    i02.\u0275\u0275element(47, "path", 24)(48, "path", 25);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(49, " Secure Checkout ");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275repeater(ctx_r3.getItems());
    i02.\u0275\u0275advance(13);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(ctx_r3.subtotal));
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate(ctx_r3.shippingLabel);
    i02.\u0275\u0275advance(10);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(ctx_r3.subtotal));
  }
}
var CartComponent = class _CartComponent {
  constructor() {
    this.cartService = inject(CartService);
    this.productService = inject(ProductService);
  }
  money(v) {
    return money(v);
  }
  categoryLabel(c) {
    return categoryLabel(c);
  }
  productImage(item) {
    if (item.image)
      return item.image;
    const prod = this.productService.getBySlug(item.slug);
    return productImage(prod || item);
  }
  getItems() {
    return this.cartService.getItems();
  }
  getTotal() {
    return this.cartService.getTotal();
  }
  getCount() {
    return this.cartService.getCount();
  }
  updateQty(slug, qty) {
    this.cartService.updateQty(slug, qty);
  }
  removeItem(slug) {
    this.cartService.removeItem(slug);
  }
  clearCart() {
    this.cartService.clearCart();
  }
  get subtotal() {
    return this.getTotal();
  }
  get shipping() {
    return this.subtotal >= 3e4 ? 0 : 2500;
  }
  get shippingLabel() {
    return this.subtotal >= 3e4 ? "Complimentary" : "Calculated at checkout";
  }
  get grandTotal() {
    return this.subtotal;
  }
  static {
    this.\u0275fac = function CartComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CartComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _CartComponent, selectors: [["app-cart"]], decls: 8, vars: 1, consts: [[1, "site-shell", "commerce-page"], [1, "wrap", "cart-page"], [1, "eyebrow"], [1, "empty-cart"], [1, "cart-layout"], ["xmlns", "http://www.w3.org/2000/svg", "width", "48", "height", "48", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.5"], ["d", "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"], ["x1", "3", "x2", "21", "y1", "6", "y2", "6"], ["d", "M16 10a4 4 0 0 1-8 0"], ["routerLink", "/shop", 1, "btn", "btn-primary"], [1, "cart-items"], [2, "display", "flex", "justify-content", "flex-end", "margin-top", "1.5rem"], ["type", "button", 1, "btn", "btn-ghost", 2, "font-size", "12px", "color", "var(--muted-foreground)", 3, "click"], [1, "order-summary"], [1, "summary-total"], ["routerLink", "/checkout", 1, "btn", "btn-primary", "btn-lg", 2, "width", "100%", "text-align", "center", "display", "flex", "align-items", "center", "justify-content", "center", "gap", "8px"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M5 12h14M12 5l7 7-7 7"], ["routerLink", "/shop", 1, "btn", "btn-ghost", 2, "width", "100%", "text-align", "center", "display", "flex", "align-items", "center", "justify-content", "center", "gap", "6px", "margin-top", "8px", "font-size", "12px", "color", "var(--muted-foreground)", "text-decoration", "none"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M19 12H5M12 19l-7-7 7-7"], [1, "summary-trust"], ["d", "M16 16h6v6h-6zM8 8h6v6H8zM2 2h4v4H2z"], ["d", "M22 12V2H12"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["d", "m9 12 2 2 4-4"], [1, "cart-item-img-link", 3, "routerLink"], [3, "src", "alt"], [1, "cart-item-copy"], [3, "routerLink"], [1, "cart-line-actions"], [1, "quantity"], ["type", "button", "aria-label", "Decrease quantity", 1, "btn-qty", 3, "click"], ["d", "M5 12h14"], ["type", "button", "aria-label", "Increase quantity", 1, "btn-qty", 3, "click"], ["d", "M12 5v14M5 12h14"], ["type", "button", 1, "btn-remove", 3, "click"], ["d", "M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"], ["x1", "10", "x2", "10", "y1", "11", "y2", "17"], ["x1", "14", "x2", "14", "y1", "11", "y2", "17"], [1, "line-total"]], template: function CartComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div", 0)(1, "main", 1)(2, "span", 2);
        i02.\u0275\u0275text(3, "Shopping");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(4, "h1");
        i02.\u0275\u0275text(5, "Your cart");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275conditionalCreate(6, CartComponent_Conditional_6_Template, 11, 0, "div", 3)(7, CartComponent_Conditional_7_Template, 50, 3, "div", 4);
        i02.\u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(6);
        i02.\u0275\u0275conditional(ctx.getItems().length === 0 ? 6 : 7);
      }
    }, dependencies: [RouterLink, CommonModule], styles: ["\n.cart-page[_ngcontent-%COMP%] {\n  padding-top: 54px;\n  padding-bottom: 90px;\n}\n.cart-page[_ngcontent-%COMP%]    > h1[_ngcontent-%COMP%] {\n  margin: 7px 0 32px;\n  color: var(--%NS%primary);\n  font-size: 48px;\n  font-weight: 500;\n  line-height: 1.1;\n  font-family: var(--%NS%font-display);\n}\n.cart-layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1.5fr) minmax(320px, 0.72fr);\n  gap: 58px;\n  align-items: start;\n}\n@media (max-width: 960px) {\n  .cart-layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 36px;\n  }\n}\n.cart-items[_ngcontent-%COMP%]    > article[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 138px minmax(0, 1fr) auto;\n  gap: 24px;\n  align-items: center;\n  padding: 24px 0;\n  border-bottom: 1px solid var(--%NS%border);\n}\n.cart-items[_ngcontent-%COMP%]    > article[_ngcontent-%COMP%]:first-child {\n  border-top: 1px solid var(--%NS%border);\n}\n@media (max-width: 640px) {\n  .cart-items[_ngcontent-%COMP%]    > article[_ngcontent-%COMP%] {\n    grid-template-columns: 96px minmax(0, 1fr);\n    gap: 16px;\n  }\n  .line-total[_ngcontent-%COMP%] {\n    grid-column: 2;\n    margin-top: -8px;\n  }\n}\n.cart-item-img-link[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  aspect-ratio: 1;\n  border-radius: 8px;\n  overflow: hidden;\n  background: var(--%NS%muted);\n  border: 1px solid var(--%NS%border);\n}\n.cart-item-img-link[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.3s ease;\n}\n.cart-item-img-link[_ngcontent-%COMP%]:hover   img[_ngcontent-%COMP%] {\n  transform: scale(1.04);\n}\n.cart-item-copy[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: var(--%NS%primary);\n  margin-bottom: 4px;\n}\n.cart-item-copy[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 20px;\n  font-weight: 500;\n  line-height: 1.3;\n  font-family: var(--%NS%font-display);\n  margin: 4px 0 8px;\n  color: var(--%NS%foreground);\n}\n.cart-item-copy[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%] {\n  text-decoration: none;\n}\n.cart-item-copy[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%]:hover   h2[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n}\n.cart-item-copy[_ngcontent-%COMP%]    > strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--%NS%primary);\n  display: block;\n  margin-bottom: 12px;\n}\n.cart-line-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.quantity[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  border: 1px solid var(--%NS%border);\n  border-radius: var(--%NS%radius);\n  background: var(--%NS%card);\n  overflow: hidden;\n}\n.btn-qty[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: none;\n  background: transparent;\n  color: var(--%NS%foreground);\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.btn-qty[_ngcontent-%COMP%]:hover {\n  background: var(--%NS%muted);\n}\n.quantity[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  min-width: 34px;\n  text-align: center;\n  font-weight: 600;\n  font-size: 13px;\n}\n.btn-remove[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  background: transparent;\n  border: none;\n  font-size: 12px;\n  color: var(--%NS%muted-foreground);\n  cursor: pointer;\n  padding: 6px 8px;\n  border-radius: var(--%NS%radius);\n  transition: all 0.15s ease;\n}\n.btn-remove[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%destructive);\n  background: var(--%NS%muted);\n}\n.line-total[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--%NS%primary);\n  white-space: nowrap;\n}\n.order-summary[_ngcontent-%COMP%] {\n  padding: 28px;\n  background: var(--%NS%card);\n  border: 1px solid var(--%NS%border);\n  border-radius: 12px;\n  position: sticky;\n  top: 100px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.order-summary[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 500;\n  font-family: var(--%NS%font-display);\n  margin-bottom: 20px;\n  color: var(--%NS%foreground);\n}\n.order-summary[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%] {\n  margin: 0 0 20px;\n}\n.order-summary[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 10px 0;\n  font-size: 13px;\n}\n.order-summary[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: var(--%NS%muted-foreground);\n}\n.order-summary[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n  text-align: right;\n  font-weight: 600;\n  color: var(--%NS%foreground);\n}\n.order-summary[_ngcontent-%COMP%]   .summary-total[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--%NS%border);\n  margin-top: 10px;\n  padding-top: 16px;\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--%NS%primary);\n}\n.order-summary[_ngcontent-%COMP%]   .summary-total[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n  font-size: 20px;\n  font-family: var(--%NS%font-display);\n}\n.summary-trust[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  border-top: 1px solid var(--%NS%border);\n  margin-top: 22px;\n  padding-top: 20px;\n  font-size: 12px;\n  color: var(--%NS%muted-foreground);\n}\n.summary-trust[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.summary-trust[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  color: var(--%NS%primary);\n  flex-shrink: 0;\n}\n.empty-cart[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 80px 24px;\n  background: var(--%NS%card);\n  border: 1px solid var(--%NS%border);\n  border-radius: 12px;\n  max-width: 560px;\n  margin: 0 auto;\n}\n.empty-cart[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  margin: 0 auto 16px;\n  color: var(--%NS%muted-foreground);\n}\n.empty-cart[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 500;\n  font-family: var(--%NS%font-display);\n  margin-bottom: 10px;\n  color: var(--%NS%foreground);\n}\n.empty-cart[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: var(--%NS%muted-foreground);\n  margin-bottom: 24px;\n  font-size: 14px;\n}\n/*# sourceMappingURL=cart.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(CartComponent, [{
    type: Component,
    args: [{ selector: "app-cart", standalone: true, imports: [RouterLink, CommonModule], template: `<div class="site-shell commerce-page">
  <main class="wrap cart-page">
    <span class="eyebrow">Shopping</span>
    <h1>Your cart</h1>

    @if (getItems().length === 0) {
      <div class="empty-cart">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" x2="21" y1="6" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <h2>Your bag is waiting.</h2>
        <p>Explore premium, discreet care from the XYRAA collection.</p>
        <a routerLink="/shop" class="btn btn-primary">Continue shopping</a>
      </div>
    } @else {
      <div class="cart-layout">
        <!-- Cart Items -->
        <div class="cart-items">
          @for (item of getItems(); track item.slug) {
            <article>
              <a [routerLink]="['/product', item.slug]" class="cart-item-img-link">
                <img [src]="productImage(item)" [alt]="item.name" />
              </a>
              <div class="cart-item-copy">
                <span class="eyebrow">{{ categoryLabel(item.category || '') }}</span>
                <a [routerLink]="['/product', item.slug]">
                  <h2>{{ item.name }}</h2>
                </a>
                <strong>{{ money(item.price) }}</strong>
                <div class="cart-line-actions">
                  <div class="quantity">
                    <button type="button" class="btn-qty" (click)="updateQty(item.slug, item.qty - 1)" aria-label="Decrease quantity">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>
                    </button>
                    <span>{{ item.qty }}</span>
                    <button type="button" class="btn-qty" (click)="updateQty(item.slug, item.qty + 1)" aria-label="Increase quantity">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                    </button>
                  </div>
                  <button type="button" class="btn-remove" (click)="removeItem(item.slug)">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                    Remove
                  </button>
                </div>
              </div>
              <strong class="line-total">{{ money(item.price * item.qty) }}</strong>
            </article>
          }

          <div style="display:flex;justify-content:flex-end;margin-top:1.5rem;">
            <button type="button" class="btn btn-ghost" (click)="clearCart()" style="font-size:12px;color:var(--muted-foreground);">
              Clear cart
            </button>
          </div>
        </div>

        <!-- Order Summary -->
        <aside class="order-summary">
          <h2>Order summary</h2>
          <dl>
            <div>
              <dt>Subtotal</dt>
              <dd>{{ money(subtotal) }}</dd>
            </div>
            <div>
              <dt>Shipping</dt>
              <dd>{{ shippingLabel }}</dd>
            </div>
            <div>
              <dt>Discount</dt>
              <dd>\u2014</dd>
            </div>
            <div class="summary-total">
              <dt>Total</dt>
              <dd>{{ money(subtotal) }}</dd>
            </div>
          </dl>

          <a routerLink="/checkout" class="btn btn-primary btn-lg" style="width:100%;text-align:center;display:flex;align-items:center;justify-content:center;gap:8px;">
            Proceed to checkout
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>

          <a routerLink="/shop" class="btn btn-ghost" style="width:100%;text-align:center;display:flex;align-items:center;justify-content:center;gap:6px;margin-top:8px;font-size:12px;color:var(--muted-foreground);text-decoration:none;">
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            Continue shopping
          </a>

          <div class="summary-trust">
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 16h6v6h-6zM8 8h6v6H8zM2 2h4v4H2z"/><path d="M22 12V2H12"/></svg>
              Discreet Delivery
            </span>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              Secure Checkout
            </span>
          </div>
        </aside>
      </div>
    }
  </main>
</div>
`, styles: ["/* projects/cart/src/app/cart/cart.component.css */\n.cart-page {\n  padding-top: 54px;\n  padding-bottom: 90px;\n}\n.cart-page > h1 {\n  margin: 7px 0 32px;\n  color: var(--primary);\n  font-size: 48px;\n  font-weight: 500;\n  line-height: 1.1;\n  font-family: var(--font-display);\n}\n.cart-layout {\n  display: grid;\n  grid-template-columns: minmax(0, 1.5fr) minmax(320px, 0.72fr);\n  gap: 58px;\n  align-items: start;\n}\n@media (max-width: 960px) {\n  .cart-layout {\n    grid-template-columns: 1fr;\n    gap: 36px;\n  }\n}\n.cart-items > article {\n  display: grid;\n  grid-template-columns: 138px minmax(0, 1fr) auto;\n  gap: 24px;\n  align-items: center;\n  padding: 24px 0;\n  border-bottom: 1px solid var(--border);\n}\n.cart-items > article:first-child {\n  border-top: 1px solid var(--border);\n}\n@media (max-width: 640px) {\n  .cart-items > article {\n    grid-template-columns: 96px minmax(0, 1fr);\n    gap: 16px;\n  }\n  .line-total {\n    grid-column: 2;\n    margin-top: -8px;\n  }\n}\n.cart-item-img-link {\n  display: block;\n  width: 100%;\n  aspect-ratio: 1;\n  border-radius: 8px;\n  overflow: hidden;\n  background: var(--muted);\n  border: 1px solid var(--border);\n}\n.cart-item-img-link img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  transition: transform 0.3s ease;\n}\n.cart-item-img-link:hover img {\n  transform: scale(1.04);\n}\n.cart-item-copy .eyebrow {\n  display: block;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.12em;\n  text-transform: uppercase;\n  color: var(--primary);\n  margin-bottom: 4px;\n}\n.cart-item-copy h2 {\n  font-size: 20px;\n  font-weight: 500;\n  line-height: 1.3;\n  font-family: var(--font-display);\n  margin: 4px 0 8px;\n  color: var(--foreground);\n}\n.cart-item-copy > a {\n  text-decoration: none;\n}\n.cart-item-copy > a:hover h2 {\n  color: var(--primary);\n}\n.cart-item-copy > strong {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--primary);\n  display: block;\n  margin-bottom: 12px;\n}\n.cart-line-actions {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n}\n.quantity {\n  display: inline-flex;\n  align-items: center;\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--card);\n  overflow: hidden;\n}\n.btn-qty {\n  width: 32px;\n  height: 32px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  border: none;\n  background: transparent;\n  color: var(--foreground);\n  cursor: pointer;\n  transition: background 0.15s ease;\n}\n.btn-qty:hover {\n  background: var(--muted);\n}\n.quantity span {\n  min-width: 34px;\n  text-align: center;\n  font-weight: 600;\n  font-size: 13px;\n}\n.btn-remove {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  background: transparent;\n  border: none;\n  font-size: 12px;\n  color: var(--muted-foreground);\n  cursor: pointer;\n  padding: 6px 8px;\n  border-radius: var(--radius);\n  transition: all 0.15s ease;\n}\n.btn-remove:hover {\n  color: var(--destructive);\n  background: var(--muted);\n}\n.line-total {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--primary);\n  white-space: nowrap;\n}\n.order-summary {\n  padding: 28px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  position: sticky;\n  top: 100px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);\n}\n.order-summary h2 {\n  font-size: 22px;\n  font-weight: 500;\n  font-family: var(--font-display);\n  margin-bottom: 20px;\n  color: var(--foreground);\n}\n.order-summary dl {\n  margin: 0 0 20px;\n}\n.order-summary dl > div {\n  display: flex;\n  justify-content: space-between;\n  padding: 10px 0;\n  font-size: 13px;\n}\n.order-summary dt {\n  color: var(--muted-foreground);\n}\n.order-summary dd {\n  margin: 0;\n  text-align: right;\n  font-weight: 600;\n  color: var(--foreground);\n}\n.order-summary .summary-total {\n  border-top: 1px solid var(--border);\n  margin-top: 10px;\n  padding-top: 16px;\n  font-size: 16px;\n  font-weight: 800;\n  color: var(--primary);\n}\n.order-summary .summary-total dd {\n  color: var(--primary);\n  font-size: 20px;\n  font-family: var(--font-display);\n}\n.summary-trust {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  border-top: 1px solid var(--border);\n  margin-top: 22px;\n  padding-top: 20px;\n  font-size: 12px;\n  color: var(--muted-foreground);\n}\n.summary-trust span {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n.summary-trust svg {\n  color: var(--primary);\n  flex-shrink: 0;\n}\n.empty-cart {\n  text-align: center;\n  padding: 80px 24px;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  max-width: 560px;\n  margin: 0 auto;\n}\n.empty-cart svg {\n  margin: 0 auto 16px;\n  color: var(--muted-foreground);\n}\n.empty-cart h2 {\n  font-size: 28px;\n  font-weight: 500;\n  font-family: var(--font-display);\n  margin-bottom: 10px;\n  color: var(--foreground);\n}\n.empty-cart p {\n  color: var(--muted-foreground);\n  margin-bottom: 24px;\n  font-size: 14px;\n}\n/*# sourceMappingURL=cart.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(CartComponent, { className: "CartComponent", filePath: "projects/cart/src/app/cart/cart.component.ts", lineNumber: 13 });
})();

// projects/cart/src/app/app.routes.ts
var CART_ROUTES = [
  { path: "", component: CartComponent },
  { path: "cart", component: CartComponent }
];
export {
  CART_ROUTES
};
//# sourceMappingURL=Module.js.map
