const fs = require('fs');
const path = require('path');

const REACT_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-premium-reimagined';
const MFE_ROOT = 'c:/Techxplorers/xyraa-app/xyraa-micro-frontend';

console.log('=== AUTH AUDIT ===');
const rLogin = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/login.tsx'), 'utf8');
const aLoginHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/auth/src/app/login/login.component.html'), 'utf8');
const aLoginTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/auth/src/app/login/login.component.ts'), 'utf8');

const rRegister = fs.readFileSync(path.join(REACT_ROOT, 'src/routes/register.tsx'), 'utf8');
const aRegisterHtml = fs.readFileSync(path.join(MFE_ROOT, 'projects/auth/src/app/register/register.component.html'), 'utf8');
const aRegisterTs = fs.readFileSync(path.join(MFE_ROOT, 'projects/auth/src/app/register/register.component.ts'), 'utf8');

console.log('React Login features:');
console.log('Quick demo account switcher / one-click demo credentials:', rLogin.includes('demo') || rLogin.includes('Demo') || rLogin.includes('Quick login'));
console.log('Remember me checkbox:', rLogin.includes('remember') || rLogin.includes('Remember'));
console.log('Forgot password modal / link:', rLogin.includes('forgot') || rLogin.includes('Forgot'));
console.log('Show / hide password toggle:', rLogin.includes('showPassword') || rLogin.includes('Eye'));
console.log('Redirect to returnUrl:', rLogin.includes('redirect') || rLogin.includes('returnUrl') || rLogin.includes('search'));

console.log('\nAngular Login features:');
console.log('Quick demo account switcher:', aLoginHtml.includes('demo') || aLoginHtml.includes('Demo'));
console.log('Remember me checkbox:', aLoginHtml.includes('remember') || aLoginHtml.includes('Remember'));
console.log('Forgot password modal / link:', aLoginHtml.includes('forgot') || aLoginHtml.includes('Forgot'));
console.log('Show / hide password toggle:', aLoginHtml.includes('showPassword') || aLoginHtml.includes('type="password"'));

console.log('\nReact Register features:');
console.log('Account type toggle (Retail / Wholesale / Distributor):', rRegister.includes('accountType') || rRegister.includes('wholesale') || rRegister.includes('business'));
console.log('Company / business fields:', rRegister.includes('company') || rRegister.includes('cac') || rRegister.includes('tax'));
console.log('Password strength indicator:', rRegister.includes('strength') || rRegister.includes('Strength'));
console.log('Terms & Privacy agreement checkbox:', rRegister.includes('terms') || rRegister.includes('agree'));
console.log('Phone number field with country code (+234):', rRegister.includes('phone') || rRegister.includes('+234'));

console.log('\nAngular Register features:');
console.log('Account type toggle:', aRegisterHtml.includes('accountType') || aRegisterHtml.includes('wholesale') || aRegisterHtml.includes('business'));
console.log('Company / business fields:', aRegisterHtml.includes('company'));
console.log('Password strength indicator:', aRegisterHtml.includes('strength'));
console.log('Terms & Privacy agreement checkbox:', aRegisterHtml.includes('terms') || aRegisterHtml.includes('agree'));
console.log('Phone number field:', aRegisterHtml.includes('phone'));

