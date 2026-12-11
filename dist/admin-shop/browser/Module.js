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

// projects/admin-shop/src/app/products/products.component.ts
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

// projects/admin-shop/src/app/products/products.component.ts
import * as i02 from "@angular/core";
import * as i1 from "@angular/forms";
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.slug;
function ProductsManagementComponent_For_24_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "option", 16);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r1 = ctx.$implicit;
    i02.\u0275\u0275property("value", c_r1.id);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(c_r1.label);
  }
}
function ProductsManagementComponent_For_53_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "span", 34);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r3 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", p_r3.badge, " ");
  }
}
function ProductsManagementComponent_For_53_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "del", 37);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const p_r3 = i02.\u0275\u0275nextContext().$implicit;
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r3.original));
  }
}
function ProductsManagementComponent_For_53_Template(rf, ctx) {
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
    i02.\u0275\u0275conditionalCreate(9, ProductsManagementComponent_For_53_Conditional_9_Template, 2, 1, "span", 34);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(10, "td", 35);
    i02.\u0275\u0275text(11);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(12, "td", 25)(13, "strong", 36);
    i02.\u0275\u0275text(14);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275conditionalCreate(15, ProductsManagementComponent_For_53_Conditional_15_Template, 2, 1, "del", 37);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "td", 38)(17, "span", 39);
    i02.\u0275\u0275text(18, "\u2605");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(19);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(20, "td", 25)(21, "button", 40);
    i02.\u0275\u0275listener("click", function ProductsManagementComponent_For_53_Template_button_click_21_listener() {
      const p_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.toggleStock(p_r3));
    });
    i02.\u0275\u0275element(22, "span", 41);
    i02.\u0275\u0275elementStart(23, "span");
    i02.\u0275\u0275text(24);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(25, "td", 26)(26, "div", 42)(27, "button", 43);
    i02.\u0275\u0275listener("click", function ProductsManagementComponent_For_53_Template_button_click_27_listener() {
      const p_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.openViewModal(p_r3));
    });
    i02.\u0275\u0275text(28, " View ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(29, "button", 44);
    i02.\u0275\u0275listener("click", function ProductsManagementComponent_For_53_Template_button_click_29_listener() {
      const p_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.openEditModal(p_r3));
    });
    i02.\u0275\u0275text(30, " Edit ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(31, "button", 45);
    i02.\u0275\u0275listener("click", function ProductsManagementComponent_For_53_Template_button_click_31_listener() {
      const p_r3 = i02.\u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.confirmDelete(p_r3));
    });
    i02.\u0275\u0275text(32, " Delete ");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const p_r3 = ctx.$implicit;
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275property("src", ctx_r3.productImage(p_r3))("alt", p_r3.name);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(p_r3.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r3.descriptor);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(p_r3.badge ? 9 : -1);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r3.categoryLabel(p_r3.category), " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(p_r3.price));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(p_r3.original > p_r3.price ? 15 : -1);
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate2(" ", p_r3.rating, " (", p_r3.reviews, ") ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("background", p_r3.inStock ? "#dcfce7" : "#fee2e2")("color", p_r3.inStock ? "#15803d" : "#b91c1c");
    i02.\u0275\u0275property("title", "Click to mark " + (p_r3.inStock ? "Out of Stock" : "In Stock"));
    i02.\u0275\u0275advance();
    i02.\u0275\u0275styleProp("background", p_r3.inStock ? "#16a34a" : "#dc2626");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(p_r3.inStock ? "In Stock" : "Out of Stock");
  }
}
function ProductsManagementComponent_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 28)(1, "div", 46)(2, "div", 47)(3, "h3", 48);
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "button", 49);
    i02.\u0275\u0275listener("click", function ProductsManagementComponent_Conditional_54_Template_button_click_5_listener() {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.closeModals());
    });
    i02.\u0275\u0275text(6, "\xD7");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "form", 50);
    i02.\u0275\u0275listener("submit", function ProductsManagementComponent_Conditional_54_Template_form_submit_7_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      ctx_r3.saveProduct();
      return i02.\u0275\u0275resetView($event.preventDefault());
    });
    i02.\u0275\u0275elementStart(8, "div")(9, "label", 51);
    i02.\u0275\u0275text(10, "Product Name *");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "input", 52);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function ProductsManagementComponent_Conditional_54_Template_input_ngModelChange_11_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.name, $event) || (ctx_r3.formModel.name = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(12, "div", 53)(13, "div")(14, "label", 51);
    i02.\u0275\u0275text(15, "Category *");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "select", 54);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function ProductsManagementComponent_Conditional_54_Template_select_ngModelChange_16_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.category, $event) || (ctx_r3.formModel.category = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementStart(17, "option", 55);
    i02.\u0275\u0275text(18, "Personal Lubricants");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(19, "option", 56);
    i02.\u0275\u0275text(20, "Condoms & Protection");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(21, "option", 57);
    i02.\u0275\u0275text(22, "Women's Intimate Care");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(23, "option", 58);
    i02.\u0275\u0275text(24, "Men's Intimate Care");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(25, "option", 59);
    i02.\u0275\u0275text(26, "Desire Collection");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(27, "option", 60);
    i02.\u0275\u0275text(28, "Botanical Mouthwash");
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(29, "div")(30, "label", 51);
    i02.\u0275\u0275text(31, "Badge (Optional)");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(32, "input", 61);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function ProductsManagementComponent_Conditional_54_Template_input_ngModelChange_32_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.badge, $event) || (ctx_r3.formModel.badge = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(33, "div", 53)(34, "div")(35, "label", 51);
    i02.\u0275\u0275text(36, "Selling Price (\u20A6) *");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(37, "input", 62);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function ProductsManagementComponent_Conditional_54_Template_input_ngModelChange_37_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.price, $event) || (ctx_r3.formModel.price = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(38, "div")(39, "label", 51);
    i02.\u0275\u0275text(40, "Regular / Original Price (\u20A6)");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(41, "input", 63);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function ProductsManagementComponent_Conditional_54_Template_input_ngModelChange_41_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.original, $event) || (ctx_r3.formModel.original = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(42, "div")(43, "label", 51);
    i02.\u0275\u0275text(44, "Short Descriptor");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(45, "input", 64);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function ProductsManagementComponent_Conditional_54_Template_input_ngModelChange_45_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.descriptor, $event) || (ctx_r3.formModel.descriptor = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(46, "div", 65)(47, "input", 66);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function ProductsManagementComponent_Conditional_54_Template_input_ngModelChange_47_listener($event) {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r3.formModel.inStock, $event) || (ctx_r3.formModel.inStock = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(48, "label", 67);
    i02.\u0275\u0275text(49, "Available in stock for immediate dispatch");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(50, "div", 68)(51, "button", 69);
    i02.\u0275\u0275listener("click", function ProductsManagementComponent_Conditional_54_Template_button_click_51_listener() {
      i02.\u0275\u0275restoreView(_r5);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.closeModals());
    });
    i02.\u0275\u0275text(52, " Cancel ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(53, "button", 70);
    i02.\u0275\u0275text(54);
    i02.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r3.editingProduct() ? "Edit Product" : "Add New Product", " ");
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.name);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.category);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(16);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.badge);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.price);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.original);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.descriptor);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r3.formModel.inStock);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275textInterpolate1(" ", ctx_r3.editingProduct() ? "Save Changes" : "Create Product", " ");
  }
}
function ProductsManagementComponent_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 28)(1, "div", 71)(2, "div", 47)(3, "h3", 48);
    i02.\u0275\u0275text(4, "Product SKU Details");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(5, "button", 49);
    i02.\u0275\u0275listener("click", function ProductsManagementComponent_Conditional_55_Template_button_click_5_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.closeModals());
    });
    i02.\u0275\u0275text(6, "\xD7");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(7, "div", 72);
    i02.\u0275\u0275element(8, "img", 73);
    i02.\u0275\u0275elementStart(9, "h4", 74);
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(11, "p", 75);
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(13, "div", 76)(14, "div")(15, "strong", 77);
    i02.\u0275\u0275text(16, "Category:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(17, "span", 78);
    i02.\u0275\u0275text(18);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(19, "div")(20, "strong", 77);
    i02.\u0275\u0275text(21, "Price:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(22, "span", 79);
    i02.\u0275\u0275text(23);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(24, "div")(25, "strong", 77);
    i02.\u0275\u0275text(26, "Rating:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(27, "span", 78);
    i02.\u0275\u0275text(28);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(29, "div")(30, "strong", 77);
    i02.\u0275\u0275text(31, "Status:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(32, "span", 80);
    i02.\u0275\u0275text(33);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(34, "div", 81)(35, "button", 82);
    i02.\u0275\u0275listener("click", function ProductsManagementComponent_Conditional_55_Template_button_click_35_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.closeModals());
    });
    i02.\u0275\u0275text(36, " Close ");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(8);
    i02.\u0275\u0275property("src", ctx_r3.productImage(ctx_r3.viewingProduct()))("alt", ctx_r3.viewingProduct().name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r3.viewingProduct().name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r3.viewingProduct().descriptor);
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275textInterpolate(ctx_r3.categoryLabel(ctx_r3.viewingProduct().category));
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate(ctx_r3.money(ctx_r3.viewingProduct().price));
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate2("\u2605 ", ctx_r3.viewingProduct().rating, " (", ctx_r3.viewingProduct().reviews, " reviews)");
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275styleProp("color", ctx_r3.viewingProduct().inStock ? "#16a34a" : "#dc2626");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(ctx_r3.viewingProduct().inStock ? "In Stock" : "Out of Stock");
  }
}
function ProductsManagementComponent_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 28)(1, "div", 83)(2, "h3", 84);
    i02.\u0275\u0275text(3, "Confirm Deletion");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "p", 85);
    i02.\u0275\u0275text(5, " Are you sure you want to remove ");
    i02.\u0275\u0275elementStart(6, "strong");
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275text(8, " from the store catalog? This action will archive this SKU immediately. ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "div", 86)(10, "button", 69);
    i02.\u0275\u0275listener("click", function ProductsManagementComponent_Conditional_56_Template_button_click_10_listener() {
      i02.\u0275\u0275restoreView(_r7);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.closeModals());
    });
    i02.\u0275\u0275text(11, " Cancel ");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(12, "button", 87);
    i02.\u0275\u0275listener("click", function ProductsManagementComponent_Conditional_56_Template_button_click_12_listener() {
      i02.\u0275\u0275restoreView(_r7);
      const ctx_r3 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r3.deleteProduct());
    });
    i02.\u0275\u0275text(13, " Delete Product ");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275textInterpolate1('"', ctx_r3.productToDelete().name, '"');
  }
}
function ProductsManagementComponent_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 29);
    i02.\u0275\u0275namespaceSVG();
    i02.\u0275\u0275elementStart(1, "svg", 88);
    i02.\u0275\u0275element(2, "path", 89);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275namespaceHTML();
    i02.\u0275\u0275elementStart(3, "span");
    i02.\u0275\u0275text(4);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(4);
    i02.\u0275\u0275textInterpolate(ctx_r3.toastMessage());
  }
}
var ProductsManagementComponent = class _ProductsManagementComponent {
  constructor() {
    this.productService = inject(ProductService);
    this.money = money;
    this.productImage = productImage;
    this.categoryLabel = categoryLabel;
    this.searchQuery = signal2(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedCategory = signal2(
      "all",
      ...ngDevMode ? [{ debugName: "selectedCategory" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.selectedStock = signal2(
      "all",
      ...ngDevMode ? [{ debugName: "selectedStock" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // Internal mutable product list
    this.productsList = signal2(
      [...this.productService.getAll()],
      ...ngDevMode ? [{ debugName: "productsList" }] : (
        /* istanbul ignore next */
        []
      )
    );
    // Modal states
    this.isAddModalOpen = signal2(
      false,
      ...ngDevMode ? [{ debugName: "isAddModalOpen" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.editingProduct = signal2(
      null,
      ...ngDevMode ? [{ debugName: "editingProduct" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.viewingProduct = signal2(
      null,
      ...ngDevMode ? [{ debugName: "viewingProduct" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.productToDelete = signal2(
      null,
      ...ngDevMode ? [{ debugName: "productToDelete" }] : (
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
    // Form model for Add / Edit
    this.formModel = {
      name: "",
      slug: "",
      category: "lubricant",
      price: 3500,
      original: 4500,
      descriptor: "",
      badge: "",
      inStock: true,
      rating: 4.8,
      reviews: 12
    };
    this.categories = [
      { id: "all", label: "All Categories" },
      { id: "lubricant", label: "Personal Lubricants" },
      { id: "protection", label: "Condoms & Protection" },
      { id: "women", label: "Women's Intimate Care" },
      { id: "men", label: "Men's Intimate Care" },
      { id: "desire", label: "Desire Collection" },
      { id: "mouthwash", label: "Botanical Mouthwash" }
    ];
    this.filteredProducts = computed(
      () => {
        const q = this.searchQuery().toLowerCase().trim();
        const cat = this.selectedCategory();
        const stock = this.selectedStock();
        return this.productsList().filter((p) => {
          const matchesQ = !q || p.name.toLowerCase().includes(q) || p.descriptor.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
          const matchesCat = cat === "all" || p.category === cat;
          const matchesStock = stock === "all" || stock === "instock" && p.inStock || stock === "outofstock" && !p.inStock;
          return matchesQ && matchesCat && matchesStock;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredProducts" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => this.toastMessage.set(""), 3500);
  }
  openAddModal() {
    this.formModel = {
      name: "",
      slug: "",
      category: "lubricant",
      price: 3500,
      original: 4500,
      descriptor: "",
      badge: "New",
      inStock: true,
      rating: 5,
      reviews: 1
    };
    this.isAddModalOpen.set(true);
  }
  openEditModal(p) {
    this.editingProduct.set(p);
    this.formModel = {
      name: p.name,
      slug: p.slug,
      category: p.category,
      price: p.price,
      original: p.original,
      descriptor: p.descriptor,
      badge: p.badge || "",
      inStock: p.inStock,
      rating: p.rating,
      reviews: p.reviews
    };
  }
  saveProduct() {
    if (!this.formModel.name.trim())
      return;
    if (this.editingProduct()) {
      const slug = this.editingProduct().slug;
      this.productsList.update((list) => list.map((item) => item.slug === slug ? __spreadProps(__spreadValues({}, item), {
        name: this.formModel.name,
        category: this.formModel.category,
        price: Number(this.formModel.price),
        original: Number(this.formModel.original),
        descriptor: this.formModel.descriptor,
        badge: this.formModel.badge || void 0,
        inStock: this.formModel.inStock
      }) : item));
      this.editingProduct.set(null);
      this.showToast(`Product "${this.formModel.name}" updated successfully`);
    } else {
      const slug = this.formModel.slug.trim() || this.formModel.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const newProd = {
        name: this.formModel.name,
        slug,
        category: this.formModel.category,
        price: Number(this.formModel.price),
        original: Number(this.formModel.original),
        descriptor: this.formModel.descriptor || "Premium intimate care formulated for comfort",
        badge: this.formModel.badge || void 0,
        inStock: this.formModel.inStock,
        rating: 4.9,
        reviews: 1
      };
      this.productsList.update((list) => [newProd, ...list]);
      this.isAddModalOpen.set(false);
      this.showToast(`New SKU "${newProd.name}" added to catalog`);
    }
  }
  toggleStock(p) {
    this.productsList.update((list) => list.map((item) => item.slug === p.slug ? __spreadProps(__spreadValues({}, item), { inStock: !item.inStock }) : item));
    this.showToast(`"${p.name}" marked as ${!p.inStock ? "In Stock" : "Out of Stock"}`);
  }
  confirmDelete(p) {
    this.productToDelete.set(p);
  }
  deleteProduct() {
    if (!this.productToDelete())
      return;
    const name = this.productToDelete().name;
    this.productsList.update((list) => list.filter((item) => item.slug !== this.productToDelete().slug));
    this.productToDelete.set(null);
    this.showToast(`Product "${name}" deleted from catalog`);
  }
  openViewModal(p) {
    this.viewingProduct.set(p);
  }
  closeModals() {
    this.isAddModalOpen.set(false);
    this.editingProduct.set(null);
    this.viewingProduct.set(null);
    this.productToDelete.set(null);
  }
  static {
    this.\u0275fac = function ProductsManagementComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProductsManagementComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _ProductsManagementComponent, selectors: [["app-products-management"]], decls: 58, vars: 9, consts: [[2, "display", "flex", "align-items", "flex-end", "justify-content", "space-between", "margin-bottom", "24px", "gap", "20px", "flex-wrap", "wrap"], [2, "font-size", "11px", "font-weight", "800", "text-transform", "uppercase", "letter-spacing", "0.14em", "color", "#5F0819", "margin-bottom", "4px"], [2, "font-family", "var(--font-display, 'Playfair Display', serif)", "font-size", "26px", "font-weight", "700", "color", "#2C2623", "margin", "0"], [2, "color", "#786E65", "font-size", "13px", "margin", "4px 0 0"], ["type", "button", 2, "background", "#5F0819", "color", "#FAF7F2", "border", "none", "padding", "10px 18px", "border-radius", "6px", "font-size", "12px", "font-weight", "700", "display", "inline-flex", "align-items", "center", "gap", "8px", "cursor", "pointer", "box-shadow", "0 2px 6px rgba(95,8,25,0.25)", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["x1", "12", "y1", "5", "x2", "12", "y2", "19"], ["x1", "5", "y1", "12", "x2", "19", "y2", "12"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "8px", "padding", "14px 18px", "margin-bottom", "20px", "display", "flex", "align-items", "center", "justify-content", "space-between", "gap", "16px", "flex-wrap", "wrap"], [2, "display", "flex", "align-items", "center", "gap", "12px", "flex", "1", "min-width", "280px"], [2, "position", "relative", "flex", "1"], ["type", "text", "placeholder", "Search by name, SKU, or formula...", 2, "width", "100%", "height", "38px", "padding", "0 12px 0 34px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "12px", "outline", "none", 3, "input", "value"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#786E65", "stroke-width", "2", 2, "position", "absolute", "left", "12px", "top", "12px"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], [2, "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "12px", "background", "#FFFFFF", "color", "#2C2623", "cursor", "pointer", 3, "change", "value"], [3, "value"], ["value", "all"], ["value", "instock"], ["value", "outofstock"], [2, "font-size", "12px", "font-weight", "700", "color", "#786E65"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "10px", "box-shadow", "0 1px 3px rgba(0,0,0,0.04)", "overflow", "hidden"], [2, "overflow-x", "auto"], [2, "width", "100%", "border-collapse", "collapse", "font-size", "13px", "text-align", "left"], [2, "background", "#FAF7F2", "border-bottom", "1px solid #E6E1DA", "color", "#786E65", "font-size", "11px", "text-transform", "uppercase", "letter-spacing", "0.06em"], [2, "padding", "12px 14px"], [2, "padding", "12px 14px", "text-align", "right"], [2, "border-bottom", "1px solid #F2EEE9", "transition", "background 0.15s"], [2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.55)", "z-index", "999", "display", "flex", "align-items", "center", "justify-content", "center", "padding", "20px"], [2, "position", "fixed", "bottom", "24px", "right", "24px", "background", "#1F1B18", "color", "#FAF7F2", "padding", "12px 20px", "border-radius", "8px", "font-size", "13px", "font-weight", "700", "box-shadow", "0 10px 25px rgba(0,0,0,0.3)", "display", "flex", "align-items", "center", "gap", "10px", "z-index", "9999", "border-left", "4px solid #5F0819"], [2, "display", "flex", "align-items", "center", "gap", "12px"], [2, "width", "40px", "height", "40px", "object-fit", "cover", "border-radius", "6px", "background", "#F4ECE7", "border", "1px solid #E6E1DA", "flex-shrink", "0", 3, "src", "alt"], [2, "font-weight", "700", "color", "#2C2623"], [2, "font-size", "11px", "color", "#786E65"], [2, "display", "inline-block", "margin-left", "6px", "padding", "1px 6px", "border-radius", "4px", "font-size", "9px", "font-weight", "800", "background", "#F4ECE7", "color", "#5F0819", "border", "1px solid rgba(95,8,25,0.2)"], [2, "padding", "12px 14px", "color", "#786E65", "font-size", "12px", "font-weight", "600"], [2, "color", "#2C2623", "font-size", "13px"], [2, "color", "#A49B92", "font-size", "11px", "margin-left", "4px"], [2, "padding", "12px 14px", "color", "#786E65", "font-size", "12px"], [2, "color", "#eab308", "font-size", "13px"], ["type", "button", 2, "border", "none", "padding", "4px 10px", "border-radius", "999px", "font-size", "11px", "font-weight", "700", "cursor", "pointer", "display", "inline-flex", "align-items", "center", "gap", "5px", 3, "click", "title"], [2, "width", "6px", "height", "6px", "border-radius", "50%", "display", "inline-block"], [2, "display", "inline-flex", "align-items", "center", "gap", "6px"], ["type", "button", "title", "View Product Details", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "5px 8px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "color", "#2C2623", "cursor", "pointer", 3, "click"], ["type", "button", "title", "Edit Product", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "5px 8px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "color", "#5F0819", "cursor", "pointer", 3, "click"], ["type", "button", "title", "Delete Product", 2, "background", "#FFF5F5", "border", "1px solid #FED7D7", "padding", "5px 8px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "color", "#C53030", "cursor", "pointer", 3, "click"], [2, "background", "#FFFFFF", "border-radius", "12px", "max-width", "540px", "width", "100%", "max-height", "90vh", "overflow-y", "auto", "box-shadow", "0 20px 40px rgba(0,0,0,0.3)", "padding", "24px"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "border-bottom", "1px solid #E6E1DA", "padding-bottom", "12px", "margin-bottom", "18px"], [2, "margin", "0", "font-size", "18px", "font-weight", "800", "color", "#2C2623"], ["type", "button", 2, "background", "none", "border", "none", "font-size", "22px", "color", "#786E65", "cursor", "pointer", 3, "click"], [2, "display", "flex", "flex-direction", "column", "gap", "14px", 3, "submit"], [2, "display", "block", "font-size", "12px", "font-weight", "700", "color", "#2C2623", "margin-bottom", "4px"], ["type", "text", "name", "name", "required", "", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "12px"], ["name", "category", 2, "width", "100%", "height", "38px", "padding", "0 10px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", "background", "white", 3, "ngModelChange", "ngModel"], ["value", "lubricant"], ["value", "protection"], ["value", "women"], ["value", "men"], ["value", "desire"], ["value", "mouthwash"], ["type", "text", "name", "badge", "placeholder", "Best Seller, New...", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "price", "required", "", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "original", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "descriptor", "placeholder", "e.g. Water-based, long-lasting comfort", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], [2, "display", "flex", "align-items", "center", "gap", "10px", "padding", "8px 0"], ["type", "checkbox", "id", "instock-check", "name", "inStock", 2, "width", "16px", "height", "16px", "accent-color", "#5F0819", 3, "ngModelChange", "ngModel"], ["for", "instock-check", 2, "font-size", "13px", "font-weight", "700", "color", "#2C2623", "cursor", "pointer"], [2, "display", "flex", "align-items", "center", "justify-content", "flex-end", "gap", "10px", "border-top", "1px solid #E6E1DA", "padding-top", "16px", "margin-top", "8px"], ["type", "button", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "8px 16px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "submit", 2, "background", "#5F0819", "color", "#FAF7F2", "border", "none", "padding", "8px 20px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer"], [2, "background", "#FFFFFF", "border-radius", "12px", "max-width", "500px", "width", "100%", "max-height", "90vh", "overflow-y", "auto", "box-shadow", "0 20px 40px rgba(0,0,0,0.3)", "padding", "24px"], [2, "text-align", "center", "margin-bottom", "18px"], [2, "width", "140px", "height", "140px", "object-fit", "cover", "border-radius", "10px", "margin-inline", "auto", "border", "1px solid #E6E1DA", 3, "src", "alt"], [2, "font-size", "18px", "font-weight", "800", "color", "#2C2623", "margin", "12px 0 4px"], [2, "font-size", "13px", "color", "#786E65", "margin", "0"], [2, "background", "#FAF7F2", "border-radius", "8px", "padding", "16px", "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "12px", "font-size", "12px", "margin-bottom", "18px"], [2, "color", "#786E65"], [2, "display", "block", "font-weight", "700", "color", "#2C2623"], [2, "display", "block", "font-weight", "700", "color", "#5F0819"], [2, "display", "block", "font-weight", "700"], [2, "display", "flex", "justify-content", "flex-end"], ["type", "button", 2, "background", "#5F0819", "color", "#FAF7F2", "border", "none", "padding", "8px 20px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "background", "#FFFFFF", "border-radius", "12px", "max-width", "440px", "width", "100%", "box-shadow", "0 20px 40px rgba(0,0,0,0.3)", "padding", "24px"], [2, "margin", "0 0 10px", "font-size", "18px", "font-weight", "800", "color", "#b91c1c"], [2, "font-size", "13px", "color", "#786E65", "margin", "0 0 18px", "line-height", "1.5"], [2, "display", "flex", "justify-content", "flex-end", "gap", "10px"], ["type", "button", 2, "background", "#b91c1c", "color", "#FFFFFF", "border", "none", "padding", "8px 18px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#22c55e", "stroke-width", "2"], ["d", "M20 6 9 17l-5-5"]], template: function ProductsManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "div")(3, "div", 1);
        i02.\u0275\u0275text(4, " Shop Catalog ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(5, "h1", 2);
        i02.\u0275\u0275text(6, " Products Management ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(7, "p", 3);
        i02.\u0275\u0275text(8, " Manage intimate wellness formulations, pricing, badges, and warehouse stock inventory. ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(9, "button", 4);
        i02.\u0275\u0275listener("click", function ProductsManagementComponent_Template_button_click_9_listener() {
          return ctx.openAddModal();
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(10, "svg", 5);
        i02.\u0275\u0275element(11, "line", 6)(12, "line", 7);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(13, "span");
        i02.\u0275\u0275text(14, "Add New Product");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(15, "div", 8)(16, "div", 9)(17, "div", 10)(18, "input", 11);
        i02.\u0275\u0275listener("input", function ProductsManagementComponent_Template_input_input_18_listener($event) {
          return ctx.searchQuery.set($event.target.value);
        });
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(19, "svg", 12);
        i02.\u0275\u0275element(20, "circle", 13)(21, "path", 14);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(22, "select", 15);
        i02.\u0275\u0275listener("change", function ProductsManagementComponent_Template_select_change_22_listener($event) {
          return ctx.selectedCategory.set($event.target.value);
        });
        i02.\u0275\u0275repeaterCreate(23, ProductsManagementComponent_For_24_Template, 2, 2, "option", 16, _forTrack0);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(25, "select", 15);
        i02.\u0275\u0275listener("change", function ProductsManagementComponent_Template_select_change_25_listener($event) {
          return ctx.selectedStock.set($event.target.value);
        });
        i02.\u0275\u0275elementStart(26, "option", 17);
        i02.\u0275\u0275text(27, "All Inventory");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(28, "option", 18);
        i02.\u0275\u0275text(29, "In Stock Only");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(30, "option", 19);
        i02.\u0275\u0275text(31, "Out of Stock");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(32, "div", 20);
        i02.\u0275\u0275text(33);
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(34, "div", 21)(35, "div", 22)(36, "table", 23)(37, "thead")(38, "tr", 24)(39, "th", 25);
        i02.\u0275\u0275text(40, "Product & Formula");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(41, "th", 25);
        i02.\u0275\u0275text(42, "Category");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(43, "th", 25);
        i02.\u0275\u0275text(44, "Price");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(45, "th", 25);
        i02.\u0275\u0275text(46, "Rating");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(47, "th", 25);
        i02.\u0275\u0275text(48, "Stock Status");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(49, "th", 26);
        i02.\u0275\u0275text(50, "Actions");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(51, "tbody");
        i02.\u0275\u0275repeaterCreate(52, ProductsManagementComponent_For_53_Template, 33, 18, "tr", 27, _forTrack1);
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275conditionalCreate(54, ProductsManagementComponent_Conditional_54_Template, 55, 9, "div", 28);
        i02.\u0275\u0275conditionalCreate(55, ProductsManagementComponent_Conditional_55_Template, 37, 11, "div", 28);
        i02.\u0275\u0275conditionalCreate(56, ProductsManagementComponent_Conditional_56_Template, 14, 1, "div", 28);
        i02.\u0275\u0275conditionalCreate(57, ProductsManagementComponent_Conditional_57_Template, 5, 1, "div", 29);
        i02.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(18);
        i02.\u0275\u0275property("value", ctx.searchQuery());
        i02.\u0275\u0275advance(4);
        i02.\u0275\u0275property("value", ctx.selectedCategory());
        i02.\u0275\u0275advance();
        i02.\u0275\u0275repeater(ctx.categories);
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275property("value", ctx.selectedStock());
        i02.\u0275\u0275advance(8);
        i02.\u0275\u0275textInterpolate2(" Showing ", ctx.filteredProducts().length, " of ", ctx.productsList().length, " products ");
        i02.\u0275\u0275advance(19);
        i02.\u0275\u0275repeater(ctx.filteredProducts());
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275conditional(ctx.isAddModalOpen() || ctx.editingProduct() ? 54 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.viewingProduct() ? 55 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.productToDelete() ? 56 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.toastMessage() ? 57 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, i1.\u0275NgNoValidate, i1.NgSelectOption, i1.\u0275NgSelectMultipleOption, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.CheckboxControlValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.NgModel, i1.NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(ProductsManagementComponent, [{
    type: Component,
    args: [{ selector: "app-products-management", standalone: true, imports: [CommonModule, FormsModule], template: `<div>
  <!-- Header row -->
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:24px;gap:20px;flex-wrap:wrap;">
    <div>
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;">
        Shop Catalog
      </div>
      <h1 style="font-family:var(--font-display, 'Playfair Display', serif);font-size:26px;font-weight:700;color:#2C2623;margin:0;">
        Products Management
      </h1>
      <p style="color:#786E65;font-size:13px;margin:4px 0 0;">
        Manage intimate wellness formulations, pricing, badges, and warehouse stock inventory.
      </p>
    </div>

    <button
      type="button"
      (click)="openAddModal()"
      style="background:#5F0819;color:#FAF7F2;border:none;padding:10px 18px;border-radius:6px;font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:8px;cursor:pointer;box-shadow:0 2px 6px rgba(95,8,25,0.25);"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      <span>Add New Product</span>
    </button>
  </div>

  <!-- Filter & Search Toolbar -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:8px;padding:14px 18px;margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
    <div style="display:flex;align-items:center;gap:12px;flex:1;min-width:280px;">
      <div style="position:relative;flex:1;">
        <input
          type="text"
          placeholder="Search by name, SKU, or formula..."
          [value]="searchQuery()"
          (input)="searchQuery.set($any($event.target).value)"
          style="width:100%;height:38px;padding:0 12px 0 34px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;outline:none;"
        />
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#786E65" stroke-width="2" style="position:absolute;left:12px;top:12px;">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        </svg>
      </div>

      <select
        [value]="selectedCategory()"
        (change)="selectedCategory.set($any($event.target).value)"
        style="height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;background:#FFFFFF;color:#2C2623;cursor:pointer;"
      >
        @for (c of categories; track c.id) {
          <option [value]="c.id">{{ c.label }}</option>
        }
      </select>

      <select
        [value]="selectedStock()"
        (change)="selectedStock.set($any($event.target).value)"
        style="height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;background:#FFFFFF;color:#2C2623;cursor:pointer;"
      >
        <option value="all">All Inventory</option>
        <option value="instock">In Stock Only</option>
        <option value="outofstock">Out of Stock</option>
      </select>
    </div>

    <div style="font-size:12px;font-weight:700;color:#786E65;">
      Showing {{ filteredProducts().length }} of {{ productsList().length }} products
    </div>
  </div>

  <!-- Products Table Card -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,0.04);overflow:hidden;">
    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">
        <thead>
          <tr style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#786E65;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">
            <th style="padding:12px 14px;">Product & Formula</th>
            <th style="padding:12px 14px;">Category</th>
            <th style="padding:12px 14px;">Price</th>
            <th style="padding:12px 14px;">Rating</th>
            <th style="padding:12px 14px;">Stock Status</th>
            <th style="padding:12px 14px;text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (p of filteredProducts(); track p.slug) {
            <tr style="border-bottom:1px solid #F2EEE9;transition:background 0.15s;">
              <!-- Product info -->
              <td style="padding:12px 14px;">
                <div style="display:flex;align-items:center;gap:12px;">
                  <img
                    [src]="productImage(p)"
                    [alt]="p.name"
                    style="width:40px;height:40px;object-fit:cover;border-radius:6px;background:#F4ECE7;border:1px solid #E6E1DA;flex-shrink:0;"
                  />
                  <div>
                    <div style="font-weight:700;color:#2C2623;">{{ p.name }}</div>
                    <small style="font-size:11px;color:#786E65;">{{ p.descriptor }}</small>
                    @if (p.badge) {
                      <span style="display:inline-block;margin-left:6px;padding:1px 6px;border-radius:4px;font-size:9px;font-weight:800;background:#F4ECE7;color:#5F0819;border:1px solid rgba(95,8,25,0.2);">
                        {{ p.badge }}
                      </span>
                    }
                  </div>
                </div>
              </td>

              <!-- Category -->
              <td style="padding:12px 14px;color:#786E65;font-size:12px;font-weight:600;">
                {{ categoryLabel(p.category) }}
              </td>

              <!-- Price -->
              <td style="padding:12px 14px;">
                <strong style="color:#2C2623;font-size:13px;">{{ money(p.price) }}</strong>
                @if (p.original > p.price) {
                  <del style="color:#A49B92;font-size:11px;margin-left:4px;">{{ money(p.original) }}</del>
                }
              </td>

              <!-- Rating -->
              <td style="padding:12px 14px;color:#786E65;font-size:12px;">
                <span style="color:#eab308;font-size:13px;">\u2605</span> {{ p.rating }} ({{ p.reviews }})
              </td>

              <!-- Stock toggle button -->
              <td style="padding:12px 14px;">
                <button
                  type="button"
                  (click)="toggleStock(p)"
                  [title]="'Click to mark ' + (p.inStock ? 'Out of Stock' : 'In Stock')"
                  style="border:none;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:5px;"
                  [style.background]="p.inStock ? '#dcfce7' : '#fee2e2'"
                  [style.color]="p.inStock ? '#15803d' : '#b91c1c'"
                >
                  <span [style.background]="p.inStock ? '#16a34a' : '#dc2626'" style="width:6px;height:6px;border-radius:50%;display:inline-block;"></span>
                  <span>{{ p.inStock ? 'In Stock' : 'Out of Stock' }}</span>
                </button>
              </td>

              <!-- Action buttons -->
              <td style="padding:12px 14px;text-align:right;">
                <div style="display:inline-flex;align-items:center;gap:6px;">
                  <button
                    type="button"
                    (click)="openViewModal(p)"
                    title="View Product Details"
                    style="background:#FAF7F2;border:1px solid #D8D2C9;padding:5px 8px;border-radius:4px;font-size:11px;font-weight:700;color:#2C2623;cursor:pointer;"
                  >
                    View
                  </button>
                  <button
                    type="button"
                    (click)="openEditModal(p)"
                    title="Edit Product"
                    style="background:#FAF7F2;border:1px solid #D8D2C9;padding:5px 8px;border-radius:4px;font-size:11px;font-weight:700;color:#5F0819;cursor:pointer;"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    (click)="confirmDelete(p)"
                    title="Delete Product"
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

  <!-- ADD / EDIT PRODUCT MODAL -->
  @if (isAddModalOpen() || editingProduct()) {
    <div style="position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="background:#FFFFFF;border-radius:12px;max-width:540px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 20px 40px rgba(0,0,0,0.3);padding:24px;">
        <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #E6E1DA;padding-bottom:12px;margin-bottom:18px;">
          <h3 style="margin:0;font-size:18px;font-weight:800;color:#2C2623;">
            {{ editingProduct() ? 'Edit Product' : 'Add New Product' }}
          </h3>
          <button type="button" (click)="closeModals()" style="background:none;border:none;font-size:22px;color:#786E65;cursor:pointer;">&times;</button>
        </div>

        <form (submit)="saveProduct(); $event.preventDefault();" style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Product Name *</label>
            <input type="text" [(ngModel)]="formModel.name" name="name" required style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Category *</label>
              <select [(ngModel)]="formModel.category" name="category" style="width:100%;height:38px;padding:0 10px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;background:white;">
                <option value="lubricant">Personal Lubricants</option>
                <option value="protection">Condoms & Protection</option>
                <option value="women">Women's Intimate Care</option>
                <option value="men">Men's Intimate Care</option>
                <option value="desire">Desire Collection</option>
                <option value="mouthwash">Botanical Mouthwash</option>
              </select>
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Badge (Optional)</label>
              <input type="text" [(ngModel)]="formModel.badge" name="badge" placeholder="Best Seller, New..." style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Selling Price (\u20A6) *</label>
              <input type="number" [(ngModel)]="formModel.price" name="price" required style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Regular / Original Price (\u20A6)</label>
              <input type="number" [(ngModel)]="formModel.original" name="original" style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
            </div>
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Short Descriptor</label>
            <input type="text" [(ngModel)]="formModel.descriptor" name="descriptor" placeholder="e.g. Water-based, long-lasting comfort" style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
          </div>

          <div style="display:flex;align-items:center;gap:10px;padding:8px 0;">
            <input type="checkbox" id="instock-check" [(ngModel)]="formModel.inStock" name="inStock" style="width:16px;height:16px;accent-color:#5F0819;" />
            <label for="instock-check" style="font-size:13px;font-weight:700;color:#2C2623;cursor:pointer;">Available in stock for immediate dispatch</label>
          </div>

          <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;border-top:1px solid #E6E1DA;padding-top:16px;margin-top:8px;">
            <button type="button" (click)="closeModals()" style="background:#FAF7F2;border:1px solid #D8D2C9;padding:8px 16px;border-radius:6px;font-weight:700;cursor:pointer;">
              Cancel
            </button>
            <button type="submit" style="background:#5F0819;color:#FAF7F2;border:none;padding:8px 20px;border-radius:6px;font-weight:700;cursor:pointer;">
              {{ editingProduct() ? 'Save Changes' : 'Create Product' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  }

  <!-- VIEW PRODUCT MODAL -->
  @if (viewingProduct()) {
    <div style="position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="background:#FFFFFF;border-radius:12px;max-width:500px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 20px 40px rgba(0,0,0,0.3);padding:24px;">
        <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #E6E1DA;padding-bottom:12px;margin-bottom:18px;">
          <h3 style="margin:0;font-size:18px;font-weight:800;color:#2C2623;">Product SKU Details</h3>
          <button type="button" (click)="closeModals()" style="background:none;border:none;font-size:22px;color:#786E65;cursor:pointer;">&times;</button>
        </div>

        <div style="text-align:center;margin-bottom:18px;">
          <img [src]="productImage(viewingProduct())" [alt]="viewingProduct()!.name" style="width:140px;height:140px;object-fit:cover;border-radius:10px;margin-inline:auto;border:1px solid #E6E1DA;" />
          <h4 style="font-size:18px;font-weight:800;color:#2C2623;margin:12px 0 4px;">{{ viewingProduct()!.name }}</h4>
          <p style="font-size:13px;color:#786E65;margin:0;">{{ viewingProduct()!.descriptor }}</p>
        </div>

        <div style="background:#FAF7F2;border-radius:8px;padding:16px;display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:12px;margin-bottom:18px;">
          <div><strong style="color:#786E65;">Category:</strong> <span style="display:block;font-weight:700;color:#2C2623;">{{ categoryLabel(viewingProduct()!.category) }}</span></div>
          <div><strong style="color:#786E65;">Price:</strong> <span style="display:block;font-weight:700;color:#5F0819;">{{ money(viewingProduct()!.price) }}</span></div>
          <div><strong style="color:#786E65;">Rating:</strong> <span style="display:block;font-weight:700;color:#2C2623;">\u2605 {{ viewingProduct()!.rating }} ({{ viewingProduct()!.reviews }} reviews)</span></div>
          <div><strong style="color:#786E65;">Status:</strong> <span style="display:block;font-weight:700;" [style.color]="viewingProduct()!.inStock ? '#16a34a' : '#dc2626'">{{ viewingProduct()!.inStock ? 'In Stock' : 'Out of Stock' }}</span></div>
        </div>

        <div style="display:flex;justify-content:flex-end;">
          <button type="button" (click)="closeModals()" style="background:#5F0819;color:#FAF7F2;border:none;padding:8px 20px;border-radius:6px;font-weight:700;cursor:pointer;">
            Close
          </button>
        </div>
      </div>
    </div>
  }

  <!-- DELETE CONFIRMATION MODAL -->
  @if (productToDelete()) {
    <div style="position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="background:#FFFFFF;border-radius:12px;max-width:440px;width:100%;box-shadow:0 20px 40px rgba(0,0,0,0.3);padding:24px;">
        <h3 style="margin:0 0 10px;font-size:18px;font-weight:800;color:#b91c1c;">Confirm Deletion</h3>
        <p style="font-size:13px;color:#786E65;margin:0 0 18px;line-height:1.5;">
          Are you sure you want to remove <strong>"{{ productToDelete()!.name }}"</strong> from the store catalog? This action will archive this SKU immediately.
        </p>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" (click)="closeModals()" style="background:#FAF7F2;border:1px solid #D8D2C9;padding:8px 16px;border-radius:6px;font-weight:700;cursor:pointer;">
            Cancel
          </button>
          <button type="button" (click)="deleteProduct()" style="background:#b91c1c;color:#FFFFFF;border:none;padding:8px 18px;border-radius:6px;font-weight:700;cursor:pointer;">
            Delete Product
          </button>
        </div>
      </div>
    </div>
  }

  <!-- TOAST NOTIFICATION -->
  @if (toastMessage()) {
    <div style="position:fixed;bottom:24px;right:24px;background:#1F1B18;color:#FAF7F2;padding:12px 20px;border-radius:8px;font-size:13px;font-weight:700;box-shadow:0 10px 25px rgba(0,0,0,0.3);display:flex;align-items:center;gap:10px;z-index:9999;border-left:4px solid #5F0819;">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>
      <span>{{ toastMessage() }}</span>
    </div>
  }
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(ProductsManagementComponent, { className: "ProductsManagementComponent", filePath: "projects/admin-shop/src/app/products/products.component.ts", lineNumber: 12 });
})();

// projects/admin-shop/src/app/categories/categories.component.ts
import { Component as Component2, signal as signal3 } from "@angular/core";
import { CommonModule as CommonModule2 } from "@angular/common";
import { FormsModule as FormsModule2 } from "@angular/forms";
import { RouterLink } from "@angular/router";
import * as i03 from "@angular/core";
import * as i12 from "@angular/forms";
var _c0 = () => ["/admin/shop/products"];
var _c1 = (a0) => ({ category: a0 });
var _forTrack02 = ($index, $item) => $item.id;
function CategoriesManagementComponent_For_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275elementStart(0, "div", 9)(1, "div")(2, "div", 12)(3, "div", 13);
    i03.\u0275\u0275element(4, "img", 14);
    i03.\u0275\u0275elementStart(5, "div")(6, "h3", 15);
    i03.\u0275\u0275text(7);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(8, "span", 16);
    i03.\u0275\u0275text(9);
    i03.\u0275\u0275elementEnd()()();
    i03.\u0275\u0275elementStart(10, "span", 17);
    i03.\u0275\u0275text(11);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(12, "p", 18);
    i03.\u0275\u0275text(13);
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(14, "div", 19)(15, "span", 20);
    i03.\u0275\u0275text(16);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(17, "div", 21)(18, "a", 22);
    i03.\u0275\u0275text(19, " View Products ");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(20, "button", 23);
    i03.\u0275\u0275listener("click", function CategoriesManagementComponent_For_17_Template_button_click_20_listener() {
      const cat_r2 = i03.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r2.openEditModal(cat_r2));
    });
    i03.\u0275\u0275text(21, " Edit ");
    i03.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const cat_r2 = ctx.$implicit;
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275property("src", cat_r2.image)("alt", cat_r2.name);
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(cat_r2.name);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate1("slug: /shop?category=", cat_r2.id);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate1(" ", cat_r2.status, " ");
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate1(" ", cat_r2.description, " ");
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate1(" ", cat_r2.count, " Active SKUs ");
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275property("routerLink", i03.\u0275\u0275pureFunction0(9, _c0))("queryParams", i03.\u0275\u0275pureFunction1(10, _c1, cat_r2.id));
  }
}
function CategoriesManagementComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275elementStart(0, "div", 10)(1, "div", 24)(2, "div", 25)(3, "h3", 26);
    i03.\u0275\u0275text(4);
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(5, "button", 27);
    i03.\u0275\u0275listener("click", function CategoriesManagementComponent_Conditional_18_Template_button_click_5_listener() {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r2.closeModals());
    });
    i03.\u0275\u0275text(6, "\xD7");
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(7, "form", 28);
    i03.\u0275\u0275listener("submit", function CategoriesManagementComponent_Conditional_18_Template_form_submit_7_listener($event) {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      ctx_r2.saveCategory();
      return i03.\u0275\u0275resetView($event.preventDefault());
    });
    i03.\u0275\u0275elementStart(8, "div")(9, "label", 29);
    i03.\u0275\u0275text(10, "Category Name *");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(11, "input", 30);
    i03.\u0275\u0275controlCreate();
    i03.\u0275\u0275twoWayListener("ngModelChange", function CategoriesManagementComponent_Conditional_18_Template_input_ngModelChange_11_listener($event) {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      i03.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.name, $event) || (ctx_r2.formModel.name = $event);
      return i03.\u0275\u0275resetView($event);
    });
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(12, "div")(13, "label", 29);
    i03.\u0275\u0275text(14, "Description");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(15, "textarea", 31);
    i03.\u0275\u0275controlCreate();
    i03.\u0275\u0275twoWayListener("ngModelChange", function CategoriesManagementComponent_Conditional_18_Template_textarea_ngModelChange_15_listener($event) {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      i03.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.description, $event) || (ctx_r2.formModel.description = $event);
      return i03.\u0275\u0275resetView($event);
    });
    i03.\u0275\u0275elementEnd()();
    i03.\u0275\u0275elementStart(16, "div", 32)(17, "button", 33);
    i03.\u0275\u0275listener("click", function CategoriesManagementComponent_Conditional_18_Template_button_click_17_listener() {
      i03.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r2.closeModals());
    });
    i03.\u0275\u0275text(18, " Cancel ");
    i03.\u0275\u0275elementEnd();
    i03.\u0275\u0275elementStart(19, "button", 34);
    i03.\u0275\u0275text(20, " Save Category ");
    i03.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275textInterpolate1(" ", ctx_r2.editingCategory() ? "Edit Category" : "Add New Category", " ");
    i03.\u0275\u0275advance(7);
    i03.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.name);
    i03.\u0275\u0275control();
    i03.\u0275\u0275advance(4);
    i03.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.description);
    i03.\u0275\u0275control();
  }
}
function CategoriesManagementComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275elementStart(0, "div", 11);
    i03.\u0275\u0275text(1);
    i03.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate1(" ", ctx_r2.toastMessage(), " ");
  }
}
var CategoriesManagementComponent = class _CategoriesManagementComponent {
  constructor() {
    this.categories = signal3(
      [
        {
          id: "lubricant",
          name: "Personal Lubricants",
          description: "Water-based and premium silicone formulas crafted for maximum comfort and natural glide.",
          count: 4,
          image: "assets/cat-lubricants.jpg",
          status: "Active"
        },
        {
          id: "protection",
          name: "Condoms & Protection",
          description: "Ultra-thin latex and non-latex condoms rigorously electronically tested for maximum safety.",
          count: 4,
          image: "assets/cat-condoms.jpg",
          status: "Active"
        },
        {
          id: "women",
          name: "Women's Intimate Care",
          description: "pH-balanced, gynecologist-reviewed botanicals, balancing washes, and soothing wipes.",
          count: 3,
          image: "assets/cat-women.jpg",
          status: "Active"
        },
        {
          id: "men",
          name: "Men's Intimate Care",
          description: "Refreshing botanical cleansers, active shower washes, and male personal care formulations.",
          count: 2,
          image: "assets/cat-men.jpg",
          status: "Active"
        },
        {
          id: "desire",
          name: "Desire Collection",
          description: "Sensual warming massage oils, botanical elixirs, and elevated bedroom wellness additions.",
          count: 2,
          image: "assets/cat-desire.jpg",
          status: "Active"
        },
        {
          id: "mouthwash",
          name: "Botanical Mouthwash",
          description: "Long-lasting peppermint, herbal infusion breath sprays, and elevated oral freshness formulas.",
          count: 2,
          image: "assets/cat-mouthwash.jpg",
          status: "Active"
        }
      ],
      ...ngDevMode ? [{ debugName: "categories" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.editingCategory = signal3(
      null,
      ...ngDevMode ? [{ debugName: "editingCategory" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isAddModalOpen = signal3(
      false,
      ...ngDevMode ? [{ debugName: "isAddModalOpen" }] : (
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
    this.formModel = {
      id: "",
      name: "",
      description: "",
      count: 0,
      image: "assets/cat-lubricants.jpg",
      status: "Active"
    };
  }
  openAddModal() {
    this.formModel = {
      id: "",
      name: "",
      description: "",
      count: 0,
      image: "assets/cat-lubricants.jpg",
      status: "Active"
    };
    this.isAddModalOpen.set(true);
  }
  openEditModal(cat) {
    this.editingCategory.set(cat);
    this.formModel = __spreadValues({}, cat);
  }
  saveCategory() {
    if (!this.formModel.name.trim())
      return;
    if (this.editingCategory()) {
      this.categories.update((list) => list.map((c) => c.id === this.editingCategory().id ? __spreadValues({}, this.formModel) : c));
      this.editingCategory.set(null);
      this.showToast(`Category "${this.formModel.name}" updated`);
    } else {
      const id = this.formModel.id.trim() || this.formModel.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const newCat = __spreadProps(__spreadValues({}, this.formModel), { id });
      this.categories.update((list) => [...list, newCat]);
      this.isAddModalOpen.set(false);
      this.showToast(`Category "${newCat.name}" created`);
    }
  }
  closeModals() {
    this.isAddModalOpen.set(false);
    this.editingCategory.set(null);
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => this.toastMessage.set(""), 3e3);
  }
  static {
    this.\u0275fac = function CategoriesManagementComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CategoriesManagementComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _CategoriesManagementComponent, selectors: [["app-categories-management"]], decls: 20, vars: 2, consts: [[2, "display", "flex", "align-items", "flex-end", "justify-content", "space-between", "margin-bottom", "24px", "gap", "20px", "flex-wrap", "wrap"], [2, "font-size", "11px", "font-weight", "800", "text-transform", "uppercase", "letter-spacing", "0.14em", "color", "#5F0819", "margin-bottom", "4px"], [2, "font-family", "var(--font-display, 'Playfair Display', serif)", "font-size", "26px", "font-weight", "700", "color", "#2C2623", "margin", "0"], [2, "color", "#786E65", "font-size", "13px", "margin", "4px 0 0"], ["type", "button", 2, "background", "#5F0819", "color", "#FAF7F2", "border", "none", "padding", "10px 18px", "border-radius", "6px", "font-size", "12px", "font-weight", "700", "display", "inline-flex", "align-items", "center", "gap", "8px", "cursor", "pointer", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["x1", "12", "y1", "5", "x2", "12", "y2", "19"], ["x1", "5", "y1", "12", "x2", "19", "y2", "12"], [2, "display", "grid", "grid-template-columns", "repeat(auto-fit, minmax(320px, 1fr))", "gap", "20px", "margin-bottom", "28px"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "10px", "padding", "20px", "box-shadow", "0 1px 3px rgba(0,0,0,0.04)", "display", "flex", "flex-direction", "column", "justify-content", "space-between"], [2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.55)", "z-index", "999", "display", "flex", "align-items", "center", "justify-content", "center", "padding", "20px"], [2, "position", "fixed", "bottom", "24px", "right", "24px", "background", "#1F1B18", "color", "#FAF7F2", "padding", "12px 20px", "border-radius", "8px", "font-size", "13px", "font-weight", "700", "box-shadow", "0 10px 25px rgba(0,0,0,0.3)", "z-index", "9999", "border-left", "4px solid #5F0819"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "margin-bottom", "14px"], [2, "display", "flex", "align-items", "center", "gap", "12px"], [2, "width", "48px", "height", "48px", "border-radius", "50%", "object-fit", "cover", "border", "2px solid #5F0819", 3, "src", "alt"], [2, "font-size", "16px", "font-weight", "800", "color", "#2C2623", "margin", "0 0 2px"], [2, "font-size", "11px", "font-family", "monospace", "color", "#5F0819", "font-weight", "700"], [2, "font-size", "11px", "font-weight", "800", "padding", "2px 8px", "border-radius", "999px", "background", "#dcfce7", "color", "#15803d"], [2, "font-size", "13px", "color", "#786E65", "margin", "0 0 16px", "line-height", "1.5"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "border-top", "1px solid #F2EEE9", "padding-top", "14px"], [2, "font-size", "12px", "font-weight", "700", "color", "#2C2623"], [2, "display", "flex", "align-items", "center", "gap", "8px"], [2, "font-size", "11px", "font-weight", "700", "color", "#5F0819", "text-decoration", "none", "padding", "5px 10px", "background", "#FAF7F2", "border", "1px solid #E6E1DA", "border-radius", "4px", 3, "routerLink", "queryParams"], ["type", "button", 2, "font-size", "11px", "font-weight", "700", "color", "#2C2623", "background", "#FAF7F2", "border", "1px solid #E6E1DA", "border-radius", "4px", "padding", "5px 10px", "cursor", "pointer", 3, "click"], [2, "background", "#FFFFFF", "border-radius", "12px", "max-width", "480px", "width", "100%", "box-shadow", "0 20px 40px rgba(0,0,0,0.3)", "padding", "24px"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "border-bottom", "1px solid #E6E1DA", "padding-bottom", "12px", "margin-bottom", "18px"], [2, "margin", "0", "font-size", "18px", "font-weight", "800", "color", "#2C2623"], ["type", "button", 2, "background", "none", "border", "none", "font-size", "22px", "color", "#786E65", "cursor", "pointer", 3, "click"], [2, "display", "flex", "flex-direction", "column", "gap", "14px", 3, "submit"], [2, "display", "block", "font-size", "12px", "font-weight", "700", "color", "#2C2623", "margin-bottom", "4px"], ["type", "text", "name", "name", "required", "", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["name", "description", "rows", "3", 2, "width", "100%", "padding", "8px 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", "resize", "vertical", 3, "ngModelChange", "ngModel"], [2, "display", "flex", "align-items", "center", "justify-content", "flex-end", "gap", "10px", "border-top", "1px solid #E6E1DA", "padding-top", "16px"], ["type", "button", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "8px 16px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "submit", 2, "background", "#5F0819", "color", "#FAF7F2", "border", "none", "padding", "8px 20px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer"]], template: function CategoriesManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        i03.\u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "div")(3, "div", 1);
        i03.\u0275\u0275text(4, " Shop Architecture ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(5, "h1", 2);
        i03.\u0275\u0275text(6, " Category Management ");
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275elementStart(7, "p", 3);
        i03.\u0275\u0275text(8, " Structure storefront taxonomies, banners, product counts, and customer navigation. ");
        i03.\u0275\u0275elementEnd()();
        i03.\u0275\u0275elementStart(9, "button", 4);
        i03.\u0275\u0275listener("click", function CategoriesManagementComponent_Template_button_click_9_listener() {
          return ctx.openAddModal();
        });
        i03.\u0275\u0275namespaceSVG();
        i03.\u0275\u0275elementStart(10, "svg", 5);
        i03.\u0275\u0275element(11, "line", 6)(12, "line", 7);
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275namespaceHTML();
        i03.\u0275\u0275elementStart(13, "span");
        i03.\u0275\u0275text(14, "Add Category");
        i03.\u0275\u0275elementEnd()()();
        i03.\u0275\u0275elementStart(15, "div", 8);
        i03.\u0275\u0275repeaterCreate(16, CategoriesManagementComponent_For_17_Template, 22, 12, "div", 9, _forTrack02);
        i03.\u0275\u0275elementEnd();
        i03.\u0275\u0275conditionalCreate(18, CategoriesManagementComponent_Conditional_18_Template, 21, 3, "div", 10);
        i03.\u0275\u0275conditionalCreate(19, CategoriesManagementComponent_Conditional_19_Template, 2, 1, "div", 11);
        i03.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i03.\u0275\u0275advance(16);
        i03.\u0275\u0275repeater(ctx.categories());
        i03.\u0275\u0275advance(2);
        i03.\u0275\u0275conditional(ctx.isAddModalOpen() || ctx.editingCategory() ? 18 : -1);
        i03.\u0275\u0275advance();
        i03.\u0275\u0275conditional(ctx.toastMessage() ? 19 : -1);
      }
    }, dependencies: [CommonModule2, FormsModule2, i12.\u0275NgNoValidate, i12.DefaultValueAccessor, i12.NgControlStatus, i12.NgControlStatusGroup, i12.RequiredValidator, i12.NgModel, i12.NgForm, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(CategoriesManagementComponent, [{
    type: Component2,
    args: [{ selector: "app-categories-management", standalone: true, imports: [CommonModule2, FormsModule2, RouterLink], template: `<div>
  <!-- Header row -->
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:24px;gap:20px;flex-wrap:wrap;">
    <div>
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;">
        Shop Architecture
      </div>
      <h1 style="font-family:var(--font-display, 'Playfair Display', serif);font-size:26px;font-weight:700;color:#2C2623;margin:0;">
        Category Management
      </h1>
      <p style="color:#786E65;font-size:13px;margin:4px 0 0;">
        Structure storefront taxonomies, banners, product counts, and customer navigation.
      </p>
    </div>

    <button
      type="button"
      (click)="openAddModal()"
      style="background:#5F0819;color:#FAF7F2;border:none;padding:10px 18px;border-radius:6px;font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:8px;cursor:pointer;"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      <span>Add Category</span>
    </button>
  </div>

  <!-- Categories Cards Grid -->
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:20px;margin-bottom:28px;">
    @for (cat of categories(); track cat.id) {
      <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:10px;padding:20px;box-shadow:0 1px 3px rgba(0,0,0,0.04);display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <img [src]="cat.image" [alt]="cat.name" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid #5F0819;" />
              <div>
                <h3 style="font-size:16px;font-weight:800;color:#2C2623;margin:0 0 2px;">{{ cat.name }}</h3>
                <span style="font-size:11px;font-family:monospace;color:#5F0819;font-weight:700;">slug: /shop?category={{ cat.id }}</span>
              </div>
            </div>
            <span style="font-size:11px;font-weight:800;padding:2px 8px;border-radius:999px;background:#dcfce7;color:#15803d;">
              {{ cat.status }}
            </span>
          </div>

          <p style="font-size:13px;color:#786E65;margin:0 0 16px;line-height:1.5;">
            {{ cat.description }}
          </p>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid #F2EEE9;padding-top:14px;">
          <span style="font-size:12px;font-weight:700;color:#2C2623;">
            {{ cat.count }} Active SKUs
          </span>
          <div style="display:flex;align-items:center;gap:8px;">
            <a [routerLink]="['/admin/shop/products']" [queryParams]="{category: cat.id}" style="font-size:11px;font-weight:700;color:#5F0819;text-decoration:none;padding:5px 10px;background:#FAF7F2;border:1px solid #E6E1DA;border-radius:4px;">
              View Products
            </a>
            <button type="button" (click)="openEditModal(cat)" style="font-size:11px;font-weight:700;color:#2C2623;background:#FAF7F2;border:1px solid #E6E1DA;border-radius:4px;padding:5px 10px;cursor:pointer;">
              Edit
            </button>
          </div>
        </div>
      </div>
    }
  </div>

  <!-- EDIT / ADD MODAL -->
  @if (isAddModalOpen() || editingCategory()) {
    <div style="position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="background:#FFFFFF;border-radius:12px;max-width:480px;width:100%;box-shadow:0 20px 40px rgba(0,0,0,0.3);padding:24px;">
        <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #E6E1DA;padding-bottom:12px;margin-bottom:18px;">
          <h3 style="margin:0;font-size:18px;font-weight:800;color:#2C2623;">
            {{ editingCategory() ? 'Edit Category' : 'Add New Category' }}
          </h3>
          <button type="button" (click)="closeModals()" style="background:none;border:none;font-size:22px;color:#786E65;cursor:pointer;">&times;</button>
        </div>

        <form (submit)="saveCategory(); $event.preventDefault();" style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Category Name *</label>
            <input type="text" [(ngModel)]="formModel.name" name="name" required style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Description</label>
            <textarea [(ngModel)]="formModel.description" name="description" rows="3" style="width:100%;padding:8px 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;resize:vertical;"></textarea>
          </div>

          <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;border-top:1px solid #E6E1DA;padding-top:16px;">
            <button type="button" (click)="closeModals()" style="background:#FAF7F2;border:1px solid #D8D2C9;padding:8px 16px;border-radius:6px;font-weight:700;cursor:pointer;">
              Cancel
            </button>
            <button type="submit" style="background:#5F0819;color:#FAF7F2;border:none;padding:8px 20px;border-radius:6px;font-weight:700;cursor:pointer;">
              Save Category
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
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(CategoriesManagementComponent, { className: "CategoriesManagementComponent", filePath: "projects/admin-shop/src/app/categories/categories.component.ts", lineNumber: 21 });
})();

// projects/admin-shop/src/app/reviews/reviews.component.ts
import { Component as Component3, signal as signal4, computed as computed2 } from "@angular/core";
import { CommonModule as CommonModule3 } from "@angular/common";
import { FormsModule as FormsModule3 } from "@angular/forms";
import * as i04 from "@angular/core";
var _c02 = () => ["All", "Pending", "Approved", "Rejected"];
var _forTrack03 = ($index, $item) => $item.id;
function ReviewsManagementComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275domElementStart(0, "button", 14);
    i04.\u0275\u0275domListener("click", function ReviewsManagementComponent_For_11_Template_button_click_0_listener() {
      const tab_r2 = i04.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r2.currentFilter.set(tab_r2));
    });
    i04.\u0275\u0275text(1);
    i04.\u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r2 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275styleProp("background", ctx_r2.currentFilter() === tab_r2 ? "#5F0819" : "transparent")("color", ctx_r2.currentFilter() === tab_r2 ? "#FAF7F2" : "#786E65");
    i04.\u0275\u0275advance();
    i04.\u0275\u0275textInterpolate1(" ", tab_r2, " ");
  }
}
function ReviewsManagementComponent_For_31_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275domElementStart(0, "span", 18);
    i04.\u0275\u0275text(1, "Verified");
    i04.\u0275\u0275domElementEnd();
  }
}
function ReviewsManagementComponent_For_31_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275domElementStart(0, "button", 29);
    i04.\u0275\u0275domListener("click", function ReviewsManagementComponent_For_31_Conditional_22_Template_button_click_0_listener() {
      i04.\u0275\u0275restoreView(_r5);
      const r_r6 = i04.\u0275\u0275nextContext().$implicit;
      const ctx_r2 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r2.approveReview(r_r6.id));
    });
    i04.\u0275\u0275text(1, " Approve ");
    i04.\u0275\u0275domElementEnd();
  }
}
function ReviewsManagementComponent_For_31_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275domElementStart(0, "button", 30);
    i04.\u0275\u0275domListener("click", function ReviewsManagementComponent_For_31_Conditional_23_Template_button_click_0_listener() {
      i04.\u0275\u0275restoreView(_r7);
      const r_r6 = i04.\u0275\u0275nextContext().$implicit;
      const ctx_r2 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r2.rejectReview(r_r6.id));
    });
    i04.\u0275\u0275text(1, " Reject ");
    i04.\u0275\u0275domElementEnd();
  }
}
function ReviewsManagementComponent_For_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275domElementStart(0, "tr", 12)(1, "td", 10)(2, "div", 15);
    i04.\u0275\u0275text(3);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(4, "div", 16)(5, "span", 17);
    i04.\u0275\u0275text(6, "\u2605\u2605\u2605\u2605\u2605");
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275conditionalCreate(7, ReviewsManagementComponent_For_31_Conditional_7_Template, 2, 0, "span", 18);
    i04.\u0275\u0275domElementEnd()();
    i04.\u0275\u0275domElementStart(8, "td", 19);
    i04.\u0275\u0275text(9);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(10, "td", 20)(11, "strong", 21);
    i04.\u0275\u0275text(12);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(13, "p", 22);
    i04.\u0275\u0275text(14);
    i04.\u0275\u0275domElementEnd()();
    i04.\u0275\u0275domElementStart(15, "td", 23);
    i04.\u0275\u0275text(16);
    i04.\u0275\u0275domElementEnd();
    i04.\u0275\u0275domElementStart(17, "td", 10)(18, "span", 24);
    i04.\u0275\u0275text(19);
    i04.\u0275\u0275domElementEnd()();
    i04.\u0275\u0275domElementStart(20, "td", 11)(21, "div", 25);
    i04.\u0275\u0275conditionalCreate(22, ReviewsManagementComponent_For_31_Conditional_22_Template, 2, 0, "button", 26);
    i04.\u0275\u0275conditionalCreate(23, ReviewsManagementComponent_For_31_Conditional_23_Template, 2, 0, "button", 27);
    i04.\u0275\u0275domElementStart(24, "button", 28);
    i04.\u0275\u0275domListener("click", function ReviewsManagementComponent_For_31_Template_button_click_24_listener() {
      const r_r6 = i04.\u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r2.deleteReview(r_r6.id));
    });
    i04.\u0275\u0275text(25, " Delete ");
    i04.\u0275\u0275domElementEnd()()()();
  }
  if (rf & 2) {
    const r_r6 = ctx.$implicit;
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275textInterpolate(r_r6.customer);
    i04.\u0275\u0275advance(4);
    i04.\u0275\u0275conditional(r_r6.verified ? 7 : -1);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate1(" ", r_r6.productName, " ");
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275textInterpolate1('"', r_r6.headline, '"');
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate(r_r6.comment);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate1(" ", r_r6.date, " ");
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275styleProp("background", r_r6.status === "Approved" ? "#dcfce7" : r_r6.status === "Pending" ? "#fef3c7" : "#fee2e2")("color", r_r6.status === "Approved" ? "#15803d" : r_r6.status === "Pending" ? "#b45309" : "#b91c1c");
    i04.\u0275\u0275advance();
    i04.\u0275\u0275textInterpolate1(" ", r_r6.status, " ");
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275conditional(r_r6.status !== "Approved" ? 22 : -1);
    i04.\u0275\u0275advance();
    i04.\u0275\u0275conditional(r_r6.status !== "Rejected" ? 23 : -1);
  }
}
function ReviewsManagementComponent_Conditional_32_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275domElementStart(0, "div", 13);
    i04.\u0275\u0275text(1);
    i04.\u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance();
    i04.\u0275\u0275textInterpolate1(" ", ctx_r2.toastMessage(), " ");
  }
}
var ReviewsManagementComponent = class _ReviewsManagementComponent {
  constructor() {
    this.reviews = signal4(
      [
        {
          id: "REV-101",
          customer: "Amara O.",
          email: "amara.o@domain.ng",
          productName: "Personal Lubricant \u2014 Original",
          rating: 5,
          headline: "Confidence you can feel",
          comment: "XYRAA makes intimate wellness feel simple, comfortable and completely discreet. Truly elevated quality.",
          date: "01 Oct 2026",
          status: "Approved",
          verified: true
        },
        {
          id: "REV-102",
          customer: "Chukwudi E.",
          email: "chukwudi.e@domain.ng",
          productName: "LongFire Latex Condoms",
          rating: 5,
          headline: "A new standard for intimate care",
          comment: "The quality and texture are truly exceptional. Gentle on sensitive skin with a natural feel.",
          date: "30 Sept 2026",
          status: "Approved",
          verified: true
        },
        {
          id: "REV-103",
          customer: "Zainab B.",
          email: "zainab.b@domain.com",
          productName: "Gentle Balancing Feminine Wash",
          rating: 4,
          headline: "Completely private and reliable",
          comment: "Ordering was effortless and the packaging arrived 100% discreet and tamper-free. Love the botanicals.",
          date: "28 Sept 2026",
          status: "Approved",
          verified: true
        },
        {
          id: "REV-104",
          customer: "Folake A.",
          email: "folake.a@domain.ng",
          productName: "Personal Lubricant \u2014 Mojito",
          rating: 5,
          headline: "Zero irritation, pure comfort",
          comment: "Finding body-safe, NAFDAC-conscious formulas that feel this elevated was a game changer.",
          date: "25 Sept 2026",
          status: "Pending",
          verified: true
        },
        {
          id: "REV-105",
          customer: "Emeka D.",
          email: "emeka.d@domain.ng",
          productName: "Sensual Massage Body Oil",
          rating: 5,
          headline: "Dignified wellness done right",
          comment: "From unboxing to everyday use, XYRAA delivers an elevated experience that redefines personal wellness.",
          date: "23 Sept 2026",
          status: "Pending",
          verified: true
        },
        {
          id: "REV-106",
          customer: "Anonymous User",
          email: "spam.test@inbox.com",
          productName: "Sweet Play Latex Condoms",
          rating: 1,
          headline: "Promotional spam comment",
          comment: "Visit external link for free tokens and fake discount vouchers.",
          date: "20 Sept 2026",
          status: "Rejected",
          verified: false
        }
      ],
      ...ngDevMode ? [{ debugName: "reviews" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.currentFilter = signal4(
      "All",
      ...ngDevMode ? [{ debugName: "currentFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.toastMessage = signal4(
      "",
      ...ngDevMode ? [{ debugName: "toastMessage" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredReviews = computed2(
      () => {
        const f = this.currentFilter();
        if (f === "All")
          return this.reviews();
        return this.reviews().filter((r) => r.status === f);
      },
      ...ngDevMode ? [{ debugName: "filteredReviews" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  approveReview(id) {
    this.reviews.update((list) => list.map((r) => r.id === id ? __spreadProps(__spreadValues({}, r), { status: "Approved" }) : r));
    this.showToast("Review approved & published to product page");
  }
  rejectReview(id) {
    this.reviews.update((list) => list.map((r) => r.id === id ? __spreadProps(__spreadValues({}, r), { status: "Rejected" }) : r));
    this.showToast("Review rejected");
  }
  deleteReview(id) {
    this.reviews.update((list) => list.filter((r) => r.id !== id));
    this.showToast("Review deleted");
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => this.toastMessage.set(""), 3e3);
  }
  static {
    this.\u0275fac = function ReviewsManagementComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ReviewsManagementComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _ReviewsManagementComponent, selectors: [["app-reviews-management"]], decls: 33, vars: 2, consts: [[2, "display", "flex", "align-items", "flex-end", "justify-content", "space-between", "margin-bottom", "24px", "gap", "20px", "flex-wrap", "wrap"], [2, "font-size", "11px", "font-weight", "800", "text-transform", "uppercase", "letter-spacing", "0.14em", "color", "#5F0819", "margin-bottom", "4px"], [2, "font-family", "var(--font-display, 'Playfair Display', serif)", "font-size", "26px", "font-weight", "700", "color", "#2C2623", "margin", "0"], [2, "color", "#786E65", "font-size", "13px", "margin", "4px 0 0"], [2, "display", "flex", "background", "#FAF7F2", "border", "1px solid #E6E1DA", "border-radius", "6px", "padding", "3px", "gap", "2px"], ["type", "button", 2, "border", "none", "padding", "6px 14px", "border-radius", "4px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", "transition", "all 0.15s", 3, "background", "color"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "10px", "box-shadow", "0 1px 3px rgba(0,0,0,0.04)", "overflow", "hidden"], [2, "overflow-x", "auto"], [2, "width", "100%", "border-collapse", "collapse", "font-size", "13px", "text-align", "left"], [2, "background", "#FAF7F2", "border-bottom", "1px solid #E6E1DA", "color", "#786E65", "font-size", "11px", "text-transform", "uppercase", "letter-spacing", "0.06em"], [2, "padding", "12px 14px"], [2, "padding", "12px 14px", "text-align", "right"], [2, "border-bottom", "1px solid #F2EEE9"], [2, "position", "fixed", "bottom", "24px", "right", "24px", "background", "#1F1B18", "color", "#FAF7F2", "padding", "12px 20px", "border-radius", "8px", "font-size", "13px", "font-weight", "700", "box-shadow", "0 10px 25px rgba(0,0,0,0.3)", "z-index", "9999", "border-left", "4px solid #5F0819"], ["type", "button", 2, "border", "none", "padding", "6px 14px", "border-radius", "4px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", "transition", "all 0.15s", 3, "click"], [2, "font-weight", "700", "color", "#2C2623"], [2, "display", "flex", "align-items", "center", "gap", "4px", "margin-top", "2px"], [2, "color", "#eab308", "font-size", "13px"], [2, "font-size", "10px", "color", "#15803d", "background", "#dcfce7", "padding", "1px 5px", "border-radius", "3px", "font-weight", "700"], [2, "padding", "12px 14px", "font-weight", "700", "color", "#5F0819", "font-size", "12px"], [2, "padding", "12px 14px", "max-width", "320px"], [2, "display", "block", "font-size", "12px", "color", "#2C2623", "margin-bottom", "2px"], [2, "margin", "0", "font-size", "12px", "color", "#786E65", "line-height", "1.4"], [2, "padding", "12px 14px", "font-size", "12px", "color", "#786E65", "white-space", "nowrap"], [2, "display", "inline-block", "padding", "2px 8px", "border-radius", "999px", "font-size", "11px", "font-weight", "700"], [2, "display", "inline-flex", "align-items", "center", "gap", "6px"], ["type", "button", 2, "background", "#dcfce7", "border", "1px solid #bbf7d0", "color", "#15803d", "padding", "4px 8px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "cursor", "pointer"], ["type", "button", 2, "background", "#fee2e2", "border", "1px solid #fecaca", "color", "#b91c1c", "padding", "4px 8px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "cursor", "pointer"], ["type", "button", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "color", "#786E65", "padding", "4px 8px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "button", 2, "background", "#dcfce7", "border", "1px solid #bbf7d0", "color", "#15803d", "padding", "4px 8px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "button", 2, "background", "#fee2e2", "border", "1px solid #fecaca", "color", "#b91c1c", "padding", "4px 8px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "cursor", "pointer", 3, "click"]], template: function ReviewsManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        i04.\u0275\u0275domElementStart(0, "div")(1, "div", 0)(2, "div")(3, "div", 1);
        i04.\u0275\u0275text(4, " Community Feedback ");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(5, "h1", 2);
        i04.\u0275\u0275text(6, " Product Reviews & Ratings ");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(7, "p", 3);
        i04.\u0275\u0275text(8, " Moderate customer testimonials, verified buyer feedback, and product ratings. ");
        i04.\u0275\u0275domElementEnd()();
        i04.\u0275\u0275domElementStart(9, "div", 4);
        i04.\u0275\u0275repeaterCreate(10, ReviewsManagementComponent_For_11_Template, 2, 5, "button", 5, i04.\u0275\u0275repeaterTrackByIdentity);
        i04.\u0275\u0275domElementEnd()();
        i04.\u0275\u0275domElementStart(12, "div", 6)(13, "div", 7)(14, "table", 8)(15, "thead")(16, "tr", 9)(17, "th", 10);
        i04.\u0275\u0275text(18, "Customer & Rating");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(19, "th", 10);
        i04.\u0275\u0275text(20, "Target SKU");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(21, "th", 10);
        i04.\u0275\u0275text(22, "Review Content");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(23, "th", 10);
        i04.\u0275\u0275text(24, "Date");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(25, "th", 10);
        i04.\u0275\u0275text(26, "Status");
        i04.\u0275\u0275domElementEnd();
        i04.\u0275\u0275domElementStart(27, "th", 11);
        i04.\u0275\u0275text(28, "Actions");
        i04.\u0275\u0275domElementEnd()()();
        i04.\u0275\u0275domElementStart(29, "tbody");
        i04.\u0275\u0275repeaterCreate(30, ReviewsManagementComponent_For_31_Template, 26, 13, "tr", 12, _forTrack03);
        i04.\u0275\u0275domElementEnd()()()();
        i04.\u0275\u0275conditionalCreate(32, ReviewsManagementComponent_Conditional_32_Template, 2, 1, "div", 13);
        i04.\u0275\u0275domElementEnd();
      }
      if (rf & 2) {
        i04.\u0275\u0275advance(10);
        i04.\u0275\u0275repeater(i04.\u0275\u0275pureFunction0(1, _c02));
        i04.\u0275\u0275advance(20);
        i04.\u0275\u0275repeater(ctx.filteredReviews());
        i04.\u0275\u0275advance(2);
        i04.\u0275\u0275conditional(ctx.toastMessage() ? 32 : -1);
      }
    }, dependencies: [CommonModule3, FormsModule3], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassMetadata(ReviewsManagementComponent, [{
    type: Component3,
    args: [{ selector: "app-reviews-management", standalone: true, imports: [CommonModule3, FormsModule3], template: `<div>
  <!-- Header row -->
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:24px;gap:20px;flex-wrap:wrap;">
    <div>
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;">
        Community Feedback
      </div>
      <h1 style="font-family:var(--font-display, 'Playfair Display', serif);font-size:26px;font-weight:700;color:#2C2623;margin:0;">
        Product Reviews & Ratings
      </h1>
      <p style="color:#786E65;font-size:13px;margin:4px 0 0;">
        Moderate customer testimonials, verified buyer feedback, and product ratings.
      </p>
    </div>

    <!-- Filter tabs -->
    <div style="display:flex;background:#FAF7F2;border:1px solid #E6E1DA;border-radius:6px;padding:3px;gap:2px;">
      @for (tab of ['All', 'Pending', 'Approved', 'Rejected']; track tab) {
        <button
          type="button"
          (click)="currentFilter.set(tab)"
          [style.background]="currentFilter() === tab ? '#5F0819' : 'transparent'"
          [style.color]="currentFilter() === tab ? '#FAF7F2' : '#786E65'"
          style="border:none;padding:6px 14px;border-radius:4px;font-size:12px;font-weight:700;cursor:pointer;transition:all 0.15s;"
        >
          {{ tab }}
        </button>
      }
    </div>
  </div>

  <!-- Reviews Table Card -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,0.04);overflow:hidden;">
    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">
        <thead>
          <tr style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#786E65;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">
            <th style="padding:12px 14px;">Customer & Rating</th>
            <th style="padding:12px 14px;">Target SKU</th>
            <th style="padding:12px 14px;">Review Content</th>
            <th style="padding:12px 14px;">Date</th>
            <th style="padding:12px 14px;">Status</th>
            <th style="padding:12px 14px;text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (r of filteredReviews(); track r.id) {
            <tr style="border-bottom:1px solid #F2EEE9;">
              <td style="padding:12px 14px;">
                <div style="font-weight:700;color:#2C2623;">{{ r.customer }}</div>
                <div style="display:flex;align-items:center;gap:4px;margin-top:2px;">
                  <span style="color:#eab308;font-size:13px;">\u2605\u2605\u2605\u2605\u2605</span>
                  @if (r.verified) {
                    <span style="font-size:10px;color:#15803d;background:#dcfce7;padding:1px 5px;border-radius:3px;font-weight:700;">Verified</span>
                  }
                </div>
              </td>
              <td style="padding:12px 14px;font-weight:700;color:#5F0819;font-size:12px;">
                {{ r.productName }}
              </td>
              <td style="padding:12px 14px;max-width:320px;">
                <strong style="display:block;font-size:12px;color:#2C2623;margin-bottom:2px;">"{{ r.headline }}"</strong>
                <p style="margin:0;font-size:12px;color:#786E65;line-height:1.4;">{{ r.comment }}</p>
              </td>
              <td style="padding:12px 14px;font-size:12px;color:#786E65;white-space:nowrap;">
                {{ r.date }}
              </td>
              <td style="padding:12px 14px;">
                <span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;"
                  [style.background]="r.status === 'Approved' ? '#dcfce7' : r.status === 'Pending' ? '#fef3c7' : '#fee2e2'"
                  [style.color]="r.status === 'Approved' ? '#15803d' : r.status === 'Pending' ? '#b45309' : '#b91c1c'">
                  {{ r.status }}
                </span>
              </td>
              <td style="padding:12px 14px;text-align:right;">
                <div style="display:inline-flex;align-items:center;gap:6px;">
                  @if (r.status !== 'Approved') {
                    <button type="button" (click)="approveReview(r.id)" style="background:#dcfce7;border:1px solid #bbf7d0;color:#15803d;padding:4px 8px;border-radius:4px;font-size:11px;font-weight:700;cursor:pointer;">
                      Approve
                    </button>
                  }
                  @if (r.status !== 'Rejected') {
                    <button type="button" (click)="rejectReview(r.id)" style="background:#fee2e2;border:1px solid #fecaca;color:#b91c1c;padding:4px 8px;border-radius:4px;font-size:11px;font-weight:700;cursor:pointer;">
                      Reject
                    </button>
                  }
                  <button type="button" (click)="deleteReview(r.id)" style="background:#FAF7F2;border:1px solid #D8D2C9;color:#786E65;padding:4px 8px;border-radius:4px;font-size:11px;font-weight:700;cursor:pointer;">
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
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(ReviewsManagementComponent, { className: "ReviewsManagementComponent", filePath: "projects/admin-shop/src/app/reviews/reviews.component.ts", lineNumber: 24 });
})();

// projects/admin-shop/src/app/app.routes.ts
var ADMIN_SHOP_ROUTES = [
  { path: "", component: ProductsManagementComponent },
  { path: "products", component: ProductsManagementComponent },
  { path: "categories", component: CategoriesManagementComponent },
  { path: "reviews", component: ReviewsManagementComponent }
];
export {
  ADMIN_SHOP_ROUTES
};
//# sourceMappingURL=Module.js.map
