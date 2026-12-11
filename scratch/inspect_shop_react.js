const fs = require('fs');
const rShop = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-premium-reimagined/src/routes/shop.tsx', 'utf8');

const headings = rShop.match(/<h[1-4][^>]*>([^<]+)<\/h[1-4]>/g);
console.log('Headings in React shop:', headings);

// Find functions/features in React shop
const functions = rShop.match(/const\s+([a-zA-Z0-9_]+)\s*=\s*\([^)]*\)\s*=>|function\s+([a-zA-Z0-9_]+)/g);
console.log('Functions in React shop:', functions);

