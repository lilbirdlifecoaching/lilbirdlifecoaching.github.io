/* One valley homepage: rocks, voices, Solo mountains, 2 degree slider. */
(function () {
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var one = function (s) { return document.querySelector(s); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ROCKS = [
    { id: '1', name: 'Uncertainty', phrase: "I know something needs to change. I just can't name what.", help: "We map what's going on until you can name it, then choose one next move.", href: '/articles/how-do-you-know-youre-ready-for-life-coaching.html' },
    { id: '5', name: 'Overthinking', phrase: 'I keep having the same conversations with myself and going nowhere.', help: 'We get the loop out of your head and onto the table, and turn it into a decision.', href: '/articles/stuck-between-two-paths.html' },
    { id: '3', name: 'Disconnection', phrase: "On paper, my life looks fine. From the inside, it doesn't feel like mine.", help: "We look at how you're wired, and where your life stopped matching it.", href: '/articles/on-paper-my-life-looks-fine.html' },
    { id: '4', name: 'Feeling stuck', phrase: "I'm not in crisis. I'm just stuck. And I'm tired of it.", help: "We find the one thing that's holding, and the smallest step that shifts it.", href: '/articles/feeling-stuck-in-your-late-twenties.html' },
    { id: '2', name: 'Career', phrase: "I want to change careers, but I don't know where to start.", help: "You've spent years getting good at something you're no longer sure you want. We work out what's draining you, what you want next and what you can realistically do about it.", href: '/articles/how-to-get-unstuck-in-your-career.html' }
  ];

  function pickRock(i) {
    var rock = ROCKS[i];
    if (!rock) return;
    one('#rock-phrase').textContent = '\u201C' + rock.phrase + '\u201D';
    one('#rock-help').textContent = rock.help;
    one('#rock-link').setAttribute('href', rock.href);
    all('[data-rock-pill]').forEach(function (b, k) {
      b.setAttribute('aria-pressed', k === i ? 'true' : 'false');
    });
    all('[data-rock-art]').forEach(function (b) {
      var on = b.getAttribute('data-rock-art') === String(i);
      b.classList.toggle('is-lifted', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    all('.rock-path').forEach(function (p) {
      var on = p.getAttribute('data-rock') === rock.id;
      p.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  all('[data-rock-pill]').forEach(function (b) {
    b.addEventListener('click', function () { pickRock(Number(b.getAttribute('data-rock-pill'))); });
  });
  all('.rock-path').forEach(function (p) {
    function choose() {
      var id = p.getAttribute('data-rock');
      var i = ROCKS.findIndex(function (r) { return r.id === id; });
      pickRock(i);
    }
    p.addEventListener('click', choose);
    p.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        choose();
      }
    });
  });

  var VOICES = [
    ['Wanda L', 'Marketing and brand consultant', "Luke asked me to dream, something I hadn't done in a long time. I'm confident that even after one session, you will feel empowered and capable."],
    ['Nathan Dunn', 'Mechanical Engineering Manager, Lam Research', 'I uncovered blind spots, gained practical tools, and felt recognised for who I was becoming \u2014 not just what I was producing.'],
    ['Ed Barker', 'VP of Engineering', "An important breakthrough was realising the calling didn't have to be about duty. It was OK to ask, 'Ed, what do you want?'"],
    ['Deb B', 'Hair stylist', "I've reached a greater work/life balance, more confidence, and a clear vision for my future."]
  ];
  all('[data-voice]').forEach(function (b) {
    b.addEventListener('click', function () {
      var i = Number(b.getAttribute('data-voice'));
      one('#voice-quote').textContent = '\u201C' + VOICES[i][2] + '\u201D';
      one('#voice-who').textContent = VOICES[i][0];
      one('#voice-role').textContent = VOICES[i][1];
      all('[data-voice]').forEach(function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
    });
  });

  var NAMES = ['Childhood', 'Teens', 'Twenties', 'Big move', 'The hard year', 'Now'];
  var v = [62, 34, 70, 48, 22, 82];
  function peak(k) {
    var w = 22 + v[k] * 0.72;
    var cx = 9 + k * 16.4;
    var m = k % 2 === 1;
    var im = one('[data-peak="' + k + '"]');
    var dot = one('[data-dot="' + k + '"]');
    if (!im || !dot) return;
    im.style.width = w + '%';
    im.style.left = (cx - w * (m ? 0.447 : 0.553)) + '%';
    im.style.transform = m ? 'scaleX(-1)' : 'none';
    im.style.zIndex = String(100 - v[k]);
    dot.style.left = cx + '%';
    dot.style.top = (76 - w * 0.712) + '%';
  }
  all('[data-lift]').forEach(function (x) {
    x.addEventListener('input', function () {
      var k = Number(x.getAttribute('data-lift'));
      v[k] = Number(x.value);
      peak(k);
      one('#solo-ask').textContent = v[k] >= 50
        ? 'You put \u201C' + NAMES[k] + '\u201D up high. What did that season give you that you still carry?'
        : 'You put \u201C' + NAMES[k] + '\u201D down low. Who were you before it, and what came with you out of it?';
    });
  });

  function shift(miles) {
    var t = miles / 500;
    var A = 10 + 58 * t;
    var bx = 14 + 72 * t;
    var xs = [];
    var k;
    var f = function (x) { return 84 - A * Math.pow((x - 4) / 96, 1.3); };
    for (k = 0; k < 25; k++) xs.push(4 + 96 * k / 24);
    one('#deg-wedge').style.clipPath = 'polygon(' + xs.map(function (x) { return x.toFixed(2) + '% ' + f(x).toFixed(2) + '%'; }).join(', ') + ', 100% 84%)';
    one('#deg-rise').setAttribute('d', 'M' + xs.map(function (x) { return x.toFixed(2) + ' ' + f(x).toFixed(2); }).join('L'));
    var b = one('#deg-bird');
    b.style.left = bx + '%';
    b.style.top = f(bx) + '%';
    b.style.transform = 'translate(-50%, -94%) rotate(' + (-2 - 13 * t).toFixed(1) + 'deg)';
    one('#miles-count').textContent = String(miles);
    one('#miles-gap').textContent = (2 * miles * Math.sin(Math.PI / 180)).toFixed(1);
  }
  var miles = one('#miles');
  if (miles) miles.addEventListener('input', function () { shift(Number(miles.value)); });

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

  if (reduce) document.body.classList.add('reduce-motion');
  pickRock(4);
  v.forEach(function (_, k) { peak(k); });
  if (miles) shift(Number(miles.value));
  syncChrome();
})();
