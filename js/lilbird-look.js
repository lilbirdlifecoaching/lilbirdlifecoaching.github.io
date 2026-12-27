/* Direction C ("ink") look for the Nest, the Tools for the Tangle and Solo.
 *
 * Off unless asked for:  ?look=ink turns it on for this browser tab, ?look=now turns it off.
 * To make it the default for everyone, set INK_FOR_EVERYONE to true. To go back, set it to false.
 *
 * Load this first in <head>, before any stylesheet, then call LilbirdLook.apply() after the last stylesheet.
 *   <link data-look="old">  is used when the look is off
 *   <link data-look="ink" media="not all">  is used when the look is on
 * Nothing here reads or writes member data.
 */
(function (global) {
  var INK_FOR_EVERYONE = false;
  var KEY = 'lilbird-app-look';
  var root = document.documentElement;
  var asked = null;
  try {
    var q = new URLSearchParams(global.location.search).get('look');
    if (q === 'ink' || q === 'now') global.sessionStorage.setItem(KEY, q);
    asked = global.sessionStorage.getItem(KEY);
  } catch (e) { /* private mode: fall through to the default */ }
  var ink = asked ? asked === 'ink' : INK_FOR_EVERYONE;
  if (ink) root.classList.add('ink');

  /* width and height of each drawing, so nothing jumps while it loads */
  var SIZES = {
    'adventure-map': [622, 488], 'am-i-ready-for-coaching': [635, 491], 'ask': [713, 506], 'birdsong': [710, 501], 'boundary-untangler': [638, 491], 'career-crossroads': [753, 419], 'childhood-photo': [626, 479], 'communication-reset': [593, 447], 'connection-check': [695, 468], 'courage-compass': [669, 503], 'decision-clarity': [705, 473], 'deep-roots': [716, 437], 'energy-inventory': [643, 482], 'expectations-audit': [679, 490], 'family-expectations': [581, 495], 'first-flight': [692, 493], 'forest': [703, 487], 'full-flight-plan': [658, 477], 'glow-map': [727, 463], 'identity-reflection': [652, 486], 'inner-compass': [660, 480], 'life-canvas': [710, 504], 'nurture-prune': [729, 481], 'peak-plunge': [716, 504], 'reflection': [692, 400], 'relationship-dynamic': [704, 494], 'responsibility-inventory': [746, 482], 'rest-or-escape': [706, 493], 'rhythm-reset': [680, 489], 'roots-and-wings': [700, 461], 'roots-feathers': [696, 500], 'shadows-sparks': [661, 468], 'signal-tree': [670, 499], 'soar-steady': [718, 456], 'tangle-within': [729, 500], 'transition-map': [691, 491], 'workload-reset': [539, 484], 'climb': [680, 539], 'drawing': [680, 317], 'hero-man': [680, 407], 'rocks': [680, 455]
  };

  function scene(id, className, alt) {
    var s = SIZES[id];
    if (!ink || !s) return '';
    var big = { climb: 1, drawing: 1, 'hero-man': 1, rocks: 1 }[id];
    var base = '/images/ink/' + id;
    return '<img class="ink-scene ' + (className || '') + '" src="' + base + (big ? '-1000' : '') + '.webp"' +
      (big ? ' srcset="' + base + '-680.webp 680w, ' + base + '-1000.webp 1000w, ' + base + '-1536.webp 1536w" sizes="(max-width: 860px) 92vw, 46vw"' : '') +
      ' width="' + s[0] + '" height="' + s[1] + '" alt="' + (alt || '') + '" loading="lazy" decoding="async">';
  }

  /* one hand-drawn line, the full width of whatever holds it */
  function line(className) {
    return ink ? '<svg class="ink-line ' + (className || '') + '" viewBox="0 0 1200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 11C140 6 260 14 410 10S690 7 820 11 1060 13 1200 8"/></svg>' : '';
  }

  /* which drawing belongs to which place */
  var AREAS = { relationships: 'connection-check', myself: 'shadows-sparks', change: 'decision-clarity', rhythms: 'rhythm-reset', family: 'family-expectations', work: 'career-crossroads' };
  var CHAPTERS = { active: 'climb', resting: 'rest-or-escape', reflections: 'reflection', canvas: 'life-canvas', compass: 'inner-compass', 'returning-soft': 'hero-man', 'new': 'hero-man' };
  var PATHS = { canvas: 'life-canvas', solo: 'adventure-map', guide: 'ask', membership: 'first-flight' };
  var SESSIONS = ['first-flight', 'childhood-photo', 'adventure-map', 'identity-reflection', 'transition-map', 'rhythm-reset', 'forest', 'full-flight-plan'];
  var SOLO_TOOLS = { 'deep-profile': 'inner-compass', 'peak-plunge': 'peak-plunge' };

  function apply() {
    if (!ink) return;
    var links = document.querySelectorAll('link[data-look]');
    for (var i = 0; i < links.length; i++) links[i].media = links[i].getAttribute('data-look') === 'ink' ? 'all' : 'not all';
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', root.getAttribute('data-theme') === 'dark' ? '#171a2b' : '#ffffff');
  }

  /* Solo tool pages share one skeleton, so the opening drawing is placed here once */
  function dressSoloTool() {
    var m = global.location.pathname.match(/\/solo\/tools\/tool-([a-z-]+)\.html$/);
    var page = document.querySelector('.page');
    if (!ink || !m || !page) return;
    document.body.classList.add('ink-tool');
    /* inside a session, the bar above the tool already leads back */
    if (global.self !== global.top) document.body.classList.add('ink-embedded');
    var id = SOLO_TOOLS[m[1]] || m[1];
    var before = page.querySelector('.nav');
    if (before && SIZES[id]) before.insertAdjacentHTML('afterend', '<div class="ink-tool-scene">' + scene(id) + line() + '</div>');
  }

  function dress() {
    if (!ink) return;
    dressSoloTool();
    var kids = document.querySelector('.solo-landing-kids');
    if (kids) kids.innerHTML = scene('climb');
    /* the Solo rail uses typed symbols as icons; keep the words */
    var rail = document.querySelectorAll('.book-rail a, .book-rail-parent, .book-rail-title');
    for (var r = 0; r < rail.length; r++) if (rail[r].children.length === 0) rail[r].textContent = rail[r].textContent.replace(/^[^A-Za-z]+/, '');
    var logos = document.querySelectorAll('.nest-brand-logo, .nav-bird-img, .session-nav-bird-img, .bird-mark-img, .loading-bird img');
    for (var i = 0; i < logos.length; i++) {
      logos[i].removeAttribute('data-logo-dark'); logos[i].removeAttribute('data-logo-light');
      logos[i].src = '/images/ink/bird-logo.webp';
    }
  }
  if (ink) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', dress); else dress();
  }

  function soloTool(key) { return SOLO_TOOLS[key] || key; }

  global.LilbirdLook = { soloTool: soloTool, ink: ink, apply: apply, scene: scene, line: line, areas: AREAS, chapters: CHAPTERS, paths: PATHS, sessions: SESSIONS };
})(window);
