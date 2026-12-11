const fs = require('fs');
const rStyles = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-premium-reimagined/src/styles.css', 'utf8');
const sStyles = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-micro-frontend/projects/shell/src/styles.css', 'utf8');

const rClasses = [...new Set(rStyles.match(/\.[a-zA-Z0-9_-]+/g))];
const sClasses = new Set(sStyles.match(/\.[a-zA-Z0-9_-]+/g));

const missing = rClasses.filter(c => !sClasses.has(c));
console.log('Sample of 100 missing classes:');
console.log(missing.slice(0, 100));

// Group by prefix
const prefixes = {};
missing.forEach(c => {
  const p = c.split('-')[0];
  prefixes[p] = (prefixes[p] || 0) + 1;
});
console.log('\nMissing classes by prefix:', prefixes);

