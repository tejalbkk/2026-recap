// Builds the site into dist/. Works whether the files sit in public/ or loose in the main folder.
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || '';
const url = host ? (host.startsWith('http') ? host : 'https://' + host).replace(/\/$/, '') : '';
rmSync('dist', { recursive: true, force: true });
if (existsSync('public/index.html')) {
  cpSync('public', 'dist', { recursive: true });
} else {
  // Loose files: put each one back in the folder the page expects.
  for (const dir of ['cats', 'art', 'icons']) mkdirSync('dist/' + dir, { recursive: true });
  const site = ['index.html', 'style.css', 'app.js', 'assets.js', 'sw.js', 'manifest.webmanifest', 'og.jpg'];
  for (const name of readdirSync('.')) {
    const dir = /^\d{3}\.webp$/.test(name) ? 'cats/' : name.endsWith('.webp') ? 'art/' : /^icon-\d+\.png$/.test(name) ? 'icons/' : site.includes(name) ? '' : null;
    if (dir !== null) copyFileSync(name, 'dist/' + dir + name);
  }
}
writeFileSync('dist/index.html', readFileSync('dist/index.html', 'utf8').replaceAll('%SITE_URL%', url));
console.log('Built dist/ for', url || '(no address set)');
