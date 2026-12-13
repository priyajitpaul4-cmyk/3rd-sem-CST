/* SPA smoke test with jsdom: loads index.html, walks every route, flags rendering errors */
const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

const errors = [];
const dom = new JSDOM(html, {
  url: 'http://localhost:8080/',
  runScripts: 'dangerously',
  resources: 'usable',
  pretendToBeVisual: true,
  beforeParse(window) {
    window.matchMedia = window.matchMedia || function () {
      return { matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} };
    };
    window.scrollTo = () => {};
    window.addEventListener('error', e => errors.push('window error: ' + e.message));
  }
});

const wait = ms => new Promise(r => setTimeout(r, ms));

function bad(content, label) {
  const checks = [
    ['undefined', />undefined</],
    ['[object Object]', /\[object Object\]/],
    ['NaN', />NaN</],
    ['null', />null</],
    ['[object Array]', /\[object Array\]/]
  ];
  for (const [name, re] of checks) {
    if (re.test(content)) {
      const m = content.match(re);
      const idx = content.search(re);
      console.log(`  ⚠ ${label}: found "${name}" near: ...${content.slice(Math.max(0, idx - 60), idx + 60).replace(/\s+/g, ' ')}...`);
      return true;
    }
  }
  return false;
}

(async () => {
  await wait(800); // let scripts boot
  const w = dom.window;
  const d = w.document;
  const app = d.getElementById('app') || d.body;
  let fails = 0;

  function snap(label) {
    const c = d.getElementById('app') ? d.getElementById('app').innerHTML : d.body.innerHTML;
    const minLen = label === '#/bookmarks' ? 120 : 400;
    const ok = c && c.length > minLen && !/page not found/i.test(c) && !/Something went wrong/.test(c);
    if (!ok) { fails++; console.log(`✖ ${label} (len=${c.length})`); }
    else console.log(`✔ ${label} (${c.length} chars)`);
    if (bad(c, label)) fails++;
    return c;
  }

  async function go(hash) {
    w.location.hash = hash;
    w.dispatchEvent(new w.Event('hashchange'));
    await wait(120);
  }

  // home
  snap('home #/');

  const routes = [
    '#/subjects',
    '#/subject/CST201', '#/subject/CST203', '#/subject/CST205', '#/subject/CST207', '#/subject/CST209',
    '#/unit/CST201/u1', '#/unit/CST201/u5',
    '#/unit/CST203/u3', '#/unit/CST205/u4', '#/unit/CST207/u2', '#/unit/CST209/u4',
    '#/pyq', '#/pyq/CST201', '#/paper/dec2017-c', '#/paper/jun2022-algo', '#/paper/jan2024-cso', '#/paper/mar2024-c',
    '#/practice', '#/bookmarks', '#/about', '#/assistant'
  ];
  for (const r of routes) { await go(r); snap(r); }

  // quiz flow: pick first subject quiz
  await go('#/practice');
  const quizBtn = d.querySelector('[data-quiz]');
  if (quizBtn) {
    quizBtn.click(); await wait(120);
    snap('quiz started');
    // answer first question wrongly/rightly
    const choice = d.querySelector('#qChoices .choice');
    if (choice) { choice.click(); await wait(80); snap('quiz answered'); }
    else { fails++; console.log('✖ no quiz choices rendered'); }
  } else { fails++; console.log('✖ no quiz button'); }

  // QA toggle on a unit page
  await go('#/unit/CST205/u4');
  const qa = d.querySelector('[data-qa] .q');
  if (qa) { qa.click(); await wait(60); console.log('✔ QA toggle clicked'); }
  else { fails++; console.log('✖ no QA cards'); }

  // table render check
  await go('#/unit/CST201/u1');
  const tbl = d.querySelector('.content-table');
  console.log(tbl ? '✔ table rendered' : (console.log('✖ content-table missing'), fails++));

  // search index
  await go('#/');
  const idx = w.buildSearchIndex ? w.buildSearchIndex() : (w.window && w.window._sidx);
  console.log('search index:', w._sidx ? w._sidx.length + ' entries' : 'built lazily (ok)');

  // data sanity
  const codes = ['CST201', 'CST203', 'CST205', 'CST207', 'CST209'];
  for (const c of codes) {
    const co = w[c];
    if (!co || !co.units || !co.units.length) { fails++; console.log(`✖ ${c} missing`); continue; }
    let topics = 0, qa = 0;
    co.units.forEach(u => { topics += u.topics.length; qa += u.pyq.length + u.extra.length; });
    console.log(`✔ ${c}: ${co.units.length} units, ${topics} topics, ${qa} Q&A`);
  }
  console.log(`PYQ papers: ${w.PYQ.papers.length}`);
  const qn = Object.values(w.QUIZ).reduce((a, b) => a + b.length, 0);
  console.log(`Quiz questions: ${qn}`);

  console.log(fails === 0 && errors.length === 0 ? '\nALL SMOKE TESTS PASSED' : `\nFAILS=${fails} JS_ERRORS=${errors.length}`);
  errors.forEach(e => console.log('  JS: ' + e));
  process.exit(fails === 0 && errors.length === 0 ? 0 : 1);
})().catch(e => { console.error('TEST CRASH:', e); process.exit(2); });
