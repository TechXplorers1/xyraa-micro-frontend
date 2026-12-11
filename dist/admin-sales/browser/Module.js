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

// projects/admin-sales/src/app/orders/orders.component.ts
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

// projects/admin-sales/src/app/orders/orders.component.ts
import * as i02 from "@angular/core";
import * as i1 from "@angular/forms";
var _c0 = () => ["Confirmed", "Processing", "Packed", "Shipped", "In Transit", "Delivered", "Cancelled"];
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.slug;
function OrdersManagementComponent_For_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "button", 26);
    i02.\u0275\u0275listener("click", function OrdersManagementComponent_For_19_Template_button_click_0_listener() {
      const tab_r2 = i02.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.statusFilter.set(tab_r2));
    });
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275styleProp("background", ctx_r2.statusFilter() === tab_r2 ? "#5F0819" : "transparent")("color", ctx_r2.statusFilter() === tab_r2 ? "#FAF7F2" : "#786E65");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", tab_r2, " ");
  }
}
function OrdersManagementComponent_For_46_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 34);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const o_r5 = i02.\u0275\u0275nextContext().$implicit;
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(o_r5.trackingNumber);
  }
}
function OrdersManagementComponent_For_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "tr", 23)(1, "td", 21)(2, "div", 27);
    i02.\u0275\u0275text(3);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(4, "small", 28);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(6, "td", 21)(7, "div", 29);
    i02.\u0275\u0275text(8);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(9, "small", 28);
    i02.\u0275\u0275text(10);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(11, "td", 30);
    i02.\u0275\u0275text(12);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(13, "td", 21)(14, "div", 31);
    i02.\u0275\u0275text(15);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "small", 28);
    i02.\u0275\u0275text(17);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(18, "td", 21)(19, "strong", 32);
    i02.\u0275\u0275text(20);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(21, "td", 21)(22, "span", 33);
    i02.\u0275\u0275text(23);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275conditionalCreate(24, OrdersManagementComponent_For_46_Conditional_24_Template, 2, 1, "div", 34);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(25, "td", 22)(26, "button", 35);
    i02.\u0275\u0275listener("click", function OrdersManagementComponent_For_46_Template_button_click_26_listener() {
      const o_r5 = i02.\u0275\u0275restoreView(_r4).$implicit;
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.openDetailsModal(o_r5));
    });
    i02.\u0275\u0275text(27, " Manage & Dispatch ");
    i02.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const o_r5 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(o_r5.id);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(o_r5.date);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(o_r5.customer);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(o_r5.customerEmail);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate1(" ", o_r5.location, " ");
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate1(" ", o_r5.product, " ");
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2("", o_r5.items.length, " SKU(s) \xB7 ", o_r5.payment);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(ctx_r2.money(o_r5.total));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275styleProp("background", o_r5.status === "Delivered" ? "#dcfce7" : o_r5.status === "Shipped" || o_r5.status === "In Transit" ? "#e0e7ff" : o_r5.status === "Processing" || o_r5.status === "Packed" ? "#fef3c7" : "#fee2e2")("color", o_r5.status === "Delivered" ? "#15803d" : o_r5.status === "Shipped" || o_r5.status === "In Transit" ? "#3730a3" : o_r5.status === "Processing" || o_r5.status === "Packed" ? "#b45309" : "#b91c1c");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", o_r5.status, " ");
    i02.\u0275\u0275advance();
    i02.\u0275\u0275conditional(o_r5.trackingNumber ? 24 : -1);
  }
}
function OrdersManagementComponent_Conditional_47_For_35_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "option", 51);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const st_r7 = ctx.$implicit;
    i02.\u0275\u0275property("value", st_r7);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate(st_r7);
  }
}
function OrdersManagementComponent_Conditional_47_For_44_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 57)(1, "div", 62);
    i02.\u0275\u0275element(2, "img", 63);
    i02.\u0275\u0275elementStart(3, "div")(4, "strong", 64);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "div", 28);
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(8, "strong", 65);
    i02.\u0275\u0275text(9);
    i02.\u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    const ctx_r2 = i02.\u0275\u0275nextContext(2);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275property("src", item_r8.image)("alt", item_r8.name);
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275textInterpolate(item_r8.name);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2("", item_r8.quantity, " \xD7 ", ctx_r2.money(item_r8.price));
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r2.money(item_r8.price * item_r8.quantity));
  }
}
function OrdersManagementComponent_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = i02.\u0275\u0275getCurrentView();
    i02.\u0275\u0275elementStart(0, "div", 24)(1, "div", 36)(2, "div", 37)(3, "div")(4, "h3", 38);
    i02.\u0275\u0275text(5);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(6, "span", 39);
    i02.\u0275\u0275text(7);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(8, "button", 40);
    i02.\u0275\u0275listener("click", function OrdersManagementComponent_Conditional_47_Template_button_click_8_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.closeModal());
    });
    i02.\u0275\u0275text(9, "\xD7");
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(10, "div", 41)(11, "div")(12, "strong", 42);
    i02.\u0275\u0275text(13, "Customer & Contact:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(14, "p", 43);
    i02.\u0275\u0275text(15);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(16, "p", 44);
    i02.\u0275\u0275text(17);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(18, "p", 44);
    i02.\u0275\u0275text(19);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(20, "div")(21, "strong", 42);
    i02.\u0275\u0275text(22, "Delivery Destination:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(23, "p", 45);
    i02.\u0275\u0275text(24);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(25, "p", 44);
    i02.\u0275\u0275text(26);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(27, "p", 46);
    i02.\u0275\u0275text(28);
    i02.\u0275\u0275elementEnd()()();
    i02.\u0275\u0275elementStart(29, "div", 47)(30, "h4", 48);
    i02.\u0275\u0275text(31, "Dispatch & Fulfillment Status");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(32, "div", 49)(33, "select", 50);
    i02.\u0275\u0275listener("change", function OrdersManagementComponent_Conditional_47_Template_select_change_33_listener($event) {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.updateStatus($event.target.value));
    });
    i02.\u0275\u0275repeaterCreate(34, OrdersManagementComponent_Conditional_47_For_35_Template, 2, 2, "option", 51, i02.\u0275\u0275repeaterTrackByIdentity);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(36, "div", 52)(37, "input", 53);
    i02.\u0275\u0275controlCreate();
    i02.\u0275\u0275twoWayListener("ngModelChange", function OrdersManagementComponent_Conditional_47_Template_input_ngModelChange_37_listener($event) {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      i02.\u0275\u0275twoWayBindingSet(ctx_r2.trackingInput, $event) || (ctx_r2.trackingInput = $event);
      return i02.\u0275\u0275resetView($event);
    });
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(38, "button", 54);
    i02.\u0275\u0275listener("click", function OrdersManagementComponent_Conditional_47_Template_button_click_38_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.saveTracking());
    });
    i02.\u0275\u0275text(39, " Save ");
    i02.\u0275\u0275elementEnd()()()();
    i02.\u0275\u0275elementStart(40, "h4", 55);
    i02.\u0275\u0275text(41, "Order SKUs:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(42, "div", 56);
    i02.\u0275\u0275repeaterCreate(43, OrdersManagementComponent_Conditional_47_For_44_Template, 10, 6, "div", 57, _forTrack1);
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(45, "div", 58)(46, "div")(47, "span", 59);
    i02.\u0275\u0275text(48, "Grand Total:");
    i02.\u0275\u0275elementEnd();
    i02.\u0275\u0275elementStart(49, "div", 60);
    i02.\u0275\u0275text(50);
    i02.\u0275\u0275elementEnd()();
    i02.\u0275\u0275elementStart(51, "button", 61);
    i02.\u0275\u0275listener("click", function OrdersManagementComponent_Conditional_47_Template_button_click_51_listener() {
      i02.\u0275\u0275restoreView(_r6);
      const ctx_r2 = i02.\u0275\u0275nextContext();
      return i02.\u0275\u0275resetView(ctx_r2.closeModal());
    });
    i02.\u0275\u0275text(52, " Close Window ");
    i02.\u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate1("Manage Order \u2014 ", ctx_r2.selectedOrder().id);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2("Submitted on ", ctx_r2.selectedOrder().date, " \xB7 ", ctx_r2.selectedOrder().payment);
    i02.\u0275\u0275advance(8);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedOrder().customer);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedOrder().customerEmail);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedOrder().customerPhone);
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedOrder().shippingAddress.street);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate2("", ctx_r2.selectedOrder().shippingAddress.city, ", ", ctx_r2.selectedOrder().shippingAddress.state);
    i02.\u0275\u0275advance(2);
    i02.\u0275\u0275textInterpolate(ctx_r2.selectedOrder().discreet);
    i02.\u0275\u0275advance(5);
    i02.\u0275\u0275property("value", ctx_r2.selectedOrder().status);
    i02.\u0275\u0275advance();
    i02.\u0275\u0275repeater(i02.\u0275\u0275pureFunction0(13, _c0));
    i02.\u0275\u0275advance(3);
    i02.\u0275\u0275twoWayProperty("ngModel", ctx_r2.trackingInput);
    i02.\u0275\u0275control();
    i02.\u0275\u0275advance(6);
    i02.\u0275\u0275repeater(ctx_r2.selectedOrder().items);
    i02.\u0275\u0275advance(7);
    i02.\u0275\u0275textInterpolate(ctx_r2.money(ctx_r2.selectedOrder().total));
  }
}
function OrdersManagementComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    i02.\u0275\u0275elementStart(0, "div", 25);
    i02.\u0275\u0275text(1);
    i02.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i02.\u0275\u0275nextContext();
    i02.\u0275\u0275advance();
    i02.\u0275\u0275textInterpolate1(" ", ctx_r2.toastMessage(), " ");
  }
}
var OrdersManagementComponent = class _OrdersManagementComponent {
  constructor() {
    this.ordersService = inject(OrdersService);
    this.money = money;
    this.searchQuery = signal2(
      "",
      ...ngDevMode ? [{ debugName: "searchQuery" }] : (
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
    this.selectedOrder = signal2(
      null,
      ...ngDevMode ? [{ debugName: "selectedOrder" }] : (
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
    this.trackingInput = "";
    this.statusSelect = "Confirmed";
    this.statusTabs = ["All", "Confirmed", "Processing", "Packed", "Shipped", "Delivered", "Cancelled"];
    this.filteredOrders = computed(
      () => {
        const q = this.searchQuery().toLowerCase().trim();
        const st = this.statusFilter();
        return this.ordersService.orders().filter((o) => {
          const matchesStatus = st === "All" || o.status === st;
          const matchesQ = !q || o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) || o.customerEmail.toLowerCase().includes(q) || o.location.toLowerCase().includes(q) || o.product.toLowerCase().includes(q);
          return matchesStatus && matchesQ;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredOrders" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  openDetailsModal(o) {
    this.selectedOrder.set(o);
    this.trackingInput = o.trackingNumber || "";
    this.statusSelect = o.status;
  }
  closeModal() {
    this.selectedOrder.set(null);
  }
  updateStatus(status) {
    if (!this.selectedOrder())
      return;
    this.ordersService.updateStatus(this.selectedOrder().id, status);
    this.selectedOrder.update((curr) => curr ? __spreadProps(__spreadValues({}, curr), { status }) : null);
    this.showToast(`Order ${this.selectedOrder().id} status updated to ${status}`);
  }
  saveTracking() {
    if (!this.selectedOrder())
      return;
    this.ordersService.updateTracking(this.selectedOrder().id, this.trackingInput.trim());
    this.selectedOrder.update((curr) => curr ? __spreadProps(__spreadValues({}, curr), { trackingNumber: this.trackingInput.trim() }) : null);
    this.showToast(`Tracking number assigned: ${this.trackingInput.trim()}`);
  }
  exportCSV() {
    const orders = this.filteredOrders();
    const headers = ["Order ID", "Date", "Customer", "Email", "Phone", "Location", "Total (NGN)", "Status", "Payment", "Tracking Number"];
    const rows = orders.map((o) => [
      o.id,
      o.date,
      `"${o.customer}"`,
      o.customerEmail,
      o.customerPhone,
      `"${o.location}"`,
      o.total,
      o.status,
      o.payment,
      o.trackingNumber || "N/A"
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `xyraa_orders_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    this.showToast("Orders exported to CSV");
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => this.toastMessage.set(""), 3500);
  }
  static {
    this.\u0275fac = function OrdersManagementComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OrdersManagementComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _OrdersManagementComponent, selectors: [["app-orders-management"]], decls: 49, vars: 3, consts: [[2, "display", "flex", "align-items", "flex-end", "justify-content", "space-between", "margin-bottom", "24px", "gap", "20px", "flex-wrap", "wrap"], [2, "font-size", "11px", "font-weight", "800", "text-transform", "uppercase", "letter-spacing", "0.14em", "color", "#5F0819", "margin-bottom", "4px"], [2, "font-family", "var(--font-display, 'Playfair Display', serif)", "font-size", "26px", "font-weight", "700", "color", "#2C2623", "margin", "0"], [2, "color", "#786E65", "font-size", "13px", "margin", "4px 0 0"], ["type", "button", 2, "background", "#FFFFFF", "color", "#2C2623", "border", "1px solid #D8D2C9", "padding", "10px 18px", "border-radius", "6px", "font-size", "12px", "font-weight", "700", "display", "inline-flex", "align-items", "center", "gap", "8px", "cursor", "pointer", "box-shadow", "0 1px 3px rgba(0,0,0,0.05)", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "15", "height", "15", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"], ["points", "7 10 12 15 17 10"], ["x1", "12", "y1", "15", "x2", "12", "y2", "3"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "8px", "padding", "14px 18px", "margin-bottom", "20px", "display", "flex", "align-items", "center", "justify-content", "space-between", "gap", "16px", "flex-wrap", "wrap"], [2, "display", "flex", "background", "#FAF7F2", "border", "1px solid #E6E1DA", "border-radius", "6px", "padding", "3px", "gap", "2px", "overflow-x", "auto"], ["type", "button", 2, "border", "none", "padding", "6px 12px", "border-radius", "4px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", "white-space", "nowrap", "transition", "all 0.15s", 3, "background", "color"], [2, "position", "relative", "width", "280px"], ["type", "text", "placeholder", "Filter by ID, customer, city...", 2, "width", "100%", "height", "38px", "padding", "0 12px 0 34px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "12px", "outline", "none", 3, "input", "value"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#786E65", "stroke-width", "2", 2, "position", "absolute", "left", "12px", "top", "12px"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "10px", "box-shadow", "0 1px 3px rgba(0,0,0,0.04)", "overflow", "hidden"], [2, "overflow-x", "auto"], [2, "width", "100%", "border-collapse", "collapse", "font-size", "13px", "text-align", "left"], [2, "background", "#FAF7F2", "border-bottom", "1px solid #E6E1DA", "color", "#786E65", "font-size", "11px", "text-transform", "uppercase", "letter-spacing", "0.06em"], [2, "padding", "12px 14px"], [2, "padding", "12px 14px", "text-align", "right"], [2, "border-bottom", "1px solid #F2EEE9", "transition", "background 0.15s"], [2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.55)", "z-index", "999", "display", "flex", "align-items", "center", "justify-content", "center", "padding", "20px"], [2, "position", "fixed", "bottom", "24px", "right", "24px", "background", "#1F1B18", "color", "#FAF7F2", "padding", "12px 20px", "border-radius", "8px", "font-size", "13px", "font-weight", "700", "box-shadow", "0 10px 25px rgba(0,0,0,0.3)", "z-index", "9999", "border-left", "4px solid #5F0819"], ["type", "button", 2, "border", "none", "padding", "6px 12px", "border-radius", "4px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", "white-space", "nowrap", "transition", "all 0.15s", 3, "click"], [2, "font-weight", "700", "color", "#5F0819", "font-family", "monospace", "font-size", "13px"], [2, "font-size", "11px", "color", "#786E65"], [2, "font-weight", "700", "color", "#2C2623"], [2, "padding", "12px 14px", "color", "#786E65", "font-size", "12px"], [2, "font-size", "12px", "color", "#2C2623", "max-width", "240px", "overflow", "hidden", "text-overflow", "ellipsis", "white-space", "nowrap"], [2, "color", "#2C2623", "font-size", "13px"], [2, "display", "inline-block", "padding", "3px 9px", "border-radius", "999px", "font-size", "11px", "font-weight", "700"], [2, "font-size", "10px", "font-family", "monospace", "color", "#786E65", "margin-top", "2px"], ["type", "button", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "6px 12px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "color", "#5F0819", "cursor", "pointer", 3, "click"], [2, "background", "#FFFFFF", "border-radius", "12px", "max-width", "620px", "width", "100%", "max-height", "90vh", "overflow-y", "auto", "box-shadow", "0 20px 40px rgba(0,0,0,0.3)", "padding", "26px"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "border-bottom", "1px solid #E6E1DA", "padding-bottom", "14px", "margin-bottom", "18px"], [2, "margin", "0", "font-size", "18px", "font-weight", "800", "color", "#2C2623"], [2, "font-size", "12px", "color", "#786E65"], ["type", "button", 2, "background", "none", "border", "none", "font-size", "22px", "color", "#786E65", "cursor", "pointer", 3, "click"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "16px", "background", "#FAF7F2", "padding", "16px", "border-radius", "8px", "font-size", "12px", "margin-bottom", "18px"], [2, "color", "#786E65", "font-size", "11px", "text-transform", "uppercase"], [2, "margin", "4px 0 2px", "font-weight", "700", "color", "#2C2623", "font-size", "13px"], [2, "margin", "2px 0", "color", "#786E65"], [2, "margin", "4px 0 2px", "color", "#2C2623"], [2, "margin", "2px 0", "font-weight", "700", "color", "#5F0819"], [2, "background", "#FFFBF8", "border", "1px solid #F3EAE2", "padding", "16px", "border-radius", "8px", "margin-bottom", "18px"], [2, "margin", "0 0 10px", "font-size", "12px", "font-weight", "800", "text-transform", "uppercase", "color", "#5F0819"], [2, "display", "flex", "align-items", "center", "gap", "12px", "flex-wrap", "wrap"], [2, "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "12px", "background", "white", "color", "#2C2623", "font-weight", "700", "cursor", "pointer", 3, "change", "value"], [3, "value"], [2, "display", "flex", "align-items", "center", "gap", "6px", "flex", "1", "min-width", "200px"], ["type", "text", "placeholder", "Assign Tracking # (e.g. XY-EXP-88912-NG)", 2, "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "12px", "flex", "1", 3, "ngModelChange", "ngModel"], ["type", "button", 2, "background", "#5F0819", "color", "#FAF7F2", "border", "none", "height", "38px", "padding", "0 14px", "border-radius", "6px", "font-size", "11px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "margin", "0 0 10px", "font-size", "12px", "font-weight", "800", "text-transform", "uppercase", "color", "#786E65"], [2, "border", "1px solid #E6E1DA", "border-radius", "6px", "overflow", "hidden", "margin-bottom", "18px"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "padding", "12px 14px", "border-bottom", "1px solid #F2EEE9"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "border-top", "1px solid #E6E1DA", "padding-top", "16px"], [2, "font-size", "11px", "color", "#786E65", "text-transform", "uppercase", "font-weight", "700"], [2, "font-size", "22px", "font-weight", "800", "color", "#5F0819"], ["type", "button", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "8px 20px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer", 3, "click"], [2, "display", "flex", "align-items", "center", "gap", "12px"], [2, "width", "42px", "height", "42px", "object-fit", "cover", "border-radius", "6px", 3, "src", "alt"], [2, "font-size", "13px", "color", "#2C2623"], [2, "font-size", "14px", "color", "#5F0819"]], template: function OrdersManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        i02.\u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "div")(3, "div", 1);
        i02.\u0275\u0275text(4, " Fulfillment & Operations ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(5, "h1", 2);
        i02.\u0275\u0275text(6, " Customer Orders ");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(7, "p", 3);
        i02.\u0275\u0275text(8, " Track real-time orders, dispatch tracking, customer shipping details, and order lifecycle. ");
        i02.\u0275\u0275elementEnd()();
        i02.\u0275\u0275elementStart(9, "button", 4);
        i02.\u0275\u0275listener("click", function OrdersManagementComponent_Template_button_click_9_listener() {
          return ctx.exportCSV();
        });
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(10, "svg", 5);
        i02.\u0275\u0275element(11, "path", 6)(12, "polyline", 7)(13, "line", 8);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(14, "span");
        i02.\u0275\u0275text(15, "Export Orders (CSV)");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(16, "div", 9)(17, "div", 10);
        i02.\u0275\u0275repeaterCreate(18, OrdersManagementComponent_For_19_Template, 2, 5, "button", 11, i02.\u0275\u0275repeaterTrackByIdentity);
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(20, "div", 12)(21, "input", 13);
        i02.\u0275\u0275listener("input", function OrdersManagementComponent_Template_input_input_21_listener($event) {
          return ctx.searchQuery.set($event.target.value);
        });
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275namespaceSVG();
        i02.\u0275\u0275elementStart(22, "svg", 14);
        i02.\u0275\u0275element(23, "circle", 15)(24, "path", 16);
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275namespaceHTML();
        i02.\u0275\u0275elementStart(25, "div", 17)(26, "div", 18)(27, "table", 19)(28, "thead")(29, "tr", 20)(30, "th", 21);
        i02.\u0275\u0275text(31, "Order ID & Date");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(32, "th", 21);
        i02.\u0275\u0275text(33, "Customer Info");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(34, "th", 21);
        i02.\u0275\u0275text(35, "Destination Hub");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(36, "th", 21);
        i02.\u0275\u0275text(37, "Items Overview");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(38, "th", 21);
        i02.\u0275\u0275text(39, "Order Total");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(40, "th", 21);
        i02.\u0275\u0275text(41, "Fulfillment");
        i02.\u0275\u0275elementEnd();
        i02.\u0275\u0275elementStart(42, "th", 22);
        i02.\u0275\u0275text(43, "Actions");
        i02.\u0275\u0275elementEnd()()();
        i02.\u0275\u0275elementStart(44, "tbody");
        i02.\u0275\u0275repeaterCreate(45, OrdersManagementComponent_For_46_Template, 28, 15, "tr", 23, _forTrack0);
        i02.\u0275\u0275elementEnd()()()();
        i02.\u0275\u0275conditionalCreate(47, OrdersManagementComponent_Conditional_47_Template, 53, 14, "div", 24);
        i02.\u0275\u0275conditionalCreate(48, OrdersManagementComponent_Conditional_48_Template, 2, 1, "div", 25);
        i02.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i02.\u0275\u0275advance(18);
        i02.\u0275\u0275repeater(ctx.statusTabs);
        i02.\u0275\u0275advance(3);
        i02.\u0275\u0275property("value", ctx.searchQuery());
        i02.\u0275\u0275advance(24);
        i02.\u0275\u0275repeater(ctx.filteredOrders());
        i02.\u0275\u0275advance(2);
        i02.\u0275\u0275conditional(ctx.selectedOrder() ? 47 : -1);
        i02.\u0275\u0275advance();
        i02.\u0275\u0275conditional(ctx.toastMessage() ? 48 : -1);
      }
    }, dependencies: [CommonModule, FormsModule, i1.NgSelectOption, i1.\u0275NgSelectMultipleOption, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(OrdersManagementComponent, [{
    type: Component,
    args: [{ selector: "app-orders-management", standalone: true, imports: [CommonModule, FormsModule], template: `<div>
  <!-- Header row -->
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:24px;gap:20px;flex-wrap:wrap;">
    <div>
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;">
        Fulfillment & Operations
      </div>
      <h1 style="font-family:var(--font-display, 'Playfair Display', serif);font-size:26px;font-weight:700;color:#2C2623;margin:0;">
        Customer Orders
      </h1>
      <p style="color:#786E65;font-size:13px;margin:4px 0 0;">
        Track real-time orders, dispatch tracking, customer shipping details, and order lifecycle.
      </p>
    </div>

    <button
      type="button"
      (click)="exportCSV()"
      style="background:#FFFFFF;color:#2C2623;border:1px solid #D8D2C9;padding:10px 18px;border-radius:6px;font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:8px;cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,0.05);"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      <span>Export Orders (CSV)</span>
    </button>
  </div>

  <!-- Status Tabs & Search -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:8px;padding:14px 18px;margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
    <div style="display:flex;background:#FAF7F2;border:1px solid #E6E1DA;border-radius:6px;padding:3px;gap:2px;overflow-x:auto;">
      @for (tab of statusTabs; track tab) {
        <button
          type="button"
          (click)="statusFilter.set(tab)"
          [style.background]="statusFilter() === tab ? '#5F0819' : 'transparent'"
          [style.color]="statusFilter() === tab ? '#FAF7F2' : '#786E65'"
          style="border:none;padding:6px 12px;border-radius:4px;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap;transition:all 0.15s;"
        >
          {{ tab }}
        </button>
      }
    </div>

    <div style="position:relative;width:280px;">
      <input
        type="text"
        placeholder="Filter by ID, customer, city..."
        [value]="searchQuery()"
        (input)="searchQuery.set($any($event.target).value)"
        style="width:100%;height:38px;padding:0 12px 0 34px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;outline:none;"
      />
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#786E65" stroke-width="2" style="position:absolute;left:12px;top:12px;">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    </div>
  </div>

  <!-- Orders Table Card -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,0.04);overflow:hidden;">
    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">
        <thead>
          <tr style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#786E65;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">
            <th style="padding:12px 14px;">Order ID & Date</th>
            <th style="padding:12px 14px;">Customer Info</th>
            <th style="padding:12px 14px;">Destination Hub</th>
            <th style="padding:12px 14px;">Items Overview</th>
            <th style="padding:12px 14px;">Order Total</th>
            <th style="padding:12px 14px;">Fulfillment</th>
            <th style="padding:12px 14px;text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (o of filteredOrders(); track o.id) {
            <tr style="border-bottom:1px solid #F2EEE9;transition:background 0.15s;">
              <td style="padding:12px 14px;">
                <div style="font-weight:700;color:#5F0819;font-family:monospace;font-size:13px;">{{ o.id }}</div>
                <small style="font-size:11px;color:#786E65;">{{ o.date }}</small>
              </td>
              <td style="padding:12px 14px;">
                <div style="font-weight:700;color:#2C2623;">{{ o.customer }}</div>
                <small style="font-size:11px;color:#786E65;">{{ o.customerEmail }}</small>
              </td>
              <td style="padding:12px 14px;color:#786E65;font-size:12px;">
                {{ o.location }}
              </td>
              <td style="padding:12px 14px;">
                <div style="font-size:12px;color:#2C2623;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
                  {{ o.product }}
                </div>
                <small style="font-size:11px;color:#786E65;">{{ o.items.length }} SKU(s) \xB7 {{ o.payment }}</small>
              </td>
              <td style="padding:12px 14px;">
                <strong style="color:#2C2623;font-size:13px;">{{ money(o.total) }}</strong>
              </td>
              <td style="padding:12px 14px;">
                <span style="display:inline-block;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;"
                  [style.background]="o.status === 'Delivered' ? '#dcfce7' : o.status === 'Shipped' || o.status === 'In Transit' ? '#e0e7ff' : o.status === 'Processing' || o.status === 'Packed' ? '#fef3c7' : '#fee2e2'"
                  [style.color]="o.status === 'Delivered' ? '#15803d' : o.status === 'Shipped' || o.status === 'In Transit' ? '#3730a3' : o.status === 'Processing' || o.status === 'Packed' ? '#b45309' : '#b91c1c'">
                  {{ o.status }}
                </span>
                @if (o.trackingNumber) {
                  <div style="font-size:10px;font-family:monospace;color:#786E65;margin-top:2px;">{{ o.trackingNumber }}</div>
                }
              </td>
              <td style="padding:12px 14px;text-align:right;">
                <button
                  type="button"
                  (click)="openDetailsModal(o)"
                  style="background:#FAF7F2;border:1px solid #D8D2C9;padding:6px 12px;border-radius:4px;font-size:11px;font-weight:700;color:#5F0819;cursor:pointer;"
                >
                  Manage & Dispatch
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>

  <!-- ORDER DETAILS & DISPATCH MODAL -->
  @if (selectedOrder()) {
    <div style="position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="background:#FFFFFF;border-radius:12px;max-width:620px;width:100%;max-height:90vh;overflow-y:auto;box-shadow:0 20px 40px rgba(0,0,0,0.3);padding:26px;">
        <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #E6E1DA;padding-bottom:14px;margin-bottom:18px;">
          <div>
            <h3 style="margin:0;font-size:18px;font-weight:800;color:#2C2623;">Manage Order \u2014 {{ selectedOrder()!.id }}</h3>
            <span style="font-size:12px;color:#786E65;">Submitted on {{ selectedOrder()!.date }} \xB7 {{ selectedOrder()!.payment }}</span>
          </div>
          <button type="button" (click)="closeModal()" style="background:none;border:none;font-size:22px;color:#786E65;cursor:pointer;">&times;</button>
        </div>

        <!-- Customer & Shipping info -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;background:#FAF7F2;padding:16px;border-radius:8px;font-size:12px;margin-bottom:18px;">
          <div>
            <strong style="color:#786E65;font-size:11px;text-transform:uppercase;">Customer & Contact:</strong>
            <p style="margin:4px 0 2px;font-weight:700;color:#2C2623;font-size:13px;">{{ selectedOrder()!.customer }}</p>
            <p style="margin:2px 0;color:#786E65;">{{ selectedOrder()!.customerEmail }}</p>
            <p style="margin:2px 0;color:#786E65;">{{ selectedOrder()!.customerPhone }}</p>
          </div>
          <div>
            <strong style="color:#786E65;font-size:11px;text-transform:uppercase;">Delivery Destination:</strong>
            <p style="margin:4px 0 2px;color:#2C2623;">{{ selectedOrder()!.shippingAddress.street }}</p>
            <p style="margin:2px 0;color:#786E65;">{{ selectedOrder()!.shippingAddress.city }}, {{ selectedOrder()!.shippingAddress.state }}</p>
            <p style="margin:2px 0;font-weight:700;color:#5F0819;">{{ selectedOrder()!.discreet }}</p>
          </div>
        </div>

        <!-- Status update controls -->
        <div style="background:#FFFBF8;border:1px solid #F3EAE2;padding:16px;border-radius:8px;margin-bottom:18px;">
          <h4 style="margin:0 0 10px;font-size:12px;font-weight:800;text-transform:uppercase;color:#5F0819;">Dispatch & Fulfillment Status</h4>
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <select
              [value]="selectedOrder()!.status"
              (change)="updateStatus($any($event.target).value)"
              style="height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;background:white;color:#2C2623;font-weight:700;cursor:pointer;"
            >
              @for (st of ['Confirmed', 'Processing', 'Packed', 'Shipped', 'In Transit', 'Delivered', 'Cancelled']; track st) {
                <option [value]="st">{{ st }}</option>
              }
            </select>

            <div style="display:flex;align-items:center;gap:6px;flex:1;min-width:200px;">
              <input
                type="text"
                placeholder="Assign Tracking # (e.g. XY-EXP-88912-NG)"
                [(ngModel)]="trackingInput"
                style="height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;flex:1;"
              />
              <button
                type="button"
                (click)="saveTracking()"
                style="background:#5F0819;color:#FAF7F2;border:none;height:38px;padding:0 14px;border-radius:6px;font-size:11px;font-weight:700;cursor:pointer;"
              >
                Save
              </button>
            </div>
          </div>
        </div>

        <!-- Items list -->
        <h4 style="margin:0 0 10px;font-size:12px;font-weight:800;text-transform:uppercase;color:#786E65;">Order SKUs:</h4>
        <div style="border:1px solid #E6E1DA;border-radius:6px;overflow:hidden;margin-bottom:18px;">
          @for (item of selectedOrder()!.items; track item.slug) {
            <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #F2EEE9;">
              <div style="display:flex;align-items:center;gap:12px;">
                <img [src]="item.image" [alt]="item.name" style="width:42px;height:42px;object-fit:cover;border-radius:6px;" />
                <div>
                  <strong style="font-size:13px;color:#2C2623;">{{ item.name }}</strong>
                  <div style="font-size:11px;color:#786E65;">{{ item.quantity }} \xD7 {{ money(item.price) }}</div>
                </div>
              </div>
              <strong style="font-size:14px;color:#5F0819;">{{ money(item.price * item.quantity) }}</strong>
            </div>
          }
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid #E6E1DA;padding-top:16px;">
          <div>
            <span style="font-size:11px;color:#786E65;text-transform:uppercase;font-weight:700;">Grand Total:</span>
            <div style="font-size:22px;font-weight:800;color:#5F0819;">{{ money(selectedOrder()!.total) }}</div>
          </div>
          <button type="button" (click)="closeModal()" style="background:#FAF7F2;border:1px solid #D8D2C9;padding:8px 20px;border-radius:6px;font-weight:700;cursor:pointer;">
            Close Window
          </button>
        </div>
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
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(OrdersManagementComponent, { className: "OrdersManagementComponent", filePath: "projects/admin-sales/src/app/orders/orders.component.ts", lineNumber: 12 });
})();

// projects/admin-sales/src/app/payments/payments.component.ts
import { Component as Component2, signal as signal3, computed as computed2 } from "@angular/core";
import { CommonModule as CommonModule2 } from "@angular/common";
import { FormsModule as FormsModule2 } from "@angular/forms";
import * as i03 from "@angular/core";
var _c02 = () => ["All", "Settled", "Successful", "Pending"];
var _forTrack02 = ($index, $item) => $item.ref;
function PaymentsManagementComponent_For_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i03.\u0275\u0275getCurrentView();
    i03.\u0275\u0275domElementStart(0, "button", 24);
    i03.\u0275\u0275domListener("click", function PaymentsManagementComponent_For_23_Template_button_click_0_listener() {
      const tab_r2 = i03.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i03.\u0275\u0275nextContext();
      return i03.\u0275\u0275resetView(ctx_r2.statusFilter.set(tab_r2));
    });
    i03.\u0275\u0275text(1);
    i03.\u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const tab_r2 = ctx.$implicit;
    const ctx_r2 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275styleProp("background", ctx_r2.statusFilter() === tab_r2 ? "#5F0819" : "transparent")("color", ctx_r2.statusFilter() === tab_r2 ? "#FAF7F2" : "#786E65");
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate1(" ", tab_r2, " ");
  }
}
function PaymentsManagementComponent_For_48_Template(rf, ctx) {
  if (rf & 1) {
    i03.\u0275\u0275domElementStart(0, "tr", 23)(1, "td", 21)(2, "div", 25);
    i03.\u0275\u0275text(3);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(4, "small", 26);
    i03.\u0275\u0275text(5);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(6, "td", 27);
    i03.\u0275\u0275text(7);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(8, "td", 21)(9, "div", 28);
    i03.\u0275\u0275text(10);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(11, "small", 26);
    i03.\u0275\u0275text(12);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(13, "td", 29);
    i03.\u0275\u0275text(14);
    i03.\u0275\u0275domElementEnd();
    i03.\u0275\u0275domElementStart(15, "td", 21)(16, "strong", 30);
    i03.\u0275\u0275text(17);
    i03.\u0275\u0275domElementEnd()();
    i03.\u0275\u0275domElementStart(18, "td", 22)(19, "span", 31);
    i03.\u0275\u0275text(20);
    i03.\u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const t_r4 = ctx.$implicit;
    const ctx_r2 = i03.\u0275\u0275nextContext();
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(t_r4.ref);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(t_r4.date);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate1(" ", t_r4.orderId, " ");
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(t_r4.customer);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate(t_r4.email);
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275textInterpolate1(" ", t_r4.channel, " ");
    i03.\u0275\u0275advance(3);
    i03.\u0275\u0275textInterpolate(ctx_r2.money(t_r4.amount));
    i03.\u0275\u0275advance(2);
    i03.\u0275\u0275styleProp("background", t_r4.status === "Settled" ? "#dcfce7" : t_r4.status === "Successful" ? "#e0e7ff" : "#fef3c7")("color", t_r4.status === "Settled" ? "#15803d" : t_r4.status === "Successful" ? "#3730a3" : "#b45309");
    i03.\u0275\u0275advance();
    i03.\u0275\u0275textInterpolate1(" ", t_r4.status, " ");
  }
}
var PaymentsManagementComponent = class _PaymentsManagementComponent {
  constructor() {
    this.money = money;
    this.transactions = signal3(
      [
        {
          ref: "ps_live_9941029481",
          orderId: "XY-2026-100001",
          customer: "Jane Doe",
          email: "customer@xyraa.com",
          amount: 7600,
          channel: "Paystack (Mastercard)",
          date: "01 Oct 2026, 10:14 AM",
          status: "Settled"
        },
        {
          ref: "bt_zen_7719204812",
          orderId: "XY-2026-100002",
          customer: "Michael Okafor",
          email: "m.okafor@domain.ng",
          amount: 10500,
          channel: "Bank Transfer (Zenith)",
          date: "30 Sept 2026, 02:32 PM",
          status: "Settled"
        },
        {
          ref: "ps_live_8829104821",
          orderId: "XY-2026-100003",
          customer: "Sarah Adeyemi",
          email: "sarah.a@domain.com",
          amount: 4e3,
          channel: "Paystack (Visa)",
          date: "29 Sept 2026, 09:45 AM",
          status: "Successful"
        },
        {
          ref: "bt_gtb_6628103948",
          orderId: "XY-2026-100004",
          customer: "David Chukwu",
          email: "david.c@domain.ng",
          amount: 6500,
          channel: "Bank Transfer (GTBank)",
          date: "28 Sept 2026, 04:20 PM",
          status: "Successful"
        },
        {
          ref: "ps_live_5519203948",
          orderId: "XY-2026-100005",
          customer: "Amaka Eze",
          email: "amaka.eze@domain.com",
          amount: 8400,
          channel: "Paystack (Verve)",
          date: "27 Sept 2026, 11:05 AM",
          status: "Settled"
        },
        {
          ref: "ps_live_4418293019",
          orderId: "XY-2026-100006",
          customer: "Chukwudi E.",
          email: "chukwudi@domain.ng",
          amount: 4500,
          channel: "Paystack (Mastercard)",
          date: "26 Sept 2026, 03:40 PM",
          status: "Settled"
        },
        {
          ref: "ps_live_3319204819",
          orderId: "XY-2026-100007",
          customer: "Folake Adeleke",
          email: "folake@xyraa.user",
          amount: 89e3,
          channel: "Paystack (Corporate Card)",
          date: "25 Sept 2026, 01:15 PM",
          status: "Settled"
        }
      ],
      ...ngDevMode ? [{ debugName: "transactions" }] : (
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
    this.statusFilter = signal3(
      "All",
      ...ngDevMode ? [{ debugName: "statusFilter" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.filteredTx = computed2(
      () => {
        const q = this.searchQuery().toLowerCase().trim();
        const st = this.statusFilter();
        return this.transactions().filter((t) => {
          const matchesSt = st === "All" || t.status === st;
          const matchesQ = !q || t.ref.toLowerCase().includes(q) || t.customer.toLowerCase().includes(q) || t.orderId.toLowerCase().includes(q) || t.channel.toLowerCase().includes(q);
          return matchesSt && matchesQ;
        });
      },
      ...ngDevMode ? [{ debugName: "filteredTx" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function PaymentsManagementComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PaymentsManagementComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _PaymentsManagementComponent, selectors: [["app-payments-management"]], decls: 49, vars: 2, consts: [[2, "display", "flex", "align-items", "flex-end", "justify-content", "space-between", "margin-bottom", "24px", "gap", "20px", "flex-wrap", "wrap"], [2, "font-size", "11px", "font-weight", "800", "text-transform", "uppercase", "letter-spacing", "0.14em", "color", "#5F0819", "margin-bottom", "4px"], [2, "font-family", "var(--font-display, 'Playfair Display', serif)", "font-size", "26px", "font-weight", "700", "color", "#2C2623", "margin", "0"], [2, "color", "#786E65", "font-size", "13px", "margin", "4px 0 0"], [2, "display", "flex", "align-items", "center", "gap", "12px"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "6px", "padding", "8px 14px", "text-align", "right"], [2, "font-size", "10px", "text-transform", "uppercase", "color", "#786E65", "font-weight", "700"], [2, "font-size", "13px", "font-weight", "800", "color", "#15803d"], [2, "font-size", "13px", "font-weight", "800", "color", "#2C2623"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "8px", "padding", "14px 18px", "margin-bottom", "20px", "display", "flex", "align-items", "center", "justify-content", "space-between", "gap", "16px", "flex-wrap", "wrap"], [2, "display", "flex", "background", "#FAF7F2", "border", "1px solid #E6E1DA", "border-radius", "6px", "padding", "3px", "gap", "2px"], ["type", "button", 2, "border", "none", "padding", "6px 14px", "border-radius", "4px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", "transition", "all 0.15s", 3, "background", "color"], [2, "position", "relative", "width", "280px"], ["type", "text", "placeholder", "Search reference, customer...", 2, "width", "100%", "height", "38px", "padding", "0 12px 0 34px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "12px", "outline", "none", 3, "input", "value"], ["xmlns", "http://www.w3.org/2000/svg", "width", "14", "height", "14", "viewBox", "0 0 24 24", "fill", "none", "stroke", "#786E65", "stroke-width", "2", 2, "position", "absolute", "left", "12px", "top", "12px"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "10px", "box-shadow", "0 1px 3px rgba(0,0,0,0.04)", "overflow", "hidden"], [2, "overflow-x", "auto"], [2, "width", "100%", "border-collapse", "collapse", "font-size", "13px", "text-align", "left"], [2, "background", "#FAF7F2", "border-bottom", "1px solid #E6E1DA", "color", "#786E65", "font-size", "11px", "text-transform", "uppercase", "letter-spacing", "0.06em"], [2, "padding", "12px 14px"], [2, "padding", "12px 14px", "text-align", "right"], [2, "border-bottom", "1px solid #F2EEE9"], ["type", "button", 2, "border", "none", "padding", "6px 14px", "border-radius", "4px", "font-size", "12px", "font-weight", "700", "cursor", "pointer", "transition", "all 0.15s", 3, "click"], [2, "font-family", "monospace", "font-weight", "700", "color", "#5F0819", "font-size", "12px"], [2, "font-size", "11px", "color", "#786E65"], [2, "padding", "12px 14px", "font-weight", "700", "color", "#2C2623", "font-family", "monospace"], [2, "font-weight", "700", "color", "#2C2623"], [2, "padding", "12px 14px", "color", "#786E65", "font-size", "12px"], [2, "color", "#2C2623", "font-size", "14px"], [2, "display", "inline-block", "padding", "3px 9px", "border-radius", "999px", "font-size", "11px", "font-weight", "700"]], template: function PaymentsManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        i03.\u0275\u0275domElementStart(0, "div")(1, "div", 0)(2, "div")(3, "div", 1);
        i03.\u0275\u0275text(4, " Financial Reconciliation ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(5, "h1", 2);
        i03.\u0275\u0275text(6, " Payments Ledger ");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(7, "p", 3);
        i03.\u0275\u0275text(8, " Real-time transaction settlements, Paystack payment verification, and gateway audit logs. ");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(9, "div", 4)(10, "div", 5)(11, "span", 6);
        i03.\u0275\u0275text(12, "Settlement Batch");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(13, "div", 7);
        i03.\u0275\u0275text(14, "T+1 Daily Auto");
        i03.\u0275\u0275domElementEnd()();
        i03.\u0275\u0275domElementStart(15, "div", 5)(16, "span", 6);
        i03.\u0275\u0275text(17, "Success Rate");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(18, "div", 8);
        i03.\u0275\u0275text(19, "99.4%");
        i03.\u0275\u0275domElementEnd()()()();
        i03.\u0275\u0275domElementStart(20, "div", 9)(21, "div", 10);
        i03.\u0275\u0275repeaterCreate(22, PaymentsManagementComponent_For_23_Template, 2, 5, "button", 11, i03.\u0275\u0275repeaterTrackByIdentity);
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(24, "div", 12)(25, "input", 13);
        i03.\u0275\u0275domListener("input", function PaymentsManagementComponent_Template_input_input_25_listener($event) {
          return ctx.searchQuery.set($event.target.value);
        });
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275namespaceSVG();
        i03.\u0275\u0275domElementStart(26, "svg", 14);
        i03.\u0275\u0275domElement(27, "circle", 15)(28, "path", 16);
        i03.\u0275\u0275domElementEnd()()();
        i03.\u0275\u0275namespaceHTML();
        i03.\u0275\u0275domElementStart(29, "div", 17)(30, "div", 18)(31, "table", 19)(32, "thead")(33, "tr", 20)(34, "th", 21);
        i03.\u0275\u0275text(35, "Gateway Ref & Date");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(36, "th", 21);
        i03.\u0275\u0275text(37, "Order ID");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(38, "th", 21);
        i03.\u0275\u0275text(39, "Customer Info");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(40, "th", 21);
        i03.\u0275\u0275text(41, "Payment Channel");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(42, "th", 21);
        i03.\u0275\u0275text(43, "Amount");
        i03.\u0275\u0275domElementEnd();
        i03.\u0275\u0275domElementStart(44, "th", 22);
        i03.\u0275\u0275text(45, "Status");
        i03.\u0275\u0275domElementEnd()()();
        i03.\u0275\u0275domElementStart(46, "tbody");
        i03.\u0275\u0275repeaterCreate(47, PaymentsManagementComponent_For_48_Template, 21, 12, "tr", 23, _forTrack02);
        i03.\u0275\u0275domElementEnd()()()()();
      }
      if (rf & 2) {
        i03.\u0275\u0275advance(22);
        i03.\u0275\u0275repeater(i03.\u0275\u0275pureFunction0(1, _c02));
        i03.\u0275\u0275advance(3);
        i03.\u0275\u0275domProperty("value", ctx.searchQuery());
        i03.\u0275\u0275advance(22);
        i03.\u0275\u0275repeater(ctx.filteredTx());
      }
    }, dependencies: [CommonModule2, FormsModule2], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(PaymentsManagementComponent, [{
    type: Component2,
    args: [{ selector: "app-payments-management", standalone: true, imports: [CommonModule2, FormsModule2], template: `<div>
  <!-- Header row -->
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:24px;gap:20px;flex-wrap:wrap;">
    <div>
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;">
        Financial Reconciliation
      </div>
      <h1 style="font-family:var(--font-display, 'Playfair Display', serif);font-size:26px;font-weight:700;color:#2C2623;margin:0;">
        Payments Ledger
      </h1>
      <p style="color:#786E65;font-size:13px;margin:4px 0 0;">
        Real-time transaction settlements, Paystack payment verification, and gateway audit logs.
      </p>
    </div>

    <!-- Stats summary -->
    <div style="display:flex;align-items:center;gap:12px;">
      <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:6px;padding:8px 14px;text-align:right;">
        <span style="font-size:10px;text-transform:uppercase;color:#786E65;font-weight:700;">Settlement Batch</span>
        <div style="font-size:13px;font-weight:800;color:#15803d;">T+1 Daily Auto</div>
      </div>
      <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:6px;padding:8px 14px;text-align:right;">
        <span style="font-size:10px;text-transform:uppercase;color:#786E65;font-weight:700;">Success Rate</span>
        <div style="font-size:13px;font-weight:800;color:#2C2623;">99.4%</div>
      </div>
    </div>
  </div>

  <!-- Search & Filter -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:8px;padding:14px 18px;margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
    <div style="display:flex;background:#FAF7F2;border:1px solid #E6E1DA;border-radius:6px;padding:3px;gap:2px;">
      @for (tab of ['All', 'Settled', 'Successful', 'Pending']; track tab) {
        <button
          type="button"
          (click)="statusFilter.set(tab)"
          [style.background]="statusFilter() === tab ? '#5F0819' : 'transparent'"
          [style.color]="statusFilter() === tab ? '#FAF7F2' : '#786E65'"
          style="border:none;padding:6px 14px;border-radius:4px;font-size:12px;font-weight:700;cursor:pointer;transition:all 0.15s;"
        >
          {{ tab }}
        </button>
      }
    </div>

    <div style="position:relative;width:280px;">
      <input
        type="text"
        placeholder="Search reference, customer..."
        [value]="searchQuery()"
        (input)="searchQuery.set($any($event.target).value)"
        style="width:100%;height:38px;padding:0 12px 0 34px;border:1px solid #D8D2C9;border-radius:6px;font-size:12px;outline:none;"
      />
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#786E65" stroke-width="2" style="position:absolute;left:12px;top:12px;">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    </div>
  </div>

  <!-- Transactions Table Card -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,0.04);overflow:hidden;">
    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">
        <thead>
          <tr style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#786E65;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">
            <th style="padding:12px 14px;">Gateway Ref & Date</th>
            <th style="padding:12px 14px;">Order ID</th>
            <th style="padding:12px 14px;">Customer Info</th>
            <th style="padding:12px 14px;">Payment Channel</th>
            <th style="padding:12px 14px;">Amount</th>
            <th style="padding:12px 14px;text-align:right;">Status</th>
          </tr>
        </thead>
        <tbody>
          @for (t of filteredTx(); track t.ref) {
            <tr style="border-bottom:1px solid #F2EEE9;">
              <td style="padding:12px 14px;">
                <div style="font-family:monospace;font-weight:700;color:#5F0819;font-size:12px;">{{ t.ref }}</div>
                <small style="font-size:11px;color:#786E65;">{{ t.date }}</small>
              </td>
              <td style="padding:12px 14px;font-weight:700;color:#2C2623;font-family:monospace;">
                {{ t.orderId }}
              </td>
              <td style="padding:12px 14px;">
                <div style="font-weight:700;color:#2C2623;">{{ t.customer }}</div>
                <small style="font-size:11px;color:#786E65;">{{ t.email }}</small>
              </td>
              <td style="padding:12px 14px;color:#786E65;font-size:12px;">
                {{ t.channel }}
              </td>
              <td style="padding:12px 14px;">
                <strong style="color:#2C2623;font-size:14px;">{{ money(t.amount) }}</strong>
              </td>
              <td style="padding:12px 14px;text-align:right;">
                <span style="display:inline-block;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;"
                  [style.background]="t.status === 'Settled' ? '#dcfce7' : t.status === 'Successful' ? '#e0e7ff' : '#fef3c7'"
                  [style.color]="t.status === 'Settled' ? '#15803d' : t.status === 'Successful' ? '#3730a3' : '#b45309'">
                  {{ t.status }}
                </span>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(PaymentsManagementComponent, { className: "PaymentsManagementComponent", filePath: "projects/admin-sales/src/app/payments/payments.component.ts", lineNumber: 23 });
})();

// projects/admin-sales/src/app/promotions/promotions.component.ts
import { Component as Component3, signal as signal4 } from "@angular/core";
import { CommonModule as CommonModule3 } from "@angular/common";
import { FormsModule as FormsModule3 } from "@angular/forms";
import * as i04 from "@angular/core";
import * as i12 from "@angular/forms";
var _forTrack03 = ($index, $item) => $item.id;
function PromotionsManagementComponent_For_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275elementStart(0, "tr", 14)(1, "td", 12)(2, "span", 17);
    i04.\u0275\u0275text(3);
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(4, "td", 18);
    i04.\u0275\u0275text(5);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(6, "td", 19);
    i04.\u0275\u0275text(7);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(8, "td", 12)(9, "div", 20)(10, "span", 21);
    i04.\u0275\u0275text(11);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(12, "div", 22);
    i04.\u0275\u0275element(13, "div", 23);
    i04.\u0275\u0275elementEnd()()();
    i04.\u0275\u0275elementStart(14, "td", 24);
    i04.\u0275\u0275text(15);
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(16, "td", 12)(17, "button", 25);
    i04.\u0275\u0275listener("click", function PromotionsManagementComponent_For_36_Template_button_click_17_listener() {
      const p_r2 = i04.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r2.toggleActive(p_r2));
    });
    i04.\u0275\u0275text(18);
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(19, "td", 13)(20, "button", 26);
    i04.\u0275\u0275listener("click", function PromotionsManagementComponent_For_36_Template_button_click_20_listener() {
      const p_r2 = i04.\u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r2.deletePromotion(p_r2.id));
    });
    i04.\u0275\u0275text(21, " Delete ");
    i04.\u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r2 = ctx.$implicit;
    const ctx_r2 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance(3);
    i04.\u0275\u0275textInterpolate1(" ", p_r2.code, " ");
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate1(" ", p_r2.type === "Percentage" ? p_r2.value + "% Off" : ctx_r2.money(p_r2.value) + " Flat", " ");
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate1(" ", ctx_r2.money(p_r2.minSpend), " ");
    i04.\u0275\u0275advance(4);
    i04.\u0275\u0275textInterpolate2("", p_r2.usageCount, " / ", p_r2.usageLimit);
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275styleProp("width", p_r2.usageCount / p_r2.usageLimit * 100, "%");
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275textInterpolate1(" ", p_r2.expires, " ");
    i04.\u0275\u0275advance(2);
    i04.\u0275\u0275styleProp("background", p_r2.active ? "#dcfce7" : "#fee2e2")("color", p_r2.active ? "#15803d" : "#b91c1c");
    i04.\u0275\u0275advance();
    i04.\u0275\u0275textInterpolate1(" ", p_r2.active ? "Active" : "Disabled", " ");
  }
}
function PromotionsManagementComponent_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = i04.\u0275\u0275getCurrentView();
    i04.\u0275\u0275elementStart(0, "div", 15)(1, "div", 27)(2, "div", 28)(3, "h3", 29);
    i04.\u0275\u0275text(4, "Create New Promo Coupon");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(5, "button", 30);
    i04.\u0275\u0275listener("click", function PromotionsManagementComponent_Conditional_37_Template_button_click_5_listener() {
      i04.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r2.closeModal());
    });
    i04.\u0275\u0275text(6, "\xD7");
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(7, "form", 31);
    i04.\u0275\u0275listener("submit", function PromotionsManagementComponent_Conditional_37_Template_form_submit_7_listener($event) {
      i04.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i04.\u0275\u0275nextContext();
      ctx_r2.savePromotion();
      return i04.\u0275\u0275resetView($event.preventDefault());
    });
    i04.\u0275\u0275elementStart(8, "div")(9, "label", 32);
    i04.\u0275\u0275text(10, "Coupon Code (e.g. VIP25) *");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(11, "input", 33);
    i04.\u0275\u0275controlCreate();
    i04.\u0275\u0275twoWayListener("ngModelChange", function PromotionsManagementComponent_Conditional_37_Template_input_ngModelChange_11_listener($event) {
      i04.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i04.\u0275\u0275nextContext();
      i04.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.code, $event) || (ctx_r2.formModel.code = $event);
      return i04.\u0275\u0275resetView($event);
    });
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(12, "div", 34)(13, "div")(14, "label", 32);
    i04.\u0275\u0275text(15, "Discount Type");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(16, "select", 35);
    i04.\u0275\u0275controlCreate();
    i04.\u0275\u0275twoWayListener("ngModelChange", function PromotionsManagementComponent_Conditional_37_Template_select_ngModelChange_16_listener($event) {
      i04.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i04.\u0275\u0275nextContext();
      i04.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.type, $event) || (ctx_r2.formModel.type = $event);
      return i04.\u0275\u0275resetView($event);
    });
    i04.\u0275\u0275elementStart(17, "option", 36);
    i04.\u0275\u0275text(18, "Percentage (% Off)");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(19, "option", 37);
    i04.\u0275\u0275text(20, "Fixed Amount (\u20A6 Off)");
    i04.\u0275\u0275elementEnd()()();
    i04.\u0275\u0275elementStart(21, "div")(22, "label", 32);
    i04.\u0275\u0275text(23, "Value (% or \u20A6) *");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(24, "input", 38);
    i04.\u0275\u0275controlCreate();
    i04.\u0275\u0275twoWayListener("ngModelChange", function PromotionsManagementComponent_Conditional_37_Template_input_ngModelChange_24_listener($event) {
      i04.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i04.\u0275\u0275nextContext();
      i04.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.value, $event) || (ctx_r2.formModel.value = $event);
      return i04.\u0275\u0275resetView($event);
    });
    i04.\u0275\u0275elementEnd()()();
    i04.\u0275\u0275elementStart(25, "div", 34)(26, "div")(27, "label", 32);
    i04.\u0275\u0275text(28, "Minimum Spend (\u20A6)");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(29, "input", 39);
    i04.\u0275\u0275controlCreate();
    i04.\u0275\u0275twoWayListener("ngModelChange", function PromotionsManagementComponent_Conditional_37_Template_input_ngModelChange_29_listener($event) {
      i04.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i04.\u0275\u0275nextContext();
      i04.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.minSpend, $event) || (ctx_r2.formModel.minSpend = $event);
      return i04.\u0275\u0275resetView($event);
    });
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(30, "div")(31, "label", 32);
    i04.\u0275\u0275text(32, "Usage Limit (Times)");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(33, "input", 40);
    i04.\u0275\u0275controlCreate();
    i04.\u0275\u0275twoWayListener("ngModelChange", function PromotionsManagementComponent_Conditional_37_Template_input_ngModelChange_33_listener($event) {
      i04.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i04.\u0275\u0275nextContext();
      i04.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.usageLimit, $event) || (ctx_r2.formModel.usageLimit = $event);
      return i04.\u0275\u0275resetView($event);
    });
    i04.\u0275\u0275elementEnd()()();
    i04.\u0275\u0275elementStart(34, "div")(35, "label", 32);
    i04.\u0275\u0275text(36, "Expiration Date");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(37, "input", 41);
    i04.\u0275\u0275controlCreate();
    i04.\u0275\u0275twoWayListener("ngModelChange", function PromotionsManagementComponent_Conditional_37_Template_input_ngModelChange_37_listener($event) {
      i04.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i04.\u0275\u0275nextContext();
      i04.\u0275\u0275twoWayBindingSet(ctx_r2.formModel.expires, $event) || (ctx_r2.formModel.expires = $event);
      return i04.\u0275\u0275resetView($event);
    });
    i04.\u0275\u0275elementEnd()();
    i04.\u0275\u0275elementStart(38, "div", 42)(39, "button", 43);
    i04.\u0275\u0275listener("click", function PromotionsManagementComponent_Conditional_37_Template_button_click_39_listener() {
      i04.\u0275\u0275restoreView(_r4);
      const ctx_r2 = i04.\u0275\u0275nextContext();
      return i04.\u0275\u0275resetView(ctx_r2.closeModal());
    });
    i04.\u0275\u0275text(40, " Cancel ");
    i04.\u0275\u0275elementEnd();
    i04.\u0275\u0275elementStart(41, "button", 44);
    i04.\u0275\u0275text(42, " Create Coupon ");
    i04.\u0275\u0275elementEnd()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance(11);
    i04.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.code);
    i04.\u0275\u0275control();
    i04.\u0275\u0275advance(5);
    i04.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.type);
    i04.\u0275\u0275control();
    i04.\u0275\u0275advance(8);
    i04.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.value);
    i04.\u0275\u0275control();
    i04.\u0275\u0275advance(5);
    i04.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.minSpend);
    i04.\u0275\u0275control();
    i04.\u0275\u0275advance(4);
    i04.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.usageLimit);
    i04.\u0275\u0275control();
    i04.\u0275\u0275advance(4);
    i04.\u0275\u0275twoWayProperty("ngModel", ctx_r2.formModel.expires);
    i04.\u0275\u0275control();
  }
}
function PromotionsManagementComponent_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    i04.\u0275\u0275elementStart(0, "div", 16);
    i04.\u0275\u0275text(1);
    i04.\u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = i04.\u0275\u0275nextContext();
    i04.\u0275\u0275advance();
    i04.\u0275\u0275textInterpolate1(" ", ctx_r2.toastMessage(), " ");
  }
}
var PromotionsManagementComponent = class _PromotionsManagementComponent {
  constructor() {
    this.money = money;
    this.promotions = signal4(
      [
        {
          id: "PR-01",
          code: "WELCOME10",
          type: "Percentage",
          value: 10,
          minSpend: 2e4,
          usageCount: 84,
          usageLimit: 200,
          expires: "31 Dec 2026",
          active: true
        },
        {
          id: "PR-02",
          code: "PRIVE15",
          type: "Percentage",
          value: 15,
          minSpend: 4e4,
          usageCount: 29,
          usageLimit: 50,
          expires: "15 Nov 2026",
          active: true
        },
        {
          id: "PR-03",
          code: "FLASH20",
          type: "Percentage",
          value: 20,
          minSpend: 3e4,
          usageCount: 198,
          usageLimit: 200,
          expires: "20 Oct 2026",
          active: true
        },
        {
          id: "PR-04",
          code: "VIPWHISPER",
          type: "Fixed",
          value: 3e3,
          minSpend: 25e3,
          usageCount: 12,
          usageLimit: 100,
          expires: "30 Nov 2026",
          active: true
        }
      ],
      ...ngDevMode ? [{ debugName: "promotions" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.isAddModalOpen = signal4(
      false,
      ...ngDevMode ? [{ debugName: "isAddModalOpen" }] : (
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
    this.formModel = {
      code: "",
      type: "Percentage",
      value: 10,
      minSpend: 2e4,
      usageLimit: 100,
      expires: "31 Dec 2026",
      active: true
    };
  }
  openAddModal() {
    this.formModel = {
      code: "",
      type: "Percentage",
      value: 10,
      minSpend: 2e4,
      usageLimit: 100,
      expires: "31 Dec 2026",
      active: true
    };
    this.isAddModalOpen.set(true);
  }
  savePromotion() {
    if (!this.formModel.code.trim())
      return;
    const newPromo = {
      id: `PR-${Date.now()}`,
      code: this.formModel.code.trim().toUpperCase(),
      type: this.formModel.type,
      value: Number(this.formModel.value),
      minSpend: Number(this.formModel.minSpend),
      usageCount: 0,
      usageLimit: Number(this.formModel.usageLimit),
      expires: this.formModel.expires,
      active: this.formModel.active
    };
    this.promotions.update((list) => [newPromo, ...list]);
    this.isAddModalOpen.set(false);
    this.showToast(`Coupon code "${newPromo.code}" created`);
  }
  toggleActive(promo) {
    this.promotions.update((list) => list.map((p) => p.id === promo.id ? __spreadProps(__spreadValues({}, p), { active: !p.active }) : p));
    this.showToast(`Coupon "${promo.code}" marked as ${!promo.active ? "Active" : "Disabled"}`);
  }
  deletePromotion(id) {
    this.promotions.update((list) => list.filter((p) => p.id !== id));
    this.showToast("Coupon removed");
  }
  closeModal() {
    this.isAddModalOpen.set(false);
  }
  showToast(msg) {
    this.toastMessage.set(msg);
    setTimeout(() => this.toastMessage.set(""), 3e3);
  }
  static {
    this.\u0275fac = function PromotionsManagementComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PromotionsManagementComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _PromotionsManagementComponent, selectors: [["app-promotions-management"]], decls: 39, vars: 2, consts: [[2, "display", "flex", "align-items", "flex-end", "justify-content", "space-between", "margin-bottom", "24px", "gap", "20px", "flex-wrap", "wrap"], [2, "font-size", "11px", "font-weight", "800", "text-transform", "uppercase", "letter-spacing", "0.14em", "color", "#5F0819", "margin-bottom", "4px"], [2, "font-family", "var(--font-display, 'Playfair Display', serif)", "font-size", "26px", "font-weight", "700", "color", "#2C2623", "margin", "0"], [2, "color", "#786E65", "font-size", "13px", "margin", "4px 0 0"], ["type", "button", 2, "background", "#5F0819", "color", "#FAF7F2", "border", "none", "padding", "10px 18px", "border-radius", "6px", "font-size", "12px", "font-weight", "700", "display", "inline-flex", "align-items", "center", "gap", "8px", "cursor", "pointer", 3, "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["x1", "12", "y1", "5", "x2", "12", "y2", "19"], ["x1", "5", "y1", "12", "x2", "19", "y2", "12"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "10px", "box-shadow", "0 1px 3px rgba(0,0,0,0.04)", "overflow", "hidden"], [2, "overflow-x", "auto"], [2, "width", "100%", "border-collapse", "collapse", "font-size", "13px", "text-align", "left"], [2, "background", "#FAF7F2", "border-bottom", "1px solid #E6E1DA", "color", "#786E65", "font-size", "11px", "text-transform", "uppercase", "letter-spacing", "0.06em"], [2, "padding", "12px 14px"], [2, "padding", "12px 14px", "text-align", "right"], [2, "border-bottom", "1px solid #F2EEE9"], [2, "position", "fixed", "inset", "0", "background", "rgba(0,0,0,0.55)", "z-index", "999", "display", "flex", "align-items", "center", "justify-content", "center", "padding", "20px"], [2, "position", "fixed", "bottom", "24px", "right", "24px", "background", "#1F1B18", "color", "#FAF7F2", "padding", "12px 20px", "border-radius", "8px", "font-size", "13px", "font-weight", "700", "box-shadow", "0 10px 25px rgba(0,0,0,0.3)", "z-index", "9999", "border-left", "4px solid #5F0819"], [2, "font-family", "monospace", "font-weight", "800", "color", "#5F0819", "font-size", "14px", "background", "#F4ECE7", "padding", "3px 8px", "border-radius", "4px", "border", "1px dashed rgba(95,8,25,0.3)"], [2, "padding", "12px 14px", "font-weight", "700", "color", "#2C2623"], [2, "padding", "12px 14px", "color", "#786E65"], [2, "display", "flex", "align-items", "center", "gap", "8px"], [2, "font-size", "12px", "font-weight", "700", "color", "#2C2623"], [2, "width", "60px", "height", "5px", "background", "#E6E1DA", "border-radius", "3px", "overflow", "hidden"], [2, "height", "100%", "background", "#5F0819"], [2, "padding", "12px 14px", "font-size", "12px", "color", "#786E65"], ["type", "button", 2, "border", "none", "padding", "3px 9px", "border-radius", "999px", "font-size", "11px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "button", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "4px 10px", "border-radius", "4px", "font-size", "11px", "font-weight", "700", "color", "#786E65", "cursor", "pointer", 3, "click"], [2, "background", "#FFFFFF", "border-radius", "12px", "max-width", "480px", "width", "100%", "box-shadow", "0 20px 40px rgba(0,0,0,0.3)", "padding", "24px"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "border-bottom", "1px solid #E6E1DA", "padding-bottom", "12px", "margin-bottom", "18px"], [2, "margin", "0", "font-size", "18px", "font-weight", "800", "color", "#2C2623"], ["type", "button", 2, "background", "none", "border", "none", "font-size", "22px", "color", "#786E65", "cursor", "pointer", 3, "click"], [2, "display", "flex", "flex-direction", "column", "gap", "14px", 3, "submit"], [2, "display", "block", "font-size", "12px", "font-weight", "700", "color", "#2C2623", "margin-bottom", "4px"], ["type", "text", "name", "code", "required", "", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", "text-transform", "uppercase", "font-family", "monospace", 3, "ngModelChange", "ngModel"], [2, "display", "grid", "grid-template-columns", "1fr 1fr", "gap", "12px"], ["name", "type", 2, "width", "100%", "height", "38px", "padding", "0 10px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", "background", "white", 3, "ngModelChange", "ngModel"], ["value", "Percentage"], ["value", "Fixed"], ["type", "number", "name", "value", "required", "", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "minSpend", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["type", "number", "name", "usageLimit", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "expires", "placeholder", "31 Dec 2026", 2, "width", "100%", "height", "38px", "padding", "0 12px", "border", "1px solid #D8D2C9", "border-radius", "6px", "font-size", "13px", 3, "ngModelChange", "ngModel"], [2, "display", "flex", "align-items", "center", "justify-content", "flex-end", "gap", "10px", "border-top", "1px solid #E6E1DA", "padding-top", "16px"], ["type", "button", 2, "background", "#FAF7F2", "border", "1px solid #D8D2C9", "padding", "8px 16px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer", 3, "click"], ["type", "submit", 2, "background", "#5F0819", "color", "#FAF7F2", "border", "none", "padding", "8px 20px", "border-radius", "6px", "font-weight", "700", "cursor", "pointer"]], template: function PromotionsManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        i04.\u0275\u0275elementStart(0, "div")(1, "div", 0)(2, "div")(3, "div", 1);
        i04.\u0275\u0275text(4, " Marketing Incentives ");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(5, "h1", 2);
        i04.\u0275\u0275text(6, " Promotions & Coupons ");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(7, "p", 3);
        i04.\u0275\u0275text(8, " Manage checkout promo vouchers, percentage discounts, minimum basket thresholds, and campaign limits. ");
        i04.\u0275\u0275elementEnd()();
        i04.\u0275\u0275elementStart(9, "button", 4);
        i04.\u0275\u0275listener("click", function PromotionsManagementComponent_Template_button_click_9_listener() {
          return ctx.openAddModal();
        });
        i04.\u0275\u0275namespaceSVG();
        i04.\u0275\u0275elementStart(10, "svg", 5);
        i04.\u0275\u0275element(11, "line", 6)(12, "line", 7);
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275namespaceHTML();
        i04.\u0275\u0275elementStart(13, "span");
        i04.\u0275\u0275text(14, "Create Coupon");
        i04.\u0275\u0275elementEnd()()();
        i04.\u0275\u0275elementStart(15, "div", 8)(16, "div", 9)(17, "table", 10)(18, "thead")(19, "tr", 11)(20, "th", 12);
        i04.\u0275\u0275text(21, "Coupon Code");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(22, "th", 12);
        i04.\u0275\u0275text(23, "Discount Type");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(24, "th", 12);
        i04.\u0275\u0275text(25, "Min Basket Value");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(26, "th", 12);
        i04.\u0275\u0275text(27, "Redemption Rate");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(28, "th", 12);
        i04.\u0275\u0275text(29, "Expiry Date");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(30, "th", 12);
        i04.\u0275\u0275text(31, "Status");
        i04.\u0275\u0275elementEnd();
        i04.\u0275\u0275elementStart(32, "th", 13);
        i04.\u0275\u0275text(33, "Actions");
        i04.\u0275\u0275elementEnd()()();
        i04.\u0275\u0275elementStart(34, "tbody");
        i04.\u0275\u0275repeaterCreate(35, PromotionsManagementComponent_For_36_Template, 22, 13, "tr", 14, _forTrack03);
        i04.\u0275\u0275elementEnd()()()();
        i04.\u0275\u0275conditionalCreate(37, PromotionsManagementComponent_Conditional_37_Template, 43, 6, "div", 15);
        i04.\u0275\u0275conditionalCreate(38, PromotionsManagementComponent_Conditional_38_Template, 2, 1, "div", 16);
        i04.\u0275\u0275elementEnd();
      }
      if (rf & 2) {
        i04.\u0275\u0275advance(35);
        i04.\u0275\u0275repeater(ctx.promotions());
        i04.\u0275\u0275advance(2);
        i04.\u0275\u0275conditional(ctx.isAddModalOpen() ? 37 : -1);
        i04.\u0275\u0275advance();
        i04.\u0275\u0275conditional(ctx.toastMessage() ? 38 : -1);
      }
    }, dependencies: [CommonModule3, FormsModule3, i12.\u0275NgNoValidate, i12.NgSelectOption, i12.\u0275NgSelectMultipleOption, i12.DefaultValueAccessor, i12.NumberValueAccessor, i12.SelectControlValueAccessor, i12.NgControlStatus, i12.NgControlStatusGroup, i12.RequiredValidator, i12.NgModel, i12.NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassMetadata(PromotionsManagementComponent, [{
    type: Component3,
    args: [{ selector: "app-promotions-management", standalone: true, imports: [CommonModule3, FormsModule3], template: `<div>
  <!-- Header row -->
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:24px;gap:20px;flex-wrap:wrap;">
    <div>
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;">
        Marketing Incentives
      </div>
      <h1 style="font-family:var(--font-display, 'Playfair Display', serif);font-size:26px;font-weight:700;color:#2C2623;margin:0;">
        Promotions & Coupons
      </h1>
      <p style="color:#786E65;font-size:13px;margin:4px 0 0;">
        Manage checkout promo vouchers, percentage discounts, minimum basket thresholds, and campaign limits.
      </p>
    </div>

    <button
      type="button"
      (click)="openAddModal()"
      style="background:#5F0819;color:#FAF7F2;border:none;padding:10px 18px;border-radius:6px;font-size:12px;font-weight:700;display:inline-flex;align-items:center;gap:8px;cursor:pointer;"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      <span>Create Coupon</span>
    </button>
  </div>

  <!-- Coupons Table Card -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,0.04);overflow:hidden;">
    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">
        <thead>
          <tr style="background:#FAF7F2;border-bottom:1px solid #E6E1DA;color:#786E65;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">
            <th style="padding:12px 14px;">Coupon Code</th>
            <th style="padding:12px 14px;">Discount Type</th>
            <th style="padding:12px 14px;">Min Basket Value</th>
            <th style="padding:12px 14px;">Redemption Rate</th>
            <th style="padding:12px 14px;">Expiry Date</th>
            <th style="padding:12px 14px;">Status</th>
            <th style="padding:12px 14px;text-align:right;">Actions</th>
          </tr>
        </thead>
        <tbody>
          @for (p of promotions(); track p.id) {
            <tr style="border-bottom:1px solid #F2EEE9;">
              <td style="padding:12px 14px;">
                <span style="font-family:monospace;font-weight:800;color:#5F0819;font-size:14px;background:#F4ECE7;padding:3px 8px;border-radius:4px;border:1px dashed rgba(95,8,25,0.3);">
                  {{ p.code }}
                </span>
              </td>
              <td style="padding:12px 14px;font-weight:700;color:#2C2623;">
                {{ p.type === 'Percentage' ? p.value + '% Off' : money(p.value) + ' Flat' }}
              </td>
              <td style="padding:12px 14px;color:#786E65;">
                {{ money(p.minSpend) }}
              </td>
              <td style="padding:12px 14px;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span style="font-size:12px;font-weight:700;color:#2C2623;">{{ p.usageCount }} / {{ p.usageLimit }}</span>
                  <div style="width:60px;height:5px;background:#E6E1DA;border-radius:3px;overflow:hidden;">
                    <div [style.width.%]="(p.usageCount / p.usageLimit) * 100" style="height:100%;background:#5F0819;"></div>
                  </div>
                </div>
              </td>
              <td style="padding:12px 14px;font-size:12px;color:#786E65;">
                {{ p.expires }}
              </td>
              <td style="padding:12px 14px;">
                <button
                  type="button"
                  (click)="toggleActive(p)"
                  style="border:none;padding:3px 9px;border-radius:999px;font-size:11px;font-weight:700;cursor:pointer;"
                  [style.background]="p.active ? '#dcfce7' : '#fee2e2'"
                  [style.color]="p.active ? '#15803d' : '#b91c1c'"
                >
                  {{ p.active ? 'Active' : 'Disabled' }}
                </button>
              </td>
              <td style="padding:12px 14px;text-align:right;">
                <button
                  type="button"
                  (click)="deletePromotion(p.id)"
                  style="background:#FAF7F2;border:1px solid #D8D2C9;padding:4px 10px;border-radius:4px;font-size:11px;font-weight:700;color:#786E65;cursor:pointer;"
                >
                  Delete
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>

  <!-- ADD COUPON MODAL -->
  @if (isAddModalOpen()) {
    <div style="position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:999;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="background:#FFFFFF;border-radius:12px;max-width:480px;width:100%;box-shadow:0 20px 40px rgba(0,0,0,0.3);padding:24px;">
        <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #E6E1DA;padding-bottom:12px;margin-bottom:18px;">
          <h3 style="margin:0;font-size:18px;font-weight:800;color:#2C2623;">Create New Promo Coupon</h3>
          <button type="button" (click)="closeModal()" style="background:none;border:none;font-size:22px;color:#786E65;cursor:pointer;">&times;</button>
        </div>

        <form (submit)="savePromotion(); $event.preventDefault();" style="display:flex;flex-direction:column;gap:14px;">
          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Coupon Code (e.g. VIP25) *</label>
            <input type="text" [(ngModel)]="formModel.code" name="code" required style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;text-transform:uppercase;font-family:monospace;" />
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Discount Type</label>
              <select [(ngModel)]="formModel.type" name="type" style="width:100%;height:38px;padding:0 10px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;background:white;">
                <option value="Percentage">Percentage (% Off)</option>
                <option value="Fixed">Fixed Amount (\u20A6 Off)</option>
              </select>
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Value (% or \u20A6) *</label>
              <input type="number" [(ngModel)]="formModel.value" name="value" required style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Minimum Spend (\u20A6)</label>
              <input type="number" [(ngModel)]="formModel.minSpend" name="minSpend" style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
            </div>
            <div>
              <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Usage Limit (Times)</label>
              <input type="number" [(ngModel)]="formModel.usageLimit" name="usageLimit" style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
            </div>
          </div>

          <div>
            <label style="display:block;font-size:12px;font-weight:700;color:#2C2623;margin-bottom:4px;">Expiration Date</label>
            <input type="text" [(ngModel)]="formModel.expires" name="expires" placeholder="31 Dec 2026" style="width:100%;height:38px;padding:0 12px;border:1px solid #D8D2C9;border-radius:6px;font-size:13px;" />
          </div>

          <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;border-top:1px solid #E6E1DA;padding-top:16px;">
            <button type="button" (click)="closeModal()" style="background:#FAF7F2;border:1px solid #D8D2C9;padding:8px 16px;border-radius:6px;font-weight:700;cursor:pointer;">
              Cancel
            </button>
            <button type="submit" style="background:#5F0819;color:#FAF7F2;border:none;padding:8px 20px;border-radius:6px;font-weight:700;cursor:pointer;">
              Create Coupon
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
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(PromotionsManagementComponent, { className: "PromotionsManagementComponent", filePath: "projects/admin-sales/src/app/promotions/promotions.component.ts", lineNumber: 24 });
})();

// projects/admin-sales/src/app/wholesale/wholesale.component.ts
import { Component as Component4, signal as signal5 } from "@angular/core";
import { CommonModule as CommonModule4 } from "@angular/common";
import * as i05 from "@angular/core";
var _forTrack04 = ($index, $item) => $item.name;
var _forTrack12 = ($index, $item) => $item.id;
function WholesaleManagementComponent_For_11_For_10_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275domElementStart(0, "div", 21)(1, "span", 23);
    i05.\u0275\u0275text(2, "\u2713");
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(3, "span");
    i05.\u0275\u0275text(4);
    i05.\u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const perk_r1 = ctx.$implicit;
    i05.\u0275\u0275advance(4);
    i05.\u0275\u0275textInterpolate(perk_r1);
  }
}
function WholesaleManagementComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275domElementStart(0, "div", 5)(1, "div", 16)(2, "h3", 17);
    i05.\u0275\u0275text(3);
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(4, "span", 18);
    i05.\u0275\u0275text(5);
    i05.\u0275\u0275domElementEnd()();
    i05.\u0275\u0275domElementStart(6, "div", 19);
    i05.\u0275\u0275text(7);
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(8, "div", 20);
    i05.\u0275\u0275repeaterCreate(9, WholesaleManagementComponent_For_11_For_10_Template, 5, 1, "div", 21, i05.\u0275\u0275repeaterTrackByIdentity);
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(11, "div", 22);
    i05.\u0275\u0275text(12);
    i05.\u0275\u0275domElementEnd()();
  }
  if (rf & 2) {
    const t_r2 = ctx.$implicit;
    const ctx_r2 = i05.\u0275\u0275nextContext();
    i05.\u0275\u0275advance(3);
    i05.\u0275\u0275textInterpolate1("", t_r2.name, " Tier");
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate1(" ", t_r2.discount, "% Off ");
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate2(" MOQ: ", t_r2.moq, " units \xB7 Min spend: ", ctx_r2.money(t_r2.minSpend), " ");
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275repeater(t_r2.perks);
    i05.\u0275\u0275advance(3);
    i05.\u0275\u0275textInterpolate1(" ", t_r2.partnersCount, " enrolled businesses ");
  }
}
function WholesaleManagementComponent_For_36_Template(rf, ctx) {
  if (rf & 1) {
    i05.\u0275\u0275domElementStart(0, "tr", 15)(1, "td", 13)(2, "div", 24);
    i05.\u0275\u0275text(3);
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(4, "small", 25);
    i05.\u0275\u0275text(5);
    i05.\u0275\u0275domElementEnd()();
    i05.\u0275\u0275domElementStart(6, "td", 26);
    i05.\u0275\u0275text(7);
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(8, "td", 13)(9, "span", 27);
    i05.\u0275\u0275text(10);
    i05.\u0275\u0275domElementEnd()();
    i05.\u0275\u0275domElementStart(11, "td", 13)(12, "strong", 28);
    i05.\u0275\u0275text(13);
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(14, "small", 29);
    i05.\u0275\u0275text(15);
    i05.\u0275\u0275domElementEnd()();
    i05.\u0275\u0275domElementStart(16, "td", 26);
    i05.\u0275\u0275text(17);
    i05.\u0275\u0275domElementEnd();
    i05.\u0275\u0275domElementStart(18, "td", 14)(19, "span", 30);
    i05.\u0275\u0275text(20);
    i05.\u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const acc_r4 = ctx.$implicit;
    const ctx_r2 = i05.\u0275\u0275nextContext();
    i05.\u0275\u0275advance(3);
    i05.\u0275\u0275textInterpolate(acc_r4.company);
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate(acc_r4.contact);
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate1(" ", acc_r4.location, " ");
    i05.\u0275\u0275advance(3);
    i05.\u0275\u0275textInterpolate1(" ", acc_r4.tier, " ");
    i05.\u0275\u0275advance(3);
    i05.\u0275\u0275textInterpolate(ctx_r2.money(acc_r4.totalVolume));
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate1("", acc_r4.ordersCount, " orders");
    i05.\u0275\u0275advance(2);
    i05.\u0275\u0275textInterpolate1(" ", acc_r4.terms, " ");
    i05.\u0275\u0275advance(3);
    i05.\u0275\u0275textInterpolate1(" ", acc_r4.status, " ");
  }
}
var WholesaleManagementComponent = class _WholesaleManagementComponent {
  constructor() {
    this.money = money;
    this.tiers = signal5(
      [
        {
          name: "Bronze",
          discount: 10,
          moq: 25,
          minSpend: 25e4,
          partnersCount: 42,
          perks: ["10% Flat Catalog Discount", "Standard Courier Delivery", "Basic Retail POS Counter Displays"]
        },
        {
          name: "Silver",
          discount: 15,
          moq: 50,
          minSpend: 5e5,
          partnersCount: 28,
          perks: ["15% Catalog Discount", "Priority Dispatch Queue", "Co-branded Merchandising Kits"]
        },
        {
          name: "Gold",
          discount: 20,
          moq: 100,
          minSpend: 12e5,
          partnersCount: 19,
          perks: ["20% Catalog Discount", "Dedicated Key Account Lead", "Temperature-Controlled Logistics Fleet"]
        },
        {
          name: "Platinum",
          discount: 25,
          moq: 250,
          minSpend: 25e5,
          partnersCount: 8,
          perks: ["25% Wholesale Margin", "Net-30 Credit Facility", "Custom Branded Sleeve Overwrap"]
        }
      ],
      ...ngDevMode ? [{ debugName: "tiers" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.accounts = signal5(
      [
        {
          id: "WS-101",
          company: "HealthPlus Pharmacy Chain",
          contact: "Dr. Folake Adebisi",
          location: "Lagos (42 Branches)",
          tier: "Platinum",
          totalVolume: 185e5,
          ordersCount: 8,
          terms: "Net-30 Invoice",
          status: "Active"
        },
        {
          id: "WS-102",
          company: "Alpha Medics & Luxury Spa",
          contact: "Dr. Ibrahim Danjuma",
          location: "Abuja",
          tier: "Gold",
          totalVolume: 92e5,
          ordersCount: 5,
          terms: "Upfront Wire Transfer",
          status: "Active"
        },
        {
          id: "WS-103",
          company: "MedCare Distribution Hub",
          contact: "Tamuno Briggs",
          location: "Port Harcourt",
          tier: "Platinum",
          totalVolume: 24e6,
          ordersCount: 11,
          terms: "Net-15 Invoice",
          status: "Active"
        },
        {
          id: "WS-104",
          company: "CarePoint Retailers Ltd",
          contact: "Mrs. Ngozi Emenalo",
          location: "Ibadan",
          tier: "Silver",
          totalVolume: 75e5,
          ordersCount: 4,
          terms: "Upfront Wire Transfer",
          status: "Active"
        },
        {
          id: "WS-105",
          company: "Skylight Wellness & Hospitality",
          contact: "Damilola Coker",
          location: "Lagos",
          tier: "Bronze",
          totalVolume: 34e5,
          ordersCount: 2,
          terms: "Upfront Wire Transfer",
          status: "Active"
        }
      ],
      ...ngDevMode ? [{ debugName: "accounts" }] : (
        /* istanbul ignore next */
        []
      )
    );
  }
  static {
    this.\u0275fac = function WholesaleManagementComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _WholesaleManagementComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ i05.\u0275\u0275defineComponent({ type: _WholesaleManagementComponent, selectors: [["app-wholesale-management"]], decls: 37, vars: 1, consts: [[2, "display", "flex", "align-items", "flex-end", "justify-content", "space-between", "margin-bottom", "24px", "gap", "20px", "flex-wrap", "wrap"], [2, "font-size", "11px", "font-weight", "800", "text-transform", "uppercase", "letter-spacing", "0.14em", "color", "#5F0819", "margin-bottom", "4px"], [2, "font-family", "var(--font-display, 'Playfair Display', serif)", "font-size", "26px", "font-weight", "700", "color", "#2C2623", "margin", "0"], [2, "color", "#786E65", "font-size", "13px", "margin", "4px 0 0"], [2, "display", "grid", "grid-template-columns", "repeat(auto-fit, minmax(240px, 1fr))", "gap", "16px", "margin-bottom", "28px"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "10px", "padding", "20px", "box-shadow", "0 1px 3px rgba(0,0,0,0.04)", "border-top", "4px solid #5F0819"], [2, "background", "#FFFFFF", "border", "1px solid #E6E1DA", "border-radius", "10px", "box-shadow", "0 1px 3px rgba(0,0,0,0.04)", "overflow", "hidden"], [2, "padding", "16px 20px", "border-bottom", "1px solid #E6E1DA", "background", "#FAF7F2", "display", "flex", "align-items", "center", "justify-content", "space-between"], [2, "font-size", "15px", "font-weight", "800", "color", "#2C2623", "margin", "0"], [2, "font-size", "12px", "color", "#786E65", "font-weight", "600"], [2, "overflow-x", "auto"], [2, "width", "100%", "border-collapse", "collapse", "font-size", "13px", "text-align", "left"], [2, "border-bottom", "1px solid #E6E1DA", "color", "#786E65", "font-size", "11px", "text-transform", "uppercase", "letter-spacing", "0.06em"], [2, "padding", "12px 14px"], [2, "padding", "12px 14px", "text-align", "right"], [2, "border-bottom", "1px solid #F2EEE9"], [2, "display", "flex", "align-items", "center", "justify-content", "space-between", "margin-bottom", "8px"], [2, "margin", "0", "font-size", "16px", "font-weight", "800", "color", "#2C2623"], [2, "font-size", "11px", "font-weight", "800", "color", "#5F0819", "background", "#F4ECE7", "padding", "2px 8px", "border-radius", "4px"], [2, "font-size", "12px", "color", "#786E65", "margin-bottom", "14px"], [2, "border-top", "1px solid #F2EEE9", "padding-top", "12px", "display", "flex", "flex-direction", "column", "gap", "6px", "font-size", "12px", "color", "#2C2623"], [2, "display", "flex", "align-items", "center", "gap", "6px"], [2, "margin-top", "14px", "padding-top", "10px", "border-top", "1px solid #F2EEE9", "font-size", "11px", "color", "#786E65", "font-weight", "700"], [2, "color", "#15803d", "font-weight", "800"], [2, "font-weight", "700", "color", "#2C2623"], [2, "font-size", "11px", "color", "#786E65"], [2, "padding", "12px 14px", "color", "#786E65", "font-size", "12px"], [2, "font-weight", "800", "font-size", "11px", "padding", "3px 8px", "border-radius", "4px", "background", "#F4ECE7", "color", "#5F0819", "border", "1px solid rgba(95,8,25,0.2)"], [2, "color", "#2C2623", "font-size", "13px"], [2, "display", "block", "font-size", "11px", "color", "#786E65"], [2, "font-size", "11px", "font-weight", "700", "padding", "2px 8px", "border-radius", "999px", "background", "#dcfce7", "color", "#15803d"]], template: function WholesaleManagementComponent_Template(rf, ctx) {
      if (rf & 1) {
        i05.\u0275\u0275domElementStart(0, "div")(1, "div", 0)(2, "div")(3, "div", 1);
        i05.\u0275\u0275text(4, " Commercial Partnerships ");
        i05.\u0275\u0275domElementEnd();
        i05.\u0275\u0275domElementStart(5, "h1", 2);
        i05.\u0275\u0275text(6, " Wholesale & Volume Tiers ");
        i05.\u0275\u0275domElementEnd();
        i05.\u0275\u0275domElementStart(7, "p", 3);
        i05.\u0275\u0275text(8, " Tiered corporate brackets, minimum order quantity (MOQ) thresholds, and distributor accounts. ");
        i05.\u0275\u0275domElementEnd()()();
        i05.\u0275\u0275domElementStart(9, "div", 4);
        i05.\u0275\u0275repeaterCreate(10, WholesaleManagementComponent_For_11_Template, 13, 5, "div", 5, _forTrack04);
        i05.\u0275\u0275domElementEnd();
        i05.\u0275\u0275domElementStart(12, "div", 6)(13, "div", 7)(14, "h2", 8);
        i05.\u0275\u0275text(15, "Active Wholesale Client Accounts");
        i05.\u0275\u0275domElementEnd();
        i05.\u0275\u0275domElementStart(16, "span", 9);
        i05.\u0275\u0275text(17);
        i05.\u0275\u0275domElementEnd()();
        i05.\u0275\u0275domElementStart(18, "div", 10)(19, "table", 11)(20, "thead")(21, "tr", 12)(22, "th", 13);
        i05.\u0275\u0275text(23, "Company & Contact");
        i05.\u0275\u0275domElementEnd();
        i05.\u0275\u0275domElementStart(24, "th", 13);
        i05.\u0275\u0275text(25, "Territory");
        i05.\u0275\u0275domElementEnd();
        i05.\u0275\u0275domElementStart(26, "th", 13);
        i05.\u0275\u0275text(27, "Wholesale Tier");
        i05.\u0275\u0275domElementEnd();
        i05.\u0275\u0275domElementStart(28, "th", 13);
        i05.\u0275\u0275text(29, "Lifetime Volume");
        i05.\u0275\u0275domElementEnd();
        i05.\u0275\u0275domElementStart(30, "th", 13);
        i05.\u0275\u0275text(31, "Invoicing Terms");
        i05.\u0275\u0275domElementEnd();
        i05.\u0275\u0275domElementStart(32, "th", 14);
        i05.\u0275\u0275text(33, "Status");
        i05.\u0275\u0275domElementEnd()()();
        i05.\u0275\u0275domElementStart(34, "tbody");
        i05.\u0275\u0275repeaterCreate(35, WholesaleManagementComponent_For_36_Template, 21, 8, "tr", 15, _forTrack12);
        i05.\u0275\u0275domElementEnd()()()()();
      }
      if (rf & 2) {
        i05.\u0275\u0275advance(10);
        i05.\u0275\u0275repeater(ctx.tiers());
        i05.\u0275\u0275advance(7);
        i05.\u0275\u0275textInterpolate1("", ctx.accounts().length, " accounts");
        i05.\u0275\u0275advance(18);
        i05.\u0275\u0275repeater(ctx.accounts());
      }
    }, dependencies: [CommonModule4], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassMetadata(WholesaleManagementComponent, [{
    type: Component4,
    args: [{ selector: "app-wholesale-management", standalone: true, imports: [CommonModule4], template: `<div>
  <!-- Header row -->
  <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:24px;gap:20px;flex-wrap:wrap;">
    <div>
      <div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;color:#5F0819;margin-bottom:4px;">
        Commercial Partnerships
      </div>
      <h1 style="font-family:var(--font-display, 'Playfair Display', serif);font-size:26px;font-weight:700;color:#2C2623;margin:0;">
        Wholesale & Volume Tiers
      </h1>
      <p style="color:#786E65;font-size:13px;margin:4px 0 0;">
        Tiered corporate brackets, minimum order quantity (MOQ) thresholds, and distributor accounts.
      </p>
    </div>
  </div>

  <!-- Tiers Grid -->
  <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:16px;margin-bottom:28px;">
    @for (t of tiers(); track t.name) {
      <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:10px;padding:20px;box-shadow:0 1px 3px rgba(0,0,0,0.04);border-top:4px solid #5F0819;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <h3 style="margin:0;font-size:16px;font-weight:800;color:#2C2623;">{{ t.name }} Tier</h3>
          <span style="font-size:11px;font-weight:800;color:#5F0819;background:#F4ECE7;padding:2px 8px;border-radius:4px;">
            {{ t.discount }}% Off
          </span>
        </div>
        <div style="font-size:12px;color:#786E65;margin-bottom:14px;">
          MOQ: {{ t.moq }} units \xB7 Min spend: {{ money(t.minSpend) }}
        </div>
        <div style="border-top:1px solid #F2EEE9;padding-top:12px;display:flex;flex-direction:column;gap:6px;font-size:12px;color:#2C2623;">
          @for (perk of t.perks; track perk) {
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="color:#15803d;font-weight:800;">\u2713</span>
              <span>{{ perk }}</span>
            </div>
          }
        </div>
        <div style="margin-top:14px;padding-top:10px;border-top:1px solid #F2EEE9;font-size:11px;color:#786E65;font-weight:700;">
          {{ t.partnersCount }} enrolled businesses
        </div>
      </div>
    }
  </div>

  <!-- Accounts Table Card -->
  <div style="background:#FFFFFF;border:1px solid #E6E1DA;border-radius:10px;box-shadow:0 1px 3px rgba(0,0,0,0.04);overflow:hidden;">
    <div style="padding:16px 20px;border-bottom:1px solid #E6E1DA;background:#FAF7F2;display:flex;align-items:center;justify-content:space-between;">
      <h2 style="font-size:15px;font-weight:800;color:#2C2623;margin:0;">Active Wholesale Client Accounts</h2>
      <span style="font-size:12px;color:#786E65;font-weight:600;">{{ accounts().length }} accounts</span>
    </div>

    <div style="overflow-x:auto;">
      <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">
        <thead>
          <tr style="border-bottom:1px solid #E6E1DA;color:#786E65;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;">
            <th style="padding:12px 14px;">Company & Contact</th>
            <th style="padding:12px 14px;">Territory</th>
            <th style="padding:12px 14px;">Wholesale Tier</th>
            <th style="padding:12px 14px;">Lifetime Volume</th>
            <th style="padding:12px 14px;">Invoicing Terms</th>
            <th style="padding:12px 14px;text-align:right;">Status</th>
          </tr>
        </thead>
        <tbody>
          @for (acc of accounts(); track acc.id) {
            <tr style="border-bottom:1px solid #F2EEE9;">
              <td style="padding:12px 14px;">
                <div style="font-weight:700;color:#2C2623;">{{ acc.company }}</div>
                <small style="font-size:11px;color:#786E65;">{{ acc.contact }}</small>
              </td>
              <td style="padding:12px 14px;color:#786E65;font-size:12px;">
                {{ acc.location }}
              </td>
              <td style="padding:12px 14px;">
                <span style="font-weight:800;font-size:11px;padding:3px 8px;border-radius:4px;background:#F4ECE7;color:#5F0819;border:1px solid rgba(95,8,25,0.2);">
                  {{ acc.tier }}
                </span>
              </td>
              <td style="padding:12px 14px;">
                <strong style="color:#2C2623;font-size:13px;">{{ money(acc.totalVolume) }}</strong>
                <small style="display:block;font-size:11px;color:#786E65;">{{ acc.ordersCount }} orders</small>
              </td>
              <td style="padding:12px 14px;color:#786E65;font-size:12px;">
                {{ acc.terms }}
              </td>
              <td style="padding:12px 14px;text-align:right;">
                <span style="font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:#dcfce7;color:#15803d;">
                  {{ acc.status }}
                </span>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassDebugInfo(WholesaleManagementComponent, { className: "WholesaleManagementComponent", filePath: "projects/admin-sales/src/app/wholesale/wholesale.component.ts", lineNumber: 32 });
})();

// projects/admin-sales/src/app/app.routes.ts
var ADMIN_SALES_ROUTES = [
  { path: "", component: OrdersManagementComponent },
  { path: "orders", component: OrdersManagementComponent },
  { path: "payments", component: PaymentsManagementComponent },
  { path: "promotions", component: PromotionsManagementComponent },
  { path: "wholesale", component: WholesaleManagementComponent }
];
export {
  ADMIN_SALES_ROUTES
};
//# sourceMappingURL=Module.js.map
