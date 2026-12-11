const fs = require('fs');
const rQuote = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-premium-reimagined/src/routes/request-a-quote.tsx', 'utf8');
const aQuote = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-micro-frontend/projects/quote/src/app/quote-form/quote-form.component.html', 'utf8');

console.log('--- React Quote Request ---');
const rInputs = rQuote.match(/<input[^>]+name="([^"]+)"|<select[^>]+name="([^"]+)"|<textarea[^>]+name="([^"]+)"/g);
console.log('React inputs:', rInputs);

console.log('--- Angular Quote Request ---');
const aInputs = aQuote.match(/name="([^"]+)"/g);
console.log('Angular inputs:', aInputs);

// Check steps / features / calculations
console.log('React Quote features:');
console.log('Multi-step / tabs:', rQuote.includes('step') || rQuote.includes('currentStep'));
console.log('Product selection table / multi-product add:', rQuote.includes('addProduct') || rQuote.includes('selectedProducts') || rQuote.includes('items'));
console.log('MOQ calculation / discounts:', rQuote.includes('moq') || rQuote.includes('tier') || rQuote.includes('discount'));
console.log('File upload (license/CAC):', rQuote.includes('file') || rQuote.includes('upload') || rQuote.includes('document'));

