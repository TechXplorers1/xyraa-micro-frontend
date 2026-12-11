import { Injectable, signal } from '@angular/core';

export interface OrderItem {
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  createdAt: string;
  customer: string;
  customerEmail: string;
  customerPhone: string;
  location: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
  };
  product: string;
  items: OrderItem[];
  total: number;
  status: 'Confirmed' | 'Processing' | 'Packed' | 'Shipped' | 'In Transit' | 'Delivered' | 'Cancelled';
  discreet: string;
  payment: string;
  trackingNumber?: string;
  notes?: string;
}

const STORAGE_KEY_ORDERS = 'xyraa_customer_orders_v1';

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: 'XY-2026-100001',
    date: '01 Oct 2026',
    createdAt: '2026-10-01T10:14:00Z',
    customer: 'Jane Doe',
    customerEmail: 'customer@xyraa.com',
    customerPhone: '+234 801 234 5678',
    location: 'Lekki Phase 1, Lagos',
    shippingAddress: {
      street: '14 Admiralty Way, Lekki Phase 1',
      city: 'Lagos',
      state: 'Lagos State',
      country: 'Nigeria',
      postalCode: '101233',
    },
    product: '2x Personal Lubricant — Original (100ml)',
    items: [
      {
        slug: 'xyraa-personal-lubricant-water-based',
        name: 'Personal Lubricant — Original',
        image: 'assets/xyraa-lubricants.jpg',
        price: 3800,
        quantity: 2,
      },
    ],
    total: 7600,
    status: 'Shipped',
    discreet: '100% Plain Cardboard',
    payment: 'Paid (Card)',
    trackingNumber: 'XY-EXP-88912-NG',
  },
  {
    id: 'XY-2026-100002',
    date: '30 Sept 2026',
    createdAt: '2026-09-30T14:32:00Z',
    customer: 'Michael Okafor',
    customerEmail: 'm.okafor@domain.ng',
    customerPhone: '+234 802 345 6789',
    location: 'Maitama CBD, Abuja',
    shippingAddress: {
      street: '28 Aguiyi Ironsi Street',
      city: 'Abuja',
      state: 'FCT',
      country: 'Nigeria',
      postalCode: '900271',
    },
    product: '3x LongFire Latex Condoms (12pk)',
    items: [
      {
        slug: 'longfire-latex-condoms',
        name: 'LongFire Latex Condoms',
        image: 'assets/xyraa-protection.jpg',
        price: 3500,
        quantity: 3,
      },
    ],
    total: 10500,
    status: 'Confirmed',
    discreet: '100% Plain Cardboard',
    payment: 'Paid (Transfer)',
    trackingNumber: 'XY-EXP-77210-NG',
  },
  {
    id: 'XY-2026-100003',
    date: '29 Sept 2026',
    createdAt: '2026-09-29T09:45:00Z',
    customer: 'Sarah Adeyemi',
    customerEmail: 'sarah.a@domain.com',
    customerPhone: '+234 803 890 1234',
    location: 'Victoria Island, Lagos',
    shippingAddress: {
      street: '7 Akin Adesola Street',
      city: 'Lagos',
      state: 'Lagos State',
      country: 'Nigeria',
      postalCode: '101241',
    },
    product: '1x Personal Lubricant — Mojito (100ml)',
    items: [
      {
        slug: 'xyraa-personal-lubricant-mojito',
        name: 'Personal Lubricant — Mojito',
        image: 'assets/xyraa-lubricants.jpg',
        price: 4000,
        quantity: 1,
      },
    ],
    total: 4000,
    status: 'Processing',
    discreet: '100% Plain Cardboard',
    payment: 'Paid (Card)',
  },
  {
    id: 'XY-2026-100004',
    date: '28 Sept 2026',
    createdAt: '2026-09-28T16:20:00Z',
    customer: 'David Chukwu',
    customerEmail: 'david.c@domain.ng',
    customerPhone: '+234 804 567 8901',
    location: 'GRA Phase 2, Port Harcourt',
    shippingAddress: {
      street: '12 Tombia Street, GRA Phase 2',
      city: 'Port Harcourt',
      state: 'Rivers State',
      country: 'Nigeria',
      postalCode: '500272',
    },
    product: '1x Sensual Massage Body Oil',
    items: [
      {
        slug: 'xyraa-sensual-massage-body-oil',
        name: 'Sensual Massage Body Oil',
        image: 'assets/xyraa-hero.jpg',
        price: 6500,
        quantity: 1,
      },
    ],
    total: 6500,
    status: 'Packed',
    discreet: '100% Plain Cardboard',
    payment: 'Paid (Transfer)',
  },
  {
    id: 'XY-2026-100005',
    date: '27 Sept 2026',
    createdAt: '2026-09-27T11:05:00Z',
    customer: 'Amaka Eze',
    customerEmail: 'amaka.eze@domain.com',
    customerPhone: '+234 805 112 3344',
    location: 'Nassarawa GRA, Kano',
    shippingAddress: {
      street: '4 Bompai Road',
      city: 'Kano',
      state: 'Kano State',
      country: 'Nigeria',
      postalCode: '700213',
    },
    product: '2x Gentle Balancing Feminine Wash',
    items: [
      {
        slug: 'xyraa-gentle-balancing-feminine-wash',
        name: 'Gentle Balancing Feminine Wash',
        image: 'assets/xyraa-wellness.jpg',
        price: 4200,
        quantity: 2,
      },
    ],
    total: 8400,
    status: 'Delivered',
    discreet: '100% Plain Cardboard',
    payment: 'Paid (Card)',
    trackingNumber: 'XY-EXP-66190-NG',
  },
  {
    id: 'XY-2026-100006',
    date: '26 Sept 2026',
    createdAt: '2026-09-26T15:40:00Z',
    customer: 'Chukwudi E.',
    customerEmail: 'chukwudi@domain.ng',
    customerPhone: '+234 806 789 0123',
    location: 'Wuse 2, Abuja',
    shippingAddress: {
      street: '19 Aminu Kano Crescent',
      city: 'Abuja',
      state: 'FCT',
      country: 'Nigeria',
      postalCode: '900288',
    },
    product: '1x Pure Touch Polyurethane Condoms',
    items: [
      {
        slug: 'pure-touch-polyurethane-condoms',
        name: 'Pure Touch Polyurethane Condoms',
        image: 'assets/xyraa-protection.jpg',
        price: 4500,
        quantity: 1,
      },
    ],
    total: 4500,
    status: 'Delivered',
    discreet: '100% Plain Cardboard',
    payment: 'Paid (Card)',
    trackingNumber: 'XY-EXP-55102-NG',
  },
];

@Injectable({ providedIn: 'root' })
export class OrdersService {
  orders = signal<OrderRecord[]>(this.loadOrders());

  private loadOrders(): OrderRecord[] {
    if (typeof window === 'undefined') return INITIAL_ORDERS;
    try {
      const stored = localStorage.getItem(STORAGE_KEY_ORDERS);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(INITIAL_ORDERS));
    } catch {
      // fallback
    }
    return INITIAL_ORDERS;
  }

  private save(list: OrderRecord[]) {
    this.orders.set(list);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(list));
      } catch {}
    }
  }

  getAll(): OrderRecord[] {
    return this.orders();
  }

  getById(id: string): OrderRecord | undefined {
    return this.orders().find((o) => o.id === id);
  }

  updateStatus(id: string, status: OrderRecord['status']) {
    const updated = this.orders().map((o) => (o.id === id ? { ...o, status } : o));
    this.save(updated);
  }

  updateTracking(id: string, trackingNumber: string) {
    const updated = this.orders().map((o) => (o.id === id ? { ...o, trackingNumber } : o));
    this.save(updated);
  }

  createOrder(input: Omit<OrderRecord, 'id' | 'date' | 'createdAt'>): OrderRecord {
    const now = new Date();
    const dateFormatted = now.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    const id = `XY-2026-${100000 + this.orders().length + 1}`;
    const newOrder: OrderRecord = {
      ...input,
      id,
      date: dateFormatted,
      createdAt: now.toISOString(),
    };
    this.save([newOrder, ...this.orders()]);
    return newOrder;
  }
}
