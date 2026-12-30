/*
  Dotted, parti interattive della landing: passaporto da sfogliare, filmato delle foto, giorni, amici, poster.
  Tutto quello che si vede sono catture dell'app (assets/app). Niente parte prima che serva: le immagini che
  non sono in vista si chiedono quando la sezione si avvicina o al primo tocco.
*/
(function () {
  'use strict';
  var d = document, still = matchMedia('(prefers-reduced-motion: reduce)');
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.from((r || d).querySelectorAll(s)); }
  function near(el, margin, share, cb) {
    var io = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); cb(); }
    }, { rootMargin: margin, threshold: share });
    io.observe(el);
  }

  /* ---------- passaporto: due facciate una sopra l'altra, la cerniera in mezzo ---------- */
  (function () {
    var PAGES = ['p-data', 'p-visa', 'p-3', 'p-4', 'p-5'];
    var book = $('.book'), leaf = $('.leaf', book), prev = $('[data-prev]'), next = $('[data-next]'), open = $('[data-open]'), count = $('[data-count]');
    var part = { top: $('[data-top]', book), bottom: $('[data-bottom]', book), front: $('[data-front]', book), back: $('[data-back]', book) };
    var at = -1, busy = false, wide = matchMedia('(min-width: 960px)').matches || devicePixelRatio > 1.75;
    var cache = {};
    function url(i) { return 'assets/app/' + d.documentElement.lang + '-' + PAGES[i] + '-' + (wide ? 900 : 560) + '.avif'; }
    function load(i) {
      if (i < 0 || i >= PAGES.length) return Promise.resolve();
      var u = url(i);
      if (!cache[u]) { var m = new Image(); m.src = u; cache[u] = m.decode().catch(function () {}); }
      return cache[u];
    }
    function lay(i) { part.top.src = part.bottom.src = url(i); }
    function sync() {
      var shut = at < 0;
      book.classList.toggle('closed', shut);
      open.hidden = !shut; count.hidden = shut;
      count.textContent = shut ? '' : (at + 1) + ' / ' + PAGES.length;
      prev.disabled = shut; next.disabled = at === PAGES.length - 1;
      load(at + 1); if (!shut) load(at + 2);
    }
    function go(to) {
      if (busy || to >= PAGES.length || to < -1 || to === at) return;
      var from = at; busy = true;
      load(to).then(function () {
        at = to;
        if (from < 0 || to < 0) { if (to >= 0) lay(to); busy = false; sync(); return; }
        var ahead = to > from, low = ahead ? from : to, high = ahead ? to : from;
        if (still.matches || !leaf.animate) { lay(to); busy = false; sync(); return; }
        part.front.src = url(low); part.back.src = url(high);
        leaf.hidden = false;
        var a = leaf.animate([{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], { duration: 620, easing: 'cubic-bezier(.45, .05, .2, 1)', direction: ahead ? 'normal' : 'reverse', fill: 'both' });
        // sotto la pagina che gira ci sono già le due facciate che resteranno
        part.top.src = url(low); part.bottom.src = url(high);
        a.onfinish = a.oncancel = function () { lay(to); leaf.hidden = true; a.onfinish = a.oncancel = null; a.cancel(); busy = false; };
        sync();
      });
    }
    open.addEventListener('click', function () { go(1); next.focus({ preventScroll: true }); });
    next.addEventListener('click', function () { go(at < 0 ? 1 : at + 1); });
    prev.addEventListener('click', function () { go(at - 1); });
    var y0 = null;
    book.addEventListener('click', function (e) {
      if (at < 0) return go(1);
      var r = book.getBoundingClientRect();
      go(e.clientY > r.top + r.height / 2 ? at + 1 : at - 1);
    });
    d.addEventListener('langchange', function () { if (at >= 0) lay(at); sync(); });
    near(book, '300px', 0, function () { load(1); });
    // si apre da solo quando è bene in vista, una volta
    near(book, '0px', .75, function () { setTimeout(function () { if (at < 0) go(1); }, still.matches ? 0 : 450); });
    prev.disabled = true;
  })();

  /* ---------- le foto che volano sul globo: parte quando si vede, una volta ---------- */
  (function () {
    var v = $('[data-film]'), again = $('[data-again]'), saver = navigator.connection && navigator.connection.saveData;
    var hold = still.matches || saver, ready = false;
    function src(x) { return 'assets/app/' + d.documentElement.lang + '-foto' + x; }
    function dress() { v.poster = src(hold ? '-ultimo.avif' : '-primo.avif'); }
    function play() {
      if (!v.getAttribute('src')) v.src = src('.mp4'); else v.currentTime = 0;
      again.hidden = true;
      var p = v.play(); if (p) p.catch(function () { again.hidden = false; });
    }
    near(v, '600px', 0, function () { ready = true; dress(); if (hold) again.hidden = false; });
    if (!hold) near(v, '0px', .6, function () { if (!ready) dress(); play(); });
    v.addEventListener('ended', function () { again.hidden = false; });
    again.addEventListener('click', play);
    d.addEventListener('langchange', function () {
      if (!ready) return;
      hold = true; v.removeAttribute('src'); v.load(); dress(); again.hidden = false;
    });
  })();

  /* ---------- giorni e amici: stesso telefono, schermate diverse ---------- */
  $$('[data-swap]').forEach(function (group) {
    var box = d.getElementById(group.getAttribute('data-swap')), shots = $$('img[data-plat]', box), pop = $('.pop', box), tabs = $$('button', group);
    function wake() { shots.forEach(function (s) { if (!s.getAttribute('src')) dotted.img(s); }); }
    function pick(i) {
      wake();
      var s = shots[i];
      s.decode().catch(function () {}).then(function () {
        if (tabs[i].getAttribute('aria-pressed') !== 'true') return;
        shots.forEach(function (x, j) { x.toggleAttribute('data-off', j !== i); x.setAttribute('aria-hidden', j !== i); });
        pop.toggleAttribute('data-off', pop.getAttribute('data-for') !== String(i));
      });
      tabs.forEach(function (t, j) { t.setAttribute('aria-pressed', j === i); });
    }
    shots.forEach(function (x) { x.setAttribute('aria-hidden', x.hasAttribute('data-off')); });
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { pick(i); }); });
    // le altre schermate arrivano quando questa è già a posto
    near(group, '0px', 1, function () { (window.requestIdleCallback || setTimeout)(wake); });
  });

  /* ---------- poster e biglietti ---------- */
  (function () {
    var fans = $$('.fan'), kinds = $$('[data-kinds] button');
    fans.forEach(function (fan) {
      var cards = $$('.card', fan);
      cards.forEach(function (c, i) {
        c.addEventListener('click', function () {
          var step = c.getAttribute('data-at') === '0' ? 1 : 0, sel = (i + step) % cards.length;
          cards.forEach(function (x, j) { x.setAttribute('data-at', (j - sel + cards.length) % cards.length); });
        });
      });
    });
    kinds.forEach(function (k, i) {
      k.addEventListener('click', function () {
        kinds.forEach(function (x, j) { x.setAttribute('aria-pressed', j === i); fans[j].hidden = j !== i; });
      });
    });
  })();
})();
