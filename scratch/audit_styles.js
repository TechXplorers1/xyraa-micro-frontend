const fs = require('fs');
const path = require('path');

const REACT_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-premium-reimagined';
const MFE_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-micro-frontend';

console.log('=== ASSETS & STYLES AUDIT ===');
const rAssets = fs.readdirSync(path.join(REACT_ROOT, 'src/assets'));
const mktAssets = fs.readdirSync(path.join(MFE_ROOT, 'projects/marketing/src/assets'));
console.log('React assets count:', rAssets.length);
console.log('Marketing assets count:', mktAssets.length);

const missingAssets = rAssets.filter(a => !mktAssets.includes(a));
console.log('Missing assets in marketing:', missingAssets);

// Check styles.css
const rStyles = fs.readFileSync(path.join(REACT_ROOT, 'src/styles.css'), 'utf8');
const sStyles = fs.readFileSync(path.join(MFE_ROOT, 'projects/shell/src/styles.css'), 'utf8');
console.log('React styles.css length:', rStyles.length);
console.log('Shell styles.css length:', sStyles.length);

// Check fonts in index.html
const rIndex = fs.readFileSync(path.join(REACT_ROOT, 'index.html'), 'utf8');
const sIndex = fs.readFileSync(path.join(MFE_ROOT, 'projects/shell/src/index.html'), 'utf8');
console.log('React fonts in index.html:', (rIndex.match(/fonts\.googleapis\.com[^\"]+/g) || []));
console.log('Shell fonts in index.html:', (sIndex.match(/fonts\.googleapis\.com[^\"]+/g) || []));

