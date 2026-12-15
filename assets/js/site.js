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

  /* ---------- Reveal on scroll ----------
     Only for content below the fold at load time, only when motion is allowed
     and IntersectionObserver exists. Classes are removed once the transition is
     over, so each component gets its own hover transitions back. */
  var REVEAL = '.sec-head, .grid > *, .ms-col, .ms-row, .split > *, .principle, .cta, .contact-grid > *';
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!calm.matches && 'IntersectionObserver' in window) {
    var fold = window.innerHeight;
    var items = [].slice.call(document.querySelectorAll(REVEAL)).filter(function (el) {
      return el.getBoundingClientRect().top > fold * 0.92;
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        el.classList.add('is-in');
        var done = function (e) {
          if (e && e.target !== el) return;
          el.classList.remove('reveal', 'is-in');
          el.style.removeProperty('--reveal-delay');
          el.removeEventListener('transitionend', done);
        };
        el.addEventListener('transitionend', done);
        setTimeout(done, 1400); /* safety net if transitionend never fires */
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) {
      /* small stagger between siblings of the same row, capped */
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty('--reveal-delay', Math.min(i, 4) * 70 + 'ms');
      el.classList.add('reveal');
      io.observe(el);
    });
  }
})();
