const fs = require('fs');
const path = require('path');

const REACT_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-premium-reimagined';
const MFE_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-micro-frontend';

console.log('=== JOURNAL AUDIT ===');
const rJIndex = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/journal.index.tsx'), 'utf8');
const aJListHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/journal/src/app/journal-list/journal-list.component.html'), 'utf8');
const aJListTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/journal/src/app/journal-list/journal-list.component.ts'), 'utf8');

const rJSlug = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/journal.$slug.tsx'), 'utf8');
const aJDetailHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/journal/src/app/journal-detail/journal-detail.component.html'), 'utf8');
const aJDetailTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/journal/src/app/journal-detail/journal-detail.component.ts'), 'utf8');

console.log('React Journal Index features:');
console.log('Category filter tabs:', rJIndex.includes('category') || rJIndex.includes('Category'));
console.log('Search bar for articles:', rJIndex.includes('search') || rJIndex.includes('query'));
console.log('Featured hero article card:', rJIndex.includes('featured') || rJIndex.includes('Featured'));
console.log('Reading time badge:', rJIndex.includes('readTime') || rJIndex.includes('min read'));
console.log('Newsletter subscription strip:', rJIndex.includes('newsletter') || rJIndex.includes('subscribe'));

console.log('\nAngular Journal List features:');
console.log('Category filter tabs:', aJListHtml.includes('category') || aJListHtml.includes('Category'));
console.log('Search bar for articles:', aJListHtml.includes('search') || aJListHtml.includes('query'));
console.log('Featured hero article card:', aJListHtml.includes('featured') || aJListHtml.includes('Featured'));

console.log('\nReact Article Detail ($slug) features:');
console.log('Social share buttons (Twitter, WhatsApp, LinkedIn, Copy link):', rJSlug.includes('share') || rJSlug.includes('whatsapp') || rJSlug.includes('twitter'));
console.log('Author bio box with avatar & credentials:', rJSlug.includes('author') && rJSlug.includes('bio'));
console.log('Related articles carousel / grid:', rJSlug.includes('related') || rJSlug.includes('More from'));
console.log('Table of Contents / Jump links:', rJSlug.includes('toc') || rJSlug.includes('table-of-contents') || rJSlug.includes('heading'));
console.log('Reading progress bar:', rJSlug.includes('progress') || rJSlug.includes('scroll'));

console.log('\nAngular Article Detail features:');
console.log('Social share buttons:', aJDetailHtml.includes('share') || aJDetailHtml.includes('whatsapp'));
console.log('Author bio box:', aJDetailHtml.includes('author') && aJDetailHtml.includes('bio'));
console.log('Related articles:', aJDetailHtml.includes('related') || aJDetailHtml.includes('More from'));
console.log('Full rich markdown/HTML rendering:', aJDetailHtml.includes('innerHTML') || aJDetailHtml.includes('content'));

