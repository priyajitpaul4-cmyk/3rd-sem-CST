/* Static deployment payload check: plain files are deployed from the repository root. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const required = [
  'index.html', 'manifest.json', 'sw.js', 'css/styles.css', 'css/design-system.css', 'css/nexus-upgrade.css', 'js/app.js', 'js/assistant.js',
  'data/syllabus.js', 'data/cst201.js', 'data/cst203.js', 'data/cst205.js', 'data/cst207.js',
  'data/cst209.js', 'data/pyq.js', 'data/quiz.js', 'assets/3sn-icon.svg', 'assets/3sn-concept-1.svg',
  'assets/3sn-concept-2.svg', 'assets/3sn-concept-3.svg', 'assets/3sn-concept-4.svg', 'assets/icon-192.png',
  'assets/icon-512.png', 'assets/maskable-512.png', 'assets/polycst-icon.svg', 'assets/apple-touch-icon.png', 'docs/3sn-logo-directions.svg'
];
for (const file of required) if (!fs.existsSync(path.join(root, file))) throw new Error(`Missing deployment resource: ${file}`);
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const liveUrl = 'https://priyajitpaul4-cmyk.github.io/3rd-sem-CST/';
const demoBadge = `[![🚀 Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Open_Website-183B66?style=for-the-badge)](${liveUrl})`;
const fallback = `**Live Website:** [${liveUrl}](${liveUrl})`;
if (!readme.startsWith('# 3rdSem Nexus') || !readme.includes(demoBadge) || readme.indexOf(demoBadge) > 500 || !readme.includes(fallback) || readme.indexOf(fallback) > 700) throw new Error('README must show the clickable Live Demo and exact fallback URL near the title.');
if (!html.includes('<title>3rdSem Nexus') || !html.includes('aria-label="Ask 3rdSem AI"') || !html.includes('id="printMeta"')) throw new Error('Visible Nexus identity, assistant or print metadata hook missing.');
if (!fs.readFileSync(path.join(root, 'js/app.js'), 'utf8').includes('id="installApp"')) throw new Error('Home install action is missing.');
for (const match of html.matchAll(/(?:src|href)="((?:css|js|data|assets)\/[^"#?]+)"/g)) if (!fs.existsSync(path.join(root, match[1]))) throw new Error(`Broken local asset reference: ${match[1]}`);
if (!html.includes('href="manifest.json"') || !html.includes("register('./sw.js'") || !html.includes('css/nexus-upgrade.css')) throw new Error('PWA links, Nexus styles or relative worker registration missing.');
if (/(?:src|href)=["']\/(?:css|js|data|assets)\//.test(html)) throw new Error('App assets must remain relative for the /3rd-sem-CST/ Pages base path.');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
if (manifest.name !== '3rdSem Nexus — Your Complete Semester Learning Companion' || manifest.short_name !== '3SN' || manifest.start_url !== './' || manifest.scope !== './') throw new Error('Manifest identity or relative Pages paths are incorrect.');
for (const icon of manifest.icons || []) if (!fs.existsSync(path.join(root, icon.src))) throw new Error(`Missing manifest icon: ${icon.src}`);
if (!/CACHE_PREFIX\s*=\s*'polycst-root-'/.test(fs.readFileSync(path.join(root, 'sw.js'), 'utf8'))) throw new Error('Service-worker app cache prefix must remain stable for existing installations.');
const upgradeCss = fs.readFileSync(path.join(root, 'css/nexus-upgrade.css'), 'utf8');
if (!upgradeCss.includes('@media print') || !upgradeCss.includes('env(safe-area-inset-bottom)') || !upgradeCss.includes('max-width:560px') || !upgradeCss.includes('.qa-card .a')) throw new Error('Responsive safe-area chat or selectable print rules are missing.');
if (fs.readFileSync(path.join(root, 'assets/3sn-icon.svg'), 'utf8') !== fs.readFileSync(path.join(root, 'assets/polycst-icon.svg'), 'utf8')) throw new Error('Legacy icon path must remain a branded compatibility alias.');
for (const feature of ['pageVideos', 'data-video-save', 'data-print-target', 'Download PDF / Print paper', 'installApp']) if (!fs.readFileSync(path.join(root, 'js/app.js'), 'utf8').includes(feature)) throw new Error(`Missing Nexus interaction: ${feature}`);
console.log(`PASS static deployment payload validation (${required.length} assets; brand, relative Pages paths, PWA migration and feature hooks)`);
