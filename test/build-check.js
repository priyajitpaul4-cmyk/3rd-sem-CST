/* Static deployment payload check: this project ships plain files; there is no bundler output. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const required = [
  'index.html', 'manifest.json', 'sw.js', 'css/styles.css', 'css/design-system.css', 'js/app.js', 'js/assistant.js',
  'data/syllabus.js', 'data/cst201.js', 'data/cst203.js', 'data/cst205.js', 'data/cst207.js',
  'data/cst209.js', 'data/pyq.js', 'data/quiz.js', 'assets/polycst-icon.svg', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/apple-touch-icon.png'
];
for (const file of required) {
  if (!fs.existsSync(path.join(root, file))) throw new Error(`Missing deployment resource: ${file}`);
}
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const liveUrl = 'https://priyajitpaul4-cmyk.github.io/3rd-sem-CST/';
const demoBadge = `[![🚀 Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Open_Website-183B66?style=for-the-badge)](${liveUrl})`;
const fallback = `**Live Website:** [${liveUrl}](${liveUrl})`;
if (!readme.startsWith('# PolyCST') || !readme.includes(demoBadge) || readme.indexOf(demoBadge) > 700 || !readme.includes(fallback) || readme.indexOf(fallback) > 900) throw new Error('README must include the clickable production Live Demo badge and fallback near the top.');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
if (manifest.start_url !== './' || manifest.scope !== './') throw new Error('Manifest paths must remain relative to the GitHub Pages repository base.');
for (const match of html.matchAll(/(?:src|href)="((?:css|js|data|assets)\/[^"#?]+)"/g)) {
  if (!fs.existsSync(path.join(root, match[1]))) throw new Error(`Broken local asset reference: ${match[1]}`);
}
if (!html.includes('href="manifest.json"') || !html.includes("register('./sw.js'")) throw new Error('PWA links or relative worker registration missing.');
if (/(?:src|href)=["']\/(?:css|js|data|assets)\//.test(html)) throw new Error('App assets must remain relative for the /3rd-sem-CST/ Pages base path.');
for (const icon of manifest.icons || []) {
  if (!fs.existsSync(path.join(root, icon.src))) throw new Error(`Missing manifest icon: ${icon.src}`);
}
if (!/CACHE_PREFIX\s*=\s*'polycst-root-'/.test(fs.readFileSync(path.join(root, 'sw.js'), 'utf8'))) throw new Error('Service-worker cache must use the app-owned prefix.');
console.log(`PASS static deployment payload validation (${required.length} files; relative Pages paths; manifest and worker)`);
