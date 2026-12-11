const fs = require('fs');
const rShop = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-premium-reimagined/src/routes/shop.tsx', 'utf8');

// check filter controls
const filters = rShop.match(/category|filter|sort|price|inStock|tag|badge|grid|viewMode/gi) || [];
console.log('Filters keywords count in React shop:', filters.length);

// check state variables
const states = rShop.match(/useState[<(][^)]+[>)]/g) || [];
console.log('States in React shop:', states);

