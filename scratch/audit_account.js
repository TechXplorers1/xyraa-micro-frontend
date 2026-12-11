const fs = require('fs');
const path = require('path');

const REACT_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-premium-reimagined';
const MFE_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-micro-frontend';

console.log('=== DEEP DIVE: ACCOUNT PAGE ===');
const rAccount = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/account.tsx'), 'utf8');
const aAccountHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/account/src/app/account/account.component.html'), 'utf8');
const aAccountTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/account/src/app/account/account.component.ts'), 'utf8');

// Find all tabs / sub-views in React Account
const rTabs = rAccount.match(/activeTab === ["']([^"']+)["']/g) || [];
console.log('React Account tabs/conditions:', [...new Set(rTabs)]);

// Find all dialogs / modals / forms in React Account
const rModals = rAccount.match(/Dialog|Modal|Sheet|drawer/gi) || [];
console.log('React Account modal mentions:', rModals.length);

// Check features in React Account: e.g. addresses, orders, track order, wishlist, profile, security, payment methods, returns, support
const features = [
  'address', 'editAddress', 'addAddress', 'deleteAddress',
  'orderDetail', 'trackOrder', 'reorder', 'cancelOrder', 'invoice', 'downloadInvoice',
  'wishlist', 'removeFromWishlist', 'moveToCart',
  'password', 'security', 'twoFactor', '2fa',
  'paymentMethods', 'addCard', 'deleteCard',
  'notifications', 'newsletter', 'smsAlerts',
  'wholesaleApplication', 'tier',
  'avatar', 'uploadAvatar',
  'reviews', 'myReviews'
];

console.log('\n--- Features in React Account ---');
features.forEach(f => {
  const inReact = new RegExp(f, 'i').test(rAccount);
  const inNg = new RegExp(f, 'i').test(aAccountHtml) || new RegExp(f, 'i').test(aAccountTs);
  console.log(`${f.padEnd(25)} | React: ${inReact ? 'YES' : ' NO'} | Angular: ${inNg ? 'YES' : ' NO'}`);
});

