const fs = require('fs');
const rProduct = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-premium-reimagined/src/routes/product.$slug.tsx', 'utf8');

const headings = rProduct.match(/<h[1-4][^>]*>([^<]+)<\/h[1-4]>/g);
console.log('Headings in React product:', headings);

// Find functions/features in React product
const functions = rProduct.match(/const\s+([a-zA-Z0-9_]+)\s*=\s*\([^)]*\)\s*=>|function\s+([a-zA-Z0-9_]+)/g);
console.log('Functions in React product:', functions);

// Check review modal, variant picker, image gallery, accordions, share, sticky bar, related products
const features = [
  'review', 'addReview', 'submitReview', 'rating', 'star',
  'accordion', 'ingredients', 'howToUse', 'shipping', 'faq',
  'variant', 'size', 'flavor', 'volume',
  'gallery', 'thumbnail', 'zoom',
  'sticky', 'stickyBar', 'addToCart', 'buyNow',
  'related', 'frequentlyBought',
  'wholesale', 'casePricing', 'tier',
  'share', 'whatsapp', 'copyLink',
  'badge', 'stock', 'discreet'
];

features.forEach(f => {
  const inReact = new RegExp(f, 'i').test(rProduct);
  console.log(`${f.padEnd(25)} | React: ${inReact ? 'YES' : ' NO'}`);
});

