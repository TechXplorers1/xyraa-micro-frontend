const fs = require('fs');
const path = require('path');

const REACT_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-premium-reimagined';
const MFE_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-micro-frontend';

console.log('=== AUDITING SHOP & PRODUCT ===');
const rShop = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/shop.tsx'), 'utf8');
const aShopHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/shop/src/app/shop/shop.component.html'), 'utf8');
const aShopTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/shop/src/app/shop/shop.component.ts'), 'utf8');
console.log('React Shop size:', rShop.length, 'Angular Shop HTML:', aShopHtml.length, 'TS:', aShopTs.length);

const rProduct = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/product.$slug.tsx'), 'utf8');
const aProductHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/shop/src/app/product-detail/product-detail.component.html'), 'utf8');
const aProductTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/shop/src/app/product-detail/product-detail.component.ts'), 'utf8');
console.log('React Product size:', rProduct.length, 'Angular Product HTML:', aProductHtml.length, 'TS:', aProductTs.length);

console.log('\n=== AUDITING CART & CHECKOUT ===');
const rCart = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/cart.tsx'), 'utf8');
const aCartHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/cart/src/app/cart/cart.component.html'), 'utf8');
console.log('React Cart size:', rCart.length, 'Angular Cart HTML:', aCartHtml.length);

const rCheckout = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/checkout.tsx'), 'utf8');
const aCheckoutHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/checkout/src/app/checkout/checkout.component.html'), 'utf8');
const aCheckoutTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/checkout/src/app/checkout/checkout.component.ts'), 'utf8');
console.log('React Checkout size:', rCheckout.length, 'Angular Checkout HTML:', aCheckoutHtml.length, 'TS:', aCheckoutTs.length);

const rOrderConfirmed = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/order-confirmed.tsx'), 'utf8');
const aOrderConfirmed = fs.readFileSync(path.join(MFE_ROOT, 'projects/checkout/src/app/order-confirmed/order-confirmed.component.ts'), 'utf8');
console.log('React OrderConfirmed size:', rOrderConfirmed.length, 'Angular OrderConfirmed size:', aOrderConfirmed.length);

console.log('\n=== AUDITING ACCOUNT ===');
const rAccount = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/account.tsx'), 'utf8');
const aAccountHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/account/src/app/account/account.component.html'), 'utf8');
const aAccountTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/account/src/app/account/account.component.ts'), 'utf8');
console.log('React Account size:', rAccount.length, 'Angular Account HTML:', aAccountHtml.length, 'TS:', aAccountTs.length);

console.log('\n=== AUDITING JOURNAL / BLOG ===');
const rJournalIndex = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/journal.index.tsx'), 'utf8');
const aJournalListHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/journal/src/app/journal-list/journal-list.component.html'), 'utf8');
console.log('React Journal Index size:', rJournalIndex.length, 'Angular Journal List HTML:', aJournalListHtml.length);

const rJournalSlug = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/journal.$slug.tsx'), 'utf8');
const aJournalDetailHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/journal/src/app/journal-detail/journal-detail.component.html'), 'utf8');
console.log('React Journal Slug size:', rJournalSlug.length, 'Angular Journal Detail HTML:', aJournalDetailHtml.length);

console.log('\n=== AUDITING AUTH ===');
const rLogin = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/login.tsx'), 'utf8');
const aLoginHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/auth/src/app/login/login.component.html'), 'utf8');
console.log('React Login size:', rLogin.length, 'Angular Login HTML:', aLoginHtml.length);

const rRegister = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/register.tsx'), 'utf8');
const aRegisterHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/auth/src/app/register/register.component.html'), 'utf8');
console.log('React Register size:', rRegister.length, 'Angular Register HTML:', aRegisterHtml.length);

console.log('\n=== AUDITING QUOTE REQUEST ===');
const rQuote = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/request-a-quote.tsx'), 'utf8');
const aQuoteHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/quote/src/app/quote-form/quote-form.component.html'), 'utf8');
console.log('React Quote size:', rQuote.length, 'Angular Quote HTML:', aQuoteHtml.length);

