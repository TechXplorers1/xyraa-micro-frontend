const fs = require('fs');
const rQuote = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-premium-reimagined/src/routes/request-a-quote.tsx', 'utf8');

const headings = rQuote.match(/<h[1-4][^>]*>([^<]+)<\/h[1-4]>/g);
console.log('Headings in React quote:', headings);

// Find functions and state
const functions = rQuote.match(/const\s+([a-zA-Z0-9_]+)\s*=\s*\([^)]*\)\s*=>|function\s+([a-zA-Z0-9_]+)/g);
console.log('Functions in React quote:', functions);

