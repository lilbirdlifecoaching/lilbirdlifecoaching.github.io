/* Inner Compass, "One valley" look.
   Adds pictures and wording around the existing assessment. It never scores, saves, sends or gates anything.
   It wraps five existing page functions (goTo, renderQuizStep, quizNext, renderResults, renderCanvasResults)
   and always calls the original first. Remove this file and its stylesheet to go back. */
(function () {
  'use strict';
  var html = document.documentElement;
  if (!html.classList.contains('valley')) return;
  var NS = 'http://www.w3.org/2000/svg';
  var $ = function (id) { return document.getElementById(id); };
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- one look for this page; the visitor's saved day/night choice is left alone ---- */
  function holdLook() { if (html.getAttribute('data-theme') !== 'light') { html.setAttribute('data-theme', 'light'); html.style.colorScheme = 'light'; } }
  holdLook();
  window.addEventListener('lilbird-theme-change', holdLook);

  /* ---- backdrop and sky ---- */
  var back = document.createElement('div');
  back.className = 'v-back'; back.setAttribute('aria-hidden', 'true');
  back.innerHTML = '<div class="v-night"></div><div class="v-day"></div><div class="v-veil"></div>';
  document.body.insertBefore(back, document.body.firstChild);

  var STAR = 'M0 -17L4 -4L17 0L4 4L0 17L-4 4L-17 0L-4 -4Z';
  var BASE = [[60, 250], [165, 130], [270, 250], [375, 150], [470, 270], [560, 130], [660, 210]];
  var BIRD = [[135, 330], [314, 238], [258, 74], [446, 202], [549, 164], [616, 191], [426, 319]];
  function birdArt(paint) {
    return '<g transform="translate(90 70) scale(1.12)"' + (paint || '') + '><g filter="url(#v-wash)">' +
      '<path d="M40 232C120 200 200 160 318 118C345 80 385 68 412 82C432 90 444 100 470 108C448 116 440 126 432 138C412 198 360 226 300 222C210 228 110 234 40 232Z" fill="#FFE94F"/>' +
      '<path d="M40 232C140 196 330 190 432 138C412 198 360 226 300 222C210 228 110 234 40 232Z" fill="#E0A021" opacity=".5"/>' +
      '<path d="M200 152C166 110 148 56 150 4C222 24 300 66 318 118C306 166 232 178 200 152Z" fill="#F0B429"/></g>' +
      '<path class="v-join" d="M40 232L200 150L150 4L318 118L410 84L470 108L300 222ZM200 150L318 118M318 118L300 222" fill="none" stroke-width="2" stroke-linejoin="round"/></g>';
  }
  function starArt(fill) { return '<circle r="38" fill="url(#v-halo)"/><path d="' + STAR + '" fill="' + fill + '" stroke="#1A2146" stroke-width="1"/>'; }
  var PAINT = '<filter id="v-wash" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="11" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="4" seed="9" result="m"/><feColorMatrix in="m" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.9 0 0 0 -0.98" result="pale"/><feComposite in="pale" in2="d" operator="in" result="b"/><feMerge><feMergeNode in="d"/><feMergeNode in="b"/></feMerge></filter>';
  var HALO = '<defs>' + PAINT + '<radialGradient id="v-halo"><stop offset="0" stop-color="#FFF3A0" stop-opacity=".95"/><stop offset=".35" stop-color="#FFE94F" stop-opacity=".4"/><stop offset="1" stop-color="#FFE94F" stop-opacity="0"/></radialGradient></defs>';

  var sky = document.createElementNS(NS, 'svg');
  sky.setAttribute('class', 'v-sky'); sky.setAttribute('viewBox', '20 45 680 310');
  sky.setAttribute('aria-hidden', 'true');
  sky.innerHTML = HALO + '<g class="v-bird">' + birdArt() + '</g><path class="v-line v-line-soft"/><path class="v-line"/><g class="v-stars">' +
    BASE.map(function () { return '<g class="v-star">' + starArt('#FFF6C2') + '</g>'; }).join('') + '</g>';
  document.body.insertBefore(sky, back.nextSibling);

  var step = -1; /* -1 intro, 0 to 6 the seven steps, 7 finished */
  function meanOf(k) {
    try {
      if (k === 6) return ['why', 'who', 'where', 'what', 'how'].reduce(function (s, d) { return s + Number($('canvas-' + d).value); }, 0) / 5;
      var it = (QUIZ_STEPS[k] || {}).items;
      if (!it) return 50;
      return it.reduce(function (s, i) {
        var el = $('qz-' + i.id), v = el ? Number(el.value) : sliderValues[i.id];
        return s + (v == null ? 50 : v);
      }, 0) / it.length;
    } catch (e) { return 50; }
  }
  function drawSky() {
    var done = step >= 7, n = done ? 7 : step + 1;
    var pts = done ? BIRD : BASE.map(function (b, k) { return [b[0], b[1] - (meanOf(k) - 50) * 2.2]; });
    all('.v-star', sky).forEach(function (g, k) {
      g.style.transform = 'translate(' + pts[k][0] + 'px,' + pts[k][1] + 'px)';
      g.style.opacity = k < n ? 1 : 0;
      g.classList.toggle('is-now', !done && k === step);
    });
    var d = !done && n > 1 ? 'M' + pts.slice(0, n).map(function (p) { return p.join(' '); }).join('L') : '';
    all('.v-line', sky).forEach(function (l) { l.setAttribute('d', d); });
    sky.classList.toggle('is-bird', done);
  }

  function scene(id) {
    var s = id === 'screen-results' ? 'day' : id === 'screen-snapshot' ? 'morning' : id === 'screen-landing' ? 'sunrise' : 'night';
    document.body.setAttribute('data-scene', s);
    html.setAttribute('data-v-scene', s);
    document.body.setAttribute('data-screen', id.replace('screen-', ''));
    if (id === 'screen-intro') step = -1;
    else if (id === 'screen-quiz') step = quizStep;
    else if (id === 'screen-canvas') step = 6;
    else if (id === 'screen-landing' || id === 'screen-snapshot' || id === 'screen-results') step = 7;
    var p = Math.max(0, step) / 7;
    html.style.setProperty('--v-dawn', s === 'night' ? (p * p * 0.55).toFixed(3) : 1);
    drawSky();
  }

  /* ---- wording and small helpers ---- */
  function plain(el) {
    if (!el || el.children.length) return;
    var t = el.textContent, u = t.replace(/\s*[\u2192\u21BA]\s*(\uD83D\uDC26)?\s*$/, '').replace(/^\s*[\u2190\u21BB]\s*/, '').trim();
    if (u && u !== t) el.textContent = u;
  }
  function tidy(root) { all('.btn, .sidebar-action-btn, .nav-back, .btn-copy-summary, .nest-next-actions a, .ic-account-skip', root).forEach(plain); }
  /* small headings on the read start with a capital */
  all('#screen-results summary, #screen-results .role-reflection-label, #screen-results .sidebar-card-eyebrow, #canvas-history-modal .sidebar-card-eyebrow, #ic-unlock-kicker, .screen .eyebrow').forEach(function (n) {
    if (!n.children.length) n.textContent = n.textContent.trim().replace(/^[a-z]/, function (c) { return c.toUpperCase(); });
  });
  function focusHeading(sel) {
    var h = document.querySelector(sel); if (!h) return;
    h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true });
  }
  function speak(input) {
    var box = input.closest('.canvas-dimension, .canvas-redo-dim'); if (!box) return;
    var l = all('.canvas-slider-labels span', box).map(function (x) { return x.textContent; }), v = Number(input.value);
    var q = box.querySelector('.canvas-dim-title, .canvas-redo-label, .canvas-dim-question');
    if (!input.getAttribute('aria-label') && q) input.setAttribute('aria-label', q.textContent.trim());
    if (l.length === 2) input.setAttribute('aria-valuetext', v < 45 ? 'Closer to ' + l[0] : v > 55 ? 'Closer to ' + l[1] : 'In the middle');
  }
  document.addEventListener('input', function (e) {
    if (e.target && e.target.classList && e.target.classList.contains('canvas-slider')) {
      e.target.style.background = '';
      speak(e.target); drawSky();
    }
  });

  /* ---- the flow ---- */
  var _goTo = window.goTo;
  window.goTo = function (id) {
    _goTo.apply(this, arguments);
    scene(id);
    if (id === 'screen-canvas') all('#screen-canvas .canvas-slider').forEach(speak);
    tidy($(id));
    if (id !== 'screen-intro') focusHeading('#' + id + ' h1, #' + id + ' h2');
  };
  var _step = window.renderQuizStep;
  window.renderQuizStep = function () {
    _step.apply(this, arguments);
    $('quiz-kicker').textContent = 'Star ' + (quizStep + 1) + ' of 7';
    $('quiz-next').textContent = quizStep === QUIZ_STEPS.length - 1 ? 'On to your Life Canvas' : 'Next star';
    var note = $('v-quiz-note'); if (note) note.hidden = true;
    all('#quiz-items .canvas-slider').forEach(speak);
    if (document.body.getAttribute('data-screen') === 'quiz') { scene('screen-quiz'); focusHeading('#quiz-title'); }
  };
  var _next = window.quizNext;
  window.quizNext = function () {
    var real = window.alert;
    window.alert = function (msg) { var n = $('v-quiz-note'); n.textContent = msg; n.hidden = false; };
    try { _next.apply(this, arguments); } finally { window.alert = real; }
  };
  var note = document.createElement('p');
  note.id = 'v-quiz-note'; note.className = 'v-note'; note.hidden = true; note.setAttribute('role', 'alert');
  $('quiz-items').insertAdjacentElement('afterend', note);

  /* ---- static wording ---- */
  $('quiz-back').textContent = 'Back';
  document.querySelector('#screen-canvas .eyebrow').textContent = 'Star 7 of 7';
  document.querySelector('#screen-snapshot h2').innerHTML = 'It\u2019s morning. <em>Here\u2019s what we found.</em>';
  var star = document.createElement('p');
  star.className = 'v-promise'; star.textContent = 'Every step puts a star in your sky.';
  document.querySelector('#screen-intro .intro-mechanic').insertAdjacentElement('afterend', star);
  var need = $('intro-timing-note');
  if (need) need.textContent = 'Free, about 15 minutes. You\u2019ll need an email to open your full read.';
  $('landing-loading').setAttribute('role', 'status');
  tidy(document);

  /* ---- the read: put pieces where the design has them (ids stay the same) ---- */
  var head = document.querySelector('#screen-results .result-header');
  var side = document.querySelector('#screen-results .dashboard-sidebar');
  var main = document.querySelector('#screen-results .dashboard-main');
  var art = document.createElementNS(NS, 'svg');
  art.setAttribute('viewBox', '90 40 560 320'); art.setAttribute('class', 'v-hero-bird'); art.setAttribute('role', 'img');
  art.setAttribute('aria-label', 'Your seven stars, joined up into a flying bird');
  art.innerHTML = HALO + birdArt() + BIRD.map(function (p) { return '<g transform="translate(' + p[0] + ' ' + p[1] + ')">' + starArt('#FFE94F') + '</g>'; }).join('');
  head.appendChild(art);
  var strain = $('strain-bend-wrap');
  var birds = document.createElement('div'); birds.className = 'v-birds';
  strain.querySelector('.strain-bend-track').insertAdjacentElement('beforebegin', birds);
  var who = $('result-who').closest('details'), showing = $('result-showing-wrap'), stuck = $('result-stuck').closest('details'), rem = $('result-remember').closest('details');
  [who, showing, stuck, $('result-quote'), rem].forEach(function (n) { main.insertBefore(n, $('result-wired').closest('details')); });
  main.insertBefore($('result-hero-snapshot'), who);
  main.appendChild($('ic-unlock'));
  var foot = document.createElement('div'); foot.className = 'v-about-read';
  main.insertBefore(foot, $('result-role'));
  [$('result-hero-meter-wrap'), $('result-confidence-summary')].forEach(function (n) { foot.appendChild(n); });
  main.appendChild($('share-hero-card'));

  /* on one column, the picture cards sit after the opening sections instead of ahead of them */
  var narrow = window.matchMedia('(max-width: 1000px)');
  function place() {
    var spot = narrow.matches ? $('result-wired').closest('details') : side.firstChild;
    [$('canvas-redo-panel'), $('canvas-result-wrap'), strain].forEach(function (n) { (narrow.matches ? main : side).insertBefore(n, spot); spot = n; });
  }
  place(); narrow.addEventListener('change', place);

  /* the two birds: how far "now" sits from "natural", using the page's own strain figure */
  function flier(fill) {
    return '<g transform="scale(.105) translate(-190 -330)" stroke="#1D2440" stroke-width="16" stroke-linejoin="round"><path d="M150 170C110 100 110 20 160 -60C230 -20 280 70 290 170Z" fill="' + fill + '"/><path d="M0 292C70 260 110 200 135 130C160 40 215 0 275 0C345 0 392 55 392 130C392 240 310 318 190 318C110 318 50 312 0 292Z" fill="' + fill + '"/><path d="M389 74L440 92L391 112Z" fill="#1D2440" stroke="none"/><circle cx="334" cy="78" r="16" fill="#1D2440" stroke="none"/><path d="M105 230C60 130 40 40 66 -50C150 -10 240 90 268 200C222 250 150 262 105 230Z" fill="#FFFDF6"/></g>';
  }
  function drawBirds() {
    var w = parseFloat($('strain-bend-fill').style.width) || 24, y = 142 - (w - 24) / 72 * 92 - 14, x = 336;
    birds.innerHTML = '<svg viewBox="0 0 410 200" role="img" aria-label="Two birds leave the same spot. One follows your natural wiring. The other shows how you are moving right now."><path d="M22 168C120 164 230 150 344 142L' + x + ' ' + y + 'C240 ' + (y + 26) + ' 130 ' + (152 + (y - 52) * .1) + ' 22 168Z" fill="#5B3F8C" opacity=".22"/><path d="M22 168C120 164 230 150 344 142" fill="none" stroke="#17485A" stroke-width="4" stroke-linecap="round"/><path d="M22 168C130 ' + (152 + (y - 52) * .1) + ' 240 ' + (y + 26) + ' ' + x + ' ' + y + '" fill="none" stroke="#5B3F8C" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10"/><circle cx="22" cy="168" r="6" fill="#1D2440"/><g transform="translate(352 146)">' + flier('#FFE94F') + '</g><g transform="translate(344 ' + (y + 4) + ') rotate(-12)">' + flier('#BFA3E6') + '</g></svg>';
  }

  /* Life Canvas as a five petal flower */
  var PETALS = [['why', 'Passion &', 'Purpose', '#D9920F'], ['who', 'Connections', '', '#C8583C'], ['where', 'Spaces', '', '#4C8A5E'], ['what', 'Resources', '', '#3A80A6'], ['how', 'Energy &', 'Wellbeing', '#7550B5']];
  function petal(L, w) { return 'M0 0C' + -w * .5 + ' ' + -L * .3 + ' ' + -w + ' ' + -L * .8 + ' 0 ' + -L + 'C' + w + ' ' + -L * .8 + ' ' + w * .5 + ' ' + -L * .3 + ' 0 0Z'; }
  function score(s, k) { return typeof s[k] === 'number' ? s[k] : 50; }
  function drawFlower(scores) {
    var wrap = $('canvas-sunburst-wrap'), box = wrap.querySelector('.v-flower');
    if (!box) { box = document.createElement('div'); box.className = 'v-flower'; wrap.appendChild(box); }
    var a = '', b = '';
    PETALS.forEach(function (p, i) {
      var v = score(scores, p[0]), L = 34 + v * 1.3, w = 44 + v * .42, r = i * 72 * Math.PI / 180, s = Math.sin(r), R = 184;
      a += '<g transform="rotate(' + i * 72 + ')"><path d="' + petal(164, 86) + '" fill="none" stroke="#1D2440" stroke-width="1.5" stroke-dasharray="1 7" stroke-linecap="round" opacity=".55"/><g filter="url(#v-paint)" fill="' + p[3] + '"><path d="' + petal(L, w * 1.08) + '" opacity=".6"/><path d="' + petal(L * .93, w * .86) + '" opacity=".7"/><path d="' + petal(L * .62, w * .5) + '" opacity=".75"/></g></g>';
      var nx = s * Math.max(L * .68, 46), ny = -Math.cos(r) * Math.max(L * .68, 46), lx = s * R, ly = -Math.cos(r) * R - (p[2] ? 14 : 0) + (i ? 6 : 2);
      b += '<circle cx="' + nx + '" cy="' + ny + '" r="17" fill="#FFFDF6"/><text x="' + nx + '" y="' + (ny + 7) + '" text-anchor="middle" font-size="19" font-weight="600">' + v + '</text><text y="' + ly + '" text-anchor="' + (Math.abs(s) < .1 ? 'middle' : s > 0 ? 'start' : 'end') + '" font-size="20"><tspan x="' + lx + '">' + p[1].replace('&', '&amp;') + '</tspan>' + (p[2] ? '<tspan x="' + lx + '" dy="23">' + p[2] + '</tspan>' : '') + '</text>';
    });
    box.innerHTML = '<svg viewBox="-290 -215 580 400" role="img" aria-label="Life Canvas as a five petal flower. ' + PETALS.map(function (p) { return (p[1] + ' ' + p[2]).trim().replace('&', 'and') + ' ' + score(scores, p[0]); }).join(', ') + '."><defs><filter id="v-paint" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="11"/></filter></defs>' + a + '<g filter="url(#v-paint)"><circle r="21" fill="#F3B61F"/><circle r="13" fill="#A8660C"/></g>' + b + '</svg>';
  }
  /* history pop-up: same drawings, in this palette */
  var SWAP = { '#f5c842': '#D9920F', '#4adea8': '#C8583C', '#5ab4f0': '#4C8A5E', '#e8734a': '#3A80A6', '#c94aad': '#7550B5' };
  new MutationObserver(function () {
    all('#canvas-history-modal-body *').forEach(function (n) {
      ['fill', 'stroke', 'stop-color', 'style'].forEach(function (a) {
        var v = n.getAttribute(a); if (!v) return;
        var w = v.replace(/#[0-9a-f]{6}/gi, function (h) { return SWAP[h.toLowerCase()] || h; });
        if (w !== v) n.setAttribute(a, w);
      });
    });
  }).observe($('canvas-history-modal-body'), { childList: true, subtree: true });
  /* the live bars show 0 as 50; show the true number */
  function trueBars(scores) {
    all('#canvas-bars .canvas-bar-row').forEach(function (row, i) {
      var v = score(scores, PETALS[i][0]), num = row.querySelector('.canvas-bar-num'), fill = row.querySelector('.canvas-bar-fill');
      if (num) num.textContent = v;
      if (fill) { fill.style.background = PETALS[i][3]; setTimeout(function () { fill.style.width = v + '%'; }, 400); }
    });
  }
  var _canvas = window.renderCanvasResults;
  window.renderCanvasResults = function (scores) { _canvas.apply(this, arguments); drawFlower(scores); trueBars(scores); };
  /* the saved image: same words as before, new look */
  window.drawReadShareCard = function () {
    var c = $('ic-share-card-canvas'), p = profileData;
    if (!p || !c || !c.getContext) return null;
    c.width = 1200; c.height = 630;
    var x = c.getContext('2d'), serif = '"Sorts Mill Goudy", Georgia, serif', sans = '"DM Sans", system-ui, sans-serif', y = 190;
    var g = x.createLinearGradient(0, 0, 0, 630); g.addColorStop(0, '#FCE9D6'); g.addColorStop(1, '#FBF7E9');
    x.fillStyle = g; x.fillRect(0, 0, 1200, 630);
    x.fillStyle = '#1D2440'; x.font = '400 32px ' + serif; x.fillText("lil' bird Inner Compass", 72, 96);
    var hero = p.archetypePlain || p.archetype || 'My Inner Compass read', desc = p.archetypePlainDescription || p.archetypeSub || '';
    var now = [p.mbti, p.enneagram].filter(Boolean).join(', '), core = [p.likelyCoreMbti, p.likelyCoreEnneagram].filter(Boolean).join(', ');
    x.font = '400 76px ' + serif; y += _wrapShareCardText(x, hero, 72, y, 600, 80, 2) * 80 + 4;
    if (desc) { x.fillStyle = '#17485A'; x.font = 'italic 400 34px ' + serif; y += _wrapShareCardText(x, desc, 72, y, 600, 42, 3) * 42 + 14; }
    x.fillStyle = '#1D2440';
    if (core || now) { x.font = '500 24px ' + sans; x.fillText(core && core !== now ? 'Natural ' + core + (now ? '   Now ' + now : '') : (now || core), 72, y); y += 48; }
    var open = ((p.whoYouAre || p.whoYouAreTeaser || '').split(/\n\n/).filter(Boolean)[0] || '').trim();
    if (open && y < 440) { x.font = '400 24px ' + sans; _wrapShareCardText(x, open, 72, y, 600, 34, Math.min(3, Math.floor((530 - y) / 34) + 1)); }
    x.font = '500 22px ' + sans; x.fillText('lilbird.life/inner-compass', 72, 578);
    x.fillStyle = '#4A4D63'; x.textAlign = 'right'; x.fillText('The rest of my read stays private', 1128, 578); x.textAlign = 'left';
    x.save(); x.translate(690, 170); x.scale(.92, .92);
    [['#FFE94F', 'M40 232C120 200 200 160 318 118C345 80 385 68 412 82C432 90 444 100 470 108C448 116 440 126 432 138C412 198 360 226 300 222C210 228 110 234 40 232Z'], ['rgba(224,160,33,.45)', 'M40 232C140 196 330 190 432 138C412 198 360 226 300 222C210 228 110 234 40 232Z'], ['#F0B429', 'M200 152C166 110 148 56 150 4C222 24 300 66 318 118C306 166 232 178 200 152Z']].forEach(function (d) { x.fillStyle = d[0]; x.fill(new Path2D(d[1])); });
    x.strokeStyle = '#17485A'; x.lineWidth = 2; x.stroke(new Path2D('M40 232L200 150L150 4L318 118L410 84L470 108L300 222ZM200 150L318 118M318 118L300 222'));
    [[40, 232], [200, 150], [150, 4], [318, 118], [410, 84], [470, 108], [300, 222]].forEach(function (q) { x.save(); x.translate(q[0], q[1]); var st = new Path2D(STAR); x.fillStyle = '#FFE94F'; x.fill(st); x.strokeStyle = '#1D2440'; x.lineWidth = 1.6; x.stroke(st); x.restore(); });
    x.restore();
    return c;
  };
  var _results = window.renderResults;
  window.renderResults = function (profile) {
    _results.apply(this, arguments);
    if (!profile) return;
    [stuck, rem].forEach(function (d) { if (d.style.display !== 'none') d.open = true; });
    drawBirds();
    var wing = $('result-wing-title'), q = document.querySelector('#result-quote blockquote');
    wing.textContent = wing.textContent.replace(/^[a-z]/, function (c) { return c.toUpperCase(); });
    q.textContent = '\u201C' + q.textContent.replace(/^"|"$/g, '') + '\u201D';
    $('ic-unlock-kicker').hidden = $('ic-unlock-kicker').textContent.toLowerCase() === $('ic-unlock-title').textContent.toLowerCase();
    $('whats-next-panel').open = true;
    /* the same sentence feeds the callout and this caption: say it once */
    strain.classList.toggle('has-caption', $('result-gap-callout').style.display === 'none');
    tidy($('screen-results'));
    all('#nest-next-card a, #nest-next-body').forEach(function (n) {
      if (!n.children.length) n.textContent = n.textContent.replace(/discovery call/g, 'chemistry call');
    });
  };

  scene((document.querySelector('.screen.active') || { id: 'screen-intro' }).id);
  if (calm.matches) html.classList.add('v-calm');
})();
