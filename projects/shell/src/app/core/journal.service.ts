import { Injectable, signal } from '@angular/core';

export interface JournalArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: number;
  featured?: boolean;
  image?: string;
  content?: string;
}

export const ARTICLES: JournalArticle[] = [
  {
    slug: 'understanding-intimate-wellness',
    title: 'Understanding Intimate Wellness: A Holistic Guide',
    excerpt: 'Intimate wellness is more than just physical health — it encompasses confidence, comfort and connection.',
    category: 'Wellness',
    author: 'Dr. Amaka Obi',
    date: '2026-09-15',
    readTime: 6,
    featured: true,
  },
  {
    slug: 'choosing-the-right-lubricant',
    title: 'How to Choose the Right Personal Lubricant',
    excerpt: 'From water-based to silicone, understanding lubricant types helps you make the best choice for your needs.',
    category: 'Education',
    author: 'Chioma Adeyemi',
    date: '2026-09-08',
    readTime: 5,
  },
  {
    slug: 'discreet-delivery-explained',
    title: 'How Our Discreet Delivery Works',
    excerpt: 'Your privacy matters. Here\'s exactly how we package and ship your XYRAA orders across Nigeria.',
    category: 'Shipping',
    author: 'XYRAA Team',
    date: '2026-08-22',
    readTime: 3,
  },
  {
    slug: 'nafdac-conscious-formulas',
    title: 'NAFDAC-Conscious Formulas: What It Means for You',
    excerpt: 'All XYRAA products are developed with NAFDAC guidelines in mind — here\'s why that matters.',
    category: 'Safety',
    author: 'Dr. Emeka Nwosu',
    date: '2026-08-10',
    readTime: 4,
  },
  {
    slug: 'intimate-care-for-men',
    title: "Men's Intimate Care: Breaking the Silence",
    excerpt: 'Intimate health for men is just as important as it is for women. Here\'s how to get started.',
    category: 'Men\'s Health',
    author: 'Tobenna Eze',
    date: '2026-07-28',
    readTime: 5,
  },
  {
    slug: 'ph-balance-and-feminine-care',
    title: 'pH Balance and Feminine Care: Everything You Need to Know',
    excerpt: 'Maintaining your natural pH balance is essential for intimate wellness. Learn how XYRAA helps.',
    category: "Women's Health",
    author: 'Dr. Fatima Bello',
    date: '2026-07-15',
    readTime: 7,
  },
];

@Injectable({ providedIn: 'root' })
export class JournalService {
  getAll() { return ARTICLES; }
  getBySlug(slug: string) { return ARTICLES.find((a) => a.slug === slug); }
  getFeatured() { return ARTICLES.find((a) => a.featured) || ARTICLES[0]; }
  getPublished() { return ARTICLES; }
  getByCategory(cat: string) {
    return cat === 'all' ? ARTICLES : ARTICLES.filter((a) => a.category === cat);
  }
}
