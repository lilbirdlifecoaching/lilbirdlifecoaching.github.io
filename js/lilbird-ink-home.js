/* Direction C homepage: rocks, voices, the life line, 2 degrees, and lines that draw themselves in. */
(function () {
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var one = function (s) { return document.querySelector(s); };
  var curl = function (t) { return t.replace(/([A-Za-z])'([a-z])/g, '$1\u2019$2'); };
  document.documentElement.classList.add('ink-js');

  /* lines draw in once, when their section arrives */
  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-drawn'); seen.unobserve(e.target); } }); }, { threshold: .1 });
    all('.line').forEach(function (l) { seen.observe(l.parentNode); });
  } else all('.line').forEach(function (l) { l.classList.add('is-drawn'); });

  /* the opening drawings take turns. Pause stops them; people who ask for less motion get "Next drawing" only */
  (function () {
    var pics = all('.hero-pic'), pause = one('#hero-pause'), next = one('#hero-next'), at = 0, timer = 0, playing = true;
    var still = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (pics.length < 2) return;
    function show(n) {
      pics[at].classList.remove('is-on', 'is-new');
      at = n % pics.length;
      pics[at].classList.add('is-on');
      if (!still.matches) pics[at].classList.add('is-new');
    }
    function run() {
      clearInterval(timer);
      pause.hidden = still.matches;
      pause.textContent = playing ? 'Pause' : 'Play';
      if (playing && !still.matches) timer = setInterval(function () { if (!document.hidden && window.scrollY < window.innerHeight) show(at + 1); }, 9000);
    }
    pics.forEach(function (p) { p.loading = 'eager'; });
    pause.addEventListener('click', function () { playing = !playing; run(); });
    next.addEventListener('click', function () { playing = false; show(at + 1); run(); });
    if (still.addEventListener) still.addEventListener('change', run);
    run();
  })();

  var ROCKS = [
    { id: '1', name: 'Uncertainty', phrase: "I know something needs to change. I just can't name what.", help: "We map what's going on until you can name it, then choose one next move.", href: '/articles/how-do-you-know-youre-ready-for-life-coaching.html' },
    { id: '5', name: 'Overthinking', phrase: 'I keep having the same conversations with myself and going nowhere.', help: 'We get the loop out of your head and onto the table, and turn it into a decision.', href: '/articles/stuck-between-two-paths.html' },
    { id: '3', name: 'Disconnection', phrase: "On paper, my life looks fine. From the inside, it doesn't feel like mine.", help: "We look at how you're wired, and where your life stopped matching it.", href: '/articles/on-paper-my-life-looks-fine.html' },
    { id: '4', name: 'Feeling stuck', phrase: "I'm not in crisis. I'm just stuck. And I'm tired of it.", help: "We find the one thing that's holding, and the smallest step that shifts it.", href: '/articles/feeling-stuck-in-your-late-twenties.html' },
    { id: '2', name: 'Career', phrase: "I want to change careers, but I don't know where to start.", help: "You've spent years getting good at something you're no longer sure you want. We work out what's draining you, what you want next and what you can realistically do about it.", href: '/articles/how-to-get-unstuck-in-your-career.html' }
  ];

  function pickRock(i) {
    var rock = ROCKS[i]; if (!rock) return;
    one('#rock-phrase').textContent = '\u201C' + curl(rock.phrase) + '\u201D';
    one('#rock-help').textContent = curl(rock.help);
    one('#rock-link').setAttribute('href', rock.href);
    all('[data-rock-pill]').forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
  }
  all('[data-rock-pill]').forEach(function (b) { b.addEventListener('click', function () { pickRock(Number(b.getAttribute('data-rock-pill'))); }); });

  var VOICES = [
    ['Wanda L', 'Marketing and brand consultant', "Luke asked me to dream, something I hadn't done in a long time. I'm confident that even after one session, you will feel empowered and capable."],
    ['Nathan Dunn', 'Mechanical Engineering Manager, Lam Research', 'I uncovered blind spots, gained practical tools, and felt recognised for who I was becoming \u2014 not just what I was producing.'],
    ['Ed Barker', 'VP of Engineering', "An important breakthrough was realising the calling didn't have to be about duty. It was OK to ask, 'Ed, what do you want?'"],
    ['Deb B', 'Hair stylist', "I've reached a greater work/life balance, more confidence, and a clear vision for my future."]
  ];
  all('[data-voice]').forEach(function (b) {
    b.addEventListener('click', function () {
      var i = Number(b.getAttribute('data-voice'));
      one('#voice-quote').textContent = '\u201C' + curl(VOICES[i][2]) + '\u201D';
      one('#voice-who').textContent = VOICES[i][0];
      one('#voice-role').textContent = VOICES[i][1];
      all('[data-voice]').forEach(function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
    });
  });

  /* the life line: drag a dot, or use the arrow keys */
  var NAMES = ['Childhood', 'Teens', 'Twenties', 'Big move', 'The hard year', 'Now'];
  var v = [62, 34, 70, 48, 22, 82];
  var X = window.innerWidth > 860 ? [9, 25, 42, 58, 74, 89] : [12, 27, 41, 60, 75, 89];
  var box = one('#life');
  function Y(k) { return 82 - v[k] * .58; }
  function drawLife() {
    var w = box.clientWidth, h = box.clientHeight, svg = one('.life-svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    var p = [[-12, h * .62]]; v.forEach(function (_, k) { p.push([w * X[k] / 100, h * Y(k) / 100]); }); p.push([w + 12, h * (Y(5) + 3) / 100]);
    var d = 'M' + p[0].join(' ');
    for (var i = 1; i < p.length; i++) { var m = (p[i][0] - p[i - 1][0]) * .46; d += 'C' + (p[i - 1][0] + m) + ' ' + p[i - 1][1] + ' ' + (p[i][0] - m) + ' ' + p[i][1] + ' ' + p[i].join(' '); }
    one('#life-line').setAttribute('d', d);
    all('.dot').forEach(function (b, k) { b.style.left = X[k] + '%'; b.style.top = Y(k) + '%'; b.setAttribute('aria-valuenow', v[k]); b.setAttribute('aria-valuetext', v[k] >= 50 ? 'High, ' + v[k] : 'Low, ' + v[k]); });
    all('.dot-name').forEach(function (n, k) { n.style.left = X[k] + '%'; n.style.top = Y(k) + '%'; n.classList.toggle('is-up', v[k] >= 50); });
    /* the bird sits on the line between "The hard year" and "Now", on its way up */
    var path = one('#life-line'), L = path.getTotalLength(), lo = 0, hi = L, t = w * .5 , pt;
    for (i = 0; i < 18; i++) { var mid = (lo + hi) / 2; pt = path.getPointAtLength(mid); if (pt.x < t) lo = mid; else hi = mid; }
    one('#life-bird').style.left = pt.x + 'px'; one('#life-bird').style.top = pt.y + 'px';
  }
  function setLife(k, n) {
    v[k] = Math.max(0, Math.min(100, Math.round(n))); drawLife();
    one('#solo-ask').textContent = v[k] >= 50
      ? 'You put \u201C' + NAMES[k] + '\u201D up high. What did that season give you that you still carry?'
      : 'You put \u201C' + NAMES[k] + '\u201D down low. Who were you before it, and what came with you out of it?';
  }
  all('.dot').forEach(function (b, k) {
    var on = false;
    b.addEventListener('pointerdown', function (e) { on = true; b.classList.add('is-on'); b.setPointerCapture(e.pointerId); });
    b.addEventListener('pointermove', function (e) { if (!on) return; var r = box.getBoundingClientRect(); setLife(k, (82 - (e.clientY - r.top) / r.height * 100) / .58); });
    ['pointerup', 'pointercancel'].forEach(function (n) { b.addEventListener(n, function () { on = false; b.classList.remove('is-on'); }); });
    b.addEventListener('keydown', function (e) {
      var s = { ArrowUp: 4, ArrowRight: 4, ArrowDown: -4, ArrowLeft: -4, PageUp: 20, PageDown: -20, Home: -100, End: 100 }[e.key];
      if (s) { e.preventDefault(); setLife(k, v[k] + s); }
    });
  });
  window.addEventListener('resize', drawLife);

  function shift(miles) {
    var t = miles / 500, A = 10 + 62 * t, xs = [], k, bx = 12 + 66 * t;
    var f = function (x) { return 88 - A * Math.pow(x / 100, 1.35); };
    for (k = 0; k < 31; k++) xs.push(bx * k / 30);
    one('#deg-rise').setAttribute('d', 'M' + xs.map(function (x) { return x.toFixed(2) + ' ' + f(x).toFixed(2); }).join('L'));
    var b = one('#deg-plane');
    b.style.left = bx + '%'; b.style.top = f(bx) + '%'; var r = b.parentNode.getBoundingClientRect(); b.style.transform = 'translate(-6%, -46%) rotate(' + (Math.atan2((f(bx) - f(bx - 4)) * r.height, 4 * r.width) * 180 / Math.PI).toFixed(1) + 'deg)';
    one('#miles-count').textContent = String(miles);
    one('#miles-gap').textContent = (2 * miles * Math.sin(Math.PI / 180)).toFixed(1);
  }
  var miles = one('#miles');
  miles.addEventListener('input', function () { shift(Number(miles.value)); });
  window.addEventListener('resize', function () { shift(Number(miles.value)); });

  function syncChrome() {
    var nav = document.getElementById('site-nav');
    var win = document.getElementById('lb-win');
    var menuOpen = nav && nav.classList.contains('menu-open');
    var chatOpen = win && win.classList.contains('open');
    var keyboard = false;
    if (window.visualViewport) {
      keyboard = window.visualViewport.height < window.innerHeight - 120;
    }
    document.body.classList.toggle('bar-hidden', !!(menuOpen || chatOpen || keyboard));
  }
  var nav = document.getElementById('site-nav');
  if (nav && window.MutationObserver) {
    new MutationObserver(syncChrome).observe(nav, { attributes: true, attributeFilter: ['class'] });
  }
  var win = document.getElementById('lb-win');
  if (win && window.MutationObserver) {
    new MutationObserver(syncChrome).observe(win, { attributes: true, attributeFilter: ['class'] });
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncChrome);
  }
  window.addEventListener('focusin', syncChrome);
  window.addEventListener('focusout', function () { window.setTimeout(syncChrome, 50); });

  pickRock(4); drawLife(); shift(Number(miles.value)); syncChrome();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawLife);
})();
