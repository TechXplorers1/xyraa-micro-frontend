import * as i0 from "@angular/core";
import { Injectable, signal } from "@angular/core";
import { BehaviorSubject } from "rxjs";
const STORAGE_KEY = "xyraa_cart";
var CartService = class CartService {
	constructor() {
		this.items = signal(this.loadCart(), ...ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []);
		this.count$ = new BehaviorSubject(this.computeCount());
	}
	loadCart() {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			return raw ? JSON.parse(raw) : [];
		} catch {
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
		if (idx > -1) updated = current.map((i, j) => j === idx ? {
			...i,
			qty: i.qty + 1
		} : i);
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
		const updated = this.items().map((i) => i.slug === slug ? {
			...i,
			qty
		} : i);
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
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: CartService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: CartService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.2",
	ngImport: i0,
	type: CartService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
const DEMO_CUSTOMER = {
	id: "cust-001",
	email: "customer@xyraa.ng",
	name: "Amara O.",
	role: "customer"
};
const DEMO_ADMIN = {
	id: "admin-001",
	email: "admin@xyraa.ng",
	name: "Admin User",
	role: "admin"
};
var AuthService = class AuthService {
	constructor() {
		this.user = signal(this.loadUser(), ...ngDevMode ? [{ debugName: "user" }] : /* istanbul ignore next */ []);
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
		} catch {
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
		} catch {}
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
		} catch {}
		return true;
	}
	logout() {
		this.user.set(null);
		try {
			localStorage.removeItem("xyraa_user");
			localStorage.removeItem("xyraa_authenticated_user");
			sessionStorage.removeItem("xyraa_authenticated_user");
			if (typeof window !== "undefined") window.dispatchEvent(new Event("xyraa-auth-updated"));
		} catch {}
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: AuthService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: AuthService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.2",
	ngImport: i0,
	type: AuthService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
const PRODUCTS = [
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
		name: "Personal Lubricant — Original",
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
		name: "Personal Lubricant — Mojito",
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
		name: "Personal Lubricant — Strawberry",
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
const CATEGORIES = [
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
	return "₦" + v.toLocaleString("en-NG");
}
function categoryLabel(cat) {
	switch (cat) {
		case "lubricant": return "Personal Lubricants";
		case "protection": return "Condoms & Protection";
		case "women": return "Women's Intimate Care";
		case "men": return "Men's Intimate Care";
		case "desire": return "Desire Collection";
		case "mouthwash": return "Botanical Mouthwash";
		default: return "Intimate Wellness";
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
var ProductService = class ProductService {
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
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: ProductService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: ProductService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.2",
	ngImport: i0,
	type: ProductService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
var WishlistService = class WishlistService {
	constructor() {
		this.items = signal(this.load(), ...ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []);
	}
	load() {
		try {
			return JSON.parse(localStorage.getItem("xyraa_wishlist") || "[]");
		} catch {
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
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: WishlistService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: WishlistService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.2",
	ngImport: i0,
	type: WishlistService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
const ARTICLES = [
	{
		slug: "understanding-intimate-wellness",
		title: "Understanding Intimate Wellness: A Holistic Guide",
		excerpt: "Intimate wellness is more than just physical health — it encompasses confidence, comfort and connection.",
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
		excerpt: "All XYRAA products are developed with NAFDAC guidelines in mind — here's why that matters.",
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
var JournalService = class JournalService {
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
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: JournalService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: JournalService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.2",
	ngImport: i0,
	type: JournalService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
const STORAGE_KEY_QUOTES = "xyraa_quote_requests";
const DEFAULT_QUOTE_REQUESTS = [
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
		estimatedValue: "₦2,500,000",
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
		estimatedValue: "₦3,800,000",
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
		estimatedValue: "₦5,250,000",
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
		estimatedValue: "₦1,800,000",
		notes: "Fulfilled and signed off by procurement director.",
		client: "Fatima Bello",
		contactPerson: "Fatima Bello",
		products: "XYRAA Natural Intimate Foam Cleanser (XY-CL-150)",
		quantity: "200 units",
		discreetReq: "Direct delivery to Abuja logistics hub.",
		createdAt: Date.now() - 11232e5
	}
];
var QuoteService = class QuoteService {
	constructor() {
		this.quotes = signal(this.loadQuotes(), ...ngDevMode ? [{ debugName: "quotes" }] : /* istanbul ignore next */ []);
	}
	loadQuotes() {
		try {
			const raw = localStorage.getItem(STORAGE_KEY_QUOTES);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed) && parsed.length > 0) return parsed;
			}
		} catch {}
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
		} catch {}
		return newQuote;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: QuoteService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: QuoteService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.2",
	ngImport: i0,
	type: QuoteService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
const STORAGE_KEY_ORDERS = "xyraa_customer_orders_v1";
const INITIAL_ORDERS = [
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
		product: "2x Personal Lubricant — Original (100ml)",
		items: [{
			slug: "xyraa-personal-lubricant-water-based",
			name: "Personal Lubricant — Original",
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
		product: "1x Personal Lubricant — Mojito (100ml)",
		items: [{
			slug: "xyraa-personal-lubricant-mojito",
			name: "Personal Lubricant — Mojito",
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
var OrdersService = class OrdersService {
	constructor() {
		this.orders = signal(this.loadOrders(), ...ngDevMode ? [{ debugName: "orders" }] : /* istanbul ignore next */ []);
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
		} catch {}
		return INITIAL_ORDERS;
	}
	save(list) {
		this.orders.set(list);
		if (typeof window !== "undefined") try {
			localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(list));
		} catch {}
	}
	getAll() {
		return this.orders();
	}
	getById(id) {
		return this.orders().find((o) => o.id === id);
	}
	updateStatus(id, status) {
		const updated = this.orders().map((o) => o.id === id ? {
			...o,
			status
		} : o);
		this.save(updated);
	}
	updateTracking(id, trackingNumber) {
		const updated = this.orders().map((o) => o.id === id ? {
			...o,
			trackingNumber
		} : o);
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
		const newOrder = {
			...input,
			id,
			date: dateFormatted,
			createdAt: now.toISOString()
		};
		this.save([newOrder, ...this.orders()]);
		return newOrder;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: OrdersService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.2",
			ngImport: i0,
			type: OrdersService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.2",
	ngImport: i0,
	type: OrdersService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
export { ARTICLES, AuthService, CATEGORIES, CartService, DEFAULT_QUOTE_REQUESTS, INITIAL_ORDERS, JournalService, OrdersService, PRODUCTS, ProductService, QuoteService, STORAGE_KEY_QUOTES, WishlistService, categoryLabel, galleryImages, money, productImage };

//# sourceMappingURL=shared-ui.mjs.map