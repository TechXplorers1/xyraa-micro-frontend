import { Component, OnInit, signal, inject } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { QuoteService, ProductService, AuthService, money, productImage } from 'shared-ui';

@Component({
  selector: 'app-quote-form',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './quote-form.component.html',
  styleUrl: './quote-form.component.css',
})
export class QuoteFormComponent implements OnInit {
  quoteService = inject(QuoteService);
  productService = inject(ProductService);
  authService = inject(AuthService);
  route = inject(ActivatedRoute);

  money = money;
  productImage = productImage;

  form = {
    company: '',
    name: 'David Okonkwo',
    email: 'david.okonkwo@mail.com',
    phone: '+234 809 123 4567',
    state: 'Lagos State',
    productName: '',
    qty: '50 packs',
    notes: 'Commercial wholesale request for multi-outlet retail pharmacy chain.',
  };

  attachedProduct = signal<any | null>(null);
  submitted = signal(false);
  submitting = signal(false);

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

  ngOnInit() {
    const user = this.authService.getUser();
    if (user) {
      this.form.name = user.name || this.form.name;
      this.form.email = user.email || this.form.email;
    }

    this.route.queryParams.subscribe(params => {
      const slug = params['slug'];
      const productParam = params['product'];
      const quantityParam = params['quantity'];
      if (slug) {
        const p = this.productService.getBySlug(slug);
        if (p) {
          this.attachedProduct.set(p);
          this.form.productName = p.name;
        }
      } else if (productParam) {
        this.form.productName = productParam;
      }
      if (quantityParam) this.form.qty = `${quantityParam} units`;
    });
  }

  clearAttachedProduct() {
    this.attachedProduct.set(null);
    this.form.productName = '';
  }

  handleSubmit(e: Event) {
    e.preventDefault();
    this.submitting.set(true);

    const att = this.attachedProduct();
    this.quoteService.saveQuote({
      customer: this.form.name,
      company: this.form.company,
      email: this.form.email,
      phone: this.form.phone,
      product: att ? att.name : (this.form.productName || 'XYRAA Bulk Collection'),
      sku: att?.sku || 'XY-BULK',
      qty: this.form.qty,
      notes: `${this.form.notes} (Delivery State: ${this.form.state})`,
      productSlug: att?.slug,
      productImage: att ? this.productImage(att) : undefined,
    });

    setTimeout(() => {
      this.submitting.set(false);
      this.submitted.set(true);
    }, 700);
  }
}
