const fs = require('fs');
const path = require('path');

const REACT_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-premium-reimagined';
const MFE_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-micro-frontend';

console.log('=== XYRAA END-TO-END AUDIT SCRIPT ===\n');

// 1. Check About Page
const rAbout = fs.readFileSync(path.join(REACT_ROOT, 'src/components/storefront/storefront-about-page.tsx'), 'utf8');
const aAboutHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/marketing/src/app/about/about.component.html'), 'utf8');

console.log('--- 1. ABOUT PAGE COMPARISON ---');
const rAboutSections = (rAbout.match(/<section[^>]*>/g) || []).map(s => s.replace(/className=/g, 'class='));
console.log('React About sections count:', rAboutSections.length);
console.log('React About sections:', rAboutSections);

const aAboutSections = (aAboutHtml.match(/<section[^>]*>/g) || []);
console.log('Angular About sections count:', aAboutSections.length);
console.log('Angular About sections:', aAboutSections);

// 2. Check Partner Page
console.log('\n--- 2. PARTNER PAGE COMPARISON ---');
const rPartner = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/partner.tsx'), 'utf8');
const aPartnerHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/marketing/src/app/partner/partner.component.html'), 'utf8');
const rPartnerSections = (rPartner.match(/<section[^>]*>/g) || []);
const aPartnerSections = (aPartnerHtml.match(/<section[^>]*>/g) || []);
console.log('React Partner sections count:', rPartnerSections.length);
console.log('React Partner sections preview:', rPartnerSections.slice(0, 10));
console.log('Angular Partner sections count:', aPartnerSections.length);
console.log('Angular Partner sections:', aPartnerSections);

// 3. Check Home Page
console.log('\n--- 3. HOME PAGE COMPARISON ---');
const rHome = fs.readFileSync(path.join(REACT_ROOT, 'src/components/storefront/storefront-home-page.tsx'), 'utf8');
const aHomeHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/marketing/src/app/home/home.component.html'), 'utf8');
const rHomeSections = (rHome.match(/<section[^>]*>/g) || []);
const aHomeSections = (aHomeHtml.match(/<section[^>]*>/g) || []);
console.log('React Home sections count:', rHomeSections.length);
console.log('React Home sections:', rHomeSections.slice(0, 15));
console.log('Angular Home sections count:', aHomeSections.length);
console.log('Angular Home sections:', aHomeSections.slice(0, 15));

