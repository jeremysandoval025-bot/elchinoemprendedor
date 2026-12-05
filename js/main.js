/* El Chino Emprendedor — interacciones del sitio */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  // Menú en teléfono
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Sombra de la cabecera y barra de compra al hacer scroll
  var header = document.querySelector('.header');
  var buybar = document.querySelector('.buybar');
  var hero = document.querySelector('.course-hero');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (buybar && hero) {
      var show = y > hero.offsetTop + hero.offsetHeight - 80;
      buybar.classList.toggle('is-visible', show);
      document.body.classList.toggle('has-buybar', show);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Aparición suave de secciones
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // Carruseles con flechas y puntos
  document.querySelectorAll('[data-rail]').forEach(function (wrap) {
    var rail = wrap.querySelector('.rail');
    var navEl = wrap.querySelector('.rail-nav');
    if (!rail || !navEl) return;
    var cards = Array.prototype.slice.call(rail.children);
    var prev = navEl.querySelector('[data-prev]');
    var next = navEl.querySelector('[data-next]');
    var dotsEl = navEl.querySelector('.dots');
    var dots = cards.map(function (card, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'dot';
      b.setAttribute('aria-label', 'Ir al programa ' + (i + 1));
      b.addEventListener('click', function () { go(i); });
      dotsEl.appendChild(b);
      return b;
    });
    function step() { return cards[0].getBoundingClientRect().width + 18; }
    function current() { return Math.round(rail.scrollLeft / step()); }
    function go(i) { rail.scrollTo({ left: i * step(), behavior: 'smooth' }); }
    function update() {
      var overflow = rail.scrollWidth > rail.clientWidth + 4;
      navEl.classList.toggle('is-active', overflow);
      var i = Math.min(current(), cards.length - 1);
      dots.forEach(function (d, k) { d.classList.toggle('is-active', k === i); });
      if (prev) prev.disabled = rail.scrollLeft < 4;
      if (next) next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
    }
    if (prev) prev.addEventListener('click', function () { go(Math.max(0, current() - 1)); });
    if (next) next.addEventListener('click', function () { go(Math.min(cards.length - 1, current() + 1)); });
    rail.addEventListener('scroll', function () { window.requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  // WhatsApp flotante: se muestra al llegar a los programas o a la inscripción
  var fab = document.querySelector('[data-wa-fab]');
  var after = document.querySelector(document.body.getAttribute('data-wa-after') || '#programas');
  function fabCheck() {
    if (!fab) return;
    var show = !after || after.getBoundingClientRect().top < window.innerHeight * 0.6;
    fab.classList.toggle('is-visible', show);
  }
  window.addEventListener('scroll', fabCheck, { passive: true });
  fabCheck();

  // Año del pie
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
