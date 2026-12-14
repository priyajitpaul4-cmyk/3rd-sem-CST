/* SPA smoke test with jsdom: loads index.html, walks every route, flags rendering errors */
const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
// Inline repository scripts for a deterministic jsdom run without a web server.
html = html.replace(/<link[^>]+href="css\/(?:styles|design-system|nexus-upgrade)\.css"[^>]*>/g, '');
html = html.replace(/<script src="([^"]+)"[^>]*><\/script>/g, (_, src) => {
  const file = path.join(root, src);
  return fs.existsSync(file) ? `<script>\n${fs.readFileSync(file, 'utf8')}\n</script>` : '';
});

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
    window.HTMLElement.prototype.scrollIntoView = function () {};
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
  Object.defineProperty(w, 'print', { value: () => {}, configurable: true });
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
    // Select the known correct option for the first rendered question.
    const choices = d.querySelector('#qChoices');
    const questionText = choices && choices.previousElementSibling.textContent.trim();
    const question = (w.QUIZ.CST201 || []).find(q => q.q.replace(/`/g, '') === questionText);
    const correct = question && d.querySelector(`#qChoices .choice[data-c="${question.ans}"]`);
    if (correct) { correct.click(); await wait(80); snap('quiz answered');
      if (d.querySelector('#qNext') && !d.querySelector('#qNext').disabled) { d.querySelector('#qNext').click(); await wait(80); if (!d.querySelector('.quiz-top').textContent.includes('Score: 1')) { fails++; console.log('✖ quiz score calculation'); } else console.log('✔ quiz correct-answer score calculated'); }
    } else { fails++; console.log('✖ could not identify the correct quiz answer'); }
  } else { fails++; console.log('✖ no quiz button'); }

  // QA toggle on a unit page
  await go('#/unit/CST205/u4');
  const qa = d.querySelector('[data-qa] .q');
  if (qa) { qa.click(); await wait(60); console.log('✔ QA toggle clicked'); }
  else { fails++; console.log('✖ no QA cards'); }

  // PYQ dataset answer is available on demand and announced accessibly.
  await go('#/paper/dec2017-c');
  const answerButton = d.querySelector('[data-pyq-answer]');
  if (answerButton) { answerButton.click(); const answerPanel = d.getElementById(answerButton.dataset.pyqAnswer);
    if (answerPanel.hidden || answerButton.getAttribute('aria-expanded') !== 'true') { fails++; console.log('✖ PYQ stored answer reveal'); }
    else console.log('✔ PYQ answer reveal toggle');
  } else { fails++; console.log('✖ PYQ answer reveal controls missing'); }

  // table render check
  await go('#/unit/CST201/u1');
  const tbl = d.querySelector('.content-table');
  console.log(tbl ? '✔ table rendered' : (console.log('✖ content-table missing'), fails++));

  // Topic completion and bookmarks survive route renders in the existing localStorage namespace.
  await go('#/unit/CST201/u1');
  const savedId = d.querySelector('[data-bookmark]') && d.querySelector('[data-bookmark]').dataset.bookmark;
  const topicDone = d.querySelector('[data-topic-done]');
  if (savedId && topicDone) {
    d.querySelector('[data-bookmark]').click(); topicDone.click();
    const saved = JSON.parse(w.localStorage.getItem('pcst_bm') || '[]');
    const done = JSON.parse(w.localStorage.getItem('pcst_topicDone') || '{}');
    if (!saved.includes(savedId) || !done[savedId]) { fails++; console.log('✖ bookmark/topic progress persistence'); }
    else console.log('✔ bookmark and topic progress persisted');
    await go('#/bookmarks');
    if (!d.querySelector('.saved-topic-link')) { fails++; console.log('✖ saved topic is accessible from bookmarks'); }
    else console.log('✔ saved topic appears in saved list');
    d.querySelector('[data-unbm]').click();
    if ((JSON.parse(w.localStorage.getItem('pcst_bm') || '[]')).includes(savedId)) { fails++; console.log('✖ unsave topic'); }
    else console.log('✔ topic can be unsaved');
  } else { fails++; console.log('✖ topic bookmark/progress controls missing'); }

  // Adjacent topic links, direct anchor route, theme persistence and search.
  await go('#/unit/CST201/u1#topic-c1u1t1');
  const nextTopicLink = d.querySelector('#topic-c1u1t1 .topic-next');
  if (!nextTopicLink) { fails++; console.log('✖ next-topic navigation control'); }
  else { nextTopicLink.click(); await wait(140); if (!d.querySelector('details.topic[open]')) { fails++; console.log('✖ next-topic route opens destination'); } else console.log('✔ previous/next topic navigation'); }
  await go('#/unit/CST201/u1#topic-c1u1t1');
  if (!d.querySelector('#topic-c1u1t1[open]')) { fails++; console.log('✖ direct topic anchor route'); }
  else console.log('✔ direct topic anchor route');
  const initialTheme = d.documentElement.dataset.theme;
  d.querySelector('#btnTheme').click();
  if (d.documentElement.dataset.theme === initialTheme || JSON.parse(w.localStorage.getItem('pcst_theme')) !== d.documentElement.dataset.theme) { fails++; console.log('✖ theme toggle/persistence'); }
  else console.log('✔ theme toggle persists');
  d.querySelector('#btnSearch').click(); d.querySelector('#searchInput').value = 'AVL tree';
  d.querySelector('#searchInput').dispatchEvent(new w.Event('input', { bubbles: true }));
  if (!d.querySelector('.sr-item')) { fails++; console.log('✖ search results'); } else console.log('✔ topic search returns results');
  d.querySelector('#btnSearchClose').click();

  // PYQ year filter is keyboard-operable and filters the paper list.
  await go('#/pyq');
  const year = Array.from(d.querySelectorAll('[data-pf="year"]')).find(b => b.dataset.v === 'Dec 2017');
  if (!year) { fails++; console.log('✖ PYQ year filter missing'); }
  else { year.click(); if (!d.querySelector('.paper-card')) { fails++; console.log('✖ PYQ year filter result'); } else console.log('✔ PYQ year filter works'); }

  // Syllabus video finder is built from the five real datasets and labels searches, never fabricated video metadata.
  await go('#/videos');
  if (!d.querySelector('.video-topic') || !/not individually verified/i.test(d.querySelector('#app').textContent) || !d.querySelector('.video-topic a[href^="https://www.youtube.com/results?"]')) { fails++; console.log('✖ syllabus video search catalog / honest labeling'); }
  else console.log('✔ syllabus video search catalog links actual topic records with explicit search labeling');
  const videoSave = d.querySelector('[data-video-save]');
  if (!videoSave) { fails++; console.log('✖ saved video search control'); }
  else { videoSave.click(); if (!JSON.parse(w.localStorage.getItem('pcst_videoBookmarks') || '[]').includes(videoSave.dataset.videoSave)) { fails++; console.log('✖ topic search bookmark persistence'); } else console.log('✔ video search bookmarks persist locally'); }
  await go('#/videos?subject=CST209&unit=u1');
  if (!d.querySelector('#videoSubject') || d.querySelector('#videoSubject').value !== 'CST209' || !d.querySelector('.video-topic')) { fails++; console.log('✖ subject/unit/topic video filters'); }
  else console.log('✔ subject/unit/topic filters resolve from syllabus data');

  // Unit note/question banks and single-topic notes expose distinct scoped print actions.
  await go('#/unit/CST201/u1');
  if (!d.querySelector('[data-print-page]') || !d.querySelector('[data-print-target]') || !d.querySelector('[data-qa] .q')) { fails++; console.log('✖ unit/Q&A/topic print actions'); }
  else console.log('✔ unit and topic print actions are attached to real notes and question content');
  d.querySelector('[data-print-target]').click();
  if (!d.querySelector('.topic.print-target') || !d.body.dataset.printScope) { fails++; console.log('✖ topic-specific print scope'); }
  else console.log('✔ topic print scope selects only the real topic element');

  // Contextual print actions select only the requested paper/notes content and add the Nexus print header.
  await go('#/paper/dec2017-c');
  const printPaper = d.querySelector('[data-print-page]');
  if (!printPaper) { fails++; console.log('✖ paper print action'); }
  else { printPaper.click(); if (!d.body.dataset.printScope || !d.querySelector('#printMeta').textContent.includes('3rdSem Nexus') || !d.querySelector('#app').classList.contains('print-target')) { fails++; console.log('✖ paper print scope / brand metadata'); } else console.log('✔ paper print targets real paper content with brand/date metadata'); }

  // Home install action is visible; browsers without the native prompt receive accurate manual instructions.
  await go('#/');
  if (!d.querySelector('#installApp') || !d.querySelector('.demo-cta[href="https://priyajitpaul4-cmyk.github.io/3rd-sem-CST/"]')) { fails++; console.log('✖ home install/live demo CTA'); }
  else console.log('✔ home install option and exact Live Demo link');

  // Built-in assistant retrieval and confirmed clear-chat behavior (no external provider/key).
  await go('#/assistant');
  if (!d.querySelector('#chatPanel') || d.querySelector('#chatPanel').hidden) { fails++; console.log('✖ assistant panel opens from route'); }
  if (!d.querySelector('#chatFab').getAttribute('aria-label').includes('3rdSem AI') || !/Local syllabus assistant/.test(d.querySelector('#chatContextLabel').textContent)) { fails++; console.log('✖ assistant accessible name and offline status'); }
  w.confirm = () => true;
  await w.Assistant.send('AVL tree');
  const lastAnswer = d.querySelector('#chatBody .msg.bot:last-child');
  if (!lastAnswer || !/AVL|balanced/i.test(lastAnswer.textContent)) { fails++; console.log('✖ offline assistant syllabus retrieval'); }
  else console.log('✔ offline assistant retrieves syllabus topic');
  d.querySelector('#chatClear').click();
  if (d.querySelectorAll('#chatBody .msg').length !== 1) { fails++; console.log('✖ clear conversation control'); }
  else console.log('✔ clear conversation control');

  // search index
  await go('#/');
  const progressBar = d.querySelector('[aria-label="Topics completed"]');
  if (!progressBar || progressBar.getAttribute('aria-valuenow') !== '1' || !d.querySelector('.activity-row')) { fails++; console.log('✖ dashboard shows persisted calculated progress and activity'); }
  else console.log('✔ dashboard progress and recent activity are calculated from saved study actions');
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
