const fs = require('fs');
const rAccount = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-premium-reimagined/src/routes/account.tsx', 'utf8');

// Find tab buttons/items
const tabMatches = rAccount.match(/value="([^"]+)"|id="([^"]+)"|Tab\s*===?\s*["']([^"']+)["']/g);
console.log('Tab matches:', tabMatches ? [...new Set(tabMatches)].slice(0, 30) : []);

// Find sub-render functions or component sections
const functionMatches = rAccount.match(/function\s+([A-Za-z0-9_]+)|const\s+([A-Za-z0-9_]+)\s*=\s*\([^)]*\)\s*=>/g);
console.log('Functions in account.tsx:', functionMatches);

// Find headings or cards
const headings = rAccount.match(/<h[1-4][^>]*>([^<]+)<\/h[1-4]>/g);
console.log('Headings in React account:', headings);

