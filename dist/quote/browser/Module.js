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

// projects/quote/src/app/quote-form/quote-form.component.ts
import { Component, signal as signal2, inject } from "@angular/core";
import { RouterLink, ActivatedRoute } from "@angular/router";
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

// projects/quote/src/app/quote-form/quote-form.component.ts
import * as i02 from "@angular/core";
import * as i1 from "@angular/forms";
var _c0 = () => ({ tab: "quotes" });
function QuoteFormComponent_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 8);
    i02.\u0275\u0275element(1, "img", 25);
    i02.\u0275\u0275elementStart(2, "div", 26)(3, "span", 27);
    i02.\u0275\u0275text(4, "Quoting for product");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "strong");
    i02.\u0275\u0275text(6);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "small");
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(9, "button", 28);
    i02.\u0275\u0275listener("click", function QuoteFormComponent_Conditional_11_Conditional_1_Template_button_click_9_listener() {
      i02.\u0275\u0275restoreView(_r2);
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      return i02.\u0275\u0275resetView(ctx_r2.clearAttachedProduct());
    });
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(10, "svg", 29);
    i02.\u0275\u0275element(11, "path", 30);
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r4 = ctx;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275property("src", ctx_r2.productImage(p_r4))("alt", p_r4.name);
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate(p_r4.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2("", p_r4.descriptor, " \xB7 Retail ", ctx_r2.money(p_r4.price));
  }
}
function QuoteFormComponent_Conditional_11_For_27_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "option", 17);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r5 = ctx.$implicit;
    i02.\u0275\u0275property("value", s_r5);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(s_r5);
  }
}
function QuoteFormComponent_Conditional_11_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 11)(1, "label");
    i02.\u0275\u0275text(2, "Products / SKUs Needed");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(3, "input", 31);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function QuoteFormComponent_Conditional_11_Conditional_32_Template_input_ngModelChange_3_listener($event) {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext(2);
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.form.productName, $event) || (ctx_r2.form.productName = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.productName);
    i02.\u0275\u0275control();
  }
}
function QuoteFormComponent_Conditional_11_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275text(0, " Sending inquiry... ");
  }
}
function QuoteFormComponent_Conditional_11_Conditional_45_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(0, "svg", 29);
    i02.\u0275\u0275element(1, "line", 32)(2, "polygon", 33);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(3, " Submit Wholesale Quote Request ");
  }
}
function QuoteFormComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 6);
    i02.\u0275\u0275conditionalCreate(1, QuoteFormComponent_Conditional_11_Conditional_1_Template, 12, 5, "div", 8);
    i02.\u0275\u0275elementStart(2, "form", 9);
    i02.\u0275\u0275listener("submit", function QuoteFormComponent_Conditional_11_Template_form_submit_2_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.handleSubmit($event));
    });
    i02.\u0275\u0275elementStart(3, "div", 10)(4, "div", 11)(5, "label");
    i02.\u0275\u0275text(6, "Company / Pharmacy / Spa Name");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(7, "input", 12);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function QuoteFormComponent_Conditional_11_Template_input_ngModelChange_7_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.form.company, $event) || (ctx_r2.form.company = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "div", 11)(9, "label");
    i02.\u0275\u0275text(10, "Contact Person Name *");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "input", 13);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function QuoteFormComponent_Conditional_11_Template_input_ngModelChange_11_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.form.name, $event) || (ctx_r2.form.name = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(12, "div", 10)(13, "div", 11)(14, "label");
    i02.\u0275\u0275text(15, "Corporate Email *");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "input", 14);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function QuoteFormComponent_Conditional_11_Template_input_ngModelChange_16_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.form.email, $event) || (ctx_r2.form.email = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(17, "div", 11)(18, "label");
    i02.\u0275\u0275text(19, "Phone / WhatsApp *");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "input", 15);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function QuoteFormComponent_Conditional_11_Template_input_ngModelChange_20_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.form.phone, $event) || (ctx_r2.form.phone = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(21, "div", 10)(22, "div", 11)(23, "label");
    i02.\u0275\u0275text(24, "Delivery State / Region");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(25, "select", 16);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function QuoteFormComponent_Conditional_11_Template_select_ngModelChange_25_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.form.state, $event) || (ctx_r2.form.state = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275repeaterCreate(26, QuoteFormComponent_Conditional_11_For_27_Template, 2, 2, "option", 17, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(28, "div", 11)(29, "label");
    i02.\u0275\u0275text(30, "Estimated Quantity *");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(31, "input", 18);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function QuoteFormComponent_Conditional_11_Template_input_ngModelChange_31_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.form.qty, $event) || (ctx_r2.form.qty = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275conditionalCreate(32, QuoteFormComponent_Conditional_11_Conditional_32_Template, 4, 1, "div", 11);
    i02.\u0275\u0275elementStart(33, "div", 11)(34, "label");
    i02.\u0275\u0275text(35, "Special Instructions or Packaging Requirements");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(36, "textarea", 19);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function QuoteFormComponent_Conditional_11_Template_textarea_ngModelChange_36_listener($event) {
      i02.\u0275\u0275restoreView(_r1);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.form.notes, $event) || (ctx_r2.form.notes = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(37, "div", 20);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(38, "svg", 21);
    i02.\u0275\u0275element(39, "path", 22)(40, "path", 23);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(41, "span");
    i02.\u0275\u0275text(42, "All corporate and wholesale inquiries are handled confidentially by our dedicated Account Managers with NDA protection.");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(43, "button", 24);
    i02.\u0275\u0275conditionalCreate(44, QuoteFormComponent_Conditional_11_Conditional_44_Template, 1, 0)(45, QuoteFormComponent_Conditional_11_Conditional_45_Template, 4, 0);
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    let tmp_1_0;
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional((tmp_1_0 = ctx_r2.attachedProduct()) ? 1 : -1, tmp_1_0);
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.company);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.name);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.email);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.phone);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.state);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275repeater(ctx_r2.states);
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.qty);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(!ctx_r2.attachedProduct() ? 32 : -1);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.form.notes);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275property("disabled", ctx_r2.submitting());
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(ctx_r2.submitting() ? 44 : 45);
  }
}
function QuoteFormComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 7)(1, "div", 34);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(2, "svg", 35);
    i02.\u0275\u0275element(3, "polyline", 36);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(4, "span", 37);
    i02.\u0275\u0275text(5, "Request Registered Successfully");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "h2");
    i02.\u0275\u0275text(7, "Quote Request Received!");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(8, "p");
    i02.\u0275\u0275text(9, " Thank you for your interest in XYRAA wholesale supply. A dedicated corporate representative has been assigned to your inquiry and will email your formal invoice quote within 24 hours. ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(10, "div", 38)(11, "a", 39);
    i02.\u0275\u0275text(12, " View in My Quotes ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(13, "a", 40);
    i02.\u0275\u0275text(14, " Browse Products ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    i02.\u0275\u0275advance(11);
    i02.\u0275\u0275property("queryParams", i02.\u0275\u0275pureFunction0(1, _c0));
  }
}
var QuoteFormComponent = class _QuoteFormComponent {
  constructor() {
    this.quoteService = inject(QuoteService);
    this.productService = inject(ProductService);
    this.authService = inject(AuthService);
    this.route = inject(ActivatedRoute);
    this.money = money;
    this.productImage = productImage;
    this.form = {
      company: "",
      name: "David Okonkwo",
      email: "david.okonkwo@mail.com",
      phone: "+234 809 123 4567",
      state: "Lagos State",
      productName: "",
      qty: "50 packs",
      notes: "Commercial wholesale request for multi-outlet retail pharmacy chain."
    };
    this.attachedProduct = signal2(
      null,
      ...ngDevMode ? [{ debugName: "attachedProduct" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.submitted = signal2(
      false,
      ...ngDevMode ? [{ debugName: "submitted" }] : (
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
  ngOnInit() {
    const user = this.authService.getUser();
    if (user) {
      this.form.name = user.name || this.form.name;
      this.form.email = user.email || this.form.email;
    }
    this.route.queryParams.subscribe((params) => {
      const slug = params["slug"];
      const productParam = params["product"];
      const quantityParam = params["quantity"];
      if (slug) {
        const p = this.productService.getBySlug(slug);
        if (p) {
          this.attachedProduct.set(p);
          this.form.productName = p.name;
        }
      } else if (productParam) {
        this.form.productName = productParam;
      }
      if (quantityParam)
        this.form.qty = `${quantityParam} units`;
    });
  }
  clearAttachedProduct() {
    this.attachedProduct.set(null);
    this.form.productName = "";
  }
  handleSubmit(e) {
    e.preventDefault();
    this.submitting.set(true);
    const att = this.attachedProduct();
    this.quoteService.saveQuote({
      customer: this.form.name,
      company: this.form.company,
      email: this.form.email,
      phone: this.form.phone,
      product: att ? att.name : this.form.productName || "XYRAA Bulk Collection",
      sku: att?.sku || "XY-BULK",
      qty: this.form.qty,
      notes: `${this.form.notes} (Delivery State: ${this.form.state})`,
      productSlug: att?.slug,
      productImage: att ? this.productImage(att) : void 0
    });
    setTimeout(() => {
      this.submitting.set(false);
      this.submitted.set(true);
    }, 700);
  }
  static {
    this.\u0275fac = function QuoteFormComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _QuoteFormComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _QuoteFormComponent, selectors: [["app-quote-form"]], decls: 13, vars: 1, consts: [[1, "site-shell", "commerce-page", "min-h-screen"], [1, "page-header"], [1, "wrap"], [1, "eyebrow"], [1, "section-pad"], [1, "wrap", 2, "max-width", "760px", "margin", "0 auto"], [1, "quote-card"], [1, "success-card"], [1, "attached-banner"], [1, "quote-form", 3, "submit"], [1, "form-grid-2"], [1, "form-group"], ["name", "company", "placeholder", "e.g. Apex Retailers Ltd", 1, "input", 3, "ngModelChange", "ngModel"], ["required", "", "name", "name", "placeholder", "David Okonkwo", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "email", "required", "", "name", "email", "placeholder", "procurement@company.ng", 1, "input", 3, "ngModelChange", "ngModel"], ["type", "tel", "required", "", "name", "phone", "placeholder", "+234 809 123 4567", 1, "input", 3, "ngModelChange", "ngModel"], ["name", "state", 1, "input", 3, "ngModelChange", "ngModel"], [3, "value"], ["required", "", "name", "qty", "placeholder", "e.g. 50 packs, 200 bottles/month", 1, "input", 3, "ngModelChange", "ngModel"], ["rows", "3", "name", "notes", "placeholder", "e.g. High-security master cartons, custom retailer labeling, recurring monthly fulfillment\u2026", 1, "input", 2, "resize", "vertical", 3, "ngModelChange", "ngModel"], [1, "discreet-notice"], ["xmlns", "http://www.w3.org/2000/svg", "width", "18", "height", "18", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#5F0819", "stroke-width", "2"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["d", "m9 12 2 2 4-4"], ["type", "submit", 1, "btn", "btn-primary", "btn-lg", 2, "width", "100%", "margin-top", "8px", 3, "disabled"], [1, "attached-thumb", 3, "src", "alt"], [1, "attached-info"], [1, "eyebrow", 2, "font-size", "10px"], ["type", "button", "title", "Remove product link", 1, "btn-clear", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M18 6 6 18M6 6l12 12"], ["name", "productName", "placeholder", "e.g. XYRAA Personal Lubricants (200ml) & Condoms (12pk)", 1, "input", 3, "ngModelChange", "ngModel"], ["x1", "22", "y1", "2", "x2", "11", "y2", "13"], ["points", "22 2 15 22 11 13 2 9 22 2"], [1, "success-icon"], ["xmlns", "http://www.w3.org/2000/svg", "width", "32", "height", "32", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#16a34a", "stroke-width", "2.5"], ["points", "20 6 9 17 4 12"], [1, "eyebrow", 2, "color", "#16a34a"], [1, "success-actions"], ["routerLink", "/account", 1, "btn", "btn-primary", 3, "queryParams"], ["routerLink", "/shop", 1, "btn", "btn-ghost", 2, "border", "1px solid var(--border)"]], template: function QuoteFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "span", 3);
        i02.\u0275\u0275text(4, "Wholesale & Bulk Procurement");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(5, "h1");
        i02.\u0275\u0275text(6, "Request a Quote");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(7, "p");
        i02.\u0275\u0275text(8, " Tell us what you need and your expected monthly quantity. Our wholesale procurement desk responds with confidential tiered pricing within 24 business hours. ");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(9, "section", 4)(10, "div", 5);
        i02.\u0275\u0275conditionalCreate(11, QuoteFormComponent_Conditional_11_Template, 46, 11, "div", 6)(12, QuoteFormComponent_Conditional_12_Template, 15, 2, "div", 7);
        i02.\u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(11);
        i02.\u0275\u0275conditional(!ctx.submitted() ? 11 : 12);
      }
    }, dependencies: [RouterLink, FormsModule, i1.\u0275NgNoValidate, i1.NgSelectOption, i1.\u0275NgSelectMultipleOption, i1.DefaultValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.NgModel, i1.NgForm, CommonModule], styles: ["\n.quote-card[_ngcontent-%COMP%] {\n  background: var(--%NS%card);\n  border: 1px solid var(--%NS%border);\n  border-radius: 16px;\n  padding: 36px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.attached-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  background: var(--%NS%muted);\n  border: 1px solid var(--%NS%border);\n  border-radius: 12px;\n  padding: 14px 18px;\n  margin-bottom: 24px;\n}\n.attached-thumb[_ngcontent-%COMP%] {\n  width: 54px;\n  height: 54px;\n  border-radius: 8px;\n  object-fit: cover;\n  background: var(--%NS%card);\n  border: 1px solid var(--%NS%border);\n}\n.attached-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.attached-info[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  color: var(--%NS%foreground);\n}\n.attached-info[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: var(--%NS%muted-foreground);\n  margin-top: 2px;\n}\n.btn-clear[_ngcontent-%COMP%] {\n  background: transparent;\n  border: none;\n  color: var(--%NS%muted-foreground);\n  cursor: pointer;\n  padding: 6px;\n  border-radius: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.btn-clear[_ngcontent-%COMP%]:hover {\n  color: var(--%NS%destructive);\n  background: rgba(0, 0, 0, 0.05);\n}\n.form-grid-2[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n@media (max-width: 600px) {\n  .form-grid-2[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.form-group[_ngcontent-%COMP%] {\n  margin-bottom: 18px;\n}\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--%NS%foreground);\n  margin-bottom: 6px;\n}\n.discreet-notice[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: var(--%NS%muted);\n  border: 1px solid var(--%NS%border);\n  border-radius: 10px;\n  padding: 14px 16px;\n  font-size: 12px;\n  color: var(--%NS%muted-foreground);\n  margin-bottom: 20px;\n}\n.discreet-notice[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.success-card[_ngcontent-%COMP%] {\n  text-align: center;\n  background: var(--%NS%card);\n  border: 1px solid var(--%NS%border);\n  border-radius: 16px;\n  padding: 60px 32px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.success-icon[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  border-radius: 50%;\n  background: rgba(22, 163, 74, 0.1);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 20px;\n}\n.success-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 600;\n  font-family: var(--%NS%font-display);\n  margin: 8px 0 12px;\n  color: var(--%NS%foreground);\n}\n.success-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--%NS%muted-foreground);\n  max-width: 520px;\n  margin: 0 auto 28px;\n  line-height: 1.6;\n}\n.success-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 14px;\n  flex-wrap: wrap;\n}\n/*# sourceMappingURL=quote-form.component.css.map */"] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(QuoteFormComponent, [{
    type: Component,
    args: [{ selector: "app-quote-form", standalone: true, imports: [RouterLink, FormsModule, CommonModule], template: `<div class="site-shell commerce-page min-h-screen">
  <div class="page-header">
    <div class="wrap">
      <span class="eyebrow">Wholesale &amp; Bulk Procurement</span>
      <h1>Request a Quote</h1>
      <p>
        Tell us what you need and your expected monthly quantity. Our wholesale procurement desk responds with confidential tiered pricing within 24 business hours.
      </p>
    </div>
  </div>

  <section class="section-pad">
    <div class="wrap" style="max-width:760px;margin:0 auto;">
      @if (!submitted()) {
        <div class="quote-card">
          <!-- Attached product banner if any -->
          @if (attachedProduct(); as p) {
            <div class="attached-banner">
              <img [src]="productImage(p)" [alt]="p.name" class="attached-thumb" />
              <div class="attached-info">
                <span class="eyebrow" style="font-size:10px;">Quoting for product</span>
                <strong>{{ p.name }}</strong>
                <small>{{ p.descriptor }} \xB7 Retail {{ money(p.price) }}</small>
              </div>
              <button type="button" class="btn-clear" (click)="clearAttachedProduct()" title="Remove product link">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
              </button>
            </div>
          }

          <form (submit)="handleSubmit($event)" class="quote-form">
            <div class="form-grid-2">
              <div class="form-group">
                <label>Company / Pharmacy / Spa Name</label>
                <input class="input" [(ngModel)]="form.company" name="company" placeholder="e.g. Apex Retailers Ltd" />
              </div>
              <div class="form-group">
                <label>Contact Person Name *</label>
                <input class="input" required [(ngModel)]="form.name" name="name" placeholder="David Okonkwo" />
              </div>
            </div>

            <div class="form-grid-2">
              <div class="form-group">
                <label>Corporate Email *</label>
                <input class="input" type="email" required [(ngModel)]="form.email" name="email" placeholder="procurement@company.ng" />
              </div>
              <div class="form-group">
                <label>Phone / WhatsApp *</label>
                <input class="input" type="tel" required [(ngModel)]="form.phone" name="phone" placeholder="+234 809 123 4567" />
              </div>
            </div>

            <div class="form-grid-2">
              <div class="form-group">
                <label>Delivery State / Region</label>
                <select class="input" [(ngModel)]="form.state" name="state">
                  @for (s of states; track s) {
                    <option [value]="s">{{ s }}</option>
                  }
                </select>
              </div>
              <div class="form-group">
                <label>Estimated Quantity *</label>
                <input class="input" required [(ngModel)]="form.qty" name="qty" placeholder="e.g. 50 packs, 200 bottles/month" />
              </div>
            </div>

            @if (!attachedProduct()) {
              <div class="form-group">
                <label>Products / SKUs Needed</label>
                <input class="input" [(ngModel)]="form.productName" name="productName" placeholder="e.g. XYRAA Personal Lubricants (200ml) &amp; Condoms (12pk)" />
              </div>
            }

            <div class="form-group">
              <label>Special Instructions or Packaging Requirements</label>
              <textarea class="input" rows="3" [(ngModel)]="form.notes" name="notes" placeholder="e.g. High-security master cartons, custom retailer labeling, recurring monthly fulfillment\u2026" style="resize:vertical;"></textarea>
            </div>

            <div class="discreet-notice">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              <span>All corporate and wholesale inquiries are handled confidentially by our dedicated Account Managers with NDA protection.</span>
            </div>

            <button type="submit" class="btn btn-primary btn-lg" style="width:100%;margin-top:8px;" [disabled]="submitting()">
              @if (submitting()) {
                Sending inquiry...
              } @else {
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
                Submit Wholesale Quote Request
              }
            </button>
          </form>
        </div>
      } @else {
        <div class="success-card">
          <div class="success-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span class="eyebrow" style="color:#16a34a;">Request Registered Successfully</span>
          <h2>Quote Request Received!</h2>
          <p>
            Thank you for your interest in XYRAA wholesale supply. A dedicated corporate representative has been assigned to your inquiry and will email your formal invoice quote within 24 hours.
          </p>
          <div class="success-actions">
            <a routerLink="/account" [queryParams]="{ tab: 'quotes' }" class="btn btn-primary">
              View in My Quotes
            </a>
            <a routerLink="/shop" class="btn btn-ghost" style="border:1px solid var(--border);">
              Browse Products
            </a>
          </div>
        </div>
      }
    </div>
  </section>
</div>
`, styles: ["/* projects/quote/src/app/quote-form/quote-form.component.css */\n.quote-card {\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 16px;\n  padding: 36px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.attached-banner {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  background: var(--muted);\n  border: 1px solid var(--border);\n  border-radius: 12px;\n  padding: 14px 18px;\n  margin-bottom: 24px;\n}\n.attached-thumb {\n  width: 54px;\n  height: 54px;\n  border-radius: 8px;\n  object-fit: cover;\n  background: var(--card);\n  border: 1px solid var(--border);\n}\n.attached-info {\n  flex: 1;\n  min-width: 0;\n}\n.attached-info strong {\n  display: block;\n  font-size: 14px;\n  color: var(--foreground);\n}\n.attached-info small {\n  display: block;\n  font-size: 11px;\n  color: var(--muted-foreground);\n  margin-top: 2px;\n}\n.btn-clear {\n  background: transparent;\n  border: none;\n  color: var(--muted-foreground);\n  cursor: pointer;\n  padding: 6px;\n  border-radius: 4px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.btn-clear:hover {\n  color: var(--destructive);\n  background: rgba(0, 0, 0, 0.05);\n}\n.form-grid-2 {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n@media (max-width: 600px) {\n  .form-grid-2 {\n    grid-template-columns: 1fr;\n  }\n}\n.form-group {\n  margin-bottom: 18px;\n}\n.form-group label {\n  display: block;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--foreground);\n  margin-bottom: 6px;\n}\n.discreet-notice {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: var(--muted);\n  border: 1px solid var(--border);\n  border-radius: 10px;\n  padding: 14px 16px;\n  font-size: 12px;\n  color: var(--muted-foreground);\n  margin-bottom: 20px;\n}\n.discreet-notice svg {\n  flex-shrink: 0;\n}\n.success-card {\n  text-align: center;\n  background: var(--card);\n  border: 1px solid var(--border);\n  border-radius: 16px;\n  padding: 60px 32px;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);\n}\n.success-icon {\n  width: 68px;\n  height: 68px;\n  border-radius: 50%;\n  background: rgba(22, 163, 74, 0.1);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin: 0 auto 20px;\n}\n.success-card h2 {\n  font-size: 28px;\n  font-weight: 600;\n  font-family: var(--font-display);\n  margin: 8px 0 12px;\n  color: var(--foreground);\n}\n.success-card p {\n  font-size: 14px;\n  color: var(--muted-foreground);\n  max-width: 520px;\n  margin: 0 auto 28px;\n  line-height: 1.6;\n}\n.success-actions {\n  display: flex;\n  justify-content: center;\n  gap: 14px;\n  flex-wrap: wrap;\n}\n/*# sourceMappingURL=quote-form.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(QuoteFormComponent, { className: "QuoteFormComponent", filePath: "projects/quote/src/app/quote-form/quote-form.component.ts", lineNumber: 14 });
})();

// projects/quote/src/app/app.routes.ts
var QUOTE_ROUTES = [
  { path: "", component: QuoteFormComponent },
  { path: "request-a-quote", component: QuoteFormComponent }
];
export {
  QUOTE_ROUTES
};
//# sourceMappingURL=Module.js.map
