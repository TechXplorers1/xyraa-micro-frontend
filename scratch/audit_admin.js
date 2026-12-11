const fs = require('fs');
const path = require('path');

const REACT_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-premium-reimagined';
const MFE_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-micro-frontend';

console.log('=== ADMIN AUDIT ===');
const rAdminIndex = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/admin.index.tsx'), 'utf8');
const rCmsEditor = fs.readFileSync(path.join(REACT_ROOT, 'src/components/admin/cms-page-editor.tsx'), 'utf8');
const rArticleEditor = fs.readFileSync(path.join(REACT_ROOT, 'src/components/admin/article-editor-modal.tsx'), 'utf8');
const rEditProduct = fs.readFileSync(path.join(REACT_ROOT, 'src/components/admin/edit-product-view.tsx'), 'utf8');
const rViewProduct = fs.readFileSync(path.join(REACT_ROOT, 'src/components/admin/view-product-detail.tsx'), 'utf8');

const aAdminHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/admin/src/app/layout/admin-shell.component.html'), 'utf8');
const aAdminTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/admin/src/app/layout/admin-shell.component.ts'), 'utf8');

// Check all sections in React Admin:
// activeSection === ...
const reactSections = (rAdminIndex.match(/activeSection === "([^"]+)"/g) || []).map(s => s.match(/"([^"]+)"/)[1]);
const uniqueReactSections = [...new Set(reactSections)];
console.log('Unique React Admin Sections (', uniqueReactSections.length, '):', uniqueReactSections);

// Check sections handled in Angular Admin:
const ngSections = (aAdminHtml.match(/activeSection\(\) === '([^']+)'|activeSection === '([^']+)'/g) || [])
  .map(s => (s.match(/'([^']+)'/) || [])[1]);
const uniqueNgSections = [...new Set(ngSections)];
console.log('Unique Angular Admin Sections (', uniqueNgSections.length, '):', uniqueNgSections);

// Check difference in sections
const missingSections = uniqueReactSections.filter(s => !uniqueNgSections.includes(s));
console.log('\nSections in React NOT in Angular template:', missingSections);

// Check Sub-features:
console.log('\n--- Sub-Features Check ---');
const subfeatures = [
  'CMS Page Editor (block editor / section editor)',
  'Article Editor Modal (create/edit blog post with rich formatting/tags)',
  'Edit Product View / Form (full product edit with image upload, variations, pricing, ingredients, description)',
  'View Product Detail (modal or drawer)',
  'Create New Product Form',
  'Export CSV / Excel (orders, products, customers, analytics)',
  'Print Packing Slip / Invoice',
  'Distributor Application Review / Approval / Rejection modal',
  'Quote Request Response / Pricing Quote modal',
  'Customer Inquiry Reply modal / thread',
  'Roles & Permissions matrix (editor, admin, super-admin)',
  'Promotions / Coupon code creation & toggle',
  'Payment Gateway toggle / credentials',
  'Store Settings (currency, shipping zones, tax rates)'
];

console.log('React CMS Page Editor size:', rCmsEditor.length);
console.log('React Article Editor Modal size:', rArticleEditor.length);
console.log('React Edit Product View size:', rEditProduct.length);
console.log('React View Product Detail size:', rViewProduct.length);

console.log('Angular Admin has CMS Page Editor?:', aAdminHtml.includes('cms-page-editor') || aAdminHtml.includes('editPage') || aAdminTs.includes('editPage'));
console.log('Angular Admin has Article Editor Modal?:', aAdminHtml.includes('article-editor') || aAdminHtml.includes('editArticle') || aAdminTs.includes('editArticle'));
console.log('Angular Admin has Edit Product View?:', aAdminHtml.includes('edit-product') || aAdminHtml.includes('editingProduct') || aAdminTs.includes('editingProduct'));
console.log('Angular Admin has View Product Detail?:', aAdminHtml.includes('viewProduct') || aAdminTs.includes('viewProduct'));

