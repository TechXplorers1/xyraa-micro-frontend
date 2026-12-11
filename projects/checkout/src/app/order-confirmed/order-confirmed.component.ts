import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { money } from 'shared-ui';

@Component({
  selector: 'app-order-confirmed',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="site-shell commerce-page min-h-screen">
      <main class="wrap confirmation-page">
        <!-- Success Check Icon -->
        <div class="check-circle">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
        </div>

        <span class="eyebrow-center">Payment Successful &amp; Verified</span>
        <h1 class="page-title">Order Confirmed</h1>

        <p class="confirmation-subtitle">
          Thank you for trusting XYRAA. Your order has been placed and booked directly into your account order dashboard.
        </p>

        <!-- Discreet Notice -->
        <div class="discreet-card">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#5F0819" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          <span>
            <strong>100% Discreet Packaging Guaranteed:</strong> Shipped in unmarked plain cardboard with zero external wellness branding.
          </span>
        </div>

        <!-- Confirmation Details Card -->
        <div class="confirmation-card">
          <div class="card-grid">
            <div>
              <small>Order Number</small>
              <strong class="order-id">{{ orderId() }}</strong>
            </div>
            <div>
              <small>Order Date</small>
              <strong class="order-date">{{ orderDate() }}</strong>
            </div>
          </div>

          <div class="card-grid">
            <div>
              <small>Payment Status</small>
              <strong class="payment-status">Paid · {{ method() }}</strong>
            </div>
            <div>
              <small>Fulfillment Status</small>
              <strong class="fulfillment-status">
                <span class="pulse-dot"></span>
                Confirmed &amp; Queued for Packing
              </strong>
            </div>
          </div>

          <div class="total-row">
            <span class="total-label">Total Paid</span>
            <span class="total-value">{{ money(total()) }}</span>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="confirmation-actions">
          <a routerLink="/account" [queryParams]="{ tab: 'orders' }" class="btn btn-primary btn-lg">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            View in My Orders Dashboard
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
          <a routerLink="/shop" class="btn btn-ghost" style="border:1px solid var(--border);">
            Continue Shopping
          </a>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .confirmation-page {
      max-width: 680px;
      margin: 0 auto;
      padding-top: 48px;
      padding-bottom: 90px;
      text-align: center;
    }
    .check-circle {
      width: 68px;
      height: 68px;
      border-radius: 50%;
      background: rgba(95, 8, 25, 0.08);
      border: 1px solid rgba(196, 151, 58, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 20px;
    }
    .eyebrow-center {
      display: block;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.18em;
      color: var(--primary);
      margin-bottom: 8px;
    }
    .page-title {
      font-size: 38px;
      font-weight: 500;
      font-family: var(--font-display);
      color: var(--foreground);
      margin-bottom: 12px;
    }
    .confirmation-subtitle {
      font-size: 14px;
      color: var(--muted-foreground);
      max-width: 480px;
      margin: 0 auto 28px;
      line-height: 1.6;
    }
    .discreet-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px 20px;
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: left;
      font-size: 12px;
      color: var(--foreground);
      margin-bottom: 24px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
    }
    .discreet-card svg {
      flex-shrink: 0;
    }
    .confirmation-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 28px;
      text-align: left;
      margin-bottom: 32px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
    }
    .card-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      padding-bottom: 18px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 18px;
    }
    .card-grid small {
      display: block;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--muted-foreground);
      margin-bottom: 4px;
    }
    .order-id {
      font-size: 16px;
      font-weight: 700;
      font-family: var(--font-display);
      color: var(--foreground);
    }
    .order-date {
      font-size: 14px;
      font-weight: 600;
      color: var(--foreground);
    }
    .payment-status {
      font-size: 14px;
      font-weight: 600;
      color: var(--primary);
    }
    .fulfillment-status {
      font-size: 13px;
      font-weight: 600;
      color: #16a34a;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .pulse-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #16a34a;
      display: inline-block;
    }
    .total-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 6px;
    }
    .total-label {
      font-size: 14px;
      font-weight: 700;
      color: var(--foreground);
    }
    .total-value {
      font-size: 26px;
      font-weight: 700;
      color: var(--primary);
      font-family: var(--font-display);
    }
    .confirmation-actions {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
    }
  `]
})
export class OrderConfirmedComponent implements OnInit {
  route = inject(ActivatedRoute);

  money = money;
  orderId = signal('XY-2026-100013');
  total = signal(0);
  method = signal('Card payment');
  orderDate = signal('');

  ngOnInit() {
    this.orderDate.set(
      new Intl.DateTimeFormat('en-NG', { dateStyle: 'long' }).format(new Date())
    );

    this.route.queryParams.subscribe(params => {
      if (params['orderId']) this.orderId.set(params['orderId']);
      if (params['total']) this.total.set(Number(params['total']) || 0);
      if (params['method']) this.method.set(params['method']);
    });
  }
}
