/* 3rdSem Nexus — AI Study Assistant
   Default: offline retrieval over the built-in syllabus knowledge base.
   Optional: user-supplied Gemini / OpenAI-compatible API key (stored in localStorage only). */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  let context = null;          // {code, unitId?} or null = full syllabus
  let chatStarted = false;
  let busy = false;

  /* ---------- knowledge base ---------- */
  let KB = null;
  function buildKB() {
    if (KB) return KB;
    KB = [];
    ['CST201', 'CST203', 'CST205', 'CST207', 'CST209'].forEach(code => {
      const co = window[code]; if (!co) return;
      co.units.forEach(u => {
        u.topics.forEach(t => {
          const plain = (t.body || []).map(b => {
            if (b[0] === 'table' && b[1] && b[1].rows) {
              return (b[1].head || []).concat.apply([], b[1].rows).join(' ');
            }
            if (Array.isArray(b[1])) return b[1].join(' ');
            return String(b[1] || '');
          }).join(' ');
          KB.push({
            code, unitId: u.id, unitNo: u.no, unitTitle: u.title,
            title: t.title, text: plain, video: t.video || t.title
          });
        });
        u.pyq.concat(u.extra).forEach(q => {
          KB.push({
            code, unitId: u.id, unitNo: u.no, unitTitle: u.title,
            title: q.q, text: (Array.isArray(q.a) ? q.a.join(' ') : String(q.a || '')),
            isQA: true
          });
        });
      });
    });
    return KB;
  }

  const STOP = new Set(('a an the and or of in on to for with is are was were be been it this that these those as by from at we you i he she they not no but if then else can could should would will shall do does did have has had what which who whom whose when where why how all any some more most other into over under again further once here there own same so than too very just about between both each few many much such nor only same own so also per etc use used using data structure program programming code'.split(' ')));
  const norm = s => s.toLowerCase().replace(/[^a-z0-9+ ]/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w));
  const stem = w => w.length > 4 ? w.replace(/(ing|ers|er|es|ed|s)$/,'') : w;

  function score(entry, terms) {
    const title = entry.title.toLowerCase();
    const body = entry.text.toLowerCase();
    let sc = 0;
    terms.forEach(t => {
      if (title.includes(t)) sc += 6;
      const st = stem(t);
      if (title.includes(st)) sc += 3;
      const cnt = body.split(t).length - 1;
      if (cnt) sc += Math.min(cnt, 6);
      else if (body.includes(st)) sc += 1;
    });
    return sc;
  }

  function search(q, limit) {
    const terms = norm(q); if (!terms.length) return [];
    let pool = buildKB();
    if (context && context.code) {
      const inCtx = pool.filter(e => e.code === context.code && (!context.unitId || e.unitId === context.unitId));
      if (inCtx.length) pool = inCtx;
    }
    return pool.map(e => ({ e, s: score(e, terms) }))
      .filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, limit || 4).map(x => x.e);
  }

  function clip(text, n) {
    text = text.replace(/\s+/g, ' ').trim();
    if (text.length <= n) return text;
    const cut = text.slice(0, n);
    const dot = cut.lastIndexOf('. ');
    return (dot > n * 0.5 ? cut.slice(0, dot + 1) : cut + ' …');
  }

  function videoLink(q) {
    return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q + ' animated explanation tutorial');
  }

  /* ---------- local answer generation ---------- */
  function localAnswer(q) {
    const hits = search(q, 4);
    if (!hits.length) {
      return `I couldn't find that in the loaded syllabus knowledge-base. 🤔\n\nTry:\n• a topic name (e.g. "circular queue", "storage classes", "pipelining")\n• a subject (e.g. "pointers in C", "Dijkstra algorithm")\n• or switch to an AI API in ⚙️ About & Settings for open-ended answers.`;
    }
    const top = hits[0];
    let out = `**${top.title}**\n(${top.code} · Unit ${top.unitNo}: ${top.unitTitle})\n\n`;
    out += clip(top.text, 900) + '\n';
    if (hits.length > 1) {
      out += '\n**Related:**\n' + hits.slice(1).map(h => `• ${h.title} — U${h.unitNo} ${h.unitTitle}`).join('\n');
    }
    out += `\n\n🎬 Want animated videos? → [Search YouTube](${videoLink(top.video || top.title)})`;
    if (context && context.code) out += `\n📌 You're asking in the *${window[context.code] ? window[context.code].title : context.code}* context.`;
    return out;
  }

  /* ---------- generative providers ---------- */
  function systemPrompt() {
    const co = context && context.code ? window[context.code] : null;
    let s = 'You are the local study assistant inside "3rdSem Nexus", an offline-friendly study app for 3rd semester West Bengal Polytechnic Diploma students (Computer Science & Technology, Revised 2022 WBSCTE syllabus). ' +
      'Subjects: CST201 Computer Programming in C, CST203 Scripting Languages (Python), CST205 Data Structures, CST207 Computer System Organization, CST209 Algorithms. ' +
      'Answer in clear, exam-oriented English: short definition first, then key points as bullets, formulas/algorithms where relevant, and finish with a "Exam tip" line mentioning how the board usually asks it (MCQ / 2-mark / 6-mark). ' +
      'Keep answers under 250 words unless asked for detail. Use simple language suitable for diploma students.';
    if (co) s += ` The student is currently studying ${co.title} (${co.code}).`;
    if (context && context.unitId && co) {
      const u = co.units.find(x => x.id === context.unitId);
      if (u) s += ` Focus on Unit ${u.no}: ${u.title}.`;
    }
    return s;
  }

  function contextPassage(q) {
    const hits = search(q, 5);
    if (!hits.length) return '';
    return '\n\nRelevant syllabus content (use as source of truth):\n' +
      hits.map(h => `- [${h.code} U${h.unitNo} ${h.unitTitle}] ${h.title}: ${clip(h.text, 500)}`).join('\n');
  }

  async function generativeAnswer(q) {
    const set = window.PolyCST.store.get('ai', { provider: 'local', key: '', model: '', base: '' });
    const key = (set.key || '').trim();
    if (!set.key) throw new Error('no-key');

    const messages = [
      { role: 'system', content: systemPrompt() },
      { role: 'user', content: q + contextPassage(q) }
    ];

    if (set.provider === 'gemini') {
      const model = set.model || 'gemini-2.0-flash';
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: systemPrompt() }] },
          contents: [{ role: 'user', parts: [{ text: q + contextPassage(q) }] }]
        })
      });
      if (!r.ok) throw new Error('API error ' + r.status);
      const j = await r.json();
      const txt = j.candidates && j.candidates[0] && j.candidates[0].content &&
        j.candidates[0].content.parts.map(p => p.text || '').join('');
      if (!txt) throw new Error('empty');
      return txt;
    }

    // OpenAI-compatible (OpenAI, Groq, OpenRouter, LM Studio, Ollama …)
    const base = (set.base || 'https://api.openai.com/v1').replace(/\/$/, '');
    const model = set.model || 'gpt-4o-mini';
    const r = await fetch(base + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
      body: JSON.stringify({ model, messages, temperature: 0.4 })
    });
    if (!r.ok) throw new Error('API error ' + r.status);
    const j = await r.json();
    const txt = j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content;
    if (!txt) throw new Error('empty');
    return txt;
  }

  /* ---------- chat UI ---------- */
  function started() { return chatStarted; }

  function greet() {
    chatStarted = true;
    addBot('👋 **Welcome to 3rdSem AI.**\n\nBy default I search the built-in 3rd-sem syllabus and Q&A locally; that is retrieval, not a hosted generative AI service. If you configure your own provider in About & Settings, your prompts are sent directly to that provider.\n\nTry a question below, or choose a suggestion.');
  }

  function addBot(mdText, raw) {
    const body = $('#chatBody');
    const d = document.createElement('div');
    d.className = 'msg bot';
    d.innerHTML = renderMD(mdText);
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
    return d;
  }
  function addUser(text) {
    const body = $('#chatBody');
    const d = document.createElement('div');
    d.className = 'msg user'; d.textContent = text;
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
  }
  function thinking() {
    const body = $('#chatBody');
    const d = document.createElement('div');
    d.className = 'msg bot thinking'; d.setAttribute('role', 'status'); d.setAttribute('aria-label', 'Assistant is preparing an answer');
    d.innerHTML = '<i></i><i></i><i></i> thinking…';
    body.appendChild(d); body.scrollTop = body.scrollHeight;
    return d;
  }
  function renderMD(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
      .replace(/\*(.+?)\*/g, '<i>$1</i>')
      .replace(/\[((?:.|\n)+?)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/`(.+?)`/g, '<code style="background:var(--surface);padding:1px 5px;border-radius:5px">$1</code>')
      .replace(/\n/g, '<br>');
  }

  const SUGGEST = [
    'Explain the syllabus of this semester',
    'What are storage classes in C?',
    'Difference between array and linked list?',
    'How does AVL tree work?',
    'Explain Booth\'s algorithm',
    'What is a decorator in Python?',
    'Find videos for Binary Search'
  ];
  function renderSuggest() {
    $('#chatSuggest').innerHTML = SUGGEST.map(s => `<button type="button">${esc(s)}</button>`).join('');
    $('#chatSuggest').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      send(b.textContent);
    };
  }

  async function send(text) {
    if (busy) return;
    busy = true; chatStarted = true;
    addUser(text);
    const th = thinking();
    try {
      const set = window.PolyCST.store.get('ai', { provider: 'local' });
      let answer;
      if (set.provider && set.provider !== 'local' && set.key) {
        try { answer = await generativeAnswer(text); }
        catch (err) {
          answer = localAnswer(text) + `\n\n⚠️ *Live AI failed (${esc(err.message)}). Showing built-in answer instead — check your API key/model in About & Settings.*`;
        }
      } else {
        await new Promise(r => setTimeout(r, 350 + Math.random() * 400));
        answer = localAnswer(text);
      }
      th.remove();
      addBot(answer);
    } catch (e) {
      th.remove();
      addBot('Sorry, something went wrong: ' + esc(e.message));
    }
    busy = false;
  }

  /* video finder special-case */
  const origSend = send;
  async function sendWrapped(text) {
    if (/video|animation|animated|youtube/i.test(text) && !/^https?:/.test(text)) {
      const topic = text.replace(/(find|show|give|me|videos?|animated?|animations?|youtube|for|of|on)/gi, '').trim() || text;
      addUser(text);
      const th = thinking();
      await new Promise(r => setTimeout(r, 350));
      th.remove();
      const link = videoLink(topic);
      const hits = search(topic, 3);
      let ans = `🎬 **Video finder — “${esc(topic)}”**\n\n`;
      ans += `Open a fresh YouTube search with the best query:\n👉 [Watch animated tutorials](${link})\n\n`;
      if (hits.length) ans += 'Suggested search terms from your syllabus:\n' + hits.map(h => `• \`${h.video || h.title}\``).join('\n') + '\n\n';
      ans += '💡 *Tip: add “animation” or “+ gate/polytechnic notes” to the query for short exam-focused clips.*';
      addBot(ans);
      return;
    }
    return origSend(text);
  }

  async function copyLatest() {
    const messages = Array.from($('#chatBody').querySelectorAll('.msg.bot:not(.thinking)'));
    const latest = messages[messages.length - 1];
    if (!latest) { window.PolyCST.toast('There is no answer to copy yet'); return; }
    try {
      await navigator.clipboard.writeText(latest.innerText || latest.textContent);
      window.PolyCST.toast('Latest answer copied');
    } catch (_) {
      const helper = document.createElement('textarea'); helper.value = latest.innerText || latest.textContent;
      helper.setAttribute('readonly', ''); helper.style.position = 'fixed'; helper.style.opacity = '0';
      document.body.appendChild(helper); helper.select();
      let copied = false;
      try { copied = typeof document.execCommand === 'function' && document.execCommand('copy'); } catch (_) { copied = false; }
      helper.remove();
      window.PolyCST.toast(copied ? 'Latest answer copied' : 'Clipboard access is unavailable');
    }
  }
  function clearChat() {
    if (busy) return;
    if (!window.confirm('Clear this conversation? This cannot be undone.')) return;
    $('#chatBody').replaceChildren(); chatStarted = false; greet();
    window.PolyCST.toast('Conversation cleared');
  }

  /* context menu */
  function toggleContextMenu() {
    const m = $('#chatCtxMenu');
    if (!m.hidden) { m.hidden = true; return; }
    const items = [{ v: null, label: '🌐 Full syllabus (all subjects)' }];
    ['CST201', 'CST203', 'CST205', 'CST207', 'CST209'].forEach(c => {
      const co = window[c]; if (!co) return;
      items.push({ v: c, label: `${co.title} — whole subject` });
      co.units.forEach(u => items.push({ v: c + '/' + u.id, label: ` └ U${u.no}: ${u.title}`, unit: true }));
    });
    m.innerHTML = items.map(it => {
      const cur = contextLabelValue();
      return `<button data-ctx="${it.v || ''}" class="${String(it.v) === String(cur) ? 'on' : ''}">${esc(it.label)}</button>`;
    }).join('');
    m.hidden = false;
    m.onclick = e => {
      const b = e.target.closest('[data-ctx]'); if (!b) return;
      const v = b.dataset.ctx;
      if (!v) setContext(null);
      else { const [c, u] = v.split('/'); setContext(c, u); }
      m.hidden = true;
    };
  }
  function contextLabelValue() { return context ? (context.unitId ? context.code + '/' + context.unitId : context.code) : ''; }
  function setContext(code, unitId) {
    if (!code) context = null;
    else context = { code, unitId: unitId || null };
    let label = 'Full syllabus context';
    if (context && window[context.code]) {
      label = window[context.code].title;
      if (context.unitId && window[context.code].units) {
        const u = window[context.code].units.find(x => x.id === context.unitId);
        if (u) label += ' › U' + u.no + ' ' + u.title;
      }
    }
    const settings = window.PolyCST.store.get('ai', { provider: 'local' });
    const remoteConfigured = settings.provider && settings.provider !== 'local' && !!(settings.key || '').trim();
    $('#chatContextLabel').textContent = (remoteConfigured ? 'Your configured API · ' : 'Local syllabus assistant · ') + label;
    window.PolyCST.toast('Context: ' + label);
  }

  window.Assistant = {
    started, greet, send: sendWrapped, toggleContextMenu, setContext,
    search: q => search(q, 4), copyLatest, clearChat
  };

  document.addEventListener('DOMContentLoaded', renderSuggest);
  if (document.readyState !== 'loading') renderSuggest();
})();
