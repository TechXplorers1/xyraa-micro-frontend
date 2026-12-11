import { Injectable, signal } from '@angular/core';

export interface QuoteRequest {
  id: string;
  customer: string;
  email: string;
  phone: string;
  company?: string;
  product: string;
  sku: string;
  qty: number | string;
  date: string;
  status: 'Pending' | 'Under Review' | 'Quoted' | 'Closed';
  estimatedValue?: string;
  notes?: string;
  client?: string;
  contactPerson?: string;
  products?: string;
  quantity?: string;
  discreetReq?: string;
  productSlug?: string;
  productImage?: string;
  createdAt: number;
}

export const STORAGE_KEY_QUOTES = 'xyraa_quote_requests';

export const DEFAULT_QUOTE_REQUESTS: QuoteRequest[] = [
  {
    id: 'QT-2026-2000',
    customer: 'David Okonkwo',
    company: 'Apex Retailers Ltd',
    email: 'david.okonkwo@mail.com',
    phone: '+234 809 123 4567',
    product: 'XYRAA Ultra Thin Latex Condoms',
    sku: 'XY-UT-12',
    qty: 50,
    date: '29 Sept 2026',
    status: 'Pending',
    estimatedValue: '₦2,500,000',
    notes: 'Commercial wholesale request for multi-outlet retail pharmacy chain.',
    client: 'David Okonkwo',
    contactPerson: 'David Okonkwo',
    products: 'XYRAA Ultra Thin Latex Condoms (XY-UT-12)',
    quantity: '50 packs',
    discreetReq: 'Standard protective retail cartons required.',
    createdAt: Date.now() - 4 * 86400000,
  },
  {
    id: 'QT-2026-2001',
    customer: 'Sarah Adeyemi',
    company: 'Wellness Oasis Spa & Lounge',
    email: 'sarah.adeyemi@mail.com',
    phone: '+234 803 890 1234',
    product: 'XYRAA Silk Touch Water-Based Lubricant',
    sku: 'XY-LB-100',
    qty: 100,
    date: '26 Sept 2026',
    status: 'Under Review',
    estimatedValue: '₦3,800,000',
    notes: 'Hospitality amenity & boutique spa gift bundle inquiry.',
    client: 'Sarah Adeyemi',
    contactPerson: 'Sarah Adeyemi',
    products: 'XYRAA Silk Touch Water-Based Lubricant (XY-LB-100)',
    quantity: '100 bottles',
    discreetReq: 'Individually wrapped units with brand-embossed gift sleeve.',
    createdAt: Date.now() - 7 * 86400000,
  },
  {
    id: 'QT-2026-2002',
    customer: 'Emeka Nwosu',
    company: 'Capital Care Pharmacies',
    email: 'emeka.nwosu@mail.com',
    phone: '+234 701 456 7890',
    product: 'XYRAA Ribbed & Dotted Stimulating Condoms',
    sku: 'XY-RD-12',
    qty: 150,
    date: '23 Sept 2026',
    status: 'Quoted',
    estimatedValue: '₦5,250,000',
    notes: 'Distributor order for airport luxury gadget & wellness stores in Lagos & Abuja.',
    client: 'Emeka Nwosu',
    contactPerson: 'Emeka Nwosu',
    products: 'XYRAA Ribbed & Dotted Stimulating Condoms (XY-RD-12)',
    quantity: '150 units',
    discreetReq: 'High-security tamper-evident master cartons.',
    createdAt: Date.now() - 10 * 86400000,
  },
  {
    id: 'QT-2026-2003',
    customer: 'Fatima Bello',
    company: 'Northern Health Logistics',
    email: 'fatima.bello@mail.com',
    phone: '+234 802 123 9988',
    product: 'XYRAA Natural Intimate Foam Cleanser',
    sku: 'XY-CL-150',
    qty: 200,
    date: '20 Sept 2026',
    status: 'Closed',
    estimatedValue: '₦1,800,000',
    notes: 'Fulfilled and signed off by procurement director.',
    client: 'Fatima Bello',
    contactPerson: 'Fatima Bello',
    products: 'XYRAA Natural Intimate Foam Cleanser (XY-CL-150)',
    quantity: '200 units',
    discreetReq: 'Direct delivery to Abuja logistics hub.',
    createdAt: Date.now() - 13 * 86400000,
  },
];

@Injectable({ providedIn: 'root' })
export class QuoteService {
  private quotes = signal<QuoteRequest[]>(this.loadQuotes());

  private loadQuotes(): QuoteRequest[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_QUOTES);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return DEFAULT_QUOTE_REQUESTS;
  }

  getQuotes(): QuoteRequest[] {
    return this.quotes();
  }

  saveQuote(data: {
    customer: string;
    company?: string;
    phone: string;
    email: string;
    product: string;
    sku?: string;
    qty: string | number;
    notes?: string;
    productSlug?: string;
    productImage?: string;
  }): QuoteRequest {
    const list = this.quotes();
    const nextNumber = 2000 + list.length + 1;
    const id = `QT-2026-${nextNumber}`;
    const now = new Date();
    const dateFormatted = new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(now);

    const newQuote: QuoteRequest = {
      id,
      customer: data.customer,
      company: data.company || '',
      email: data.email,
      phone: data.phone,
      product: data.product,
      sku: data.sku || 'XY-GEN',
      qty: data.qty,
      date: dateFormatted,
      status: 'Pending',
      notes: data.notes || (data.company ? `Company: ${data.company}` : 'Standard quote request'),
      client: data.company || data.customer,
      contactPerson: data.customer,
      products: `${data.product}${data.sku ? ` (${data.sku})` : ''}`,
      quantity: typeof data.qty === 'number' ? `${data.qty} units` : String(data.qty),
      discreetReq: 'Wholesale inquiry submitted via online portal.',
      productSlug: data.productSlug,
      productImage: data.productImage,
      createdAt: Date.now(),
    };

    const updated = [newQuote, ...list];
    this.quotes.set(updated);
    try {
      localStorage.setItem(STORAGE_KEY_QUOTES, JSON.stringify(updated));
    } catch {}
    return newQuote;
  }
}
