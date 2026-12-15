/* IMAS — progressive enhancements. The site works without this file:
   the menu stays visible and all content is shown. */
(function () {
  'use strict';

  /* ---------- Mobile menu ---------- */
  var header = document.querySelector('.site-header');
  var toggle = header && header.querySelector('.nav-toggle');
  var nav = header && document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open, restoreFocus) {
      header.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      if (!open && restoreFocus) toggle.focus();
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true', false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) setOpen(false, true);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false, false);
    });
    var wide = window.matchMedia('(min-width: 921px)');
    var onWide = function () { if (wide.matches) setOpen(false, false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide); else wide.addListener(onWide);
  }
})();
