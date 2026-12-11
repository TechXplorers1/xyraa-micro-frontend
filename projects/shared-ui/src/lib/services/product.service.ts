import { Injectable, signal } from '@angular/core';

export interface Product {
  slug: string;
  name: string;
  descriptor: string;
  category: string;
  price: number;
  original: number;
  badge?: string;
  position?: string;
  inStock: boolean;
  rating: number;
  reviews: number;
  description?: string;
}

export const PRODUCTS: Product[] = [
  { slug:'longfire-latex-condoms', name:'LongFire Latex Condoms', descriptor:'Extended pleasure, ultra-thin latex', category:'protection', price:3500, original:4500, badge:'Best Seller', inStock:true, rating:4.9, reviews:218 },
  { slug:'xyraa-gentle-balancing-feminine-wash', name:'Gentle Balancing Feminine Wash', descriptor:'pH-balanced botanical formula', category:'women', price:4200, original:5000, badge:'Popular', inStock:true, rating:4.8, reviews:156 },
  { slug:'sweet-play-latex-condoms', name:'Sweet Play Latex Condoms', descriptor:'Flavoured ultra-thin latex condoms', category:'protection', price:3200, original:4000, inStock:true, rating:4.7, reviews:94 },
  { slug:'xyraa-sensual-massage-body-oil', name:'Sensual Massage Body Oil', descriptor:'Warm coconut & ylang-ylang blend', category:'desire', price:6500, original:8000, badge:'New', inStock:true, rating:4.9, reviews:73 },
  { slug:'pure-touch-polyurethane-condoms', name:'Pure Touch Polyurethane Condoms', descriptor:'Latex-free, ultra-sensitive protection', category:'protection', price:4500, original:5500, inStock:true, rating:4.8, reviews:62 },
  { slug:'xyraa-personal-lubricant-water-based', name:'Personal Lubricant — Original', descriptor:'Water-based, long-lasting comfort', category:'lubricant', price:3800, original:4800, badge:'Best Seller', inStock:true, rating:4.9, reviews:305 },
  { slug:'xyraa-active-cleansing-wash-men', name:'Active Cleansing Wash for Men', descriptor:'Refreshing botanical intimate care', category:'men', price:3500, original:4200, inStock:true, rating:4.6, reviews:88 },
  { slug:'xyraa-personal-lubricant-mojito', name:'Personal Lubricant — Mojito', descriptor:'Mint & lime flavoured, water-based', category:'lubricant', price:4000, original:5000, badge:'Fan Favourite', inStock:true, rating:4.8, reviews:142 },
  { slug:'xyraa-botanical-mouthwash', name:'Botanical Mouthwash', descriptor:'Fresh breath, herbal infusion', category:'mouthwash', price:2800, original:3500, inStock:true, rating:4.7, reviews:67 },
  { slug:'xyraa-desire-oil', name:'Desire Warming Oil', descriptor:'Intimate warming sensation blend', category:'desire', price:5500, original:7000, badge:'Premium', inStock:true, rating:4.9, reviews:51 },
  { slug:'xyraa-feminine-probiotic-wash', name:'Probiotic Feminine Wash', descriptor:'Microbiome-friendly daily care', category:'women', price:4800, original:6000, inStock:true, rating:4.8, reviews:39 },
  { slug:'xyraa-men-performance-wash', name:'Men\'s Performance Wash', descriptor:'Energising cleanse for active men', category:'men', price:3800, original:4500, inStock:true, rating:4.5, reviews:44 },
  { slug:'xyraa-lubricant-strawberry', name:'Personal Lubricant — Strawberry', descriptor:'Sweet strawberry flavour, water-based', category:'lubricant', price:4000, original:5000, inStock:true, rating:4.7, reviews:98 },
  { slug:'xyraa-intimate-wipes', name:'Intimate Cleansing Wipes', descriptor:'pH-neutral on-the-go freshness', category:'women', price:1800, original:2500, inStock:true, rating:4.6, reviews:112 },
  { slug:'xyraa-slim-fit-condoms', name:'Slim Fit Condoms', descriptor:'Precision-fit ultra-sensitive latex', category:'protection', price:3500, original:4500, inStock:true, rating:4.7, reviews:76 },
  { slug:'xyraa-peppermint-mouthwash', name:'Peppermint Mouthwash', descriptor:'Cooling peppermint fresh breath formula', category:'mouthwash', price:2800, original:3500, inStock:true, rating:4.6, reviews:58 },
];

export const CATEGORIES = [
  { id:'all', label:'All Products' },
  { id:'lubricant', label:'Personal Lubricants' },
  { id:'protection', label:'Condoms & Protection' },
  { id:'women', label:"Women's Intimate Care" },
  { id:'men', label:"Men's Intimate Care" },
  { id:'desire', label:'Desire Collection' },
  { id:'mouthwash', label:'Mouthwash' },
];

export function money(v: number) {
  return '₦' + v.toLocaleString('en-NG');
}

export function categoryLabel(cat: string): string {
  switch (cat) {
    case 'lubricant': return 'Personal Lubricants';
    case 'protection': return 'Condoms & Protection';
    case 'women': return "Women's Intimate Care";
    case 'men': return "Men's Intimate Care";
    case 'desire': return 'Desire Collection';
    case 'mouthwash': return 'Botanical Mouthwash';
    default: return 'Intimate Wellness';
  }
}

export function productImage(product: { category?: string; image?: string; slug?: string } | null | undefined): string {
  if (!product) return 'assets/xyraa-hero.jpg';
  if (product.image) return product.image;
  const cat = product.category || '';
  const slug = product.slug || '';
  if (cat === 'lubricant' || slug.includes('lubricant') || slug.includes('glide')) {
    return 'assets/xyraa-lubricants.jpg';
  }
  if (cat === 'protection' || slug.includes('condom')) {
    return 'assets/xyraa-protection.jpg';
  }
  if (cat === 'mouthwash' || slug.includes('mouthwash')) {
    return 'assets/xyraa-wellness.jpg';
  }
  if (cat === 'women' || slug.includes('wash') || slug.includes('wipe')) {
    return 'assets/xyraa-wellness.jpg';
  }
  if (cat === 'men') {
    return 'assets/xyraa-protection.jpg';
  }
  if (cat === 'desire' || slug.includes('oil')) {
    return 'assets/xyraa-hero.jpg';
  }
  return 'assets/xyraa-hero.jpg';
}

export function galleryImages(product: { category?: string; image?: string; slug?: string } | null | undefined): string[] {
  const primary = productImage(product);
  return [
    primary,
    'assets/xyraa-hero.jpg',
    'assets/xyraa-wellness.jpg',
    'assets/xyraa-protection.jpg',
  ];
}


@Injectable({ providedIn: 'root' })
export class ProductService {
  getAll() { return PRODUCTS; }
  getByCategory(cat: string) {
    return cat === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat);
  }
  getBySlug(slug: string) { return PRODUCTS.find((p) => p.slug === slug); }
  search(q: string) {
    const lower = q.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.descriptor.toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower)
    );
  }
  getBestSellers() {
    const slugs = [
      'longfire-latex-condoms','xyraa-gentle-balancing-feminine-wash','sweet-play-latex-condoms',
      'xyraa-sensual-massage-body-oil','pure-touch-polyurethane-condoms','xyraa-personal-lubricant-water-based',
      'xyraa-active-cleansing-wash-men','xyraa-personal-lubricant-mojito',
    ];
    return slugs.map((s) => PRODUCTS.find((p) => p.slug === s)).filter(Boolean) as Product[];
  }
}
