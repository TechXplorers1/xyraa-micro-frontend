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

// projects/account/src/app/account/account.component.ts
import { Component, signal as signal2, inject } from "@angular/core";
import { RouterLink, ActivatedRoute } from "@angular/router";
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

// projects/account/src/app/account/account.component.ts
import * as i02 from "@angular/core";
import * as i1 from "@angular/forms";
var _c0 = (a0) => ["/product", a0];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.slug;
var _forTrack2 = ($index, $item) => $item.name;
function AccountComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 2)(1, "div", 15);
    i02.\u0275\u0275text(2);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "div")(4, "span", 16);
    i02.\u0275\u0275text(5, "Member Dashboard");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "h1", 17);
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(8, "p", 18);
    i02.\u0275\u0275text(9);
    i02.\u0275\u0275elementStart(10, "span", 19);
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const user_r1 = ctx;
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", user_r1.name.slice(0, 2).toUpperCase(), " ");
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate(user_r1.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", user_r1.email, " \xA0\xB7\xA0 ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(user_r1.role === "admin" ? "Administrator" : "Priv\xE9 Member");
  }
}
function AccountComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 2)(1, "div", 15);
    i02.\u0275\u0275text(2, " XY ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "div")(4, "span", 16);
    i02.\u0275\u0275text(5, "Member Dashboard");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "h1", 17);
    i02.\u0275\u0275text(7, "Guest Member");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(8, "p", 18)(9, "a", 20);
    i02.\u0275\u0275text(10, "Sign in to your account");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(11, " \xA0\xB7\xA0 ");
    i02.\u0275\u0275elementStart(12, "span");
    i02.\u0275\u0275text(13, "Browsing local session");
    i02.\u0275\u0275elementEnd()()()();
  }
}
function AccountComponent_For_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275element(0, "path", 24)(1, "line", 25)(2, "path", 26);
  }
}
function AccountComponent_For_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275element(0, "path", 23);
  }
}
function AccountComponent_For_10_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275element(0, "path", 27)(1, "polyline", 28)(2, "line", 29)(3, "line", 30);
  }
}
function AccountComponent_For_10_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275element(0, "circle", 31)(1, "path", 32);
  }
}
function AccountComponent_For_10_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275element(0, "circle", 33)(1, "path", 34);
  }
}
function AccountComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 21);
    i02.\u0275\u0275listener("click", function AccountComponent_For_10_Template_button_click_0_listener() {
      const item_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.activeTab.set(item_r3.id));
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(1, "svg", 22);
    i02.\u0275\u0275conditionalCreate(2, AccountComponent_For_10_Conditional_2_Template, 3, 0);
    i02.\u0275\u0275conditionalCreate(3, AccountComponent_For_10_Conditional_3_Template, 1, 0, "path", 23);
    i02.\u0275\u0275conditionalCreate(4, AccountComponent_For_10_Conditional_4_Template, 4, 0);
    i02.\u0275\u0275conditionalCreate(5, AccountComponent_For_10_Conditional_5_Template, 2, 0);
    i02.\u0275\u0275conditionalCreate(6, AccountComponent_For_10_Conditional_6_Template, 2, 0);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const item_r3 = ctx.$implicit;
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275styleProp("background", ctx_r3.activeTab() === item_r3.id ? "#5F0819" : "transparent")("color", ctx_r3.activeTab() === item_r3.id ? "#FAF7F2" : "var(--foreground)")("font-weight", ctx_r3.activeTab() === item_r3.id ? "700" : "500");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275conditional(item_r3.id === "orders" ? 2 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r3.id === "wishlist" ? 3 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r3.id === "quotes" ? 4 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r3.id === "profile" ? 5 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(item_r3.id === "settings" ? 6 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", item_r3.label, " ");
  }
}
function AccountComponent_Conditional_19_Conditional_9_For_2_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 45);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r6 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" Tracking: ", o_r6.trackingNumber, " ");
  }
}
function AccountComponent_Conditional_19_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 40)(1, "div", 41);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(2, "svg", 42);
    i02.\u0275\u0275element(3, "path", 24)(4, "line", 25)(5, "path", 26);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(6, "div")(7, "div", 43);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "div", 44);
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275conditionalCreate(11, AccountComponent_Conditional_19_Conditional_9_For_2_Conditional_11_Template, 2, 1, "div", 45);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(12, "div", 46);
    i02.\u0275\u0275text(13);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "span", 47);
    i02.\u0275\u0275text(15);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "button", 48);
    i02.\u0275\u0275listener("click", function AccountComponent_Conditional_19_Conditional_9_For_2_Template_button_click_16_listener() {
      const o_r6 = i02.\u0275\u0275restoreView(_r5).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext(3);
      return i02.\u0275\u0275resetView(ctx_r3.openOrderModal(o_r6));
    });
    i02.\u0275\u0275text(17, " View Details ");
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r6 = ctx.$implicit;
    const ctx_r3 = i02.\u0275\u0275nextContext(3);
    i02.\u0275\u0275advance(8);
    i02.\u0275\u0275textInterpolate(o_r6.id);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2(" ", o_r6.date, " \xB7 ", o_r6.product || (o_r6.items?.length ? o_r6.items.length + " items" : "Intimate Wellness Order"), " ");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(o_r6.trackingNumber ? 11 : -1);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r3.money(o_r6.total), " ");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275styleProp("background", o_r6.status === "Delivered" ? "rgba(22,163,74,.1)" : o_r6.status === "Processing" ? "rgba(234,179,8,.1)" : "rgba(95,8,25,.1)")("color", o_r6.status === "Delivered" ? "#16a34a" : o_r6.status === "Processing" ? "#ca8a04" : "#5F0819");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", o_r6.status, " ");
  }
}
function AccountComponent_Conditional_19_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 38);
    i02.\u0275\u0275repeaterCreate(1, AccountComponent_Conditional_19_Conditional_9_For_2_Template, 18, 10, "div", 40, _forTrack0);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275repeater(ctx_r3.orders());
  }
}
function AccountComponent_Conditional_19_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 39);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(1, "svg", 49);
    i02.\u0275\u0275element(2, "path", 24)(3, "line", 25)(4, "path", 26);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(5, "h3", 50);
    i02.\u0275\u0275text(6, "No orders yet");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "p", 51);
    i02.\u0275\u0275text(8, "Your orders will appear here once you place a purchase.");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "a", 52);
    i02.\u0275\u0275text(10, "Start shopping");
    i02.\u0275\u0275elementEnd()();
  }
}
function AccountComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div")(1, "div", 35)(2, "div")(3, "span", 16);
    i02.\u0275\u0275text(4, "Purchase History");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "h2", 36);
    i02.\u0275\u0275text(6, "My Orders");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "a", 37);
    i02.\u0275\u0275text(8, "Continue shopping \u2192");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275conditionalCreate(9, AccountComponent_Conditional_19_Conditional_9_Template, 3, 0, "div", 38)(10, AccountComponent_Conditional_19_Conditional_10_Template, 11, 0, "div", 39);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(9);
    i02.\u0275\u0275conditional(ctx_r3.orders().length > 0 ? 9 : 10);
  }
}
function AccountComponent_Conditional_20_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 39);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(1, "svg", 49);
    i02.\u0275\u0275element(2, "path", 23);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(3, "h3", 50);
    i02.\u0275\u0275text(4, "Your wishlist is empty");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "p", 51);
    i02.\u0275\u0275text(6, "Explore the XYRAA collection and save items for later.");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "a", 52);
    i02.\u0275\u0275text(8, "Browse Catalog");
    i02.\u0275\u0275elementEnd()();
  }
}
function AccountComponent_Conditional_20_Conditional_10_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 55)(1, "div", 56)(2, "a", 57);
    i02.\u0275\u0275element(3, "img", 58);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(4, "div", 59)(5, "a", 60)(6, "h3", 61);
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "div", 62)(9, "a", 63);
    i02.\u0275\u0275text(10, "View");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "button", 64);
    i02.\u0275\u0275listener("click", function AccountComponent_Conditional_20_Conditional_10_For_2_Template_button_click_11_listener() {
      const item_r8 = i02.\u0275\u0275restoreView(_r7).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext(3);
      return i02.\u0275\u0275resetView(ctx_r3.wishlist.remove(item_r8.slug));
    });
    i02.\u0275\u0275text(12, "Remove");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    const ctx_r3 = i02.\u0275\u0275nextContext(3);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(6, _c0, item_r8.slug));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("src", ctx_r3.productImage(item_r8))("alt", item_r8.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(8, _c0, item_r8.slug));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(item_r8.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("routerLink", i02.\u0275\u0275pureFunction1(10, _c0, item_r8.slug));
  }
}
function AccountComponent_Conditional_20_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 54);
    i02.\u0275\u0275repeaterCreate(1, AccountComponent_Conditional_20_Conditional_10_For_2_Template, 13, 12, "div", 55, _forTrack1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275repeater(ctx_r3.wishlist.getItems());
  }
}
function AccountComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div")(1, "div", 35)(2, "div")(3, "span", 16);
    i02.\u0275\u0275text(4, "Saved Items");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "h2", 36);
    i02.\u0275\u0275text(6, "My Wishlist");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "span", 53);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275conditionalCreate(9, AccountComponent_Conditional_20_Conditional_9_Template, 9, 0, "div", 39)(10, AccountComponent_Conditional_20_Conditional_10_Template, 3, 0, "div", 54);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(8);
    i02.\u0275\u0275textInterpolate1("", ctx_r3.wishlist.getItems().length, " saved");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(ctx_r3.wishlist.getItems().length === 0 ? 9 : 10);
  }
}
function AccountComponent_Conditional_21_Conditional_9_For_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 69);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r9 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(q_r9.notes);
  }
}
function AccountComponent_Conditional_21_Conditional_9_For_2_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 70);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const q_r9 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", q_r9.estimatedValue, " ");
  }
}
function AccountComponent_Conditional_21_Conditional_9_For_2_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 71);
    i02.\u0275\u0275text(1, "Estimate pending");
    i02.\u0275\u0275elementEnd();
  }
}
function AccountComponent_Conditional_21_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 66)(1, "div", 67);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(2, "svg", 68);
    i02.\u0275\u0275element(3, "path", 27)(4, "polyline", 28)(5, "line", 29)(6, "line", 30);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(7, "div")(8, "div", 43);
    i02.\u0275\u0275text(9);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(10, "div", 44);
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275conditionalCreate(12, AccountComponent_Conditional_21_Conditional_9_For_2_Conditional_12_Template, 2, 1, "div", 69);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275conditionalCreate(13, AccountComponent_Conditional_21_Conditional_9_For_2_Conditional_13_Template, 2, 1, "div", 70)(14, AccountComponent_Conditional_21_Conditional_9_For_2_Conditional_14_Template, 2, 0, "div", 71);
    i02.\u0275\u0275elementStart(15, "span", 47);
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const q_r9 = ctx.$implicit;
    i02.\u0275\u0275advance(9);
    i02.\u0275\u0275textInterpolate2("", q_r9.id, " \u2014 ", q_r9.company || q_r9.customer);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate3(" ", q_r9.date, " \xB7 ", q_r9.product, " (", q_r9.qty, ") ");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(q_r9.notes ? 12 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(q_r9.estimatedValue ? 13 : 14);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("background", q_r9.status === "Closed" ? "rgba(22,163,74,.1)" : q_r9.status === "Quoted" ? "rgba(95,8,25,.1)" : "rgba(234,179,8,.1)")("color", q_r9.status === "Closed" ? "#16a34a" : q_r9.status === "Quoted" ? "#5F0819" : "#ca8a04");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", q_r9.status, " ");
  }
}
function AccountComponent_Conditional_21_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 38);
    i02.\u0275\u0275repeaterCreate(1, AccountComponent_Conditional_21_Conditional_9_For_2_Template, 17, 12, "div", 66, _forTrack0);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275repeater(ctx_r3.quotes());
  }
}
function AccountComponent_Conditional_21_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 39);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(1, "svg", 49);
    i02.\u0275\u0275element(2, "path", 27)(3, "polyline", 28);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(4, "h3", 50);
    i02.\u0275\u0275text(5, "No quote requests yet");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "p", 51);
    i02.\u0275\u0275text(7, "Interested in commercial distribution or wholesale supply? Submit an inquiry.");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(8, "a", 72);
    i02.\u0275\u0275text(9, "Request a Quote");
    i02.\u0275\u0275elementEnd()();
  }
}
function AccountComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div")(1, "div", 35)(2, "div")(3, "span", 16);
    i02.\u0275\u0275text(4, "B2B & Wholesale");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "h2", 36);
    i02.\u0275\u0275text(6, "Wholesale Quote Requests");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "a", 65);
    i02.\u0275\u0275text(8, "Request a New Quote");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275conditionalCreate(9, AccountComponent_Conditional_21_Conditional_9_Template, 3, 0, "div", 38)(10, AccountComponent_Conditional_21_Conditional_10_Template, 10, 0, "div", 39);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(9);
    i02.\u0275\u0275conditional(ctx_r3.quotes().length > 0 ? 9 : 10);
  }
}
function AccountComponent_Conditional_22_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 74);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(1, "svg", 90);
    i02.\u0275\u0275element(2, "polyline", 91);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(3, " Profile settings saved successfully! ");
    i02.\u0275\u0275elementEnd();
  }
}
function AccountComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div")(1, "span", 16);
    i02.\u0275\u0275text(2, "Personal Information");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "h2", 73);
    i02.\u0275\u0275text(4, "My Profile");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275conditionalCreate(5, AccountComponent_Conditional_22_Conditional_5_Template, 4, 0, "div", 74);
    i02.\u0275\u0275elementStart(6, "div", 75)(7, "form", 76);
    i02.\u0275\u0275listener("submit", function AccountComponent_Conditional_22_Template_form_submit_7_listener($event) {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      $event.preventDefault();
      return i02.\u0275\u0275resetView(ctx_r3.saveProfile());
    });
    i02.\u0275\u0275elementStart(8, "div", 77)(9, "div", 78)(10, "label", 79);
    i02.\u0275\u0275text(11, "Full Name");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(12, "input", 80);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_22_Template_input_ngModelChange_12_listener($event) {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.profile.name, $event) || (ctx_r3.profile.name = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(13, "div", 78)(14, "label", 79);
    i02.\u0275\u0275text(15, "Email Address");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "input", 81);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_22_Template_input_ngModelChange_16_listener($event) {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.profile.email, $event) || (ctx_r3.profile.email = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(17, "div", 77)(18, "div", 78)(19, "label", 79);
    i02.\u0275\u0275text(20, "Phone Number");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(21, "input", 82);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_22_Template_input_ngModelChange_21_listener($event) {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.profile.phone, $event) || (ctx_r3.profile.phone = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(22, "div", 78)(23, "label", 79);
    i02.\u0275\u0275text(24, "Company / Affiliation");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(25, "input", 83);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_22_Template_input_ngModelChange_25_listener($event) {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.profile.company, $event) || (ctx_r3.profile.company = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(26, "div", 84)(27, "label", 79);
    i02.\u0275\u0275text(28, "Default Street Address");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(29, "input", 85);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_22_Template_input_ngModelChange_29_listener($event) {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.profile.street, $event) || (ctx_r3.profile.street = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(30, "div", 86)(31, "div", 78)(32, "label", 79);
    i02.\u0275\u0275text(33, "City");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(34, "input", 87);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_22_Template_input_ngModelChange_34_listener($event) {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.profile.city, $event) || (ctx_r3.profile.city = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(35, "div", 78)(36, "label", 79);
    i02.\u0275\u0275text(37, "State");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(38, "input", 88);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function AccountComponent_Conditional_22_Template_input_ngModelChange_38_listener($event) {
      i02.\u0275\u0275restoreView(_r10);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.profile.state, $event) || (ctx_r3.profile.state = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(39, "button", 89);
    i02.\u0275\u0275text(40, "Save Profile Changes");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275conditional(ctx_r3.profileSavedNotice() ? 5 : -1);
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.profile.name);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.profile.email);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.profile.phone);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.profile.company);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.profile.street);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.profile.city);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.profile.state);
    i02.\u0275\u0275control();
  }
}
function AccountComponent_Conditional_23_For_10_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "label", 94);
    i02.\u0275\u0275element(1, "input", 99);
    i02.\u0275\u0275elementStart(2, "span");
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const pref_r12 = ctx.$implicit;
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(pref_r12);
  }
}
function AccountComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div")(1, "span", 16);
    i02.\u0275\u0275text(2, "Preferences & Privacy");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "h2", 73);
    i02.\u0275\u0275text(4, "Notification & Security Settings");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "div", 75)(6, "h3", 92);
    i02.\u0275\u0275text(7, "Email & SMS Communication");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(8, "div", 93);
    i02.\u0275\u0275repeaterCreate(9, AccountComponent_Conditional_23_For_10_Template, 4, 1, "label", 94, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "div", 95)(12, "h3", 96);
    i02.\u0275\u0275text(13, "Discreet Shipping Default");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "p", 97);
    i02.\u0275\u0275text(15, " All orders shipped to this profile automatically receive plain cardboard packaging with unmarked exterior labels. ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "button", 98);
    i02.\u0275\u0275listener("click", function AccountComponent_Conditional_23_Template_button_click_16_listener() {
      i02.\u0275\u0275restoreView(_r11);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.saveProfile());
    });
    i02.\u0275\u0275text(17, "Save Preferences");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(9);
    i02.\u0275\u0275repeater(ctx_r3.notificationPrefs);
  }
}
function AccountComponent_Conditional_24_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div")(1, "span", 108);
    i02.\u0275\u0275text(2, "Courier Tracking #");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "strong", 116);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ord_r14 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ord_r14.trackingNumber);
  }
}
function AccountComponent_Conditional_24_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 110)(1, "span", 117);
    i02.\u0275\u0275text(2, "Delivery Address:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ord_r14 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate3(" ", ord_r14.shippingAddress.street, ", ", ord_r14.shippingAddress.city, ", ", ord_r14.shippingAddress.state, " ");
  }
}
function AccountComponent_Conditional_24_Conditional_29_For_5_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 120)(1, "span");
    i02.\u0275\u0275text(2);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "strong");
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const it_r15 = ctx.$implicit;
    const ord_r14 = i02.\u0275\u0275nextContext(2);
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2("", it_r15.qty || it_r15.quantity || 1, "x ", it_r15.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(it_r15.price || ord_r14.total));
  }
}
function AccountComponent_Conditional_24_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 111)(1, "span", 118);
    i02.\u0275\u0275text(2, "Items in this order:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "div", 119);
    i02.\u0275\u0275repeaterCreate(4, AccountComponent_Conditional_24_Conditional_29_For_5_Template, 5, 3, "div", 120, _forTrack2);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ord_r14 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275repeater(ord_r14.items);
  }
}
function AccountComponent_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 100);
    i02.\u0275\u0275listener("click", function AccountComponent_Conditional_24_Template_div_click_0_listener() {
      i02.\u0275\u0275restoreView(_r13);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.closeOrderModal());
    });
    i02.\u0275\u0275elementStart(1, "div", 101);
    i02.\u0275\u0275listener("click", function AccountComponent_Conditional_24_Template_div_click_1_listener($event) {
      return $event.stopPropagation();
    });
    i02.\u0275\u0275elementStart(2, "div", 102)(3, "div")(4, "span", 103);
    i02.\u0275\u0275text(5, "Order Details");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "h3", 104);
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "button", 105);
    i02.\u0275\u0275listener("click", function AccountComponent_Conditional_24_Template_button_click_8_listener() {
      i02.\u0275\u0275restoreView(_r13);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.closeOrderModal());
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(9, "svg", 42);
    i02.\u0275\u0275element(10, "path", 106);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(11, "div", 107)(12, "div")(13, "span", 108);
    i02.\u0275\u0275text(14, "Order Date");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(15, "strong");
    i02.\u0275\u0275text(16);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(17, "div")(18, "span", 108);
    i02.\u0275\u0275text(19, "Status");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "strong", 109);
    i02.\u0275\u0275text(21);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275conditionalCreate(22, AccountComponent_Conditional_24_Conditional_22_Template, 5, 1, "div");
    i02.\u0275\u0275elementStart(23, "div")(24, "span", 108);
    i02.\u0275\u0275text(25, "Payment");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(26, "strong");
    i02.\u0275\u0275text(27);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275conditionalCreate(28, AccountComponent_Conditional_24_Conditional_28_Template, 4, 3, "div", 110);
    i02.\u0275\u0275conditionalCreate(29, AccountComponent_Conditional_24_Conditional_29_Template, 6, 0, "div", 111);
    i02.\u0275\u0275elementStart(30, "div", 112)(31, "span", 113);
    i02.\u0275\u0275text(32, "Total Paid");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(33, "span", 114);
    i02.\u0275\u0275text(34);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(35, "button", 115);
    i02.\u0275\u0275listener("click", function AccountComponent_Conditional_24_Template_button_click_35_listener() {
      i02.\u0275\u0275restoreView(_r13);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.closeOrderModal());
    });
    i02.\u0275\u0275text(36, "Close");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ord_r14 = ctx;
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275textInterpolate(ord_r14.id);
    i02.\u0275\u0275advance(9);
    i02.\u0275\u0275textInterpolate(ord_r14.date);
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate(ord_r14.status);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(ord_r14.trackingNumber ? 22 : -1);
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate(ord_r14.payment || "Verified (Card)");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(ord_r14.shippingAddress ? 28 : -1);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(ord_r14.items && ord_r14.items.length > 0 ? 29 : -1);
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(ord_r14.total));
  }
}
var DEFAULT_ORDERS = [
  {
    id: "XY-2026-100001",
    date: "01 Oct 2026",
    status: "Shipped",
    total: 18500,
    product: "2x Classic Silicone Glide (100ml)",
    items: [{ name: "Classic Silicone Glide (100ml)", qty: 2, price: 9250, image: "assets/xyraa-lubricants.jpg" }],
    payment: "Paid (Card)",
    discreet: "100% Plain Cardboard",
    trackingNumber: "XY-EXP-88912-NG",
    location: "Lekki Phase 1, Lagos",
    shippingAddress: { street: "14 Admiralty Way, Lekki Phase 1", city: "Lagos", state: "Lagos State", country: "Nigeria", postalCode: "101233" }
  },
  {
    id: "XY-2026-100002",
    date: "30 Sept 2026",
    status: "Confirmed",
    total: 24e3,
    product: "1x Ultra-Thin Latex Condoms (12pk)",
    items: [{ name: "Ultra-Thin Latex Condoms (12pk)", qty: 1, price: 24e3, image: "assets/xyraa-protection.jpg" }],
    payment: "Paid (Transfer)",
    discreet: "100% Plain Cardboard",
    trackingNumber: "XY-EXP-77210-NG",
    location: "Maitama CBD, Abuja",
    shippingAddress: { street: "28 Aguiyi Ironsi Street", city: "Abuja", state: "FCT", country: "Nigeria", postalCode: "900271" }
  },
  {
    id: "XY-2026-100003",
    date: "29 Sept 2026",
    status: "Processing",
    total: 12500,
    product: "1x Strawberry Flavoured Silk Glide",
    items: [{ name: "Strawberry Flavoured Silk Glide", qty: 1, price: 12500, image: "assets/xyraa-lubricants.jpg" }],
    payment: "Paid (Card)",
    discreet: "100% Plain Cardboard",
    location: "Victoria Island, Lagos",
    shippingAddress: { street: "7 Akin Adesola Street", city: "Lagos", state: "Lagos State", country: "Nigeria", postalCode: "101241" }
  },
  {
    id: "XY-2026-100004",
    date: "28 Sept 2026",
    status: "Packed",
    total: 31e3,
    product: "Intimate Wellness Gift Set",
    items: [{ name: "Intimate Wellness Gift Set", qty: 1, price: 31e3, image: "assets/xyraa-wellness.jpg" }],
    payment: "Paid (Transfer)",
    discreet: "100% Plain Cardboard",
    location: "GRA Phase 2, Port Harcourt"
  },
  {
    id: "XY-2026-100005",
    date: "27 Sept 2026",
    status: "Delivered",
    total: 15500,
    product: "Organic Water-Based Glide",
    items: [{ name: "Organic Water-Based Glide", qty: 1, price: 15500, image: "assets/xyraa-lubricants.jpg" }],
    payment: "Paid (Card)",
    discreet: "100% Plain Cardboard",
    location: "Nassarawa GRA, Kano"
  }
];
var AccountComponent = class _AccountComponent {
  constructor() {
    this.auth = inject(AuthService);
    this.wishlist = inject(WishlistService);
    this.quoteService = inject(QuoteService);
    this.route = inject(ActivatedRoute);
    this.money = money;
    this.productImage = productImage;
    this.activeTab = signal2(
      "orders",
      ...ngDevMode ? [{ debugName: "activeTab" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.orders = signal2(
      [],
      ...ngDevMode ? [{ debugName: "orders" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.quotes = signal2(
      [],
      ...ngDevMode ? [{ debugName: "quotes" }] : (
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
    this.profileSavedNotice = signal2(
      false,
      ...ngDevMode ? [{ debugName: "profileSavedNotice" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.profile = {
      name: "Jane Doe",
      email: "customer@xyraa.com",
      phone: "+234 801 234 5678",
      company: "Priv\xE9 Member Club",
      street: "14 Admiralty Way, Lekki Phase 1",
      city: "Lagos",
      state: "Lagos State"
    };
    this.navItems = [
      { id: "orders", label: "My Orders" },
      { id: "wishlist", label: "Wishlist" },
      { id: "quotes", label: "Quote Requests" },
      { id: "profile", label: "Profile" },
      { id: "settings", label: "Settings" }
    ];
    this.notificationPrefs = [
      "Order updates & tracking SMS/Email",
      "Discreet shipping dispatched alerts",
      "New product launches & exclusive formulas",
      "Promotions & wholesale private offers",
      "Journal articles & intimate wellness tips"
    ];
  }
  ngOnInit() {
    this.route.queryParams.subscribe((p) => {
      if (p["tab"])
        this.activeTab.set(p["tab"]);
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
      const stored = localStorage.getItem("xyraa_customer_orders_v1");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.orders.set(parsed);
          return;
        }
      }
    } catch (e) {
    }
    this.orders.set(DEFAULT_ORDERS);
  }
  openOrderModal(o) {
    this.selectedOrder.set(o);
  }
  closeOrderModal() {
    this.selectedOrder.set(null);
  }
  saveProfile() {
    this.profileSavedNotice.set(true);
    setTimeout(() => this.profileSavedNotice.set(false), 2500);
  }
  static {
    this.\u0275fac = function AccountComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AccountComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _AccountComponent, selectors: [["app-account"]], decls: 25, vars: 7, consts: [[2, "background", "var(--card)", "border-bottom", "1px solid var(--border)", "padding", "40px 0 36px"], [1, "wrap"], [2, "display", "flex", "align-items", "center", "gap", "20px"], [1, "wrap", 2, "padding-block", "40px 80px"], [2, "display", "grid", "grid-template-columns", "220px 1fr", "gap", "40px", "align-items", "start"], [2, "position", "sticky", "top", "140px"], [2, "display", "flex", "flex-direction", "column", "gap", "6px"], ["type", "button", 2, "display", "flex", "align-items", "center", "gap", "12px", "padding", "12px 16px", "border-radius", "8px", "border", "0", "font-family", "var(--font-sans)", "font-size", "13px", "cursor", "pointer", "text-align", "left", "width", "100%", "transition", "all .15s ease", 3, "background", "color", "fontWeight"], [2, "margin-top", "12px", "padding-top", "12px", "border-top", "1px solid var(--border)"], ["type", "button", 2, "display", "flex", "align-items", "center", "gap", "12px", "padding", "12px 16px", "border-radius", "8px", "border", "0", "font-family", "var(--font-sans)", "font-size", "13px", "font-weight", "600", "cursor", "pointer", "text-align", "left", "width", "100%", "background", "transparent", "color", "#5F0819", "transition", "background .15s ease", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"], ["points", "16 17 21 12 16 7"], ["x1", "21", "x2", "9", "y1", "12", "y2", "12"], [2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.5)", "z-index", "999", "display", "flex", "align-items", "center", "justify-content", "center", "padding", "20px"], [2, "width", "64px", "height", "64px", "border-radius", "50%", "background", "#5F0819", "color", "#FAF7F2", "display", "flex", "align-items", "center", "justify-content", "center", "font-size", "24px", "font-weight", "700", "flex-shrink", "0", "box-shadow", "0 2px 6px rgba(95,8,25,0.2)"], [1, "eyebrow"], [2, "font", "32px var(--font-display)", "margin", "6px 0 4px", "color", "var(--foreground)"], [2, "color", "var(--muted-foreground)", "font-size", "13px"], [2, "color", "#5F0819", "font-weight", "700", "text-transform", "capitalize"], ["routerLink", "/login", 2, "color", "#5F0819", "font-weight", "700", "text-decoration", "underline"], ["type", "button", 2, "display", "flex", "align-items", "center", "gap", "12px", "padding", "12px 16px", "border-radius", "8px", "border", "0", "font-family", "var(--font-sans)", "font-size", "13px", "cursor", "pointer", "text-align", "left", "width", "100%", "transition", "all .15s ease", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["d", "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"], ["d", "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"], ["x1", "3", "x2", "21", "y1", "6", "y2", "6"], ["d", "M16 10a4 4 0 0 1-8 0"], ["d", "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"], ["points", "14 2 14 8 20 8"], ["x1", "16", "x2", "8", "y1", "13", "y2", "13"], ["x1", "16", "x2", "8", "y1", "17", "y2", "17"], ["cx", "12", "cy", "8", "r", "5"], ["d", "M20 21a8 8 0 0 0-16 0"], ["cx", "12", "cy", "12", "r", "3"], ["d", "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"], [1, "section-heading", 2, "margin-bottom", "24px"], [2, "font", "28px var(--font-display)", "margin-top", "4px"], ["routerLink", "/shop", 1, "btn", "btn-ghost", 2, "font-size", "12px", "color", "#5F0819", "font-weight", "700"], [2, "display", "flex", "flex-direction", "column", "gap", "16px"], [2, "text-align", "center", "padding", "70px 20px", "background", "var(--card)", "border", "1px solid var(--border)", "border-radius", "12px"], [2, "background", "var(--card)", "border", "1px solid var(--border)", "border-radius", "12px", "padding", "20px 24px", "display", "grid", "grid-template-columns", "auto 1fr auto auto auto", "gap", "20px", "align-items", "center", "box-shadow", "0 1px 3px rgba(0,0,0,0.03)"], [2, "width", "48px", "height", "48px", "border-radius", "10px", "background", "rgba(95,8,25,0.07)", "display", "flex", "align-items", "center", "justify-content", "center", "color", "#5F0819", "border", "1px solid rgba(95,8,25,0.1)"], ["xmlns", "http://www.w3.org/2000/svg", "width", "20", "height", "20", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], [2, "font-size", "15px", "font-weight", "700", "font-family", "var(--font-display)", "color", "var(--foreground)"], [2, "font-size", "12px", "color", "var(--muted-foreground)", "margin-top", "2px"], [2, "font-size", "11px", "color", "var(--primary)", "margin-top", "2px", "font-family", "monospace"], [2, "font-size", "16px", "font-weight", "700", "color", "#5F0819", "font-family", "var(--font-display)"], [2, "font-size", "11px", "font-weight", "700", "padding", "4px 12px", "border-radius", "9999px", "white-space", "nowrap"], ["type", "button", 2, "font-size", "12px", "color", "#5F0819", "background", "transparent", "border", "1px solid rgba(95,8,25,.25)", "padding", "8px 16px", "border-radius", "6px", "cursor", "pointer", "font-weight", "600", "font-family", "var(--font-sans)", "transition", "all .15s ease", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "48", "height", "48", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.5", 2, "margin", "0 auto 16px", "color", "var(--muted-foreground)"], [2, "font", "24px var(--font-display)", "margin-bottom", "8px"], [2, "color", "var(--muted-foreground)", "margin-bottom", "20px"], ["routerLink", "/shop", 1, "btn", "btn-primary"], [2, "font-size", "13px", "color", "var(--muted-foreground)"], [2, "display", "grid", "grid-template-columns", "repeat(3,1fr)", "gap", "20px"], [1, "product-card", 2, "background", "var(--card)", "border", "1px solid var(--border)", "border-radius", "12px", "overflow", "hidden"], [1, "product-media", 2, "aspect-ratio", "1", "position", "relative", "background", "var(--muted)"], [2, "display", "block", "width", "100%", "height", "100%", 3, "routerLink"], [2, "width", "100%", "height", "100%", "object-fit", "cover", "display", "block", 3, "src", "alt"], [1, "product-info", 2, "padding", "16px"], [2, "text-decoration", "none", "color", "inherit", 3, "routerLink"], [2, "font-size", "14px", "font-weight", "600", "margin-bottom", "12px"], [2, "display", "flex", "gap", "8px"], [1, "btn", "btn-primary", 2, "flex", "1", "font-size", "11px", "height", "36px", "display", "flex", "align-items", "center", "justify-content", "center", 3, "routerLink"], ["type", "button", 1, "btn", "btn-ghost", 2, "font-size", "11px", "height", "36px", "border", "1px solid var(--border)", 3, "click"], ["routerLink", "/request-a-quote", 1, "btn", "btn-primary", "btn-sm"], [2, "background", "var(--card)", "border", "1px solid var(--border)", "border-radius", "12px", "padding", "22px 26px", "display", "grid", "grid-template-columns", "auto 1fr auto auto", "gap", "20px", "align-items", "center", "box-shadow", "0 1px 3px rgba(0,0,0,0.03)"], [2, "width", "48px", "height", "48px", "border-radius", "10px", "background", "rgba(196,151,58,0.1)", "display", "flex", "align-items", "center", "justify-content", "center", "color", "#C4973A", "border", "1px solid rgba(196,151,58,0.25)"], ["xmlns", "http://www.w3.org/2000/svg", "width", "22", "height", "22", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], [2, "font-size", "11px", "color", "var(--muted-foreground)", "margin-top", "3px", "font-style", "italic"], [2, "font-size", "15px", "font-weight", "700", "color", "#5F0819", "font-family", "var(--font-display)"], [2, "font-size", "12px", "color", "var(--muted-foreground)"], ["routerLink", "/request-a-quote", 1, "btn", "btn-primary"], [2, "font", "28px var(--font-display)", "margin", "4px 0 24px"], [2, "background", "rgba(22,163,74,.1)", "color", "#16a34a", "border", "1px solid rgba(22,163,74,.2)", "border-radius", "8px", "padding", "12px 16px", "margin-bottom", "20px", "font-size", "13px", "display", "flex", "align-items", "center", "gap", "8px"], [2, "background", "var(--card)", "border", "1px solid var(--border)", "border-radius", "14px", "padding", "32px", "max-width", "640px", "box-shadow", "0 1px 3px rgba(0,0,0,0.03)"], [3, "submit"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "16px", "margin-bottom", "18px"], [1, "form-group"], [2, "display", "block", "font-size", "12px", "font-weight", "600", "margin-bottom", "6px"], ["type", "text", "name", "name", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "email", "name", "email", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "tel", "name", "phone", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "company", 1, "input", 3, "ngModelChange", "ngModel"], [1, "form-group", 2, "margin-bottom", "18px"], ["type", "text", "name", "street", 1, "input", 3, "ngModelChange", "ngModel"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "16px", "margin-bottom", "24px"], ["type", "text", "name", "city", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "state", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5"], ["points", "20 6 9 17 4 12"], [2, "font-size", "15px", "font-weight", "700", "margin-bottom", "16px"], [2, "display", "flex", "flex-direction", "column", "gap", "12px", "margin-bottom", "28px"], [2, "display", "flex", "align-items", "center", "gap", "12px", "font-size", "13px", "cursor", "pointer", "padding", "12px 14px", "border", "1px solid var(--border)", "border-radius", "8px", "background", "var(--card)"], [2, "border-top", "1px solid var(--border)", "padding-top", "20px"], [2, "font-size", "15px", "font-weight", "700", "margin-bottom", "8px"], [2, "font-size", "13px", "color", "var(--muted-foreground)", "margin-bottom", "16px"], ["type", "button", 1, "btn", "btn-primary", 3, "click"], ["type", "checkbox", "checked", "", 2, "width", "16px", "height", "16px", "accent-color", "#5F0819"], [2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.5)", "z-index", "999", "display", "flex", "align-items", "center", "justify-content", "center", "padding", "20px", 3, "click"], [2, "background", "var(--card)", "border-radius", "16px", "max-width", "580px", "width", "100%", "max-height", "90vh", "overflow-y", "auto", "border", "1px solid var(--border)", "padding", "32px", "box-shadow", "0 10px 40px rgba(0,0,0,0.2)", 3, "click"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "border-bottom", "1px solid var(--border)", "padding-bottom", "16px", "margin-bottom", "20px"], [1, "eyebrow", 2, "font-size", "10px"], [2, "font", "22px var(--font-display)", "margin-top", "2px", "color", "var(--foreground)"], ["type", "button", 2, "background", "transparent", "border", "none", "cursor", "pointer", "color", "var(--muted-foreground)", "padding", "6px", 3, "click"], ["d", "M18 6 6 18M6 6l12 12"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "14px", "margin-bottom", "20px", "font-size", "13px"], [2, "color", "var(--muted-foreground)", "display", "block", "font-size", "11px"], [2, "color", "#5F0819"], [2, "background", "var(--muted)", "border-radius", "10px", "padding", "14px 16px", "margin-bottom", "20px", "font-size", "12px"], [2, "border-top", "1px solid var(--border)", "padding-top", "16px", "margin-bottom", "20px"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center", "border-top", "1px solid var(--border)", "padding-top", "16px", "margin-bottom", "24px"], [2, "font-weight", "700", "font-size", "14px"], [2, "font-size", "22px", "font-weight", "700", "color", "#5F0819", "font-family", "var(--font-display)"], ["type", "button", 1, "btn", "btn-primary", 2, "width", "100%", 3, "click"], [2, "font-family", "monospace"], [2, "font-weight", "700", "display", "block", "margin-bottom", "4px", "color", "var(--foreground)"], [2, "font-weight", "700", "display", "block", "margin-bottom", "12px", "font-size", "13px"], [2, "display", "flex", "flex-direction", "column", "gap", "10px"], [2, "display", "flex", "justify-content", "space-between", "align-items", "center", "font-size", "13px"]], template: function AccountComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "div", 1);
        i02.\u0275\u0275conditionalCreate(3, AccountComponent_Conditional_3_Template, 12, 4, "div", 2)(4, AccountComponent_Conditional_4_Template, 14, 0, "div", 2);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(5, "div", 3)(6, "div", 4)(7, "aside", 5)(8, "nav", 6);
        i02.\u0275\u0275repeaterCreate(9, AccountComponent_For_10_Template, 8, 12, "button", 7, _forTrack0);
        i02.\u0275\u0275element(11, "div", 8);
        i02.\u0275\u0275elementStart(12, "button", 9);
        i02.\u0275\u0275listener("click", function AccountComponent_Template_button_click_12_listener() {
          return ctx.auth.logout();
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(13, "svg", 10);
        i02.\u0275\u0275element(14, "path", 11)(15, "polyline", 12)(16, "line", 13);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275text(17, " Sign out ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(18, "main");
        i02.\u0275\u0275conditionalCreate(19, AccountComponent_Conditional_19_Template, 11, 1, "div");
        i02.\u0275\u0275conditionalCreate(20, AccountComponent_Conditional_20_Template, 11, 2, "div");
        i02.\u0275\u0275conditionalCreate(21, AccountComponent_Conditional_21_Template, 11, 1, "div");
        i02.\u0275\u0275conditionalCreate(22, AccountComponent_Conditional_22_Template, 41, 8, "div");
        i02.\u0275\u0275conditionalCreate(23, AccountComponent_Conditional_23_Template, 18, 0, "div");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275conditionalCreate(24, AccountComponent_Conditional_24_Template, 37, 8, "div", 14);
        i02.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        let tmp_0_0;
        let tmp_7_0;
        i02.\u0275\u0275advance(3);
        i02.\u0275\u0275conditional((tmp_0_0 = ctx.auth.getUser()) ? 3 : 4, tmp_0_0);
        i02.\u0275\u0275advance(6);
        i02.\u0275\u0275repeater(ctx.navItems);
        i02.\u0275\u0275advance(10);
        i02.\u0275\u0275conditional(ctx.activeTab() === "orders" ? 19 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeTab() === "wishlist" ? 20 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeTab() === "quotes" ? 21 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeTab() === "profile" ? 22 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.activeTab() === "settings" ? 23 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional((tmp_7_0 = ctx.selectedOrder()) ? 24 : -1, tmp_7_0);
      }
    }, dependencies: [RouterLink, CommonModule, FormsModule, i1.\u0275NgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.NgModel, i1.NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(AccountComponent, [{
    type: Component,
    args: [{ selector: "app-account", standalone: true, imports: [RouterLink, CommonModule, FormsModule], template: `<div>
  <!-- Account Header -->
  <div style="background:var(--card);border-bottom:1px solid var(--border);padding:40px 0 36px;">
    <div class="wrap">
      @if (auth.getUser(); as user) {
        <div style="display:flex;align-items:center;gap:20px;">
          <div style="width:64px;height:64px;border-radius:50%;background:#5F0819;color:#FAF7F2;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;flex-shrink:0;box-shadow:0 2px 6px rgba(95,8,25,0.2);">
            {{ user.name.slice(0,2).toUpperCase() }}
          </div>
          <div>
            <span class="eyebrow">Member Dashboard</span>
            <h1 style="font:32px var(--font-display);margin:6px 0 4px;color:var(--foreground);">{{ user.name }}</h1>
            <p style="color:var(--muted-foreground);font-size:13px;">
              {{ user.email }}
              &nbsp;\xB7&nbsp;
              <span style="color:#5F0819;font-weight:700;text-transform:capitalize;">{{ user.role === 'admin' ? 'Administrator' : 'Priv\xE9 Member' }}</span>
            </p>
          </div>
        </div>
      } @else {
        <div style="display:flex;align-items:center;gap:20px;">
          <div style="width:64px;height:64px;border-radius:50%;background:#5F0819;color:#FAF7F2;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;flex-shrink:0;box-shadow:0 2px 6px rgba(95,8,25,0.2);">
            XY
          </div>
          <div>
            <span class="eyebrow">Member Dashboard</span>
            <h1 style="font:32px var(--font-display);margin:6px 0 4px;color:var(--foreground);">Guest Member</h1>
            <p style="color:var(--muted-foreground);font-size:13px;">
              <a routerLink="/login" style="color:#5F0819;font-weight:700;text-decoration:underline;">Sign in to your account</a>
              &nbsp;\xB7&nbsp;
              <span>Browsing local session</span>
            </p>
          </div>
        </div>
      }
    </div>
  </div>

  <!-- Account Body -->
  <div class="wrap" style="padding-block:40px 80px;">
    <div style="display:grid;grid-template-columns:220px 1fr;gap:40px;align-items:start;">

      <!-- Sidebar Navigation -->
      <aside style="position:sticky;top:140px;">
        <nav style="display:flex;flex-direction:column;gap:6px;">
          @for (item of navItems; track item.id) {
            <button
              type="button"
              (click)="activeTab.set(item.id)"
              style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:8px;border:0;font-family:var(--font-sans);font-size:13px;cursor:pointer;text-align:left;width:100%;transition:all .15s ease;"
              [style.background]="activeTab() === item.id ? '#5F0819' : 'transparent'"
              [style.color]="activeTab() === item.id ? '#FAF7F2' : 'var(--foreground)'"
              [style.fontWeight]="activeTab() === item.id ? '700' : '500'"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                @if (item.id === 'orders') { <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/> }
                @if (item.id === 'wishlist') { <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/> }
                @if (item.id === 'quotes') { <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/> }
                @if (item.id === 'profile') { <circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/> }
                @if (item.id === 'settings') { <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/> }
              </svg>
              {{ item.label }}
            </button>
          }

          <div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border);"></div>
          <button
            type="button"
            (click)="auth.logout()"
            style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:8px;border:0;font-family:var(--font-sans);font-size:13px;font-weight:600;cursor:pointer;text-align:left;width:100%;background:transparent;color:#5F0819;transition:background .15s ease;"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>
            Sign out
          </button>
        </nav>
      </aside>

      <!-- Main Content Area -->
      <main>

        <!-- ================= ORDERS TAB ================= -->
        @if (activeTab() === 'orders') {
          <div>
            <div class="section-heading" style="margin-bottom:24px;">
              <div>
                <span class="eyebrow">Purchase History</span>
                <h2 style="font:28px var(--font-display);margin-top:4px;">My Orders</h2>
              </div>
              <a routerLink="/shop" class="btn btn-ghost" style="font-size:12px;color:#5F0819;font-weight:700;">Continue shopping \u2192</a>
            </div>

            @if (orders().length > 0) {
              <div style="display:flex;flex-direction:column;gap:16px;">
                @for (o of orders(); track o.id) {
                  <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:20px 24px;display:grid;grid-template-columns:auto 1fr auto auto auto;gap:20px;align-items:center;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
                    <div style="width:48px;height:48px;border-radius:10px;background:rgba(95,8,25,0.07);display:flex;align-items:center;justify-content:center;color:#5F0819;border:1px solid rgba(95,8,25,0.1);">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                    </div>
                    <div>
                      <div style="font-size:15px;font-weight:700;font-family:var(--font-display);color:var(--foreground);">{{ o.id }}</div>
                      <div style="font-size:12px;color:var(--muted-foreground);margin-top:2px;">
                        {{ o.date }} \xB7 {{ o.product || (o.items?.length ? (o.items!.length + ' items') : 'Intimate Wellness Order') }}
                      </div>
                      @if (o.trackingNumber) {
                        <div style="font-size:11px;color:var(--primary);margin-top:2px;font-family:monospace;">
                          Tracking: {{ o.trackingNumber }}
                        </div>
                      }
                    </div>
                    <div style="font-size:16px;font-weight:700;color:#5F0819;font-family:var(--font-display);">
                      {{ money(o.total) }}
                    </div>
                    <span [style.background]="o.status === 'Delivered' ? 'rgba(22,163,74,.1)' : o.status === 'Processing' ? 'rgba(234,179,8,.1)' : 'rgba(95,8,25,.1)'"
                          [style.color]="o.status === 'Delivered' ? '#16a34a' : o.status === 'Processing' ? '#ca8a04' : '#5F0819'"
                          style="font-size:11px;font-weight:700;padding:4px 12px;border-radius:9999px;white-space:nowrap;">
                      {{ o.status }}
                    </span>
                    <button type="button" (click)="openOrderModal(o)" style="font-size:12px;color:#5F0819;background:transparent;border:1px solid rgba(95,8,25,.25);padding:8px 16px;border-radius:6px;cursor:pointer;font-weight:600;font-family:var(--font-sans);transition:all .15s ease;">
                      View Details
                    </button>
                  </div>
                }
              </div>
            } @else {
              <div style="text-align:center;padding:70px 20px;background:var(--card);border:1px solid var(--border);border-radius:12px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto 16px;color:var(--muted-foreground);"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                <h3 style="font:24px var(--font-display);margin-bottom:8px;">No orders yet</h3>
                <p style="color:var(--muted-foreground);margin-bottom:20px;">Your orders will appear here once you place a purchase.</p>
                <a routerLink="/shop" class="btn btn-primary">Start shopping</a>
              </div>
            }
          </div>
        }

        <!-- ================= WISHLIST TAB ================= -->
        @if (activeTab() === 'wishlist') {
          <div>
            <div class="section-heading" style="margin-bottom:24px;">
              <div>
                <span class="eyebrow">Saved Items</span>
                <h2 style="font:28px var(--font-display);margin-top:4px;">My Wishlist</h2>
              </div>
              <span style="font-size:13px;color:var(--muted-foreground);">{{ wishlist.getItems().length }} saved</span>
            </div>

            @if (wishlist.getItems().length === 0) {
              <div style="text-align:center;padding:70px 20px;background:var(--card);border:1px solid var(--border);border-radius:12px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto 16px;color:var(--muted-foreground);"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                <h3 style="font:24px var(--font-display);margin-bottom:8px;">Your wishlist is empty</h3>
                <p style="color:var(--muted-foreground);margin-bottom:20px;">Explore the XYRAA collection and save items for later.</p>
                <a routerLink="/shop" class="btn btn-primary">Browse Catalog</a>
              </div>
            } @else {
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px;">
                @for (item of wishlist.getItems(); track item.slug) {
                  <div class="product-card" style="background:var(--card);border:1px solid var(--border);border-radius:12px;overflow:hidden;">
                    <div class="product-media" style="aspect-ratio:1;position:relative;background:var(--muted);">
                      <a [routerLink]="['/product', item.slug]" style="display:block;width:100%;height:100%;">
                        <img [src]="productImage(item)" [alt]="item.name" style="width:100%;height:100%;object-fit:cover;display:block;" />
                      </a>
                    </div>
                    <div class="product-info" style="padding:16px;">
                      <a [routerLink]="['/product', item.slug]" style="text-decoration:none;color:inherit;">
                        <h3 style="font-size:14px;font-weight:600;margin-bottom:12px;">{{ item.name }}</h3>
                      </a>
                      <div style="display:flex;gap:8px;">
                        <a [routerLink]="['/product', item.slug]" class="btn btn-primary" style="flex:1;font-size:11px;height:36px;display:flex;align-items:center;justify-content:center;">View</a>
                        <button type="button" class="btn btn-ghost" style="font-size:11px;height:36px;border:1px solid var(--border);" (click)="wishlist.remove(item.slug)">Remove</button>
                      </div>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        }

        <!-- ================= QUOTES TAB ================= -->
        @if (activeTab() === 'quotes') {
          <div>
            <div class="section-heading" style="margin-bottom:24px;">
              <div>
                <span class="eyebrow">B2B &amp; Wholesale</span>
                <h2 style="font:28px var(--font-display);margin-top:4px;">Wholesale Quote Requests</h2>
              </div>
              <a routerLink="/request-a-quote" class="btn btn-primary btn-sm">Request a New Quote</a>
            </div>

            @if (quotes().length > 0) {
              <div style="display:flex;flex-direction:column;gap:16px;">
                @for (q of quotes(); track q.id) {
                  <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:22px 26px;display:grid;grid-template-columns:auto 1fr auto auto;gap:20px;align-items:center;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
                    <div style="width:48px;height:48px;border-radius:10px;background:rgba(196,151,58,0.1);display:flex;align-items:center;justify-content:center;color:#C4973A;border:1px solid rgba(196,151,58,0.25);">
                      <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></svg>
                    </div>
                    <div>
                      <div style="font-size:15px;font-weight:700;font-family:var(--font-display);color:var(--foreground);">{{ q.id }} \u2014 {{ q.company || q.customer }}</div>
                      <div style="font-size:12px;color:var(--muted-foreground);margin-top:2px;">
                        {{ q.date }} \xB7 {{ q.product }} ({{ q.qty }})
                      </div>
                      @if (q.notes) {
                        <div style="font-size:11px;color:var(--muted-foreground);margin-top:3px;font-style:italic;">{{ q.notes }}</div>
                      }
                    </div>
                    @if (q.estimatedValue) {
                      <div style="font-size:15px;font-weight:700;color:#5F0819;font-family:var(--font-display);">
                        {{ q.estimatedValue }}
                      </div>
                    } @else {
                      <div style="font-size:12px;color:var(--muted-foreground);">Estimate pending</div>
                    }
                    <span [style.background]="q.status === 'Closed' ? 'rgba(22,163,74,.1)' : q.status === 'Quoted' ? 'rgba(95,8,25,.1)' : 'rgba(234,179,8,.1)'"
                          [style.color]="q.status === 'Closed' ? '#16a34a' : q.status === 'Quoted' ? '#5F0819' : '#ca8a04'"
                          style="font-size:11px;font-weight:700;padding:4px 12px;border-radius:9999px;white-space:nowrap;">
                      {{ q.status }}
                    </span>
                  </div>
                }
              </div>
            } @else {
              <div style="text-align:center;padding:70px 20px;background:var(--card);border:1px solid var(--border);border-radius:12px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin:0 auto 16px;color:var(--muted-foreground);"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                <h3 style="font:24px var(--font-display);margin-bottom:8px;">No quote requests yet</h3>
                <p style="color:var(--muted-foreground);margin-bottom:20px;">Interested in commercial distribution or wholesale supply? Submit an inquiry.</p>
                <a routerLink="/request-a-quote" class="btn btn-primary">Request a Quote</a>
              </div>
            }
          </div>
        }

        <!-- ================= PROFILE TAB ================= -->
        @if (activeTab() === 'profile') {
          <div>
            <span class="eyebrow">Personal Information</span>
            <h2 style="font:28px var(--font-display);margin:4px 0 24px;">My Profile</h2>

            @if (profileSavedNotice()) {
              <div style="background:rgba(22,163,74,.1);color:#16a34a;border:1px solid rgba(22,163,74,.2);border-radius:8px;padding:12px 16px;margin-bottom:20px;font-size:13px;display:flex;align-items:center;gap:8px;">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                Profile settings saved successfully!
              </div>
            }

            <div style="background:var(--card);border:1px solid var(--border);border-radius:14px;padding:32px;max-width:640px;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
              <form (submit)="$event.preventDefault(); saveProfile()">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:18px;">
                  <div class="form-group">
                    <label style="display:block;font-size:12px;font-weight:600;margin-bottom:6px;">Full Name</label>
                    <input type="text" [(ngModel)]="profile.name" name="name" class="input" />
                  </div>
                  <div class="form-group">
                    <label style="display:block;font-size:12px;font-weight:600;margin-bottom:6px;">Email Address</label>
                    <input type="email" [(ngModel)]="profile.email" name="email" class="input" />
                  </div>
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:18px;">
                  <div class="form-group">
                    <label style="display:block;font-size:12px;font-weight:600;margin-bottom:6px;">Phone Number</label>
                    <input type="tel" [(ngModel)]="profile.phone" name="phone" class="input" />
                  </div>
                  <div class="form-group">
                    <label style="display:block;font-size:12px;font-weight:600;margin-bottom:6px;">Company / Affiliation</label>
                    <input type="text" [(ngModel)]="profile.company" name="company" class="input" />
                  </div>
                </div>

                <div class="form-group" style="margin-bottom:18px;">
                  <label style="display:block;font-size:12px;font-weight:600;margin-bottom:6px;">Default Street Address</label>
                  <input type="text" [(ngModel)]="profile.street" name="street" class="input" />
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px;">
                  <div class="form-group">
                    <label style="display:block;font-size:12px;font-weight:600;margin-bottom:6px;">City</label>
                    <input type="text" [(ngModel)]="profile.city" name="city" class="input" />
                  </div>
                  <div class="form-group">
                    <label style="display:block;font-size:12px;font-weight:600;margin-bottom:6px;">State</label>
                    <input type="text" [(ngModel)]="profile.state" name="state" class="input" />
                  </div>
                </div>

                <button type="submit" class="btn btn-primary btn-lg">Save Profile Changes</button>
              </form>
            </div>
          </div>
        }

        <!-- ================= SETTINGS TAB ================= -->
        @if (activeTab() === 'settings') {
          <div>
            <span class="eyebrow">Preferences &amp; Privacy</span>
            <h2 style="font:28px var(--font-display);margin:4px 0 24px;">Notification &amp; Security Settings</h2>

            <div style="background:var(--card);border:1px solid var(--border);border-radius:14px;padding:32px;max-width:640px;box-shadow:0 1px 3px rgba(0,0,0,0.03);">
              <h3 style="font-size:15px;font-weight:700;margin-bottom:16px;">Email &amp; SMS Communication</h3>
              <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:28px;">
                @for (pref of notificationPrefs; track pref) {
                  <label style="display:flex;align-items:center;gap:12px;font-size:13px;cursor:pointer;padding:12px 14px;border:1px solid var(--border);border-radius:8px;background:var(--card);">
                    <input type="checkbox" checked style="width:16px;height:16px;accent-color:#5F0819;" />
                    <span>{{ pref }}</span>
                  </label>
                }
              </div>

              <div style="border-top:1px solid var(--border);padding-top:20px;">
                <h3 style="font-size:15px;font-weight:700;margin-bottom:8px;">Discreet Shipping Default</h3>
                <p style="font-size:13px;color:var(--muted-foreground);margin-bottom:16px;">
                  All orders shipped to this profile automatically receive plain cardboard packaging with unmarked exterior labels.
                </p>
                <button type="button" class="btn btn-primary" (click)="saveProfile()">Save Preferences</button>
              </div>
            </div>
          </div>
        }

      </main>
    </div>
  </div>

  <!-- ORDER DETAIL MODAL -->
  @if (selectedOrder(); as ord) {
    <div style="position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;" (click)="closeOrderModal()">
      <div style="background:var(--card);border-radius:16px;max-width:580px;width:100%;max-height:90vh;overflow-y:auto;border:1px solid var(--border);padding:32px;box-shadow:0 10px 40px rgba(0,0,0,0.2);" (click)="$event.stopPropagation()">
        <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);padding-bottom:16px;margin-bottom:20px;">
          <div>
            <span class="eyebrow" style="font-size:10px;">Order Details</span>
            <h3 style="font:22px var(--font-display);margin-top:2px;color:var(--foreground);">{{ ord.id }}</h3>
          </div>
          <button type="button" (click)="closeOrderModal()" style="background:transparent;border:none;cursor:pointer;color:var(--muted-foreground);padding:6px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:20px;font-size:13px;">
          <div>
            <span style="color:var(--muted-foreground);display:block;font-size:11px;">Order Date</span>
            <strong>{{ ord.date }}</strong>
          </div>
          <div>
            <span style="color:var(--muted-foreground);display:block;font-size:11px;">Status</span>
            <strong style="color:#5F0819;">{{ ord.status }}</strong>
          </div>
          @if (ord.trackingNumber) {
            <div>
              <span style="color:var(--muted-foreground);display:block;font-size:11px;">Courier Tracking #</span>
              <strong style="font-family:monospace;">{{ ord.trackingNumber }}</strong>
            </div>
          }
          <div>
            <span style="color:var(--muted-foreground);display:block;font-size:11px;">Payment</span>
            <strong>{{ ord.payment || 'Verified (Card)' }}</strong>
          </div>
        </div>

        <!-- Shipping address -->
        @if (ord.shippingAddress) {
          <div style="background:var(--muted);border-radius:10px;padding:14px 16px;margin-bottom:20px;font-size:12px;">
            <span style="font-weight:700;display:block;margin-bottom:4px;color:var(--foreground);">Delivery Address:</span>
            {{ ord.shippingAddress.street }}, {{ ord.shippingAddress.city }}, {{ ord.shippingAddress.state }}
          </div>
        }

        <!-- Items list -->
        @if (ord.items && ord.items.length > 0) {
          <div style="border-top:1px solid var(--border);padding-top:16px;margin-bottom:20px;">
            <span style="font-weight:700;display:block;margin-bottom:12px;font-size:13px;">Items in this order:</span>
            <div style="display:flex;flex-direction:column;gap:10px;">
              @for (it of ord.items; track it.name) {
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">
                  <span>{{ it.qty || it.quantity || 1 }}x {{ it.name }}</span>
                  <strong>{{ money(it.price || ord.total) }}</strong>
                </div>
              }
            </div>
          </div>
        }

        <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border);padding-top:16px;margin-bottom:24px;">
          <span style="font-weight:700;font-size:14px;">Total Paid</span>
          <span style="font-size:22px;font-weight:700;color:#5F0819;font-family:var(--font-display);">{{ money(ord.total) }}</span>
        </div>

        <button type="button" class="btn btn-primary" style="width:100%;" (click)="closeOrderModal()">Close</button>
      </div>
    </div>
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(AccountComponent, { className: "AccountComponent", filePath: "projects/account/src/app/account/account.component.ts", lineNumber: 97 });
})();

// projects/account/src/app/app.routes.ts
var ACCOUNT_ROUTES = [
  { path: "", component: AccountComponent },
  { path: "account", component: AccountComponent }
];
export {
  ACCOUNT_ROUTES
};
//# sourceMappingURL=Module.js.map
