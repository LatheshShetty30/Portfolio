// Shared behaviour for every page: mobile menu, theme switch and footer year.
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('primary-nav');
  if (btn && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    btn.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setOpen(false); btn.focus(); }
    });
  }

  // Light/dark switch. The choice is remembered; until one is made, the system setting is followed.
  var root = document.documentElement;
  var themeBtn = document.querySelector('.theme-btn');
  var dark = window.matchMedia('(prefers-color-scheme: dark)');
  var saved = function () { try { return localStorage.getItem('theme'); } catch (e) { return null; } };
  var applyTheme = function (t) {
    root.setAttribute('data-theme', t);
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      m.removeAttribute('media'); m.setAttribute('content', t === 'dark' ? '#0A0D14' : '#FFFFFF');
    });
    if (themeBtn) themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  };
  applyTheme(root.getAttribute('data-theme') || (dark.matches ? 'dark' : 'light'));
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', t); } catch (e) {}
    applyTheme(t);
  });
  var follow = function (e) { if (!saved()) applyTheme(e.matches ? 'dark' : 'light'); };
  if (dark.addEventListener) dark.addEventListener('change', follow); else if (dark.addListener) dark.addListener(follow);

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
