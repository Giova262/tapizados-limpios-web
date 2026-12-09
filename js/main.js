(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var cfg = window.SITE || { contact: {}, social: [] }, C = cfg.contact || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ICONS = {
    whatsapp: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21l1.7-5A9 9 0 1 1 8 19.3z"/><path d="M9 8.5c0 3.3 2.7 6 6 6l1.3-1.5-2-1-.8.8a4 4 0 0 1-2-2l.8-.8-1-2z"/></g>',
    instagram: '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></g>',
    facebook: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    tiktok: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M9 12a4 4 0 1 0 4 4V3c.5 2.5 2.5 4.5 6 4.5"/>'
  };
  var svg = function (n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + '</svg>'; };
  var esc = function (t) { var d = doc.createElement('div'); d.textContent = t; return d.innerHTML; };

  /* ---- Datos de contacto: solo se muestra lo que esté configurado ---- */
  var wa = (C.whatsappNumber || '').replace(/\D/g, '');
  var waUrl = wa ? 'https://wa.me/' + wa + '?text=' + encodeURIComponent(C.whatsappMessage || '') : '';
  $$('[data-cta]').forEach(function (a) {          // sin WhatsApp: los botones llevan al formulario
    if (waUrl) { a.href = waUrl; a.target = '_blank'; a.rel = 'noopener'; }
  });
  if (waUrl) {
    var wb = $('#wa-btn'); wb.href = waUrl; wb.hidden = false;
    var wf = $('#wa-float'); wf.href = waUrl; wf.innerHTML = svg('whatsapp'); wf.hidden = false;
  }
  var rows = [];
  if (C.phone) rows.push(['Teléfono', '<a href="tel:' + esc(C.phone.replace(/[^\d+]/g, '')) + '">' + esc(C.phone) + '</a>']);
  if (C.email) rows.push(['Correo', '<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + '</a>']);
  if (C.area) rows.push(['Zona de cobertura', '<b>' + esc(C.area) + '</b>']);
  if (C.hours) rows.push(['Horarios', '<b>' + esc(C.hours) + '</b>']);
  $('#info').innerHTML = rows.map(function (r) { return '<li><small>' + r[0] + '</small>' + r[1] + '</li>'; }).join('');
  if (!rows.length && !waUrl) $('#info').innerHTML = '<li class="info__soon">Estamos incorporando nuestros canales de contacto directo. Mientras tanto, completá el formulario.</li>';
  var soc = (cfg.social || []).filter(function (s) { return s.url; }).map(function (s) {
    return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener" aria-label="' + esc(s.name) + '">' + svg(s.icon) + '</a>';
  }).join('');
  $('#social').innerHTML = soc; $('#social-footer').innerHTML = soc;
  $('#year').textContent = new Date().getFullYear();

  /* ---- Formulario ---- */
  var form = $('#form'), msg = $('#form-msg');
  if (cfg.formEndpoint) $('#form-notice').hidden = true;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.nombre.value.trim() || !form.contacto.value.trim()) { msg.className = 'form__msg is-err'; msg.textContent = 'Completá tu nombre y un teléfono o correo.'; return; }
    if (!cfg.formEndpoint) {
      msg.className = 'form__msg is-err';
      msg.textContent = 'El envío todavía no está habilitado: tu mensaje no fue enviado.';
      return;
    }
    msg.className = 'form__msg'; msg.textContent = 'Enviando…';
    fetch(cfg.formEndpoint, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) })
      .then(function (r) { if (!r.ok) throw 0; form.reset(); msg.className = 'form__msg is-ok'; msg.textContent = '¡Gracias! Recibimos tu solicitud.'; })
      .catch(function () { msg.className = 'form__msg is-err'; msg.textContent = 'No pudimos enviar el mensaje. Intentá nuevamente más tarde.'; });
  });

  /* ---- Menú móvil ---- */
  var burger = $('#burger'), nav = $('#nav');
  function setMenu(o) { nav.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', String(o)); burger.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); doc.body.classList.toggle('no-scroll', o); }
  burger.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.matchMedia('(min-width: 62em)').addEventListener('change', function () { setMenu(false); });

  /* ---- Galería (lightbox con <dialog>) ---- */
  var lb = $('#lightbox'), lbImg = $('img', lb);
  $('#gallery').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-full]'); if (!b) return;
    lbImg.src = b.dataset.full; lbImg.alt = b.dataset.alt || ''; lb.showModal();
  });
  lb.addEventListener('click', function () { lb.close(); });

  /* ---- Videos: uno a la vez, sin reproducción automática ---- */
  var vids = $$('.vcard video');
  vids.forEach(function (v) {
    v.addEventListener('play', function () { vids.forEach(function (o) { if (o !== v) o.pause(); }); });
  });

  /* ---- Animaciones al desplazarse ---- */
  var header = $('.header'), bar = $('.progress');
  var par = reduce ? [] : $$('[data-parallax]');
  var ticking = false;
  function frame() {
    ticking = false;
    var y = window.scrollY, h = root.scrollHeight - window.innerHeight;
    header.classList.toggle('is-stuck', y > 10);
    bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    var vh = window.innerHeight;
    par.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      el.style.transform = 'translate3d(0,' + (((r.top + r.height / 2) - vh / 2) * -parseFloat(el.dataset.parallax)).toFixed(1) + 'px,0)';
    });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  window.addEventListener('resize', frame);
  frame();

  if (!reduce && 'IntersectionObserver' in window) {
    root.classList.add('js');
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -5% 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  }
})();
