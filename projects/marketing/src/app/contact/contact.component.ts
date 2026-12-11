import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  form = {
    name: '',
    email: '',
    phone: '',
    subject: 'Order & Delivery Inquiry',
    message: '',
  };
  submitted = signal(false);
  submitting = signal(false);

  contactInfo = [
    { icon: 'mail', label: 'Email', value: 'hello@xyraa.ng', link: 'mailto:hello@xyraa.ng' },
    { icon: 'whatsapp', label: 'WhatsApp', value: '+234 800 000 0000', link: 'https://wa.me/2348000000000' },
    { icon: 'phone', label: 'Phone', value: '+234 800 XYRAA NG', link: 'tel:+2348009972264' },
    { icon: 'map', label: 'Office', value: 'Lagos, Nigeria', link: '#' },
    { icon: 'clock', label: 'Support Hours', value: 'Mon–Sat, 9am–6pm WAT', link: '#' },
  ];

  faqs = [
    { q: 'How long does delivery take?', a: 'Orders ship within 24–48 hours on business days. Lagos delivery is 1–2 days.' },
    { q: 'Is my packaging really discreet?', a: 'Yes — 100% plain packaging, no labels or branding visible on the outside.' },
    { q: 'Can I return a product?', a: 'We accept returns within 7 days for unopened and sealed items.' },
    { q: 'What payment methods do you accept?', a: 'Card, bank transfer, USSD, and Paystack-powered checkout.' },
  ];

  handleSubmit(e: Event) {
    e.preventDefault();
    this.submitting.set(true);
    setTimeout(() => {
      this.submitting.set(false);
      this.submitted.set(true);
    }, 1400);
  }

  resetForm() {
    this.form = { name: '', email: '', phone: '', subject: 'Order & Delivery Inquiry', message: '' };
    this.submitted.set(false);
  }
}
