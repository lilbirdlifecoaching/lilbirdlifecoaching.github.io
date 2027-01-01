/* Direction C look for the remaining public pages.
   The homepage, Nest, Solo, tools and Inner Compass keep their own switches. */
(function () {
  var root = document.documentElement;
  root.classList.add('ink');
  root.setAttribute('data-theme', 'light');
  root.style.colorScheme = 'light';
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', '#FFFFFF');

  function paintBirds() {
    var birds = document.querySelectorAll('.nav-bird, .nav-logo img, .lci-brand-bird, .brand-mark-bird');
    for (var i = 0; i < birds.length; i++) {
      birds[i].src = '/images/ink/bird-logo.webp';
      birds[i].removeAttribute('srcset');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paintBirds);
  else paintBirds();
})();
