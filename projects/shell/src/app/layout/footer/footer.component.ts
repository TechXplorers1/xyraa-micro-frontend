import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface FooterLink {
  label: string;
  path: string;
  params?: Record<string, string>;
  external?: boolean;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  year = new Date().getFullYear();

  footerSections: FooterSection[] = [
    {
      title: 'GET TO KNOW US',
      links: [
        { label: 'About XYRAA', path: '/about' },
        { label: 'Our Story', path: '/about' },
        { label: 'Why Choose XYRAA', path: '/about' },
        { label: 'Wellness Education', path: '/journal' },
        { label: 'FAQs', path: '/' },
      ],
    },
    {
      title: 'SHOP',
      links: [
        { label: 'All Products', path: '/shop' },
        { label: 'Personal Lubricants', path: '/shop', params: { category: 'lubricant' } },
        { label: 'Condoms', path: '/shop', params: { category: 'protection' } },
        { label: 'New Arrivals', path: '/shop', params: { sort: 'newest' } },
        { label: 'Best Sellers', path: '/shop', params: { sort: 'bestselling' } },
      ],
    },
    {
      title: 'BUSINESS',
      links: [
        { label: 'Request a Quote', path: '/request-a-quote' },
        { label: 'Wholesale Pricing', path: '/request-a-quote' },
        { label: 'Become a Partner', path: '/partner' },
        { label: 'Become a Distributor', path: '/partner' },
      ],
    },
    {
      title: 'SUPPORT',
      links: [
        { label: 'Contact Us', path: '/contact' },
        { label: 'WhatsApp', path: 'https://wa.me/2348000000000', external: true },
        { label: 'Shipping', path: '/' },
        { label: 'Returns', path: '/' },
        { label: 'Privacy', path: '/' },
      ],
    },
  ];
}
