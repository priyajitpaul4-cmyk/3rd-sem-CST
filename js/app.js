/* 3rdSem Nexus — SPA router & rendering; pcst_* storage keys retained for migration compatibility. */
(function () {
  'use strict';

  /* ================= helpers ================= */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const app = $('#app');

  const SUBJECTS = {
    CST201: { color: 'var(--c-blue)', hex: '#2563eb', icon: '⚙️', label: 'C Programming' },
    CST203: { color: 'var(--c-green)', hex: '#059669', icon: '🐍', label: 'Python' },
    CST205: { color: 'var(--c-purple)', hex: '#7c3aed', icon: '🧵', label: 'Data Structures' },
    CST207: { color: 'var(--c-rose)', hex: '#e11d48', icon: '🖥️', label: 'System Organization' },
    CST209: { color: 'var(--c-cyan)', hex: '#0891b2', icon: '🧮', label: 'Algorithms' }
  };
  const THEORY = ['CST201', 'CST203', 'CST205', 'CST207', 'CST209'];
  const getCourse = code => {
    const base = (window.SYLLABUS && window.SYLLABUS.courses || []).find(c => c.code === code) || {};
    return Object.assign({}, base, window['' + code]);
  };

  const store = {
    get(k, d) { try { const v = localStorage.getItem('pcst_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('pcst_' + k, JSON.stringify(v)); } catch (e) {} }
  };

  const allTopicKeys = () => THEORY.flatMap(code => {
    const co = getCourse(code);
    return co.units.flatMap(unit => unit.topics.map(topic => topicKey(code, unit.id, topic.id)));
  });
  const allTopics = () => allTopicKeys().length;
  const topicKey = (code, unitId, topicId) => `${code}/${unitId}/${topicId}`;
  function recordActivity(item) {
    const history = store.get('activity', []);
    history.unshift(Object.assign({ at: Date.now() }, item));
    store.set('activity', history.slice(0, 12));
  }
  const localDayKey = date => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  function completedToday() {
    const day = localDayKey(new Date());
    const done = store.get('topicDone', {});
    return new Set(store.get('activity', []).filter(a => a.type === 'topic' && done[a.id] && localDayKey(new Date(a.at)) === day).map(a => a.id)).size;
  }

  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 2200);
  }

  /* ================= content rendering ================= */
  function renderBody(items) {
    if (!items) return '';
    return items.map(it => {
      const k = it[0];
      if (k === 'p') return `<p>${md(it[1])}</p>`;
      if (k === 'h') return `<h4>${esc(it[1])}</h4>`;
      if (k === 'ul') return `<ul>${it[1].map(x => `<li>${md(x)}</li>`).join('')}</ul>`;
      if (k === 'ol') return `<ol>${it[1].map(x => `<li>${md(x)}</li>`).join('')}</ol>`;
      if (k === 'code') return `<pre><code>${esc(it[1])}</code></pre>`;
      if (k === 'table') {
        const t = it[1];
        return `<div class="table-wrap"><table class="content-table"><thead><tr>${t.head.map(h => `<th>${md(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      }
      if (k === 'kp') return `<div class="kp"><b>📌 Key point:</b> ${md(it[1])}</div>`;
      if (k === 'exam') return `<div class="exam"><b>🎯 Exam focus:</b> ${md(it[1])}</div>`;
      if (k === 'formula') return `<div class="formula">${esc(it[1])}</div>`;
      if (k === 'note') return `<p><i>${md(it[1])}</i></p>`;
      return '';
    }).join('');
  }
  /* minimal inline markdown: **bold**, `code`, line breaks */
  function md(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
  }

  function qaCard(qa, idx) {
    const a = Array.isArray(qa.a) ? qa.a : [qa.a];
    const meta = [];
    if (qa.marks) meta.push(`<span class="tag gold">${qa.marks} marks</span>`);
    if (qa.year) meta.push(`<span class="tag">${esc(qa.year)}</span>`);
    if (qa.type) meta.push(`<span class="tag cyan">${esc(qa.type)}</span>`);
    return `<div class="qa-card" data-qa>
      <button class="q" type="button" aria-expanded="false"><span class="q-no">Q${idx + 1}</span>
        <span class="q-text">${md(qa.q)}<span class="q-meta">${meta.join('')}</span></span>
        <span class="toggle">View ▸</span></button>
      <div class="a"><div class="ans-label">ANSWER — DISCUSSION</div>
        ${a.map(p => md(p)).join('')}</div>
    </div>`;
  }

  function topicHTML(t, code, unitId, topics, index) {
    const bmId = code + '/' + unitId + '/' + t.id;
    const saved = store.get('bm', []).includes(bmId);
    const completed = !!store.get('topicDone', {})[bmId];
    const prev = topics[index - 1], next = topics[index + 1];
    return `<details class="topic" id="topic-${esc(t.id)}" data-topic="${esc(t.id)}">
      <summary><span class="t-ico">📖</span><h3>${esc(t.title)}</h3><span class="caret">▶</span></summary>
      <div class="t-body">${renderBody(t.body)}</div>
      <div class="t-actions">
        <a class="btn" href="#/videos?subject=${code}&amp;topic=${encodeURIComponent(t.title)}">🎬 Find topic videos</a>
        <button class="btn" type="button" data-print-target="topic-${esc(t.id)}">▤ Save topic as PDF</button>
        <button class="btn" data-ask-topic="${esc(t.title)}" data-subject="${esc(code)}">🤖 Ask AI on this topic</button>
        <button class="btn ${saved ? 'saved' : ''}" data-bookmark="${esc(bmId)}" aria-pressed="${saved}">${saved ? '🔖 Saved' : '🔖 Save'}</button>
        <button class="btn ${completed ? 'saved' : ''}" data-topic-done="${esc(bmId)}" aria-pressed="${completed}">${completed ? '✓ Topic completed' : 'Mark topic complete'}</button>
        <nav class="topic-navigation" aria-label="Topic navigation">
          ${prev ? `<a class="topic-prev" href="#/unit/${code}/${unitId}#topic-${esc(prev.id)}">← ${esc(prev.title)}</a>` : '<span></span>'}
          ${next ? `<a class="topic-next" href="#/unit/${code}/${unitId}#topic-${esc(next.id)}">${esc(next.title)} →</a>` : '<span></span>'}
        </nav>
      </div>
    </details>`;
  }

  /* ================= pages ================= */
  function pageHome() {
    const complete = store.get('topicDone', {});
    const total = allTopics();
    const finished = allTopicKeys().filter(k => complete[k]).length;
    const percent = total ? Math.round(finished / total * 100) : 0;
    const dayCount = completedToday();
    const code = THEORY.find(c => getCourse(c).units.some(u => u.topics.some(t => !complete[topicKey(c, u.id, t.id)]))) || THEORY[0];
    const coNext = getCourse(code);
    const nextUnit = coNext.units.find(u => u.topics.some(t => !complete[topicKey(code, u.id, t.id)])) || coNext.units[0];
    const next = { code, unit: nextUnit, topic: nextUnit.topics.find(t => !complete[topicKey(code, nextUnit.id, t.id)]) || nextUnit.topics[0] };
    const recentRows = store.get('activity', []).slice(0, 6).map(a => {
      const [code, unitId, topicId] = (a.id || '').split('/');
      if (!THEORY.includes(code)) return '';
      const co = getCourse(code), unit = co && co.units.find(u => u.id === unitId), topic = unit && unit.topics.find(t => t.id === topicId);
      const date = a.at ? new Date(a.at).toLocaleDateString() : '';
      if (a.type === 'quiz') return `<a class="activity-row" href="#/practice/${code}"><span class="activity-dot"></span><span><b>${esc(co.title)} practice session</b><small>${code} · Quiz${date ? ' · ' + date : ''}</small></span><span aria-hidden="true">›</span></a>`;
      if (a.type === 'unit' && unit) return `<a class="activity-row" href="#/unit/${code}/${unitId}"><span class="activity-dot"></span><span><b>${esc(unit.title)}</b><small>${code} · Unit ${unit.no} marked complete${date ? ' · ' + date : ''}</small></span><span aria-hidden="true">›</span></a>`;
      return topic ? `<a class="activity-row" href="#/unit/${code}/${unitId}#topic-${topicId}"><span class="activity-dot"></span><span><b>${esc(topic.title)}</b><small>${code} · Unit ${unit.no} · Topic completed${date ? ' · ' + date : ''}</small></span><span aria-hidden="true">›</span></a>` : '';
    }).filter(Boolean).slice(0, 4).join('');
    const subs = THEORY.map(code => {
      const co = getCourse(code), info = SUBJECTS[code];
      const n = co.units.reduce((sum, unit) => sum + unit.topics.length, 0);
      const done = co.units.reduce((sum, unit) => sum + unit.topics.filter(topic => complete[topicKey(code, unit.id, topic.id)]).length, 0);
      const pct = n ? Math.round(done / n * 100) : 0;
      return `<a class="subject-card" style="--sc:${info.hex}" href="#/subject/${code}">
        <div class="sc-ico" aria-hidden="true">${info.icon}</div><div class="subject-info">
          <div class="code">${code}</div><h3>${esc(co.title)}</h3>
          <p>${co.units.length} units · ${n} topics</p>
          <div class="subject-progress"><span style="width:${pct}%"></span></div>
          <div class="progress-caption">${done} of ${n} topics completed</div>
        </div><span class="arrow" aria-hidden="true">›</span></a>`;
    }).join('');
    const paperCount = (window.PYQ && window.PYQ.papers || []).length;
    const quizCount = Object.values(window.QUIZ || {}).reduce((n, qs) => n + qs.length, 0);
    return `<div class="dashboard">
      <section class="welcome-panel">
        <div class="welcome-copy"><span class="eyebrow">YOUR SEMESTER, IN FOCUS</span>
          <h1>Good to see you.<br><span>What will you learn today?</span></h1>
          <p>Your Complete Semester Learning Companion for West Bengal Polytechnic CST third semester.</p>
          <div class="welcome-actions"><a class="btn welcome-cta" href="#/unit/${next.code}/${next.unit.id}#topic-${next.topic.id}">Continue learning <span aria-hidden="true">→</span></a>
          <button class="btn install-cta" type="button" id="installApp">＋ Install app</button>
          <a class="btn demo-cta" href="https://priyajitpaul4-cmyk.github.io/3rd-sem-CST/" target="_blank" rel="noopener noreferrer">Live Demo ↗</a></div>
        </div><div class="welcome-mark" aria-hidden="true"><span>03</span><i></i><b></b></div>
      </section>
      <section class="dashboard-grid">
        <div class="main-column">
          <section class="progress-card card">
            <div class="card-heading"><div><span class="eyebrow">YOUR STUDY OVERVIEW</span><h2>Steady progress, one topic at a time</h2></div><span class="progress-number">${percent}<small>%</small></span></div>
            <div class="progress-track" role="progressbar" aria-label="Topics completed" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${finished}"><span style="width:${percent}%"></span></div>
            <div class="progress-meta"><span><b>${finished}</b> of ${total} topics completed</span><span>${total - finished} topics to explore</span></div>
          </section>
          <section class="subject-section"><div class="section-heading"><div><span class="eyebrow">THE CURRICULUM</span><h2>Explore your subjects</h2></div><a href="#/subjects">All subjects <span aria-hidden="true">→</span></a></div>
            <div class="grid subject-grid">${subs}</div>
          </section>
          <section class="continue-card card"><div class="continue-symbol" aria-hidden="true">${SUBJECTS[next.code].icon}</div><div class="continue-copy"><span class="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>${esc(next.topic.title)}</h2><p>${next.code} · Unit ${next.unit.no}: ${esc(next.unit.title)}</p></div><a class="btn primary" href="#/unit/${next.code}/${next.unit.id}#topic-${next.topic.id}">Open topic <span aria-hidden="true">→</span></a></section>
        </div>
        <aside class="side-column">
          <section class="goal-card card"><span class="eyebrow">DAILY STUDY GOAL</span><h2>Small steps add up.</h2><p>Topics completed today</p><div class="goal-count"><b>${dayCount}</b><span>/ 3 topics</span></div><div class="goal-track" role="progressbar" aria-label="Today's study goal" aria-valuemin="0" aria-valuemax="3" aria-valuenow="${Math.min(dayCount,3)}"><span style="width:${Math.min(dayCount / 3 * 100,100)}%"></span></div><small>Goal: 3 topics a day</small></section>
          <section class="upcoming-card card"><span class="eyebrow">NEXT IN YOUR SEQUENCE</span><h2>${esc(SUBJECTS[next.code].label)} · Unit ${next.unit.no}</h2><p>${esc(next.topic.title)}</p><div class="upcoming-actions"><a href="#/unit/${next.code}/${next.unit.id}#topic-${next.topic.id}">Open learning <span aria-hidden="true">→</span></a><a href="#/practice/${next.code}">Practice <span aria-hidden="true">→</span></a></div></section>
          <section class="shortcut-card card"><div class="section-heading compact"><div><span class="eyebrow">QUICK ACCESS</span><h2>Study tools</h2></div></div>
            <a class="shortcut-row" href="#/pyq"><span class="shortcut-icon">▤</span><span><b>Question papers</b><small>${paperCount} papers in the archive</small></span><span>›</span></a>
            <a class="shortcut-row" href="#/videos"><span class="shortcut-icon">▶</span><span><b>Syllabus video guide</b><small>Topic-organized YouTube searches</small></span><span>›</span></a>
            <a class="shortcut-row" href="#/practice"><span class="shortcut-icon">✓</span><span><b>Practice quizzes</b><small>${quizCount} questions to practise</small></span><span>›</span></a>
            <a class="shortcut-row" href="#/bookmarks"><span class="shortcut-icon">☆</span><span><b>Saved topics</b><small>Your personal revision list</small></span><span>›</span></a>
            <button class="shortcut-row" type="button" id="openAssistant"><span class="shortcut-icon">✳</span><span><b>Study assistant</b><small>Ask from the built-in syllabus</small></span><span>›</span></button>
          </section>
          <section class="activity-card card"><div class="section-heading compact"><div><span class="eyebrow">RECENT STUDY</span><h2>Recent activity</h2></div></div>${recentRows || '<p class="muted small">Your recently completed topics will show up here.</p>'}</section>
        </aside>
      </section>
      <footer class="footer-note">3rdSem Nexus · Your Complete Semester Learning Companion · WBSCTE Revised 2022<br><a href="#/about">About and settings</a> · <a href="#/subjects">Browse all subjects</a> · <a href="#/videos">Video guide</a></footer>
    </div>`;
  }

  function pageSubjects() {
    return `<div class="page-head"><h1>📚 Full Syllabus</h1><p>Subject-wise → chapter-wise → topic-wise explanations as per WBSCTE Revised 2022</p></div>
    <div class="grid">
      ${THEORY.map(c => {
        const co = getCourse(c), s = SUBJECTS[c];
        return `<a class="subject-card" style="--sc:${s.color}" href="#/subject/${c}">
          <div class="sc-ico">${s.icon}</div>
          <div style="flex:1;min-width:0">
            <div class="code">${c}</div><h3>${esc(co.title)}</h3>
            <p>${co.units.map(u => 'U' + u.no).join(' · ')} — ${co.units.reduce((a, u) => a + u.topics.length, 0)} topics</p>
            <div class="sc-meta"><span class="tag">${co.credits} credits</span><span class="tag rose">${co.hours} contact hrs</span></div>
          </div><span class="arrow">›</span></a>`;
      }).join('')}
    </div>
    <div class="section-title"><span class="bar"></span>Complete course list</div>
    <div class="card" style="overflow-x:auto;padding:0">
      <table class="pattern-table" style="border:none">
        <thead><tr><th>Code</th><th>Course title</th><th>L-T-P</th><th>Credits</th></tr></thead>
        <tbody>${SYLLABUS.courses.map(c =>
          `<tr><td><b>${esc(c.code)}</b></td><td>${esc(c.fullTitle)}</td><td>${c.L}-${c.T}-${c.P}</td><td>${c.credits}</td></tr>`).join('')}
          <tr><td colspan="3"><b>Total</b></td><td><b>${SYLLABUS.totalCredits}</b></td></tr>
        </tbody>
      </table>
    </div>`;
  }

  function pageSubject(code) {
    const co = getCourse(code); if (!co) return pageNotFound();
    const s = SUBJECTS[code];
    const read = store.get('read', {});
    return `
    <div class="subject-hero" style="--sc:${s.color}">
      <div class="code">${code} · ${esc(co.category)}</div>
      <h1>${s.icon} ${esc(co.fullTitle)}</h1>
      <p>${esc(co.theory)} · ${co.hours} total contact hours · Duration ${SYLLABUS.durationWeeks} weeks</p>
      <div class="hmeta"><span>🎓 ${co.credits} credits</span><span>📝 ${esc(co.assessment)}</span></div>
    </div>

    <div class="card aim">
      <b style="color:${s.color}">🎯 Aim of the course</b>
      <ul style="margin:8px 0 0">${co.aim.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
    </div>

    <div class="section-title"><span class="bar"></span>Units (Chapters)</div>
    <div class="grid">
      ${co.units.map(u => {
        const id = code + '/' + u.id;
        const isRead = read[id];
        const topicDone = store.get('topicDone', {});
        const finishedTopics = u.topics.filter(t => topicDone[topicKey(code, u.id, t.id)]).length;
        const pct = u.topics.length ? Math.round(finishedTopics / u.topics.length * 100) : 0;
        return `<a class="unit-item" style="--sc:${s.color}" href="#/unit/${code}/${u.id}">
          <div class="u-no">U${u.no}</div>
          <div style="flex:1;min-width:0">
            <h4>${esc(u.title)}</h4>
            <div class="u-meta"><span>⏱ ${u.hours} hrs</span><span>📦 Module ${u.module}</span>
              <span>📖 ${u.topics.length} topics</span><span>❓ ${u.pyq.length + u.extra.length} Q&A</span>
              <span>${finishedTopics}/${u.topics.length} topics complete</span>${isRead ? '<span style="color:var(--ok)">✓ unit marked complete</span>' : ''}</div>
            <div class="unit-progress"><span style="width:${pct}%"></span></div>
          </div><span class="arrow">›</span></a>`;
      }).join('')}
    </div>

    <div class="section-title"><span class="bar"></span>Course outcomes</div>
    <div class="card"><ul style="margin:0;padding-left:20px">${co.outcomes.map(o => `<li>${esc(o)}</li>`).join('')}</ul></div>

    <div class="section-title"><span class="bar"></span>Reference books</div>
    <ul class="book-list">${co.refs.map(r => `<li>${esc(r)}</li>`).join('')}</ul>`;
  }

  function pageUnit(code, unitId) {
    const co = getCourse(code); if (!co) return pageNotFound();
    const u = co.units.find(x => x.id === unitId); if (!u) return pageNotFound();
    const s = SUBJECTS[code];
    const read = store.get('read', {});
    const readKey = code + '/' + u.id;

    return `
    <div class="unit-head" style="--sc:${s.color}">
      <div class="u-code">${code} · ${esc(co.title).toUpperCase()} · UNIT ${u.no} · MODULE ${u.module}</div>
      <h1>${esc(u.title)}</h1>
      <div class="meta"><span class="tag">⏱ ${u.hours} hours</span><span class="tag gold">📚 ${u.topics.length} topics</span>
        <span class="tag rose">❓ ${u.pyq.length + u.extra.length} questions</span>
        <button class="btn ${read[readKey] ? 'saved' : ''}" data-read="${esc(readKey)}" style="margin-left:auto">
          ${read[readKey] ? '✓ Completed' : 'Mark as completed'}</button></div>
    </div>

    <div class="toc">${u.topics.map((t, i) => `<a href="#/unit/${code}/${u.id}#topic-${esc(t.id)}">${i + 1}. ${esc(t.title.length > 26 ? t.title.slice(0, 25) + '…' : t.title)}</a>`).join('')}</div>

    <div class="t-actions print-actions"><button class="btn" type="button" data-print-page>▤ Download PDF / Print unit</button><a class="btn" href="#/videos?subject=${code}&amp;unit=${encodeURIComponent(u.id)}">▶ Unit video searches</a></div>
    <div class="section-title"><span class="bar"></span>📖 Topics — explained as per syllabus</div>
    ${u.topics.map((t, index) => topicHTML(t, code, u.id, u.topics, index)).join('')}

    <div class="section-title"><span class="bar"></span>🎯 Most Important Questions & Answers (PYQ pattern)</div>
    <p class="small muted" style="margin-top:-4px">Discussion of all question types that appear in board exams — MCQ, short answer, 2-mark & 6-mark subjective — drawn from previous year papers.</p>
    ${u.pyq.map(qaCard).join('') || '<div class="card muted">Coming soon…</div>'}

    <div class="section-title"><span class="bar"></span>🧪 Extra Revision Questions (exam point of view)</div>
    <p class="small muted" style="margin-top:-4px">Additional expected questions for last-minute revision — not directly from PYQ but repeatedly asked in similar forms.</p>
    ${u.extra.map(qaCard).join('') || '<div class="card muted">Coming soon…</div>'}

    <div class="t-actions" style="padding:18px 0 0">
      <button class="btn primary" data-ask-topic="${esc(u.title)}" data-subject="${esc(code)}">🤖 Ask AI about this unit</button>
      <a class="btn" href="#/practice/${code}">🎯 Practice MCQs</a>
      <a class="btn" href="#/pyq/${code}">📝 PYQ papers</a>
      ${prevNextUnit(code, u.no)}
    </div>`;
  }

  function prevNextUnit(code, no) {
    const co = getCourse(code);
    const prev = co.units.find(u => u.no === no - 1);
    const next = co.units.find(u => u.no === no + 1);
    let h = '';
    if (prev) h += `<a class="btn ghost" href="#/unit/${code}/${prev.id}">‹ U${prev.no}</a>`;
    if (next) h += `<a class="btn ghost" href="#/unit/${code}/${next.id}">U${next.no} ›</a>`;
    return h;
  }

  /* ---------- PYQ ---------- */
  let pyqFilter = { subject: 'all', year: 'all' };
  function pagePYQ() {
    const papers = (window.PYQ && window.PYQ.papers) || [];
    const subjects = ['all'].concat(Array.from(new Set(papers.map(p => p.subject))));
    const years = ['all'].concat(Array.from(new Set(papers.map(p => p.year))).sort().reverse());
    const list = papers.filter(p =>
      (pyqFilter.subject === 'all' || p.subject === pyqFilter.subject || theoryCodeOf(p.subject) === pyqFilter.subject) &&
      (pyqFilter.year === 'all' || p.year === pyqFilter.year));
    return `<div class="page-head"><h1>📝 Previous Year Questions</h1>
      <p>Board question papers (${papers.length} papers) — browse, filter and practise them year-wise.</p></div>
    <div class="filter-row">${subjects.map(s =>
      `<button type="button" class="chip ${pyqFilter.subject === s || (s !== 'all' && pyqFilter.subject === theoryCodeOf(s)) ? 'on' : ''}" data-pf="subject" data-v="${esc(s === 'all' ? s : theoryCodeOf(s))}" aria-pressed="${pyqFilter.subject === s || (s !== 'all' && pyqFilter.subject === theoryCodeOf(s))}">${s === 'all' ? 'All subjects' : esc(s)}</button>`).join('')}</div>
    <div class="filter-row">${years.map(y =>
      `<button type="button" class="chip ${pyqFilter.year === y ? 'on' : ''}" data-pf="year" data-v="${esc(y)}" aria-pressed="${pyqFilter.year === y}">${y === 'all' ? 'All years' : esc(y)}</button>`).join('')}</div>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">
      ${list.map(p => `<a class="paper-card" href="#/paper/${p.id}">
        <div class="p-top"><span class="tag ${p.fullMarks === 70 ? 'gold' : ''}">${esc(p.year)}</span>
          <span class="chip">${esc(p.subject)}</span></div>
        <h3>${esc(p.title)}</h3>
        <div class="p-meta"><span>🆔 ${esc(p.code || '—')}</span><span>💯 ${p.fullMarks} marks</span><span>⏱ ${esc(p.time)}</span></div>
      </a>`).join('') || '<div class="sr-empty">No papers match this filter.</div>'}
    </div>`;
  }

  function pagePaper(id) {
    const p = ((window.PYQ && window.PYQ.papers) || []).find(x => x.id === id);
    if (!p) return pageNotFound();
    return `<div class="page-head">
      <a class="btn ghost" href="#/pyq">‹ All papers</a>
      <h1 style="margin-top:10px">${esc(p.title)}</h1>
      <p>${esc(p.year)} · ${esc(p.subject)} · Paper code ${esc(p.code || '—')} · ${p.fullMarks} marks · ${esc(p.time)}</p>
      <button class="btn" type="button" data-print-page>▤ Download PDF / Print paper</button>
    </div>
    ${p.instructions ? `<div class="callout info"><b>📜 Instructions</b>${esc(p.instructions)}</div>` : ''}
    ${p.groups.map((g, gi) => `
      <div class="pyq-group">${esc(g.name)}</div>
      ${g.questions.map((q, i) => `<div class="pyq-q">
        <span class="marks">${q.marks ? esc(q.marks) : ''}</span>
        <span class="qn">${esc(q.n || (i + 1) + '.')}</span>${md(q.text)}
        ${q.sub && q.sub.length ? `<ol type="a">${q.sub.map(s => `<li>${md(s)}</li>`).join('')}</ol>` : ''}
        ${q.options ? `<ul>${q.options.map((o, oi) => `<li>${String.fromCharCode(97 + oi)}. ${md(o)}</li>`).join('')}</ul>${Number.isInteger(q.ans) && q.options[q.ans] != null ? `<button class="btn answer-toggle" type="button" data-pyq-answer="paper-answer-${esc(p.id)}-${gi}-${i}" aria-expanded="false" aria-controls="paper-answer-${esc(p.id)}-${gi}-${i}">Show stored answer</button><p class="paper-answer" id="paper-answer-${esc(p.id)}-${gi}-${i}" hidden>Answer in this dataset: <b>Option ${String.fromCharCode(65 + q.ans)}</b> — ${md(q.options[q.ans])}</p>` : ''}` : ''}
      </div>`).join('')}
    `).join('')}
    <div class="t-actions" style="padding-top:16px">
      <a class="btn primary" href="#/practice/${theoryCodeOf(p.subject)}">🎯 Practise MCQs on this subject</a>
      <button class="btn" data-ask-topic="previous year questions of ${esc(p.subject)}" data-subject="${theoryCodeOf(p.subject)}">🤖 Ask AI for solutions</button>
    </div>`;
  }
  function theoryCodeOf(subject) {
    const map = { 'C Programming': 'CST201', 'Computer Programming in C': 'CST201', 'Scripting Languages (Python)': 'CST203', 'Python': 'CST203', 'Data Structures': 'CST205', 'Data Structure': 'CST205', 'Computer System Organization': 'CST207', 'Computer Organisation & Architecture': 'CST207', 'Computer Organisation and Architecture': 'CST207', 'Algorithms': 'CST209' };
    return map[subject] || 'CST201';
  }

  /* ---------- Practice / Quiz ---------- */
  let quiz = null;
  function pagePractice(code) {
    const qz = window.QUIZ || {};
    if (code && qz[code]) { startQuiz(code, 'all', 10); return renderQuiz(); }
    return `<div class="page-head"><h1>🎯 Revision Practice</h1>
      <p>MCQ quizzes built from PYQ papers + extra exam-point questions. Instant feedback with explanations.</p></div>
    <div class="grid">
      ${THEORY.map(c => {
        const co = getCourse(c), s = SUBJECTS[c], n = (qz[c] || []).length;
        const best = store.get('best_' + c, null);
        return `<div class="card" style="--sc:${s.color};display:flex;gap:13px;align-items:center">
          <div class="sc-ico" style="width:46px;height:46px;border-radius:13px;display:grid;place-items:center;font-size:23px;background:color-mix(in srgb,${s.color} 14%,transparent)">${s.icon}</div>
          <div style="flex:1">
            <b style="font-size:15px">${esc(co.title)}</b>
            <div class="small muted">${n} MCQs available${best != null ? ` · best ${best}%` : ''}</div>
            <div style="display:flex;gap:7px;margin-top:8px;flex-wrap:wrap">
              <button class="btn primary" data-quiz="${c}" data-n="10">10 Qs</button>
              <button class="btn" data-quiz="${c}" data-n="20">20 Qs</button>
              <button class="btn ghost" data-quiz="${c}" data-n="all">All</button>
            </div>
          </div></div>`;
      }).join('')}
    </div>
    <div class="callout warn"><b>📌 How the board asks MCQs</b>
      ESE pattern: 15 MCQs set → 10 to be answered (1 mark each). From Jan 2024 the board also asks
      <b>1 mark for the answer + 1 mark for the correct explanation</b> — so read the explanations here carefully!</div>`;
  }

  function startQuiz(code, mode, n) {
    const bank = (window.QUIZ || {})[code] || [];
    let qs = bank.slice();
    if (mode !== 'all') qs = qs.filter(q => q.mode === mode);
    qs.sort(() => Math.random() - 0.5);
    if (n !== 'all') qs = qs.slice(0, +n);
    quiz = { code, qs, i: 0, score: 0, answered: false, results: [], t0: Date.now() };
  }

  function renderQuiz() {
    if (!quiz) return pagePractice();
    if (quiz.i >= quiz.qs.length) return renderQuizResult();
    const q = quiz.qs[quiz.i];
    const pct = Math.round((quiz.i / quiz.qs.length) * 100);
    return `<div class="page-head" style="margin-bottom:8px">
        <button class="btn ghost" data-exitquiz>‹ Exit quiz</button></div>
      <div class="quiz-top">
        <span class="qcount">Question ${quiz.i + 1} / ${quiz.qs.length}</span>
        <span class="quiz-timer" id="qTimer">⏱ 00:00</span>
        <span class="qcount" style="color:var(--ok)">Score: ${quiz.score}</span>
      </div>
      <div class="qbar"><i style="width:${pct}%"></i></div>
      <div class="card">
        <div style="font-size:16px;font-weight:700;line-height:1.55;margin-bottom:14px">${md(q.q)}</div>
        <div class="q-choices" id="qChoices">
          ${q.options.map((o, i) => `<button class="choice" data-c="${i}"><span class="k">${String.fromCharCode(65 + i)}</span><span>${md(o)}</span></button>`).join('')}
        </div>
        <div id="qExplain"></div>
      </div>
      <div class="t-actions" style="padding-top:14px">
        <button class="btn primary" id="qNext" ${quiz.answered ? '' : 'disabled'} style="${quiz.answered ? '' : 'opacity:.5'}">
          ${quiz.i + 1 === quiz.qs.length ? 'See result ›' : 'Next question ›'}</button>
      </div>`;
  }

  function renderQuizResult() {
    const pct = Math.round((quiz.score / quiz.qs.length) * 100);
    const prevBest = store.get('best_' + quiz.code, 0);
    if (pct > prevBest) store.set('best_' + quiz.code, pct);
    if (!quiz.recorded) { recordActivity({ type: 'quiz', id: quiz.code, at: Date.now() }); quiz.recorded = true; }
    const msg = pct >= 80 ? '🏆 Excellent! Exam-ready.' : pct >= 60 ? '👍 Good — revise the missed ones.' : pct >= 40 ? '💪 Fair — one more round will fix it.' : '📖 Keep studying, try again!';
    return `<div class="quiz-result card">
      <div class="result-ring" style="--pct:${pct}%"><span>${pct}%</span></div>
      <h2>${quiz.score} / ${quiz.qs.length} correct</h2>
      <p class="muted">${msg}</p>
      <div class="bm-actions" style="justify-content:center">
        <button class="btn primary" data-retry="${quiz.code}">🔄 Try again</button>
        <button class="btn" data-exitquiz>Other subjects</button>
        <a class="btn" href="#/subject/${quiz.code}">📖 Study this subject</a>
      </div>
    </div>
    <div class="t-actions print-actions"><button class="btn" type="button" data-print-page>▤ Save practice review as PDF</button></div>
    <div class="section-title"><span class="bar"></span>Review — with explanations</div>
    ${quiz.results.map((r, i) => `<div class="review-item">
      <div class="ri-head"><span class="st">${r.ok ? '✅' : '❌'}</span><b>Q${i + 1}. ${md(r.q)}</b></div>
      <div class="ans"><b>Your answer:</b> ${esc(r.your == null ? '—' : r.your)}</div>
      <div class="ans"><b>Correct:</b> ${esc(r.correct)}</div>
      ${r.exp ? `<div class="explain" style="margin-top:8px">💡 ${md(r.exp)}</div>` : ''}
    </div>`).join('')}`;
  }

  function answerQuiz(ci) {
    if (!quiz || quiz.answered) return;
    const q = quiz.qs[quiz.i];
    quiz.answered = true;
    const ok = ci === q.ans;
    if (ok) quiz.score++;
    quiz.results.push({ q: q.q, ok, your: q.options[ci], correct: q.options[q.ans], exp: q.exp || '' });
    $$('#qChoices .choice').forEach((b, i) => {
      b.disabled = true;
      if (i === q.ans) b.classList.add('correct');
      else if (i === ci) b.classList.add('wrong');
    });
    $('#qExplain').innerHTML = q.exp ? `<div class="explain"><b>${ok ? '🎉 Correct!' : '💡 Explanation:'}</b> ${md(q.exp)}</div>` : '';
    const nx = $('#qNext'); nx.disabled = false; nx.style.opacity = 1;
  }

  /* ---------- bookmarks ---------- */
  function pageBookmarks() {
    const ids = store.get('bm', []);
    const items = ids.map(id => {
      const [code, unitId, tid] = id.split('/');
      const co = getCourse(code); if (!co) return '';
      const u = co.units.find(x => x.id === unitId); if (!u) return '';
      const t = u.topics.find(x => x.id === tid); if (!t) return '';
      return `<article class="paper-card">
        <div class="p-top"><span class="tag">${code} · U${u.no}</span>
          <button class="btn ghost" type="button" data-unbm="${esc(id)}" aria-label="Remove ${esc(t.title)} from saved topics">Remove</button></div>
        <a class="saved-topic-link" href="#/unit/${code}/${unitId}#topic-${esc(tid)}"><h3>${esc(t.title)}</h3><div class="p-meta"><span>${esc(u.title)}</span></div></a></article>`;
    }).join('');
    return `<div class="page-head"><h1>🔖 Saved topics</h1><p>Topics you bookmarked for quick revision.</p></div>
      ${items || '<div class="sr-empty">No bookmarks yet.<br>Open any topic and tap 🔖 Save.</div>'}`;
  }

  /* ---------- syllabus video guide: topic-based searches, not unverifiable video claims ---------- */
  let videoFilter = { subject: 'all', unit: 'all', search: '', savedOnly: false };
  let renderedVideoRoute = null;
  function safeVideoList(key) { try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; } catch (_) { return []; } }
  function pageVideos(params) {
    const subjects = THEORY;
    if (params.has('subject')) videoFilter.subject = subjects.includes(params.get('subject')) ? params.get('subject') : 'all';
    if (params.has('unit')) videoFilter.unit = params.get('unit') || 'all';
    if (params.has('topic')) videoFilter.search = params.get('topic');
    const selectedCourse = videoFilter.subject !== 'all' ? getCourse(videoFilter.subject) : null;
    const units = selectedCourse ? selectedCourse.units : [];
    if (videoFilter.unit !== 'all' && selectedCourse && !units.some(u => u.id === videoFilter.unit)) videoFilter.unit = 'all';
    const saved = safeVideoList('pcst_videoBookmarks');
    const recent = safeVideoList('pcst_videoRecent');
    let rows = THEORY.flatMap(code => { const co = getCourse(code); return co.units.flatMap(u => u.topics.map(topic => ({ code, course: co, unit: u, topic, id: `${code}/${u.id}/${topic.id}` }))); });
    if (videoFilter.subject !== 'all') rows = rows.filter(row => row.code === videoFilter.subject);
    if (videoFilter.unit !== 'all') rows = rows.filter(row => row.unit.id === videoFilter.unit);
    if (videoFilter.search.trim()) { const query = videoFilter.search.toLowerCase(); rows = rows.filter(row => `${row.topic.title} ${row.unit.title} ${row.course.title}`.toLowerCase().includes(query)); }
    if (videoFilter.savedOnly) rows = rows.filter(row => saved.includes(row.id));
    const items = rows.map(row => { const query = `${row.topic.video || row.topic.title} ${row.course.title} ${row.unit.title} tutorial`; const url = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(query); return `<article class="video-topic card"><div class="video-meta"><span class="tag">${row.code}</span><span class="tag">Unit ${row.unit.no}</span><span class="video-type">YouTube search · results not individually verified</span></div><h3>${esc(row.topic.title)}</h3><p class="muted small">${esc(row.course.title)} · ${esc(row.unit.title)}</p><div class="video-actions"><a class="btn primary" data-video-open="${esc(row.id)}" href="${url}" target="_blank" rel="noopener noreferrer">Search YouTube for this topic ↗</a><button class="btn" type="button" data-video-save="${esc(row.id)}">${saved.includes(row.id) ? '★ Saved search' : '☆ Save search'}</button></div></article>`; }).join('');
    const recentRows = recent.map(id => { const [code, unitId, tid] = id.split('/'); const co = getCourse(code), u = co?.units.find(x => x.id === unitId), topic = u?.topics.find(x => x.id === tid); return topic ? `<li>${esc(topic.title)} · ${code}</li>` : ''; }).filter(Boolean).slice(0, 5).join('');
    return `<div class="page-head"><span class="eyebrow">SYLLABUS-ORGANIZED VIDEO GUIDE</span><h1>Learn with videos</h1><p>Browse course → unit → topic. Each link opens a clearly labeled YouTube search for the matching syllabus topic. No individual videos, channels, lengths or thumbnails are represented as verified.</p></div><section class="video-filters card" aria-label="Filter syllabus topics"><label>Subject<select id="videoSubject"><option value="all">All five subjects</option>${subjects.map(code => `<option value="${code}" ${videoFilter.subject === code ? 'selected' : ''}>${code} · ${esc(getCourse(code).title)}</option>`).join('')}</select></label><label>Unit<select id="videoUnit" ${selectedCourse ? '' : 'disabled'}><option value="all">All units</option>${units.map(u => `<option value="${u.id}" ${videoFilter.unit === u.id ? 'selected' : ''}>Unit ${u.no} · ${esc(u.title)}</option>`).join('')}</select></label><label class="video-query">Topic search<input id="videoSearch" type="search" value="${esc(videoFilter.search)}" placeholder="Search syllabus topics"></label><button type="button" class="btn ${videoFilter.savedOnly ? 'primary' : ''}" id="videoSavedOnly" aria-pressed="${videoFilter.savedOnly}">${videoFilter.savedOnly ? '★ Saved only' : '☆ Saved searches'}</button></section><p class="small muted">${rows.length} syllabus topics · Links open YouTube in a new tab. Review results yourself; quality and availability are controlled by YouTube.</p><div class="video-grid">${items || '<div class="sr-empty">No matching syllabus topics. Adjust your filters or save a search from a topic.</div>'}</div>${recentRows ? `<details class="card recent-videos"><summary>Recently opened topic searches</summary><ul>${recentRows}</ul></details>` : ''}`;
  }

  /* ---------- about / settings ---------- */
  function pageAbout() {
    const set = store.get('ai', { provider: 'local', key: '', model: '' });
    return `<div class="page-head"><h1>ℹ️ About & Settings</h1></div>
    <div class="card">
      <b>🤖 AI Assistant settings</b>
      <p class="small muted">The built-in syllabus retrieval works offline and does not use a generative AI backend. Optional direct provider calls require your own key and send prompts to that provider. Browser-stored keys are accessible to anyone with access to this browser profile and are not suitable for production secrets; use a secure server-side backend for production AI.</p>
      <div class="grid" style="gap:9px">
        <label class="small"><b>Provider</b>
          <select id="aiProvider" style="width:100%;padding:10px;border-radius:10px;border:1.5px solid var(--line);background:var(--surface2);color:var(--text);margin-top:5px">
            <option value="local" ${set.provider === 'local' ? 'selected' : ''}>📚 Built-in knowledge base (offline)</option>
            <option value="gemini" ${set.provider === 'gemini' ? 'selected' : ''}>✦ Google Gemini API</option>
            <option value="openai" ${set.provider === 'openai' ? 'selected' : ''}>◉ OpenAI-compatible API</option>
          </select></label>
        <label class="small"><b>API key</b>
          <input id="aiKey" type="password" placeholder="sk-… / AIza…" value="${esc(set.key || '')}"
            style="width:100%;padding:10px;border-radius:10px;border:1.5px solid var(--line);background:var(--surface2);color:var(--text);margin-top:5px"></label>
        <label class="small"><b>Model</b>
          <input id="aiModel" placeholder="e.g. gemini-2.0-flash  /  gpt-4o-mini" value="${esc(set.model || '')}"
            style="width:100%;padding:10px;border-radius:10px;border:1.5px solid var(--line);background:var(--surface2);color:var(--text);margin-top:5px"></label>
        <label class="small"><b>Custom base URL</b> <span class="muted">(OpenAI-compatible only)</span>
          <input id="aiBase" placeholder="https://api.openai.com/v1" value="${esc(set.base || '')}"
            style="width:100%;padding:10px;border-radius:10px;border:1.5px solid var(--line);background:var(--surface2);color:var(--text);margin-top:5px"></label>
        <button class="btn primary" id="aiSave">💾 Save AI settings</button>
      </div>
    </div>

    <div class="section-title"><span class="bar"></span>📚 About this app</div>
    <div class="card">
      <p><b>3rdSem Nexus (3SN)</b> — Your Complete Semester Learning Companion — is a study companion for the 3rd semester Diploma in Computer Science & Technology
      (also CST/CSE/CSWT/IT) under the West Bengal State Council of Technical & Vocational Education — Revised 2022 syllabus.</p>
      <ul style="padding-left:20px">
        <li>Chapter-wise <b>topic explanations</b> exactly as per the syllabus</li>
        <li>End-of-chapter <b>important Q&A discussion</b> covering every PYQ question type</li>
        <li><b>PYQ archive</b> — board papers from Dec 2017 to Jan 2024</li>
        <li><b>Extra revision questions</b> for exam-point preparation</li>
        <li><b>Practice quiz</b> with instant explanations</li>
        <li><b>Local study assistant</b> for syllabus retrieval and context-aware help</li>
        <li><b>Syllabus video guide</b> with direct topic-based YouTube searches; individual videos are not claimed as verified</li>
      </ul>
      <p class="small muted">📱 Install this web app from Home when your browser supports installation, or use the browser menu → “Add to Home screen”. The app shell and syllabus are cached for offline use once loaded.</p>
    </div>

    <div class="section-title"><span class="bar"></span>🧹 Data</div>
    <div class="card">
      <div class="bm-actions" style="margin-top:0">
        <button class="btn" id="clearBm">Clear bookmarks</button>
        <button class="btn" id="clearProg">Clear progress</button>
        <button class="btn" id="clearQuiz">Clear quiz scores</button>
      </div>
    </div>`;
  }

  function pageNotFound() {
    return `<div class="sr-empty" style="padding-top:70px"><div style="font-size:50px">🧭</div>
      <h2>Page not found</h2><a class="btn primary" href="#/">Go home</a></div>`;
  }

  /* ================= search ================= */
  function buildSearchIndex() {
    if (window._sidx) return window._sidx;
    const idx = [];
    THEORY.forEach(c => {
      const co = getCourse(c); if (!co) return;
      idx.push({ type: 'subject', title: co.title, text: co.title + ' ' + co.aim.join(' '), href: '#/subject/' + c, sub: c });
      co.units.forEach(u => {
        idx.push({ type: 'unit', title: 'U' + u.no + ': ' + u.title, text: u.title + ' ' + u.topics.map(t => t.title).join(' '), href: '#/unit/' + c + '/' + u.id, sub: c + ' · Unit ' + u.no });
        u.topics.forEach(t => {
          const plain = (t.body || []).map(b => Array.isArray(b[1]) ? b[1].join(' ') : String(b[1] || '')).join(' ');
          idx.push({ type: 'topic', title: t.title, text: t.title + ' ' + plain.slice(0, 2500), href: '#/unit/' + c + '/' + u.id + '#topic-' + t.id, sub: c + ' · U' + u.no + ' · ' + u.title });
        });
        u.pyq.concat(u.extra).forEach((q, qi) => {
          idx.push({ type: 'question', title: q.q, text: q.q + ' ' + (Array.isArray(q.a) ? q.a.join(' ') : q.a), href: '#/unit/' + c + '/' + u.id, sub: c + ' · U' + u.no + ' · Q&A' });
        });
      });
    });
    ((window.PYQ && window.PYQ.papers) || []).forEach(p => {
      const qs = p.groups.flatMap(g => g.questions.map(q => q.text + ' ' + (q.sub || []).join(' ')));
      idx.push({ type: 'pyq', title: p.title + ' (' + p.year + ')', text: p.title + ' ' + p.subject + ' ' + qs.join(' '), href: '#/paper/' + p.id, sub: p.year + ' · ' + p.subject });
    });
    window._sidx = idx;
    return idx;
  }

  function runSearch(q) {
    const box = $('#searchResults');
    q = q.trim().toLowerCase();
    if (q.length < 2) { box.innerHTML = '<div class="sr-empty">Type at least 2 characters…</div>'; return; }
    const terms = q.split(/\s+/);
    const hits = buildSearchIndex().map(it => {
      const t = (it.title + ' ' + it.sub).toLowerCase(), full = (it.title + ' ' + it.sub + ' ' + it.text).toLowerCase();
      let sc = 0;
      terms.forEach(tm => {
        if (t.includes(tm)) sc += 5;
        else if (full.includes(tm)) sc += 2;
      });
      return { it, sc };
    }).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 30);
    box.innerHTML = hits.length ? hits.map(({ it }) => `
      <a class="sr-item" href="${it.href}" data-close-search>
        <div class="sr-type">${esc(it.type)}</div>
        <h4>${esc(it.title)}</h4><p>${esc(it.sub)}</p></a>`).join('')
      : `<div class="sr-empty">No results for “${esc(q)}”.<br><small>Try a topic name, e.g. “AVL tree”, “storage class”, “Booth algorithm”.</small></div>`;
  }

  /* ================= router ================= */
  function parseHash() {
    const h = location.hash.replace(/^#/, '') || '/';
    const anchorAt = h.indexOf('#topic-');
    const anchor = anchorAt >= 0 ? h.slice(anchorAt + 1) : '';
    const route = anchorAt >= 0 ? h.slice(0, anchorAt) : h;
    const [path, query] = route.split('?');
    const parts = path.split('/').filter(Boolean);
    return { parts, anchor, query: new URLSearchParams(query || '') };
  }

  function render() {
    const { parts, anchor } = parseHash();
    if (parts[0] !== 'practice') quiz = null;
    if (parts[0] !== 'videos') renderedVideoRoute = null;
    let html, navKey = 'home';
    const onTopicAnchor = !!anchor;

    if (parts.length === 0) { html = pageHome(); navKey = 'home'; }
    else if (parts[0] === 'subjects') { html = pageSubjects(); navKey = 'subjects'; }
    else if (parts[0] === 'subject') { html = pageSubject(parts[1]); navKey = 'subjects'; }
    else if (parts[0] === 'unit') { html = pageUnit(parts[1], parts[2]); navKey = 'subjects'; }
    else if (parts[0] === 'pyq' && parts[1] && parts[1].length > 2 && !/^CST\d+$/i.test(parts[1])) { html = pagePaper(parts[1]); navKey = 'pyq'; }
    else if (parts[0] === 'paper') { html = pagePaper(parts[1]); navKey = 'pyq'; }
    else if (parts[0] === 'pyq') { if (parts[1]) pyqFilter.subject = parts[1]; html = pagePYQ(); navKey = 'pyq'; }
    else if (parts[0] === 'practice') {
      if (parts[1]) html = pagePractice(parts[1]);
      else if (quiz) html = renderQuiz();
      else html = pagePractice();
      navKey = 'practice';
    }
    else if (parts[0] === 'assistant') { navKey = 'assistant'; html = pageHome(); openChat(); }
    else if (parts[0] === 'bookmarks') { html = pageBookmarks(); navKey = 'bookmarks'; }
    else if (parts[0] === 'about') { html = pageAbout(); navKey = 'about'; }
    else if (parts[0] === 'videos') { const routeHash = location.hash; html = pageVideos(routeHash === renderedVideoRoute ? new URLSearchParams() : parseHash().query); renderedVideoRoute = routeHash; navKey = 'videos'; }
    else html = pageNotFound();

    app.innerHTML = html;
    $$('.sidenav a, .bottomnav a').forEach(a => a.classList.toggle('active', a.dataset.nav === navKey));
    $('#btnBack').hidden = parts.length === 0;
    document.title = pageTitle(parts) + ' — 3rdSem Nexus';

    if (!onTopicAnchor) window.scrollTo(0, 0);
    else {
      const id = anchor;
      setTimeout(() => { const el = document.getElementById(id); if (el) { el.open = true; el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, 60);
    }
    if (parts[0] === 'practice' && quiz) startTimer();
  }

  function pageTitle(parts) {
    if (!parts.length) return 'Home';
    if (parts[0] === 'subject' || parts[0] === 'unit') { const c = getCourse(parts[1]); return c ? c.title : 'Study'; }
    if (parts[0] === 'pyq') return 'PYQ Papers';
    if (parts[0] === 'paper') { const paper = ((window.PYQ && window.PYQ.papers) || []).find(item => item.id === parts[1]); return paper ? paper.title : 'Question paper'; }
    if (parts[0] === 'practice') return 'Practice Quiz';
    if (parts[0] === 'assistant') return 'AI Assistant';
    if (parts[0] === 'bookmarks') return 'Saved';
    if (parts[0] === 'about') return 'About';
    if (parts[0] === 'videos') return 'Syllabus Video Guide';
    if (parts[0] === 'subjects') return 'Subjects';
    return '3rdSem Nexus';
  }

  let timerH = null;
  function startTimer() {
    clearInterval(timerH);
    const el = $('#qTimer'); if (!el || !quiz) return;
    timerH = setInterval(() => {
      const e = $('#qTimer'); if (!e) { clearInterval(timerH); return; }
      const s = Math.floor((Date.now() - quiz.t0) / 1000);
      e.textContent = '⏱ ' + String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    }, 1000);
  }

  /* ================= events ================= */
  document.addEventListener('change', e => { if (e.target.id === 'videoSubject') { videoFilter.subject = e.target.value; videoFilter.unit = 'all'; render(); } if (e.target.id === 'videoUnit') { videoFilter.unit = e.target.value; render(); } });
  document.addEventListener('input', e => { if (e.target.id === 'videoSearch') { videoFilter.search = e.target.value; render(); const input = $('#videoSearch'); input.focus(); input.setSelectionRange(input.value.length, input.value.length); } });
  document.addEventListener('click', e => { if (e.target.closest('#videoSavedOnly')) { videoFilter.savedOnly = !videoFilter.savedOnly; render(); } });
  document.addEventListener('click', e => {
    const t = e.target;

    const videoOpen = t.closest('[data-video-open]');
    if (videoOpen) { const rec = safeVideoList('pcst_videoRecent'); const id = videoOpen.dataset.videoOpen; localStorage.setItem('pcst_videoRecent', JSON.stringify([id, ...rec.filter(x => x !== id)].slice(0, 12))); }
    const videoSave = t.closest('[data-video-save]');
    if (videoSave) { const id = videoSave.dataset.videoSave; const saved = safeVideoList('pcst_videoBookmarks'); const next = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id]; localStorage.setItem('pcst_videoBookmarks', JSON.stringify(next)); toast(next.includes(id) ? 'Saved video search' : 'Removed saved search'); render(); return; }
    const printButton = t.closest('[data-print-page], [data-print-target]');
    if (printButton) { const target = printButton.dataset.printTarget ? document.getElementById(printButton.dataset.printTarget) : $('#app'); if (!target) return; $$('.print-target').forEach(el => el.classList.remove('print-target')); target.classList.add('print-target'); document.body.dataset.printScope = '1'; const meta = $('#printMeta'); meta.innerHTML = `<b>3rdSem Nexus · 3SN</b><span>${esc(document.title.replace(' — 3rdSem Nexus',''))} · Saved ${new Date().toLocaleString()}</span>`; meta.hidden = false; window.print(); setTimeout(() => { delete document.body.dataset.printScope; target.classList.remove('print-target'); meta.hidden = true; }, 1200); return; }
    if (t.id === 'installApp') { const prompt = window.nexusInstallPrompt; if (!prompt) { toast('Use your browser menu → “Install app” or “Add to Home screen”.'); return; } prompt.prompt(); prompt.userChoice.then(choice => { if (choice.outcome === 'accepted') toast('3SN install started'); window.nexusInstallPrompt = null; }); return; }
    const qa = t.closest('[data-qa] .q');
    if (qa) { const card = qa.closest('.qa-card'); card.classList.toggle('open'); qa.setAttribute('aria-expanded', card.classList.contains('open')); qa.querySelector('.toggle').textContent = card.classList.contains('open') ? 'Hide ▾' : 'View ▸'; return; }

    const answerToggle = t.closest('[data-pyq-answer]');
    if (answerToggle) {
      const answer = document.getElementById(answerToggle.dataset.pyqAnswer);
      if (answer) { answer.hidden = !answer.hidden; answerToggle.setAttribute('aria-expanded', String(!answer.hidden)); answerToggle.textContent = answer.hidden ? 'Show stored answer' : 'Hide stored answer'; }
      return;
    }

    const bm = t.closest('[data-bookmark]');
    if (bm) {
      const id = bm.dataset.bookmark; let list = store.get('bm', []);
      if (list.includes(id)) { list = list.filter(x => x !== id); bm.classList.remove('saved'); bm.innerHTML = '🔖 Save'; toast('Removed from saved'); }
      else { list.push(id); bm.classList.add('saved'); bm.innerHTML = '🔖 Saved'; toast('Topic saved 🔖'); }
      bm.setAttribute('aria-pressed', String(list.includes(id)));
      store.set('bm', list); return;
    }
    const done = t.closest('[data-topic-done]');
    if (done) {
      const id = done.dataset.topicDone, state = store.get('topicDone', {});
      state[id] = !state[id]; store.set('topicDone', state);
      if (state[id]) recordActivity({ type: 'topic', id });
      render(); toast(state[id] ? 'Topic marked complete ✓' : 'Topic marked incomplete'); return;
    }
    const unbm = t.closest('[data-unbm]');
    if (unbm) { const id = unbm.dataset.unbm; store.set('bm', store.get('bm', []).filter(x => x !== id)); render(); toast('Removed'); return; }

    const rd = t.closest('[data-read]');
    if (rd) {
      const k = rd.dataset.read; const read = store.get('read', {});
      read[k] = !read[k]; store.set('read', read); if (read[k]) recordActivity({ type: 'unit', id: k }); render();
      toast(read[k] ? 'Marked as completed ✓' : 'Marked incomplete'); return;
    }

    const ask = t.closest('[data-ask-topic]');
    if (ask) { openChat(ask.dataset.askTopic, ask.dataset.subject); return; }

    const pf = t.closest('[data-pf]');
    if (pf) { pyqFilter[pf.dataset.pf] = pf.dataset.v; render(); return; }

    const qz = t.closest('[data-quiz]');
    if (qz) { startQuiz(qz.dataset.quiz, 'all', qz.dataset.n === 'all' ? 'all' : +qz.dataset.n); render(); return; }

    const exitq = t.closest('[data-exitquiz]');
    if (exitq) { quiz = null; render(); return; }

    const retry = t.closest('[data-retry]');
    if (retry) { startQuiz(retry.dataset.retry, 'all', 10); render(); return; }

    if (t.id === 'qNext' && quiz && quiz.answered) { quiz.i++; quiz.answered = false; render(); startTimer(); return; }
    const ch = t.closest('.choice');
    if (ch && quiz && !quiz.answered && $('#qChoices')) { answerQuiz(+ch.dataset.c); return; }

    if (t.closest('[data-close-search]')) closeSearch();

    if (t.id === 'aiSave') {
      store.set('ai', {
        provider: $('#aiProvider').value, key: $('#aiKey').value.trim(),
        model: $('#aiModel').value.trim(), base: $('#aiBase').value.trim()
      });
      toast('AI settings saved ✓'); return;
    }
    if (t.id === 'clearBm') { store.set('bm', []); if (parseHash().parts[0] === 'bookmarks') render(); toast('Bookmarks cleared'); return; }
    if (t.id === 'clearProg') { store.set('read', {}); store.set('topicDone', {}); store.set('activity', []); render(); toast('Study progress cleared'); return; }
    if (t.id === 'clearQuiz') { THEORY.forEach(c => { try { localStorage.removeItem('pcst_best_' + c); } catch (e) {} }); render(); toast('Quiz scores cleared'); return; }
    if (t.id === 'openAssistant') { openChat(); return; }
  });

  /* search UI */
  function openSearch() { $('#searchOverlay').hidden = false; $('#searchInput').focus(); runSearch($('#searchInput').value); }
  function closeSearch() { if ($('#searchOverlay').hidden) return; $('#searchOverlay').hidden = true; $('#btnSearch').focus(); }
  $('#btnSearch').onclick = openSearch;
  $('#btnSearchClose').onclick = closeSearch;
  $('#searchInput').addEventListener('input', e => runSearch(e.target.value));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeSearch(); closeChat(); }
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
  });

  /* theme */
  const theme = store.get('theme', window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = theme;
  $('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#0d1827' : '#183B66');
  $('#btnTheme').onclick = () => {
    const cur = document.documentElement.dataset.theme;
    const nxt = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nxt; store.set('theme', nxt);
    $('meta[name="theme-color"]').setAttribute('content', nxt === 'dark' ? '#0d1827' : '#183B66');
    $('#btnTheme').textContent = nxt === 'dark' ? '☀' : '☾';
    $('#btnTheme').setAttribute('aria-label', nxt === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  };
  $('#btnTheme').textContent = theme === 'dark' ? '☀' : '☾';
  $('#btnTheme').setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');

  $('#btnBack').onclick = () => { if (location.hash && location.hash !== '#/') location.hash = '#/'; else history.back(); };

  /* chat wiring */
  function openChat(prefill, subject) {
    $('#chatPanel').hidden = false; $('#chatFab').classList.add('hide'); $('#chatFab').setAttribute('aria-expanded', 'true');
    const aiSettings = store.get('ai', { provider: 'local' });
    const remoteConfigured = aiSettings.provider && aiSettings.provider !== 'local' && !!(aiSettings.key || '').trim();
    $('#chatContextLabel').textContent = (remoteConfigured ? 'Your configured API · ' : 'Local syllabus assistant · ') + 'Full syllabus context';
    if (subject) window.Assistant.setContext(subject);
    if (prefill) { $('#chatText').value = prefill; $('#chatForm').requestSubmit(); }
    else if (!window.Assistant.started()) window.Assistant.greet();
    setTimeout(() => { if (!prefill) $('#chatText').focus(); }, 80);
  }
  function closeChat() { $('#chatPanel').hidden = true; $('#chatFab').classList.remove('hide'); $('#chatFab').setAttribute('aria-expanded', 'false'); $('#chatFab').focus(); }
  $('#chatFab').onclick = () => openChat();
  $('#chatClose').onclick = closeChat;
  $('#chatCtxBtn').onclick = () => window.Assistant.toggleContextMenu();
  $('#chatCopy').onclick = () => window.Assistant.copyLatest();
  $('#chatClear').onclick = () => window.Assistant.clearChat();
  $('#chatForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#chatText').value.trim(); if (!v) return;
    $('#chatText').value = ''; window.Assistant.send(v);
  });

  window.addEventListener('hashchange', render);
  window.PolyCST = { render, toast, store, SUBJECTS, THEORY, getCourse, md, esc };

  /* boot */
  render();
  setTimeout(() => $('#splash').classList.add('hide'), 700);
  setTimeout(() => { const s = $('#splash'); if (s) s.remove(); }, 1400);
})();
