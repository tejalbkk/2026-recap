// Copies public/ to dist/ and fills in the site address for link previews.
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || '';
const url = host ? (host.startsWith('http') ? host : 'https://' + host).replace(/\/$/, '') : '';
rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
writeFileSync('dist/index.html', readFileSync('public/index.html', 'utf8').replaceAll('%SITE_URL%', url));
console.log('Built dist/ for', url || '(no address set)');
