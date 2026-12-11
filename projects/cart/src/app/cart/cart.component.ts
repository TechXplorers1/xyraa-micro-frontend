import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService, CartItem, ProductService, productImage, categoryLabel, money } from 'shared-ui';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  cartService = inject(CartService);
  productService = inject(ProductService);

  money(v: number) {
    return money(v);
  }

  categoryLabel(c: string) {
    return categoryLabel(c);
  }

  productImage(item: CartItem) {
    if (item.image) return item.image;
    const prod = this.productService.getBySlug(item.slug);
    return productImage(prod || item);
  }

  getItems() {
    return this.cartService.getItems();
  }

  getTotal() {
    return this.cartService.getTotal();
  }

  getCount() {
    return this.cartService.getCount();
  }

  updateQty(slug: string, qty: number) {
    this.cartService.updateQty(slug, qty);
  }

  removeItem(slug: string) {
    this.cartService.removeItem(slug);
  }

  clearCart() {
    this.cartService.clearCart();
  }

  get subtotal() {
    return this.getTotal();
  }

  get shipping() {
    return this.subtotal >= 30000 ? 0 : 2500;
  }

  get shippingLabel() {
    return this.subtotal >= 30000 ? 'Complimentary' : 'Calculated at checkout';
  }

  get grandTotal() {
    return this.subtotal;
  }
}
