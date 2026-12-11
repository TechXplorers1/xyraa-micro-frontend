import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService, CartItem, ProductService, AuthService, money, productImage } from 'shared-ui';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit {
  cartService = inject(CartService);
  productService = inject(ProductService);
  authService = inject(AuthService);
  router = inject(Router);

  money = money;
  productImage = productImage;

  step = signal(1);
  submitting = signal(false);
  paymentMethod = signal<'card' | 'bank'>('card');
  cardForm = signal(false);

  form = {
    fullName: 'Jane Doe',
    email: 'customer@xyraa.com',
    phone: '+234 801 234 5678',
    street: '14 Admiralty Way, Lekki Phase 1',
    city: 'Lagos',
    state: 'Lagos State',
    country: 'Nigeria',
    postalCode: '101233',
    cardNumber: '5399 2041 8892 8812',
    cardExpiry: '08 / 29',
    cardCvv: '321',
  };

  states = [
    'Lagos State',
    'FCT Abuja',
    'Rivers State',
    'Kano State',
    'Oyo State',
    'Enugu State',
    'Delta State',
    'Kaduna State',
    'Anambra State',
    'Ogun State',
  ];

  get items() {
    return this.cartService.getItems();
  }

  get subtotal() {
    return this.cartService.getTotal();
  }

  ngOnInit() {
    const user = this.authService.getUser();
    if (user) {
      this.form.fullName = user.name || this.form.fullName;
      this.form.email = user.email || this.form.email;
    }
    if (this.items.length === 0) {
      this.router.navigate(['/cart']);
    }
  }

  getItemImage(item: CartItem): string {
    if (item.image) return item.image;
    const p = this.productService.getBySlug(item.slug);
    return productImage(p || item);
  }

  setStep(s: number) {
    this.step.set(s);
  }

  selectPayment(method: 'card' | 'bank') {
    this.paymentMethod.set(method);
  }

  openCardForm() {
    this.cardForm.set(true);
  }

  closeCardForm() {
    this.cardForm.set(false);
  }

  finishOrder() {
    this.submitting.set(true);
    const orderNum = 'XY-' + new Date().getFullYear() + '-' + Math.floor(100000 + Math.random() * 900000);
    const methodQuery = this.paymentMethod() === 'card' ? 'Card payment' : 'Bank transfer';
    const totalAmount = this.subtotal;

    try {
      const existingStr = localStorage.getItem('xyraa_customer_orders_v1');
      const existing = existingStr ? JSON.parse(existingStr) : [];
      const now = new Date();
      const formattedDate = new Intl.DateTimeFormat('en-NG', { day: '2-digit', month: 'short', year: 'numeric' }).format(now);
      const newOrder = {
        id: orderNum,
        date: formattedDate,
        createdAt: now.toISOString(),
        customer: this.form.fullName,
        customerEmail: this.form.email,
        customerPhone: this.form.phone,
        location: `${this.form.city}, ${this.form.state}`,
        shippingAddress: {
          street: this.form.street,
          city: this.form.city,
          state: this.form.state,
          country: this.form.country,
          postalCode: this.form.postalCode,
        },
        product: this.items.map(i => `${i.qty}x ${i.name}`).join(', '),
        items: this.items.map(i => ({
          slug: i.slug,
          name: i.name,
          image: this.getItemImage(i),
          price: i.price,
          quantity: i.qty,
        })),
        total: totalAmount,
        status: 'Confirmed',
        discreet: '100% Plain Cardboard (Discreet)',
        payment: `Paid (${this.paymentMethod() === 'card' ? 'Card' : 'Transfer'})`,
        trackingNumber: `XY-EXP-${Math.floor(10000 + Math.random() * 90000)}-NG`,
      };
      localStorage.setItem('xyraa_customer_orders_v1', JSON.stringify([newOrder, ...existing]));
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('xyraa-orders-updated'));
      }
    } catch (e) {
      console.error('Failed to save order to localStorage:', e);
    }

    setTimeout(() => {
      this.cartService.clearCart();
      this.router.navigate(['/order-confirmed'], {
        queryParams: {
          orderId: orderNum,
          total: totalAmount,
          method: methodQuery,
        },
      });
    }, 400);
  }
}
