/* Inner Compass, Direction C ("ink") look.
   One pen line draws a little more of a bird with every step, and colours it in when the read is ready.
   This file only adds pictures and wording. It never scores, saves, sends or gates anything.
   It wraps five existing page functions (goTo, renderQuizStep, quizNext, renderResults, renderCanvasResults)
   and always calls the original first. Without the class "ink" on <html> it does nothing. */
(function () {
  'use strict';
  var html = document.documentElement;
  if (!html.classList.contains('ink')) return;
  var NS = 'http://www.w3.org/2000/svg';
  var $ = function (id) { return document.getElementById(id); };
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var SIZES = { 'inner-compass': [660, 480], 'deep-roots': [716, 434], 'tangle-within': [860, 564], 'decision-clarity': [860, 610] };
  function scene(id, cls) { var s = SIZES[id]; return '<img class="ink-scene ' + (cls || '') + '" src="/images/ink/' + id + '.webp" width="' + s[0] + '" height="' + s[1] + '" alt="" decoding="async">'; }
  function rule() { return '<svg class="ink-line" viewBox="0 0 1200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 11C140 6 260 14 410 10S690 7 820 11 1060 13 1200 8"/></svg>'; }

  /* ---- the bird: one line in seven stretches, one for each step ---- */
  var LINE = ["M-40 430C-23.3 429.0 25.0 423.8 60 424C95.0 424.2 136.3 430.8 170 431C203.7 431.2 240.3 425.7 262 425C283.7 424.3 288.7 427.7 300 427C311.3 426.3 330.0 420.8 330 421C330.0 421.2 302.0 426.0 300 428C298.0 430.0 315.0 432.2 318 433C315.5 431.5 305.0 431.2 303 424C301.0 416.8 304.5 402.0 306 390C307.5 378.0 310.0 362.0 312 352C314.0 342.0 317.0 333.7 318 330", "C311.3 328.0 292.3 324.3 278 318C263.7 311.7 247.0 302.0 232 292C217.0 282.0 203.3 267.3 188 258C172.7 248.7 157.3 241.3 140 236C122.7 230.7 93.3 227.7 84 226", "C88.0 223.7 104.0 214.3 108 212C106.3 209.7 99.7 200.3 98 198C106.7 197.7 131.0 197.3 150 196C169.0 194.7 191.7 195.3 212 190C232.3 184.7 255.3 174.3 272 164C288.7 153.7 302.3 139.7 312 128C321.7 116.3 327.0 99.7 330 94", "C333.0 89.0 339.3 72.0 348 64C356.7 56.0 374.7 51.7 382 46C389.3 40.3 393.0 35.7 392 30C391.0 24.3 380.3 13.7 376 12C371.7 10.3 364.7 16.0 366 20C367.3 24.0 378.3 32.2 384 36C389.7 39.8 396.0 46.0 400 43C404.0 40.0 408.0 26.2 408 18C408.0 9.8 403.3 -3.7 400 -6C396.7 -8.3 388.0 -1.7 388 4C388.0 9.7 396.0 21.5 400 28C404.0 34.5 407.0 43.3 412 43C417.0 42.7 425.3 31.8 430 26C434.7 20.2 440.3 11.7 440 8C439.7 4.3 431.3 1.3 428 4C424.7 6.7 421.0 17.3 420 24C419.0 30.7 416.7 37.7 422 44C427.3 50.3 444.0 55.3 452 62C460.0 68.7 466.0 77.0 470 84C474.0 91.0 475.0 100.7 476 104", "C485.0 106.0 521.0 114.0 530 116C521.0 118.3 485.0 127.7 476 130C477.0 137.7 482.3 159.0 482 176C481.7 193.0 481.0 213.7 474 232C467.0 250.3 454.3 271.0 440 286C425.7 301.0 402.7 314.5 388 322C373.3 329.5 358.0 329.5 352 331", "C348.3 325.8 330.0 311.5 330 300C330.0 288.5 341.7 274.3 352 262C362.3 249.7 384.3 238.7 392 226C399.7 213.3 404.7 194.3 398 186C391.3 177.7 370.7 174.3 352 176C333.3 177.7 307.7 186.7 286 196C264.3 205.3 226.0 223.3 222 232C218.0 240.7 259.7 242.3 262 248C264.3 253.7 232.0 261.7 236 266C240.0 270.3 280.7 270.0 286 274C291.3 278.0 260.7 288.3 268 290C275.3 291.7 312.7 282.3 330 284C347.3 285.7 363.0 293.3 372 300C381.0 306.7 382.0 320.0 384 324", "C383.7 329.3 382.7 344.7 382 356C381.3 367.3 380.7 380.7 380 392C379.3 403.3 374.0 419.3 378 424C382.0 428.7 404.3 419.0 404 420C403.7 421.0 377.7 427.5 376 430C374.3 432.5 391.0 434.2 394 435C398.3 433.8 402.3 429.8 420 428C437.7 426.2 470.0 423.5 500 424C530.0 424.5 566.7 431.0 600 431C633.3 431.0 666.7 424.3 700 424C733.3 423.7 783.3 428.2 800 429"];
  var BODY = "M318 330C311.3 328.0 292.3 324.3 278 318C263.7 311.7 247.0 302.0 232 292C217.0 282.0 203.3 267.3 188 258C172.7 248.7 157.3 241.3 140 236C122.7 230.7 93.3 227.7 84 226C88.0 223.7 104.0 214.3 108 212C106.3 209.7 99.7 200.3 98 198C106.7 197.7 131.0 197.3 150 196C169.0 194.7 191.7 195.3 212 190C232.3 184.7 255.3 174.3 272 164C288.7 153.7 302.3 139.7 312 128C321.7 116.3 324.0 104.7 330 94C336.0 83.3 339.3 71.8 348 64C356.7 56.2 369.7 50.2 382 47C394.3 43.8 410.3 42.5 422 45C433.7 47.5 444.0 55.5 452 62C460.0 68.5 466.0 77.0 470 84C474.0 91.0 475.0 100.7 476 104C476.0 108.3 476.0 125.7 476 130C477.0 137.7 482.3 159.0 482 176C481.7 193.0 481.0 213.7 474 232C467.0 250.3 454.3 271.0 440 286C425.7 301.0 402.7 314.5 388 322C373.3 329.5 363.7 329.7 352 331C340.3 332.3 323.7 330.2 318 330Z";
  /* the finished bird without the ground, for places that have their own line to stand on */
  var STAND = "M300 427C305.0 426.0 330.0 420.8 330 421C330.0 421.2 302.0 426.0 300 428C298.0 430.0 315.0 432.2 318 433C315.5 431.5 305.0 431.2 303 424C301.0 416.8 304.5 402.0 306 390C307.5 378.0 310.0 362.0 312 352C314.0 342.0 317.0 333.7 318 330C311.3 328.0 292.3 324.3 278 318C263.7 311.7 247.0 302.0 232 292C217.0 282.0 203.3 267.3 188 258C172.7 248.7 157.3 241.3 140 236C122.7 230.7 93.3 227.7 84 226C88.0 223.7 104.0 214.3 108 212C106.3 209.7 99.7 200.3 98 198C106.7 197.7 131.0 197.3 150 196C169.0 194.7 191.7 195.3 212 190C232.3 184.7 255.3 174.3 272 164C288.7 153.7 302.3 139.7 312 128C321.7 116.3 327.0 99.7 330 94C333.0 89.0 339.3 72.0 348 64C356.7 56.0 374.7 51.7 382 46C389.3 40.3 393.0 35.7 392 30C391.0 24.3 380.3 13.7 376 12C371.7 10.3 364.7 16.0 366 20C367.3 24.0 378.3 32.2 384 36C389.7 39.8 396.0 46.0 400 43C404.0 40.0 408.0 26.2 408 18C408.0 9.8 403.3 -3.7 400 -6C396.7 -8.3 388.0 -1.7 388 4C388.0 9.7 396.0 21.5 400 28C404.0 34.5 407.0 43.3 412 43C417.0 42.7 425.3 31.8 430 26C434.7 20.2 440.3 11.7 440 8C439.7 4.3 431.3 1.3 428 4C424.7 6.7 421.0 17.3 420 24C419.0 30.7 416.7 37.7 422 44C427.3 50.3 444.0 55.3 452 62C460.0 68.7 466.0 77.0 470 84C474.0 91.0 475.0 100.7 476 104C485.0 106.0 521.0 114.0 530 116C521.0 118.3 485.0 127.7 476 130C477.0 137.7 482.3 159.0 482 176C481.7 193.0 481.0 213.7 474 232C467.0 250.3 454.3 271.0 440 286C425.7 301.0 402.7 314.5 388 322C373.3 329.5 358.0 329.5 352 331C348.3 325.8 330.0 311.5 330 300C330.0 288.5 341.7 274.3 352 262C362.3 249.7 384.3 238.7 392 226C399.7 213.3 404.7 194.3 398 186C391.3 177.7 370.7 174.3 352 176C333.3 177.7 307.7 186.7 286 196C264.3 205.3 226.0 223.3 222 232C218.0 240.7 259.7 242.3 262 248C264.3 253.7 232.0 261.7 236 266C240.0 270.3 280.7 270.0 286 274C291.3 278.0 260.7 288.3 268 290C275.3 291.7 312.7 282.3 330 284C347.3 285.7 363.0 293.3 372 300C381.0 306.7 382.0 320.0 384 324C383.7 329.3 382.7 344.7 382 356C381.3 367.3 380.7 380.7 380 392C379.3 403.3 374.0 419.3 378 424C382.0 428.7 404.3 419.0 404 420C403.7 421.0 377.7 427.5 376 430C374.3 432.5 391.0 434.2 394 435";
  var EARTH = "M-40 430C-23.3 429.0 25.0 423.8 60 424C95.0 424.2 136.3 430.8 170 431C203.7 431.2 240.3 425.7 262 425C283.7 424.3 293.7 426.7 300 427M394 435C398.3 433.8 402.3 429.8 420 428C437.7 426.2 470.0 423.5 500 424C530.0 424.5 566.7 431.0 600 431C633.3 431.0 666.7 424.3 700 424C733.3 423.7 783.3 428.2 800 429";
  var BEAK = 'M474 104L532 116L474 131Z';
  function birdArt(stand) {
    var d = stand ? STAND : LINE.join('');
    return '<g class="c-colour"><path d="' + BODY + '" fill="#FFD438" transform="translate(7 5)"/><path d="' + BEAK + '" fill="#EE8027" transform="translate(4 3)"/></g>' +
      (stand ? '' : '<path class="c-earth" d="' + EARTH + '"/>') + '<path class="c-edge" d="' + STAND + '"/><path class="c-pen" d="' + d + '"/><circle class="c-eye" cx="428" cy="88" r="6.5"/>';
  }
  var pen = document.createElementNS(NS, 'svg');
  pen.setAttribute('class', 'c-bird'); pen.setAttribute('viewBox', '-30 -24 780 474'); pen.setAttribute('aria-hidden', 'true');
  pen.innerHTML = birdArt() + '<circle class="c-tip" r="9"/>';
  document.body.insertBefore(pen, document.body.firstChild);
  var path = pen.querySelector('.c-pen'), tip = pen.querySelector('.c-tip'), ends = [0], total;
  (function () {
    var t = document.createElementNS(NS, 'path'); pen.appendChild(t);
    LINE.forEach(function (d, k) { t.setAttribute('d', LINE.slice(0, k + 1).join('')); ends.push(t.getTotalLength()); });
    pen.removeChild(t); total = ends[7]; path.style.strokeDasharray = total + ' ' + (total + 10);
  })();
  var step = -1, far = 0, now = 0, want = 0, busy = 0, touched = {};
  function put() {
    path.style.strokeDashoffset = total - now;
    var p = path.getPointAtLength(now); tip.setAttribute('cx', p.x); tip.setAttribute('cy', p.y);
  }
  function run() {
    busy = 0;
    var d = want - now;
    if (calm.matches || Math.abs(d) < 1.5) { now = want; put(); pen.classList.toggle('is-done', far >= 7); return; }
    now += d * .055 + (d > 0 ? 1 : -1); put(); busy = requestAnimationFrame(run);
  }
  /* how much of this step has been answered: sliders moved, or boxes with words in them */
  function part() {
    var box = $(step === 6 ? 'screen-canvas' : 'quiz-items'); if (!box) return 0;
    var f = all(step === 6 ? '.canvas-dimension .canvas-slider' : '.canvas-slider, textarea', box); if (!f.length) return 0;
    return f.filter(function (n) { return n.tagName === 'TEXTAREA' ? n.value.trim() : touched[n.id]; }).length / f.length;
  }
  function draw() {
    if (step >= 0 && step < 7) far = Math.max(far, step + .15 + .85 * part());
    if (step >= 7) far = 7;
    var k = Math.min(6, Math.floor(far)); want = ends[k] + (ends[k + 1] - ends[k]) * Math.min(1, far - k);
    if (!busy) busy = requestAnimationFrame(run);
  }
  put();

  function place_(id) {
    document.body.setAttribute('data-screen', id.replace('screen-', ''));
    if (id === 'screen-intro') { step = -1; far = 0; now = want = 0; touched = {}; pen.classList.remove('is-done'); put(); }
    else if (id === 'screen-quiz') step = quizStep;
    else if (id === 'screen-canvas') step = 6;
    else if (id === 'screen-landing' || id === 'screen-snapshot' || id === 'screen-results') step = 7;
    if (step >= 0) draw();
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
    var t = e.target; if (!t || !t.classList) return;
    if (t.classList.contains('canvas-slider')) { t.style.background = ''; speak(t); }
    if (step >= 0 && step < 7) { touched[t.id] = 1; draw(); }
  });

  /* ---- the flow ---- */
  var _goTo = window.goTo;
  window.goTo = function (id) {
    _goTo.apply(this, arguments);
    place_(id);
    if (id === 'screen-canvas') all('#screen-canvas .canvas-slider').forEach(speak);
    tidy($(id));
    if (id !== 'screen-intro') focusHeading('#' + id + ' h1, #' + id + ' h2');
  };
  var _step = window.renderQuizStep;
  window.renderQuizStep = function () {
    _step.apply(this, arguments);
    $('quiz-kicker').textContent = 'Step ' + (quizStep + 1) + ' of 7';
    $('quiz-next').textContent = quizStep === QUIZ_STEPS.length - 1 ? 'On to your Life Canvas' : 'Next';
    var n = $('c-quiz-note'); if (n) n.hidden = true;
    all('#quiz-items .canvas-slider').forEach(speak);
    if (document.body.getAttribute('data-screen') === 'quiz') { place_('screen-quiz'); focusHeading('#quiz-title'); }
  };
  var _next = window.quizNext;
  window.quizNext = function () {
    var real = window.alert;
    window.alert = function (msg) { var n = $('c-quiz-note'); n.textContent = msg; n.hidden = false; };
    try { _next.apply(this, arguments); } finally { window.alert = real; }
  };
  var note = document.createElement('p');
  note.id = 'c-quiz-note'; note.className = 'c-note'; note.hidden = true; note.setAttribute('role', 'alert');
  $('quiz-items').insertAdjacentElement('afterend', note);

  /* ---- static wording and drawings ---- */
  $('quiz-back').textContent = 'Back';
  document.querySelector('#screen-canvas .eyebrow').textContent = 'Step 7 of 7';
  document.querySelector('#screen-snapshot h2').innerHTML = 'There you are. <em>Here\u2019s what we found.</em>';
  var promise = document.createElement('p');
  promise.className = 'c-promise'; promise.textContent = 'Every step draws a little more of your bird.';
  document.querySelector('#screen-intro .intro-mechanic').insertAdjacentElement('afterend', promise);
  var need = $('intro-timing-note');
  if (need) need.textContent = 'Free, about 15 minutes. You\u2019ll need an email to open your full read.';
  $('landing-loading').setAttribute('role', 'status');
  $('screen-intro').insertAdjacentHTML('beforeend', '<div class="c-open">' + scene('inner-compass') + rule() + '</div>');
  var logo = document.querySelector('.nav-bird'); ['data-logo-light', 'data-logo-dark', 'src'].forEach(function (a) { logo.setAttribute(a, '/images/ink/bird-logo.webp'); });
  tidy(document);

  /* ---- the read: put pieces where the design has them (ids stay the same) ---- */
  var head = document.querySelector('#screen-results .result-header');
  var side = document.querySelector('#screen-results .dashboard-sidebar');
  var main = document.querySelector('#screen-results .dashboard-main');
  var art = document.createElement('div'); art.className = 'c-hero';
  art.innerHTML = '<svg class="c-bird is-done" viewBox="60 -24 520 474" role="img" aria-label="Your bird, finished and coloured in">' + birdArt(true) + '</svg>';
  head.appendChild(art);
  head.insertAdjacentHTML('beforeend', '<div class="c-ground">' + rule() + '</div>');
  var strain = $('strain-bend-wrap');
  var birds = document.createElement('div'); birds.className = 'c-birds';
  strain.querySelector('.strain-bend-track').insertAdjacentElement('beforebegin', birds);
  var who = $('result-who').closest('details'), showing = $('result-showing-wrap'), stuck = $('result-stuck').closest('details'), rem = $('result-remember').closest('details');
  [who, showing, stuck, $('result-quote'), rem].forEach(function (n) { main.insertBefore(n, $('result-wired').closest('details')); });
  main.insertBefore($('result-hero-snapshot'), who);
  main.appendChild($('ic-unlock'));
  var foot = document.createElement('div'); foot.className = 'c-about-read';
  main.insertBefore(foot, $('result-role'));
  [$('result-hero-meter-wrap'), $('result-confidence-summary')].forEach(function (n) { foot.appendChild(n); });
  main.appendChild($('share-hero-card'));

  /* on one column, the picture sections sit after the opening sections instead of ahead of them */
  var narrow = window.matchMedia('(max-width: 1000px)');
  function place() {
    var spot = narrow.matches ? $('result-wired').closest('details') : side.firstChild;
    [$('canvas-redo-panel'), $('canvas-result-wrap'), strain].forEach(function (n) { (narrow.matches ? main : side).insertBefore(n, spot); spot = n; });
  }
  place(); narrow.addEventListener('change', place);

  who.insertAdjacentHTML('beforebegin', scene('deep-roots', 'c-scene'));
  stuck.insertAdjacentHTML('beforebegin', scene('tangle-within', 'c-scene'));
  document.querySelector('#whats-next-panel .sidebar-card-ember').insertAdjacentHTML('afterbegin', scene('decision-clarity', 'c-scene'));

  /* two birds leave the same spot. How far apart they end up is the page's own strain figure */
  function flier(fill) {
    return '<g transform="scale(.15) translate(-300 -330)"><path d="' + BODY + '" fill="#fff" stroke="#fff" stroke-width="40" stroke-linejoin="round"/><path d="' + BODY + '" fill="' + fill + '" stroke="#202126" stroke-width="14" stroke-linejoin="round"/><path d="' + BEAK + '" fill="#EE8027" stroke="#202126" stroke-width="12" stroke-linejoin="round"/><path d="M352 176L286 196L222 232L262 250L240 268L330 284C384 262 412 214 398 186Z" fill="none" stroke="#202126" stroke-width="12" stroke-linejoin="round"/><circle cx="428" cy="92" r="13" fill="#202126"/></g>';
  }
  function drawBirds() {
    var w = parseFloat($('strain-bend-fill').style.width) || 24, y = 148 - (w - 24) / 72 * 82 - 16, x = 330;
    birds.innerHTML = '<svg viewBox="0 0 410 200" role="img" aria-label="Two birds leave the same spot. One follows your natural wiring. The other shows how you are moving right now."><path d="M14 178C120 174 230 164 352 152" class="c-way"/><path d="M14 178C130 ' + (164 + (y - 52) * .08) + ' 230 ' + (y + 26) + ' ' + x + ' ' + (y + 4) + '" class="c-way c-way-now"/><circle cx="14" cy="178" r="6" class="c-dot"/><g transform="translate(362 152)">' + flier('#FFD438') + '</g><g transform="translate(330 ' + (y + 4) + ') rotate(-10)">' + flier('#A99BD8') + '</g></svg>';
  }

  /* Life Canvas as a five petal flower */
  var PETALS = [['why', 'Passion &', 'Purpose', '#FFD438'], ['who', 'Connections', '', '#EE8027'], ['where', 'Spaces', '', '#7FC4BE'], ['what', 'Resources', '', '#6F90EA'], ['how', 'Energy &', 'Wellbeing', '#A99BD8']];
  function petal(L, w) { return 'M0 0C' + -w * .5 + ' ' + -L * .3 + ' ' + -w + ' ' + -L * .8 + ' 0 ' + -L + 'C' + w + ' ' + -L * .8 + ' ' + w * .5 + ' ' + -L * .3 + ' 0 0Z'; }
  function score(s, k) { return typeof s[k] === 'number' ? s[k] : 50; }
  function drawFlower(scores) {
    var wrap = $('canvas-sunburst-wrap'), box = wrap.querySelector('.c-flower');
    if (!box) { box = document.createElement('div'); box.className = 'c-flower'; wrap.appendChild(box); }
    var a = '', b = '';
    PETALS.forEach(function (p, i) {
      var v = score(scores, p[0]), L = 34 + v * 1.3, w = 44 + v * .42, r = i * 72 * Math.PI / 180, s = Math.sin(r), R = 184;
      a += '<g transform="rotate(' + i * 72 + ')"><path d="' + petal(164, 86) + '" class="c-full"/><path d="' + petal(L, w) + '" fill="' + p[3] + '" transform="translate(4 3)"/><path d="' + petal(L, w) + '" class="c-petal"/><path d="M0 -20Q3 ' + -L * .3 + ' 0 ' + -L * .5 + '" class="c-vein"/></g>';
      var nx = s * Math.max(L * .68, 46), ny = -Math.cos(r) * Math.max(L * .68, 46), lx = s * R, ly = -Math.cos(r) * R - (p[2] ? 14 : 0) + (i ? 6 : 2);
      b += '<circle cx="' + nx + '" cy="' + ny + '" r="17" fill="#fff"/><text class="c-num" x="' + nx + '" y="' + (ny + 7) + '" text-anchor="middle" font-size="19" font-weight="600">' + v + '</text><text y="' + ly + '" text-anchor="' + (Math.abs(s) < .1 ? 'middle' : s > 0 ? 'start' : 'end') + '" font-size="20"><tspan x="' + lx + '">' + p[1].replace('&', '&amp;') + '</tspan>' + (p[2] ? '<tspan x="' + lx + '" dy="23">' + p[2] + '</tspan>' : '') + '</text>';
    });
    box.innerHTML = '<svg viewBox="-290 -215 580 400" role="img" aria-label="Life Canvas as a five petal flower. ' + PETALS.map(function (p) { return (p[1] + ' ' + p[2]).trim().replace('&', 'and') + ' ' + score(scores, p[0]); }).join(', ') + '.">' + a + '<circle r="16" fill="#fff" stroke="#202126" stroke-width="2.5"/>' + b + '</svg>';
  }
  /* history pop-up: same drawings, in this palette */
  var SWAP = { '#f5c842': '#FFD438', '#4adea8': '#EE8027', '#5ab4f0': '#7FC4BE', '#e8734a': '#6F90EA', '#c94aad': '#A99BD8' };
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
    var x = c.getContext('2d'), serif = '"Playfair Display", Georgia, serif', sans = '"DM Sans", system-ui, sans-serif', y = 190;
    x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, 1200, 630);
    x.fillStyle = '#202126'; x.font = 'italic 400 30px ' + serif; x.fillText('lil\u2019 bird Inner Compass', 72, 96);
    var hero = p.archetypePlain || p.archetype || 'My Inner Compass read', desc = p.archetypePlainDescription || p.archetypeSub || '';
    var is = [p.mbti, p.enneagram].filter(Boolean).join(', '), core = [p.likelyCoreMbti, p.likelyCoreEnneagram].filter(Boolean).join(', ');
    x.font = '400 72px ' + serif; y += _wrapShareCardText(x, hero, 72, y, 600, 80, 2) * 80 + 4;
    if (desc) { x.fillStyle = '#214DBA'; x.font = 'italic 400 31px ' + serif; y += _wrapShareCardText(x, desc, 72, y, 600, 42, 3) * 42 + 14; }
    x.fillStyle = '#202126';
    if (core || is) { x.font = '500 24px ' + sans; x.fillText(core && core !== is ? 'Natural ' + core + (is ? '   Now ' + is : '') : (is || core), 72, y); y += 48; }
    var open = ((p.whoYouAre || p.whoYouAreTeaser || '').split(/\n\n/).filter(Boolean)[0] || '').trim();
    if (open && y < 440) { x.font = '400 24px ' + sans; _wrapShareCardText(x, open, 72, y, 600, 34, Math.min(3, Math.floor((490 - y) / 34) + 1)); }
    x.font = '500 22px ' + sans; x.fillText('lilbird.life/inner-compass', 72, 590);
    x.fillStyle = '#55575F'; x.textAlign = 'right'; x.fillText('The rest of my read stays private', 1128, 590); x.textAlign = 'left';
    x.save(); x.translate(660, 128); x.scale(.95, .95); x.lineCap = x.lineJoin = 'round';
    x.save(); x.translate(7, 5); x.fillStyle = '#FFD438'; x.fill(new Path2D(BODY)); x.fillStyle = '#EE8027'; x.fill(new Path2D(BEAK)); x.restore();
    x.strokeStyle = '#202126'; x.lineWidth = 3.8; x.stroke(new Path2D(LINE.join('')));
    x.fillStyle = '#202126'; x.beginPath(); x.arc(428, 88, 6.5, 0, 7); x.fill();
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

  place_((document.querySelector('.screen.active') || { id: 'screen-intro' }).id);
})();
