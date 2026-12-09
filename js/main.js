(function () {
  'use strict';
  var S = window.SITE, $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; };

  var ICONS = {
    whatsapp: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.700-5A9 9 0 1 1 8 19.300z"/><path d="M9 8.500c0 3.300 2.700 6 6 6l1.300-1.500-2-1-.8.800a4 4 0 0 1-2-2l.8-.8-1-2z"/></g>',
    phone: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M22 16.9v3a2 2 0 0 1-2.200 2 19.800 19.800 0 0 1-8.600-3.100 19.500 19.500 0 0 1-6-6A19.800 19.800 0 0 1 2.100 4.200 2 2 0 0 1 4.100 2h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.100 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.4c.9.300 1.800.6 2.800.7a2 2 0 0 1 1.700 2z"/>',
    mail: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></g>',
    pin: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></g>',
    clock: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></g>',
    user: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></g>',
    flask: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2h6M10 2v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-11V2"/></g>',
    tool: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.700 6.300a4 4 0 0 0 5 5L21 12.600a2 2 0 0 1 0 3L15.600 21a2 2 0 0 1-3 0L3 11.400a2 2 0 0 1 0-3L8.400 3a2 2 0 0 1 3 0z"/></g>',
    leaf: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 4 13c0-6 7-10 16-10 0 9-4 17-9 17zM4 21c3-6 6-9 10-11"/></g>',
    spark: '<path fill="currentColor" d="M12 2l2.400 6.600L21 11l-6.600 2.400L12 20l-2.400-6.600L3 11l6.600-2.400z"/>',
    instagram: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r=".6"/></g>',
    facebook: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    tiktok: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 12a4 4 0 1 0 4 4V3c.5 2.500 2.500 4.500 6 4.500"/>',
    chevron: '<path fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"/>'
  };
  var ico = function (n) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>'; };

  var C = S.contact;
  var waUrl = 'https://wa.me/' + C.whatsappNumber + '?text=' + encodeURIComponent(C.whatsappMessage);

  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = waUrl; });
  document.querySelectorAll('svg[data-icon]').forEach(function (s) { s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = ICONS[s.dataset.icon]; });
  document.querySelectorAll('[data-bind]').forEach(function (el) {
    var v = C[el.dataset.bind]; el.textContent = v;
    if (el.dataset.href) el.href = el.dataset.href + ':' + (el.dataset.href === 'tel' ? v.replace(/[^\d+]/g, '') : v);
  });
  $('#year').textContent = new Date().getFullYear();

  $('#services').innerHTML = S.services.map(function (s) {
    return '<article class="card reveal"><div class="card__img"><img src="' + s.img + '" alt="' + esc(s.alt) + '" loading="lazy" width="1200" height="800"></div>' +
      '<div class="card__body"><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p>' +
      '<a class="link" href="' + waUrl + '" target="_blank" rel="noopener">Consultar</a></div></article>';
  }).join('');

  $('#benefits').innerHTML = S.benefits.map(function (b) {
    return '<div class="benefit reveal"><span class="benefit__ico">' + ico(b.icon) + '</span><h3>' + esc(b.title) + '</h3><p>' + esc(b.text) + '</p></div>';
  }).join('');

  $('#compare').innerHTML = S.compare.map(function (c, i) {
    return '<figure class="cmp reveal" style="--pos:50%"><div class="cmp__stage">' +
      '<img src="' + c.after + '" alt="Después: ' + esc(c.label) + ' (ilustrativo)" loading="lazy" width="1200" height="800">' +
      '<img class="cmp__before" src="' + c.before + '" alt="Antes: ' + esc(c.label) + ' (ilustrativo)" loading="lazy" width="1200" height="800">' +
      '<span class="cmp__tag cmp__tag--l">Antes</span><span class="cmp__tag cmp__tag--r">Después</span><span class="cmp__line" aria-hidden="true"></span>' +
      '<span class="cmp__demo">Ilustrativo</span></div>' +
      '<input class="cmp__range" type="range" min="0" max="100" value="50" aria-label="Comparar antes y después: ' + esc(c.label) + '">' +
      '<figcaption>' + esc(c.label) + ' · imagen demostrativa</figcaption></figure>';
  }).join('');
  document.querySelectorAll('.cmp__range').forEach(function (r) {
    r.addEventListener('input', function () { r.closest('.cmp').style.setProperty('--pos', r.value + '%'); });
  });

  $('#about-title').textContent = S.about.title;
  $('#about-text').innerHTML = S.about.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  $('#about-points').innerHTML = S.about.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');

  $('#testimonials').innerHTML = S.testimonials.map(function (t) {
    return '<figure class="testi reveal"><span class="testi__badge">Ejemplo demostrativo</span><blockquote>' + esc(t.text) + '</blockquote>' +
      '<figcaption><b>' + esc(t.name) + '</b><span>' + esc(t.role) + '</span></figcaption></figure>';
  }).join('');

  $('#faqs').innerHTML = S.faqs.map(function (f, i) {
    return '<div class="faq__item reveal"><h3><button class="faq__q" aria-expanded="false" aria-controls="faq-' + i + '">' + esc(f.q) + ico('chevron') + '</button></h3>' +
      '<div class="faq__a" id="faq-' + i + '" role="region" hidden><p>' + esc(f.a) + '</p></div></div>';
  }).join('');
  document.querySelectorAll('.faq__q').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!open));
      document.getElementById(b.getAttribute('aria-controls')).hidden = open;
    });
  });

  $('#f-service').innerHTML = '<option value="">Seleccioná un servicio</option>' + S.services.map(function (s) { return '<option>' + esc(s.title) + '</option>'; }).join('');
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var msg = $('#form-msg'), f = e.target;
    if (!f.nombre.value.trim() || !f.telefono.value.trim()) { msg.className = 'form__msg is-err'; msg.textContent = 'Completá tu nombre y teléfono.'; return; }
    msg.className = 'form__msg is-ok';
    msg.textContent = 'Demostración: el formulario todavía no envía datos. Usá el botón de WhatsApp para pedir tu presupuesto.';
  });

  $('#social').innerHTML = S.social.map(function (s) {
    return '<a href="' + s.url + '" aria-label="' + esc(s.name) + ' (demo)" rel="noopener">' + ico(s.icon) + '</a>';
  }).join('');

  // Menú móvil
  var burger = $('#burger'), nav = $('#nav');
  function setMenu(o) { nav.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', String(o)); burger.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); document.body.classList.toggle('no-scroll', o); }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 62em)').addEventListener('change', function () { setMenu(false); });

  // Header con sombra al hacer scroll
  var header = $('.header');
  var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Animaciones de aparición
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-anim');
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { threshold: .12 });
    els.forEach(function (el) { io.observe(el); });
  }
})();
