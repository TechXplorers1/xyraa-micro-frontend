const fs = require('fs');
const path = require('path');

const REACT_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-premium-reimagined';
const MFE_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-micro-frontend';

console.log('=== CHECKOUT AUDIT ===');
const rCheckout = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/checkout.tsx'), 'utf8');
const aCheckoutHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/checkout/src/app/checkout/checkout.component.html'), 'utf8');
const aCheckoutTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/checkout/src/app/checkout/checkout.component.ts'), 'utf8');

console.log('React Checkout features:');
console.log('Delivery methods (Standard, Express, Lagos Same-Day):', rCheckout.includes('shippingMethod') || rCheckout.includes('deliveryMethod') || rCheckout.includes('Same-Day'));
console.log('Payment gateways (Card / Paystack, Bank Transfer, USSD):', rCheckout.includes('paymentMethod') || rCheckout.includes('transfer') || rCheckout.includes('paystack'));
console.log('Coupon / promo code apply:', rCheckout.includes('promo') || rCheckout.includes('coupon') || rCheckout.includes('discount'));
console.log('Discreet packaging checkbox / options:', rCheckout.includes('discreet') || rCheckout.includes('Discreet'));
console.log('State / LGA selector (Nigerian states):', rCheckout.includes('Lagos') || rCheckout.includes('Abuja') || rCheckout.includes('state'));
console.log('Billing address same as shipping toggle:', rCheckout.includes('sameAsShipping') || rCheckout.includes('billing'));

console.log('\nAngular Checkout features:');
console.log('Delivery methods:', aCheckoutHtml.includes('delivery') || aCheckoutHtml.includes('shippingMethod') || aCheckoutHtml.includes('express'));
console.log('Payment gateways:', aCheckoutHtml.includes('payment') || aCheckoutHtml.includes('transfer') || aCheckoutHtml.includes('paystack'));
console.log('Coupon / promo code apply:', aCheckoutHtml.includes('promo') || aCheckoutHtml.includes('coupon'));
console.log('Discreet packaging toggle:', aCheckoutHtml.includes('discreet'));
console.log('State selector:', aCheckoutHtml.includes('state') || aCheckoutHtml.includes('State'));
console.log('Billing address toggle:', aCheckoutHtml.includes('billing') || aCheckoutHtml.includes('sameAsShipping'));

