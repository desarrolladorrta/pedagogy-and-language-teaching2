/* =============================================================
   RED · The History of TEFL — behaviour
   No dependencies. Progressive, keyboard-accessible.
   ============================================================= */
(function () {
  'use strict';

  const D = window.RED;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || document).querySelectorAll(s));
  const ERA_VAR = { classical: '--era-a', reform: '--era-b', esl: '--era-c', tefl: '--era-d', digital: '--era-e' };
  const TONE_VAR = { a: '--era-a', b: '--era-b', c: '--era-c', d: '--era-d', e: '--era-e' };
  const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
  const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================================================
     1. Shell — reveal, progress, nav, drawer, to-top
     ============================================================ */
  function observeReveals(root) {
    const items = $$('.reveal', root || document).filter((el) => !el.dataset.obs);
    if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach((el) => { el.dataset.obs = '1'; io.observe(el); });
  }

  function shell() {
    const bar = $('#progressBar');
    const toTop = $('#toTop');
    const links = $$('#nav a');
    const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
    let tick = false;

    function onScroll() {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
      if (toTop) toTop.classList.toggle('is-on', y > 640);

      let current = -1;
      sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= 140) current = i; });
      links.forEach((a, i) => a.classList.toggle('is-active', i === current));
      tick = false;
    }
    window.addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();

    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

    const burger = $('#burger'), drawer = $('#drawer');
    function setDrawer(open) {
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      drawer.classList.toggle('is-open', open);
      document.body.classList.toggle('is-locked', open);
    }
    burger.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'));
    $$('a', drawer).forEach((a) => a.addEventListener('click', () => setDrawer(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && drawer.classList.contains('is-open')) { setDrawer(false); burger.focus(); } });

    const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  }

  /* ============================================================
     2. Hero spine
     ============================================================ */
  function hero() {
    const el = $('#spine'); if (!el) return;
    el.innerHTML = D.ERAS.map((e) =>
      '<div class="spine__i" style="--c:var(' + ERA_VAR[e.id] + ')">' +
        '<i>' + esc(e.span) + '</i>' +
        '<b>' + esc(e.title) + '</b>' +
      '</div>'
    ).join('');
  }

  /* ============================================================
     3. Era explorer (tablist)
     ============================================================ */
  function eras() {
    const rail = $('#erarail'), panel = $('#erapanel');
    if (!rail || !panel) return;

    rail.innerHTML = D.ERAS.map((e, i) =>
      '<button class="erabtn" role="tab" id="erabtn-' + e.id + '" aria-controls="erapanel" ' +
        'aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? '0' : '-1') + '" ' +
        'data-i="' + i + '" style="--c:var(' + ERA_VAR[e.id] + ')">' +
        '<span class="erabtn__n">' + (i + 1) + '</span>' +
        '<i>' + esc(e.span) + '</i>' +
        '<b>' + esc(e.short) + '</b>' +
      '</button>'
    ).join('');

    const btns = $$('.erabtn', rail);

    function render(i) {
      const e = D.ERAS[i];
      panel.style.setProperty('--c', 'var(' + ERA_VAR[e.id] + ')');
      panel.setAttribute('aria-labelledby', 'erabtn-' + e.id);
      const jump = e.methods
        .map((id) => D.METHODS.find((m) => m.id === id))
        .filter(Boolean)
        .map((m) => '<a href="#methods" data-open="' + m.id + '">' + esc(m.name) + ' &rarr;</a>')
        .join('');

      panel.innerHTML =
        '<div class="erapanel__top">' +
          '<span class="chip">' + esc(e.span) + '</span>' +
        '</div>' +
        '<h3>' + esc(e.title) + '</h3>' +
        '<p class="claim">&ldquo;' + esc(e.claim) + '&rdquo;</p>' +
        '<p class="lead">' + e.lead + '</p>' +
        '<div class="body">' + e.body.map((p) => '<p>' + p + '</p>').join('') + '</div>' +
        '<div class="marks">' + e.markers.map((m) => '<span>' + esc(m) + '</span>').join('') + '</div>' +
        (jump ? '<div class="jump">' + jump + '</div>' : '');

      $$('[data-open]', panel).forEach((a) => a.addEventListener('click', (ev) => {
        ev.preventDefault();
        const m = D.METHODS.find((x) => x.id === a.dataset.open);
        document.getElementById('methods').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        setTimeout(() => openModal(m), reduced ? 0 : 520);
      }));
    }

    function select(i, focus) {
      btns.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      if (focus) btns[i].focus();
      btns[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
      render(i);
    }

    btns.forEach((b) => b.addEventListener('click', () => select(+b.dataset.i, false)));
    rail.addEventListener('keydown', (e) => {
      const cur = btns.findIndex((b) => b.getAttribute('aria-selected') === 'true');
      let n = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (cur + 1) % btns.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (cur - 1 + btns.length) % btns.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = btns.length - 1;
      if (n !== null) { e.preventDefault(); select(n, true); }
    });

    render(0);
  }

  /* ============================================================
     4. Method cards + filters
     ============================================================ */
  function methods() {
    const grid = $('#grid'), filters = $('#filters'), empty = $('#gridEmpty');
    if (!grid) return;

    const groups = [{ id: 'all', label: 'All methods' }].concat(
      D.ERAS.map((e) => ({ id: e.id, label: e.short + ' · ' + e.span }))
    );
    filters.innerHTML = groups.map((g, i) =>
      '<button class="fbtn' + (i === 0 ? ' is-on' : '') + '" data-f="' + g.id + '" aria-pressed="' + (i === 0) + '">' + esc(g.label) + '</button>'
    ).join('');

    grid.innerHTML = D.METHODS.map((m) =>
      '<article class="card reveal" data-era="' + m.era + '" data-id="' + m.id + '" style="--c:var(' + TONE_VAR[m.tone] + ')">' +
        '<div class="card__in">' +
          '<div class="card__f" aria-hidden="false">' +
            '<span class="card__era">' + esc(m.eraLabel) + '</span>' +
            '<h3>' + esc(m.name) + '</h3>' +
            '<span class="card__alias">' + esc(m.alias) + ' · ' + esc(m.period) + '</span>' +
            '<p class="card__tag">' + esc(m.tagline) + '</p>' +
            '<div class="card__acts">' +
              '<button class="mini" data-flip>Design profile</button>' +
              '<button class="open" data-full>Full record</button>' +
            '</div>' +
          '</div>' +
          '<div class="card__b" aria-hidden="true">' +
            '<h4>Design profile</h4>' +
            '<dl>' +
              '<div><dt>Syllabus</dt><dd>' + esc(m.syllabus) + '</dd></div>' +
              '<div><dt>Skill focus</dt><dd>' + esc(m.focus) + '</dd></div>' +
              '<div><dt>First language</dt><dd>' + esc(m.l1) + '</dd></div>' +
              '<div><dt>Priority</dt><dd>' + esc(m.accuracy) + '</dd></div>' +
            '</dl>' +
            '<button class="back" data-flip tabindex="-1">&larr; Back to the card</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    ).join('');

    $$('[data-flip]', grid).forEach((b) => b.addEventListener('click', (e) => {
      const card = e.target.closest('.card');
      card.classList.toggle('is-flipped');
      const flipped = card.classList.contains('is-flipped');
      $('.card__f', card).setAttribute('aria-hidden', String(flipped));
      $('.card__b', card).setAttribute('aria-hidden', String(!flipped));
      $$('button', $('.card__f', card)).forEach((button) => { button.tabIndex = flipped ? -1 : 0; });
      $$('button', $('.card__b', card)).forEach((button) => { button.tabIndex = flipped ? 0 : -1; });
      const to = flipped ? '.card__b .back' : '.card__f [data-flip]';
      const t = $(to, card); if (t) t.focus();
    }));
    $$('[data-full]', grid).forEach((b) => b.addEventListener('click', (e) => {
      openModal(D.METHODS.find((m) => m.id === e.target.closest('.card').dataset.id));
    }));

    $$('.fbtn', filters).forEach((b) => b.addEventListener('click', () => {
      $$('.fbtn', filters).forEach((x) => { x.classList.remove('is-on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('is-on'); b.setAttribute('aria-pressed', 'true');
      const f = b.dataset.f; let n = 0;
      $$('.card', grid).forEach((c) => {
        const ok = f === 'all' || c.dataset.era === f;
        c.hidden = !ok; c.classList.remove('is-flipped');
        $('.card__f', c).setAttribute('aria-hidden', 'false');
        $('.card__b', c).setAttribute('aria-hidden', 'true');
        $$('button', $('.card__f', c)).forEach((button) => { button.tabIndex = 0; });
        $$('button', $('.card__b', c)).forEach((button) => { button.tabIndex = -1; });
        if (ok) n++;
      });
      empty.hidden = n > 0;
    }));

    observeReveals(grid);
  }

  /* ============================================================
     5. Modal
     ============================================================ */
  let lastFocus = null;
  const modal = $('#modal');
  const TABS = [['tabT', 'panT'], ['tabD', 'panD'], ['tabC', 'panC'], ['tabV', 'panV']];

  function openModal(m) {
    if (!m || !modal) return;
    lastFocus = document.activeElement;
    $('#modalTitle').textContent = m.name;
    $('#modalMeta').innerHTML =
      '<span>' + esc(m.eraLabel) + '</span><span>' + esc(m.period) + '</span><span>' + esc(m.alias) + '</span>';
    modal.style.setProperty('--c', 'var(' + TONE_VAR[m.tone] + ')');

    $('#panT').innerHTML = '<h4>What it assumes about language</h4><p>' + m.theory + '</p>';
    $('#panD').innerHTML = '<h4>How the course is built</h4><p>' + m.design + '</p>' +
      '<h4>Design profile</h4><dl>' +
      '<div><dt>Syllabus</dt><dd>' + esc(m.syllabus) + '</dd></div>' +
      '<div><dt>Skill focus</dt><dd>' + esc(m.focus) + '</dd></div>' +
      '<div><dt>First language</dt><dd>' + esc(m.l1) + '</dd></div>' +
      '<div><dt>Priority</dt><dd>' + esc(m.accuracy) + '</dd></div></dl>';
    $('#panC').innerHTML = '<h4>Typical techniques</h4><ul>' +
      m.techniques.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>';
    $('#panV').innerHTML = '<h4>What it got right</h4><p>' + m.strength + '</p>' +
      '<h4>Why it was displaced</h4><p>' + m.critique + '</p>';

    setTab(0);
    modal.hidden = false;
    document.body.classList.add('is-locked');
    $('#' + TABS[0][0]).focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus();
  }

  function setTab(i) {
    TABS.forEach(([t, p], k) => {
      const tab = $('#' + t), pan = $('#' + p);
      tab.setAttribute('aria-selected', String(k === i));
      tab.tabIndex = k === i ? 0 : -1;
      pan.hidden = k !== i;
    });
  }

  function modalInit() {
    if (!modal) return;
    $$('[data-close]', modal).forEach((b) => b.addEventListener('click', closeModal));
    TABS.forEach(([t], i) => $('#' + t).addEventListener('click', () => setTab(i)));
    $('.tabs', modal).addEventListener('keydown', (e) => {
      const cur = TABS.findIndex(([t]) => $('#' + t).getAttribute('aria-selected') === 'true');
      let n = null;
      if (e.key === 'ArrowRight') n = (cur + 1) % TABS.length;
      else if (e.key === 'ArrowLeft') n = (cur - 1 + TABS.length) % TABS.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = TABS.length - 1;
      if (n !== null) { e.preventDefault(); setTab(n); $('#' + TABS[n][0]).focus(); }
    });
    document.addEventListener('keydown', (e) => {
      if (modal.hidden) return;
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key !== 'Tab') return;
      const f = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal)
        .filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ============================================================
     6. Comparison table
     ============================================================ */
  function compare() {
    const body = $('#cmpBody'); if (!body) return;
    let rows = D.METHODS.map((m, i) => Object.assign({ _i: i }, m));
    let key = null, dir = 1;

    function paint() {
      body.innerHTML = rows.map((m) =>
        '<tr>' +
          '<td><span class="dot" style="--c:var(' + TONE_VAR[m.tone] + ')"></span>' + esc(m.name) + '</td>' +
          '<td>' + esc(m.eraLabel) + '</td>' +
          '<td><span class="pill">' + esc(m.syllabus) + '</span></td>' +
          '<td>' + esc(m.focus) + '</td>' +
          '<td>' + esc(m.l1) + '</td>' +
          '<td><span class="pill">' + esc(m.accuracy) + '</span></td>' +
        '</tr>'
      ).join('');
    }

    $$('.sortbtn').forEach((b) => b.addEventListener('click', () => {
      const k = b.dataset.sort;
      dir = key === k ? -dir : 1;
      key = k;
      $$('.sortbtn').forEach((x) => x.removeAttribute('data-dir'));
      b.setAttribute('data-dir', dir === 1 ? 'asc' : 'desc');
      rows.sort((a, c) => {
        const av = k === 'eraLabel' ? a._i : String(a[k]).toLowerCase();
        const cv = k === 'eraLabel' ? c._i : String(c[k]).toLowerCase();
        return av < cv ? -dir : av > cv ? dir : a._i - c._i;
      });
      paint();
    }));

    paint();
  }

  /* ============================================================
     7. People + milestones
     ============================================================ */
  function people() {
    const el = $('#peopleGrid'); if (!el) return;
    el.innerHTML = D.FIGURES.map((f, i) =>
      '<article class="person reveal"' + (i % 3 ? ' data-d="' + (i % 3) + '"' : '') + '>' +
        '<div class="person__av" aria-hidden="true">' + esc(f.name.replace(/^The /, '').charAt(0)) + '</div>' +
        '<h3>' + esc(f.name) + '</h3>' +
        '<span class="person__role">' + esc(f.role) + ' · <span class="person__when">' + esc(f.when) + '</span></span>' +
        '<p>' + f.what + '</p>' +
        '<span class="person__tag">' + esc(f.tag) + '</span>' +
        (f.note ? '<div class="person__note"><b>Editorial note</b>' + f.note + '</div>' : '') +
      '</article>'
    ).join('');
    observeReveals(el);
  }

  function milestones() {
    const el = $('#miles'); if (!el) return;
    el.innerHTML = D.MILESTONES.map((m, i) =>
      '<li class="reveal"' + (i % 2 ? ' data-d="1"' : '') + '>' +
        '<b>' + esc(m.year) + '</b>' +
        '<h3>' + esc(m.label) + '</h3>' +
        '<p>' + esc(m.note) + '</p>' +
      '</li>'
    ).join('');
    observeReveals(el);
  }

  /* ============================================================
     8. Activity 1 — chronological ordering
     ============================================================ */
  function order() {
    const list = $('#orderList'); if (!list) return;
    const msg = $('#orderMsg'), score = $('#orderScore');
    let items = [];

    function paint() {
      list.innerHTML = items.map((it, i) =>
        '<li class="oitem" draggable="true" data-id="' + it.id + '">' +
          '<span class="oitem__n" aria-hidden="true"></span>' +
          '<span class="oitem__t">' + esc(it.text) + '<em class="oitem__h" hidden>' + esc(it.hint) + '</em></span>' +
          '<span class="oitem__mv">' +
            '<button type="button" data-mv="-1" aria-label="Move up: ' + esc(it.text) + '"' + (i === 0 ? ' disabled' : '') + '>' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button>' +
            '<button type="button" data-mv="1" aria-label="Move down: ' + esc(it.text) + '"' + (i === items.length - 1 ? ' disabled' : '') + '>' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>' +
          '</span>' +
        '</li>'
      ).join('');
      bind();
    }

    function move(i, d) {
      const j = i + d;
      if (j < 0 || j >= items.length) return;
      [items[i], items[j]] = [items[j], items[i]];
      paint();
      const btn = $$('.oitem', list)[j].querySelector('[data-mv="' + d + '"]');
      (btn && !btn.disabled ? btn : $$('.oitem', list)[j].querySelector('button:not([disabled])')).focus();
    }

    let dragId = null;
    function bind() {
      const rows = $$('.oitem', list);
      rows.forEach((row, i) => {
        $$('[data-mv]', row).forEach((b) => b.addEventListener('click', () => move(i, +b.dataset.mv)));
        row.addEventListener('dragstart', (e) => { dragId = row.dataset.id; row.classList.add('is-drag'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', dragId); } catch (_) {} });
        row.addEventListener('dragend', () => { row.classList.remove('is-drag'); rows.forEach((r) => r.classList.remove('is-over')); });
        row.addEventListener('dragover', (e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; row.classList.add('is-over'); });
        row.addEventListener('dragleave', () => row.classList.remove('is-over'));
        row.addEventListener('drop', (e) => {
          e.preventDefault(); row.classList.remove('is-over');
          if (!dragId || dragId === row.dataset.id) return;
          const from = items.findIndex((x) => x.id === dragId);
          const to = items.findIndex((x) => x.id === row.dataset.id);
          const [moved] = items.splice(from, 1);
          items.splice(to, 0, moved);
          paint();
        });
      });
    }

    function reset() {
      do { items = shuffle(D.ORDER); } while (items.every((it, i) => it.id === D.ORDER_KEY[i]));
      msg.textContent = ''; msg.className = 'act__msg';
      score.textContent = '0 / ' + D.ORDER_KEY.length;
      paint();
    }

    $('#orderCheck').addEventListener('click', () => {
      let ok = 0;
      $$('.oitem', list).forEach((row, i) => {
        const good = items[i].id === D.ORDER_KEY[i];
        row.classList.remove('ok', 'no');
        row.classList.add(good ? 'ok' : 'no');
        $('.oitem__h', row).hidden = false;
        if (good) ok++;
      });
      score.textContent = ok + ' / ' + D.ORDER_KEY.length;
      msg.className = 'act__msg ' + (ok === D.ORDER_KEY.length ? 'ok' : 'no');
      msg.textContent = ok === D.ORDER_KEY.length
        ? 'Exactly right — including Haycraft’s 1962 course, which precedes Rivers’ 1964 critique.'
        : 'Dates are now shown on each row. Adjust the ones marked in red and check again.';
    });
    $('#orderReset').addEventListener('click', reset);
    reset();
  }

  /* ============================================================
     9. Activity 2 — matching
     ============================================================ */
  function match() {
    const L = $('#matchLeft'), R = $('#matchRight');
    if (!L || !R) return;
    const msg = $('#matchMsg'), score = $('#matchScore');
    let sel = null, done = 0;

    function reset() {
      sel = null; done = 0;
      score.textContent = '0 / ' + D.MATCH.length;
      msg.textContent = ''; msg.className = 'act__msg';
      L.innerHTML = '<h4>What happens in the room</h4>' + shuffle(D.MATCH).map((m) =>
        '<button class="mitem" data-side="l" data-id="' + m.id + '">' + esc(m.left) + '</button>').join('');
      R.innerHTML = '<h4>The method</h4>' + shuffle(D.MATCH).map((m) =>
        '<button class="mitem" data-side="r" data-id="' + m.id + '">' + esc(m.right) + '</button>').join('');
      $$('.mitem').forEach((b) => b.addEventListener('click', () => pick(b)));
    }

    function pick(b) {
      if (b.classList.contains('is-done')) return;
      if (!sel) { sel = b; b.classList.add('is-sel'); return; }
      if (sel === b) { sel.classList.remove('is-sel'); sel = null; return; }
      if (sel.dataset.side === b.dataset.side) { sel.classList.remove('is-sel'); sel = b; b.classList.add('is-sel'); return; }

      if (sel.dataset.id === b.dataset.id) {
        [sel, b].forEach((x) => { x.classList.remove('is-sel'); x.classList.add('is-done'); x.disabled = true; });
        done++;
        score.textContent = done + ' / ' + D.MATCH.length;
        msg.className = 'act__msg ok';
        msg.textContent = done === D.MATCH.length ? 'All seven matched. Every method is recognisable from a single classroom moment.' : 'Correct.';
      } else {
        const wrong = b, prev = sel;
        [prev, wrong].forEach((x) => x.classList.add('is-wrong'));
        msg.className = 'act__msg no';
        msg.textContent = 'Not that one — try again.';
        setTimeout(() => { [prev, wrong].forEach((x) => x.classList.remove('is-wrong', 'is-sel')); }, 420);
      }
      sel = null;
    }

    $('#matchReset').addEventListener('click', reset);
    reset();
  }

  /* ============================================================
     10. Activity 3 — quiz
     ============================================================ */
  function quiz() {
    const stage = $('#quizStage'); if (!stage) return;
    const qEl = $('#quizQ'), oEl = $('#quizOpts'), fEl = $('#quizFb'),
      next = $('#quizNext'), count = $('#quizCount'), fill = $('#quizFill'),
      score = $('#quizScore'), result = $('#quizResult');
    const N = D.QUIZ.length;
    let i = 0, right = 0;
    const LETTERS = ['A', 'B', 'C', 'D'];

    function show() {
      const q = D.QUIZ[i];
      count.textContent = (i + 1) + ' / ' + N;
      fill.style.width = (i / N) * 100 + '%';
      qEl.textContent = q.q;
      oEl.innerHTML = q.a.map((a, k) =>
        '<button class="qopt" data-k="' + k + '"><span>' + LETTERS[k] + '</span>' + esc(a) + '</button>').join('');
      fEl.innerHTML = '';
      next.hidden = true;
      $$('.qopt', oEl).forEach((b) => b.addEventListener('click', () => answer(+b.dataset.k)));
    }

    function answer(k) {
      const q = D.QUIZ[i];
      const good = k === q.c;
      if (good) right++;
      $$('.qopt', oEl).forEach((b) => {
        b.disabled = true;
        const bk = +b.dataset.k;
        if (bk === q.c) b.classList.add('ok');
        else if (bk === k) b.classList.add('no');
      });
      score.textContent = right + ' / ' + N;
      fEl.innerHTML = '<div class="fb ' + (good ? 'ok' : 'no') + '"><b>' +
        (good ? 'Correct' : 'Not quite') + '</b>' + esc(q.why) + '</div>';
      next.hidden = false;
      next.textContent = i === N - 1 ? 'See my result' : 'Next question';
      next.focus();
    }

    next.addEventListener('click', () => {
      i++;
      if (i >= N) { finish(); return; }
      show();
      qEl.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    });

    function finish() {
      const pct = Math.round((right / N) * 100);
      stage.hidden = true; result.hidden = false;
      $('#quizRing').style.setProperty('--p', pct);
      $('#quizPct').textContent = pct + '%';
      const v = $('#quizVerdict'), a = $('#quizAdvice');
      if (pct >= 85) { v.textContent = 'You know this history well.'; a.textContent = 'You can place every method in its era and explain why it was displaced. Move on to the reflection questions.'; }
      else if (pct >= 60) { v.textContent = 'Solid grasp, a few gaps.'; a.textContent = 'The chronology is largely in place. Revisit the eras where you lost marks — especially the transitions between them.'; }
      else { v.textContent = 'Worth another pass.'; a.textContent = 'Work back through the five eras and the eight method records, paying attention to what each method was reacting against.'; }
    }

    $('#quizRetry').addEventListener('click', () => {
      i = 0; right = 0;
      score.textContent = '0 / ' + N;
      result.hidden = true; stage.hidden = false;
      show();
    });

    score.textContent = '0 / ' + N;
    count.textContent = '1 / ' + N;
    show();
  }

  /* ============================================================
     11. Glossary
     ============================================================ */
  function glossary() {
    const el = $('#gloss'); if (!el) return;
    const empty = $('#glossEmpty'), search = $('#glossSearch');

    el.innerHTML = D.GLOSSARY.map((g, i) =>
      '<div class="gitem" data-k="' + esc((g.t + ' ' + g.d).toLowerCase()) + '">' +
        '<button class="gitem__b" aria-expanded="false" aria-controls="gp-' + i + '">' + esc(g.t) +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>' +
        '</button>' +
        '<div class="gitem__p" id="gp-' + i + '" role="region"><p>' + esc(g.d) + '</p></div>' +
      '</div>'
    ).join('');

    $$('.gitem__b', el).forEach((b) => b.addEventListener('click', () => {
      const item = b.closest('.gitem');
      const open = item.classList.toggle('is-open');
      b.setAttribute('aria-expanded', String(open));
    }));

    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      let n = 0;
      $$('.gitem', el).forEach((it) => {
        const ok = !q || it.dataset.k.indexOf(q) > -1;
        it.hidden = !ok; if (ok) n++;
      });
      empty.hidden = n > 0;
    });
  }

  /* ============================================================
     Boot
     ============================================================ */
  function init() {
    if (!D) return;
    shell(); hero(); eras(); methods(); modalInit();
    compare(); people(); milestones();
    order(); match(); quiz(); glossary();
    observeReveals();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
