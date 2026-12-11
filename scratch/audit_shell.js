const fs = require('fs');
const path = require('path');

const REACT_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-premium-reimagined';
const MFE_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-micro-frontend';

console.log('=== SHELL: HEADER, FOOTER, CHATBOT ===');

// 1. Chatbot comparison
const rBot = fs.readFileSync(path.join(REACT_ROOT, 'src/components/chat-bot.tsx'), 'utf8');
const aBot = fs.readFileSync(path.join(MFE_ROOT, 'projects/shell/src/app/layout/chat-bot.component.ts'), 'utf8');
console.log('React Chatbot size:', rBot.length, 'Angular Chatbot size:', aBot.length);

// Check bot capabilities
const botFeatures = [
  'predefined questions / chips',
  'suggested products',
  'order tracking query',
  'discreet packaging advice',
  'wholesale inquiry trigger',
  'human handoff / whatsapp handoff',
  'clear conversation'
];
console.log('React bot has quick replies / prompts:', rBot.includes('prompt') || rBot.includes('chip') || rBot.includes('suggested'));
console.log('Angular bot has quick replies / prompts:', aBot.includes('prompt') || aBot.includes('chip') || aBot.includes('suggested'));

// 2. Header comparison
const rStorefront = fs.readFileSync(path.join(REACT_ROOT, 'src/components/storefront.tsx'), 'utf8');
const aHeaderHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/shell/src/app/layout/header/header.component.html'), 'utf8');
const aHeaderTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/shell/src/app/layout/header/header.component.ts'), 'utf8');
console.log('\nHeader comparison:');
console.log('React Header size (inside storefront.tsx): ~18,000 bytes');
console.log('Angular Header HTML:', aHeaderHtml.length, 'TS:', aHeaderTs.length);

// Check mega menu, search dropdown, cart badge, currency selector
console.log('React Mega Menu exists:', fs.existsSync(path.join(REACT_ROOT, 'src/components/category-mega-menu.tsx')));
console.log('Angular Header has Mega Menu:', aHeaderHtml.includes('mega-menu') || aHeaderHtml.includes('megaMenu') || aHeaderHtml.includes('dropdown'));
console.log('Angular Header has Live Search dropdown:', aHeaderHtml.includes('search') && (aHeaderHtml.includes('results') || aHeaderHtml.includes('suggestions')));
console.log('Angular Header has Mobile Drawer:', aHeaderHtml.includes('mobileMenu') || aHeaderHtml.includes('isMobileOpen') || aHeaderHtml.includes('nav-mobile'));

