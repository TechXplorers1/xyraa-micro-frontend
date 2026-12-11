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
	addItem(slug, name, price, image) {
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
			image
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
	}
	loadUser() {
		try {
			const raw = localStorage.getItem("xyraa_user");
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
		if (email === DEMO_ADMIN.email) u = DEMO_ADMIN;
		else if (email === DEMO_CUSTOMER.email) u = DEMO_CUSTOMER;
		else u = {
			...DEMO_CUSTOMER,
			email,
			name: email.split("@")[0]
		};
		this.user.set(u);
		localStorage.setItem("xyraa_user", JSON.stringify(u));
		return true;
	}
	register(email, name, _password) {
		const u = {
			id: `u-${Date.now()}`,
			email,
			name,
			role: "customer"
		};
		this.user.set(u);
		localStorage.setItem("xyraa_user", JSON.stringify(u));
		return true;
	}
	logout() {
		this.user.set(null);
		localStorage.removeItem("xyraa_user");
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
	}]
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
		excerpt: "All XYRAA products are developed with NAFDAC guidelines in mind — here's why that matters.",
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
export { ARTICLES, AuthService, CATEGORIES, CartService, JournalService, PRODUCTS, ProductService, WishlistService, money };

//# sourceMappingURL=shared-ui.mjs.map