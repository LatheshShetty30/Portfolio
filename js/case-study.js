// Shared behaviour for case study pages. Load after js/site.js.
(function () {
  var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  var behavior = function () { return reduceMotion.matches ? 'auto' : 'smooth'; };

  // Label table cells with their column heading, for the stacked mobile layout.
  document.querySelectorAll('.table').forEach(function (t) {
    var heads = Array.prototype.map.call(t.querySelectorAll('thead th'), function (th) { return th.textContent; });
    t.querySelectorAll('tbody tr').forEach(function (tr) {
      Array.prototype.forEach.call(tr.cells, function (td, i) { td.setAttribute('data-l', heads[i] || ''); });
    });
  });

  // Galleries: a .gal scroller with [data-gal-prev] / [data-gal-next] buttons in the same section.
  document.querySelectorAll('.gal').forEach(function (g) {
    var scope = g.closest('section') || document;
    var step = function (dir) {
      var f = g.querySelector('figure');
      var gap = parseFloat(getComputedStyle(g).columnGap) || 24;
      g.scrollBy({ left: dir * (f ? f.offsetWidth + gap : 400), behavior: behavior() });
    };
    var prev = scope.querySelector('[data-gal-prev]'), next = scope.querySelector('[data-gal-next]');
    if (prev) prev.addEventListener('click', function () { step(-1); });
    if (next) next.addEventListener('click', function () { step(1); });
    g.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });
  });

  // Videos marked data-auto play only while on screen, until the visitor unmutes one.
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(function () {}); }
      else if (!v.dataset.user) v.pause();
    });
  }, { threshold: 0.35 });
  document.querySelectorAll('video[data-auto]').forEach(function (v) {
    io.observe(v);
    v.addEventListener('volumechange', function () { if (!v.muted) v.dataset.user = '1'; });
  });

  // Highlight the section-nav link for the section in view.
  var links = Array.prototype.slice.call(document.querySelectorAll('.cs-nav a'));
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (a) { a.classList.remove('active'); });
      var a = byId[e.target.id];
      if (!a) return;
      a.classList.add('active');
      var bar = a.parentElement;
      if (a.offsetLeft < bar.scrollLeft || a.offsetLeft + a.offsetWidth > bar.scrollLeft + bar.clientWidth) {
        bar.scrollTo({ left: a.offsetLeft - 20, behavior: behavior() });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(byId).forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
})();
