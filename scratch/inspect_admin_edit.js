const fs = require('fs');
const html = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-micro-frontend/projects/admin/src/app/layout/admin-shell.component.html', 'utf8');
const ts = fs.readFileSync('c:/Techxplorers/xyraa-app/xyraa-micro-frontend/projects/admin/src/app/layout/admin-shell.component.ts', 'utf8');

const editMatches = html.split('\n').filter(l => l.includes('editingProduct') || l.includes('newProduct') || l.includes('openEditProduct'));
console.log('Edit matches in HTML:', editMatches.length);
editMatches.slice(0, 10).forEach(l => console.log(l.trim()));

console.log('\n--- Methods in TS related to products ---');
const tsMethods = ts.split('\n').filter(l => l.includes('Product') && l.includes('(') && l.includes('{'));
tsMethods.forEach(l => console.log(l.trim()));

