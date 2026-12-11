const fs = require('fs');
const rShop = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-premium-reimagined/src/routes/shop.tsx', 'utf8');

// check price slider or price filter
console.log('Price filter in React shop:', rShop.includes('priceRange') || rShop.includes('slider') || rShop.includes('minPrice') || rShop.includes('maxPrice'));

// check in stock only filter
console.log('In stock filter in React shop:', rShop.includes('inStockOnly') || rShop.includes('in-stock'));

// check pagination
console.log('Pagination in React shop:', rShop.includes('page') || rShop.includes('itemsPerPage') || rShop.includes('pagination'));

// check Quick View modal
console.log('Quick View in React shop:', rShop.includes('quickView') || rShop.includes('quick-view'));

// check view mode: grid vs list
console.log('Grid / List view mode in React shop:', rShop.includes('viewMode') || rShop.includes('grid') && rShop.includes('list'));

