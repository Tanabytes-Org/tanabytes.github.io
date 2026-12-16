/*
  Dotted — landing interattiva.
  - Globo in WebGL: la mappa del mondo dell'app (assets/world.json, semplificata in data/world.js)
    disegnata in una texture equirettangolare e proiettata su una sfera dallo shader.
  - Fonti, home, passaporto, viaggio, amici e formati: anteprime con dati di esempio.
  Nessun dato lascia la pagina: i puntini messi dal visitatore restano in memoria.
*/
(function () {
  'use strict';

  /* =================================================================== utilità */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var REDUCE = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var D2R = Math.PI / 180, TAU = Math.PI * 2;
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };
  var easeInOut = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var now = function () { return performance.now(); };
  function L() { return (window.TB_I18N || {})[lang()] || window.TB_I18N.en; }
  function lang() { return (window.tbLang && window.tbLang.current()) || 'en'; }
  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); }
  function plural(n, pair) { return n + ' ' + (n === 1 ? pair[0] : pair[1]); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function onVisible(el, cb, opts) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { cb(e.isIntersecting, e); }); }, opts || { threshold: 0.01 }).observe(el);
  }

  var idle = window.requestIdleCallback ? function (f) { requestIdleCallback(f, { timeout: 600 }); } : function (f) { setTimeout(f, 60); };

  var C = {
    paper: '#FAF7F2', cream: '#F3E9D8', ink: '#2A1E17', ink2: '#6E5E52', ring: '#FBF6EC',
    terracotta: '#C04A26', lavender: '#5257B0', teal: '#245560',
    /* le mappe disegnate dall'app fuori da Mapbox (appMapPalette): i confini sono fessure del mare */
    sea: '#94BBB4', land: '#FAF4E8', border: '#94BBB4', visited: '#E8A971'
  };
  var INKS = ['#C04A26', '#2F6B47', '#4F53B5', '#A8700F', '#8C3B5E', '#1F6A7A'];

  /* =================================================================== store */
  var STORE = {
    ios: 'https://apps.apple.com/app/id6822489474',
    android: 'https://play.google.com/store/apps/details?id=com.tanabytes.dotted'
  };
  var UA = navigator.userAgent || '';
  var IS_IOS = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var IS_ANDROID = /Android/i.test(UA);

  var APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2-1.1 2.8-2.2.9-1.3 1.2-2.5 1.3-2.6 0 0-2.5-.9-2.5-3.7ZM14.1 5.8c.6-.8 1.1-1.9.9-2.9-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2.1-.5 2.8-1.3Z"/></svg>';
  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00A0FF" d="M3.6 2.3 13.4 12l-9.8 9.7c-.2-.2-.3-.6-.3-1V3.3c0-.4.1-.8.3-1Z"/><path fill="#00D26A" d="M16.7 8.7 13.4 12 3.6 2.3c.4-.3 1-.4 1.6-.1l11.5 6.5Z"/><path fill="#FF3A44" d="m16.7 15.3-11.5 6.5c-.6.3-1.2.2-1.6-.1l9.8-9.7 3.3 3.3Z"/><path fill="#FFC400" d="M20.3 10.7c.9.5.9 2.1 0 2.6l-3.6 2-3.3-3.3 3.3-3.3 3.6 2Z"/></svg>';

  function renderStores() {
    var t = L();
    var ios = function (primary) { return '<a class="store' + (primary ? ' store--primary' : '') + '" href="' + STORE.ios + '" rel="noopener">' + APPLE + '<span><small>' + t.store_ios_top + '</small><b>' + t.store_ios + '</b></span></a>'; };
    var play = function (primary) { return '<a class="store' + (primary ? ' store--primary' : '') + '" href="' + STORE.android + '" rel="noopener">' + PLAY + '<span><small>' + t.store_play_top + '</small><b>' + t.store_play + '</b></span></a>'; };
    $$('[data-stores]').forEach(function (el) {
      el.innerHTML = IS_ANDROID ? play(true) + ios(false) : ios(IS_IOS) + play(false);
    });
    var smart = IS_IOS ? STORE.ios : IS_ANDROID ? STORE.android : '#scarica';
    $$('[data-smart-store]').forEach(function (a) { a.href = smart; });
  }

  /* =================================================================== il mondo */
  var WORLD = (window.DOTTED_WORLD || []).map(function (c) {
    var bb = [180, 90, -180, -90];
    var polys = c.p.map(function (poly) {
      return poly.map(function (r) {
        var a = new Float32Array(r.length), ax = 0, ay = 0;
        for (var i = 0; i < r.length; i += 2) {
          ax += r[i]; ay += r[i + 1];
          var x = ax / 100, y = ay / 100; a[i] = x; a[i + 1] = y;
          if (x < bb[0]) bb[0] = x; if (y < bb[1]) bb[1] = y; if (x > bb[2]) bb[2] = x; if (y > bb[3]) bb[3] = y;
        }
        return a;
      });
    });
    return { code: c.c, it: c.n, en: c.e, cont: c.k, lx: c.lx, ly: c.ly, polys: polys, bb: bb };
  });
  var BY_CODE = {}; WORLD.forEach(function (c) { BY_CODE[c.code] = c; });
  function cname(c) { return lang() === 'it' ? c.it : c.en; }

  function inRing(r, x, y) {
    var ins = false;
    for (var i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
      var xi = r[i], yi = r[i + 1], xj = r[j], yj = r[j + 1];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins;
    }
    return ins;
  }
  function countryAt(lon, lat) {
    for (var k = 0; k < WORLD.length; k++) {
      var c = WORLD[k], b = c.bb;
      if (lon < b[0] || lon > b[2] || lat < b[1] || lat > b[3]) continue;
      for (var p = 0; p < c.polys.length; p++) {
        var poly = c.polys[p];
        if (!inRing(poly[0], lon, lat)) continue;
        var hole = false;
        for (var h = 1; h < poly.length; h++) if (inRing(poly[h], lon, lat)) { hole = true; break; }
        if (!hole) return c;
      }
    }
    return null;
  }
  /* I confini sono semplificati: un posto sulla costa può cadere in mare. Si cerca il paese
     più vicino entro qualche decina di chilometri, come farebbe un dito un po' impreciso. */
  function countryNear(lon, lat) {
    var c = countryAt(lon, lat); if (c) return c;
    var R = [0.12, 0.25, 0.4];
    for (var i = 0; i < R.length; i++) for (var a = 0; a < 8; a++) {
      var ang = a / 8 * TAU, dl = R[i] * Math.cos(ang) / Math.max(0.2, Math.cos(lat * D2R));
      c = countryAt(lon + dl, lat + R[i] * Math.sin(ang)); if (c) return c;
    }
    return null;
  }
  var CONTS = ['Europe', 'Asia', 'Africa', 'North America', 'South America', 'Oceania', 'Antarctica'];
  function contOf(c) { return c && CONTS.indexOf(c.cont) >= 0 ? c.cont : null; }

  /* Mappa piatta (equirettangolare corretta alla latitudine): fonti, viaggio, cartolina, visto. */
  function flatProj(w, h, cam) {
    var k = w / cam.span, cs = Math.cos(cam.lat * D2R);
    return {
      k: k, cs: cs,
      x: function (lon) { return w / 2 + (lon - cam.lon) * cs * k; },
      y: function (lat) { return h / 2 - (lat - cam.lat) * k; },
      lonHalf: (w / 2) / (k * cs), latHalf: (h / 2) / k
    };
  }
  function drawFlat(ctx, w, h, cam, o) {
    o = o || {};
    var P = flatProj(w, h, cam);
    var minX = cam.lon - P.lonHalf - 1, maxX = cam.lon + P.lonHalf + 1, minY = cam.lat - P.latHalf - 1, maxY = cam.lat + P.latHalf + 1;
    ctx.fillStyle = o.sea || C.sea; ctx.fillRect(0, 0, w, h);
    if (o.grat) {
      ctx.strokeStyle = o.grat; ctx.lineWidth = 1; ctx.beginPath();
      var st = o.gratStep || 15;
      for (var gx = Math.ceil(minX / st) * st; gx <= maxX; gx += st) { ctx.moveTo(P.x(gx), 0); ctx.lineTo(P.x(gx), h); }
      for (var gy = Math.ceil(minY / st) * st; gy <= maxY; gy += st) { ctx.moveTo(0, P.y(gy)); ctx.lineTo(w, P.y(gy)); }
      ctx.stroke();
    }
    var lw = o.lw || Math.max(0.6, Math.min(1.4, P.k * 0.04));
    ctx.lineJoin = 'round';
    for (var i = 0; i < WORLD.length; i++) {
      var c = WORLD[i], b = c.bb;
      if (b[2] < minX || b[0] > maxX || b[3] < minY || b[1] > maxY) continue;
      ctx.beginPath();
      for (var p = 0; p < c.polys.length; p++) {
        for (var r = 0; r < c.polys[p].length; r++) {
          var ring = c.polys[p][r];
          ctx.moveTo(P.x(ring[0]), P.y(ring[1]));
          for (var q = 2; q < ring.length; q += 2) ctx.lineTo(P.x(ring[q]), P.y(ring[q + 1]));
          ctx.closePath();
        }
      }
      ctx.fillStyle = (o.fill && o.fill(c)) || o.land || C.land;
      ctx.fill('evenodd');
      ctx.strokeStyle = o.border || C.border; ctx.lineWidth = lw; ctx.stroke();
    }
    return P;
  }
  function drawDot(ctx, x, y, r, fill, s, alpha) {
    s = s == null ? 1 : s;
    if (s <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    // DotStyle: bordo di carta pari a circa il 45% del raggio del pieno
    ctx.beginPath(); ctx.arc(x, y, r * s, 0, TAU); ctx.fillStyle = C.ring; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, r * s * 0.69, 0, TAU); ctx.fillStyle = fill; ctx.fill();
    ctx.restore();
  }
  function sizeCanvas(cv) {
    var cw = cv.clientWidth, ch = cv.clientHeight;
    var w = Math.max(1, Math.round(cw * DPR)), h = Math.max(1, Math.round(ch * DPR));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    return { w: w, h: h, cw: cw, ch: ch };
  }
  function animate(dur, step, done) {
    var t0 = now(), id = { stop: false };
    if (REDUCE) dur = 1;
    (function f() {
      if (id.stop) return;
      var t = clamp((now() - t0) / dur, 0, 1);
      step(t);
      if (t < 1) requestAnimationFrame(f); else if (done) done();
    })();
    return id;
  }

  /* =================================================================== il globo */
  var VS = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
  /* Il globo di Mapbox nello stile Dotted Light: niente luce, solo la nebbia sull'orizzonte
     (fog: color = terra di carta, high-color = carta, horizon-blend 0.08) e l'alone che sfuma
     nello spazio sabbia (space-color #C9B493, map_style.dart). */
  var FS = [
    'precision mediump float;',
    'varying vec2 v;uniform sampler2D tex;uniform float lam,tilt,px,S;uniform vec3 fog,glow;uniform float glowK;',
    'void main(){',
    ' vec2 q=v/S; float d=length(q);',
    ' if(d>1.){',
    '  float g=exp(-(d-1.)*14.)*glowK*(1.-smoothstep(1.,1./S*.995,d));',
    '  if(g<.004) discard;',
    '  gl_FragColor=vec4(glow*g,g); return;',
    ' }',
    ' float edge=1.-smoothstep(1.-px*1.4/S,1.,d);',
    ' float z=sqrt(max(0.,1.-d*d));',
    ' float ct=cos(tilt),st=sin(tilt);',
    ' vec3 A=vec3(q.x,q.y*ct+z*st,-q.y*st+z*ct);',
    ' float cl=cos(lam),sl=sin(lam);',
    ' vec3 P=vec3(A.x*cl+A.z*sl,A.y,-A.x*sl+A.z*cl);',
    ' float lon=atan(P.x,P.z); float lat=asin(clamp(P.y,-1.,1.));',
    ' vec3 c=texture2D(tex,vec2(lon/6.2831853+.5,.5-lat/3.1415927)).rgb;',
    ' float h=1.-z;',
    ' c=mix(c,fog,smoothstep(.55,1.,h)*.78);',
    ' vec3 o=mix(glow*glowK,c,edge);',
    ' float a=mix(glowK,1.,edge);',
    ' gl_FragColor=vec4(o,a);',
    '}'
  ].join('\n');

  function rgb(hex) { var n = parseInt(hex.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }
  /* light = Dotted Light (dotted_light.json + mapPalette); forest = il tema Foresta (palette.dart) */
  var GLOBE_PAL = {
    light: { sea: '#B3CFCA', land: '#F1E5CF', border: 'rgba(140,122,104,0.75)', visited: '#E8A971', edge: '#C98A5E', fog: '#FBF6EC', glow: '#F3E9D8', glowK: 0.9, label: '#2F5F5A' },
    forest: { sea: '#172A1F', land: '#34523E', border: 'rgba(243,233,216,0.22)', visited: '#F0B13F', edge: '#C98A2E', fog: '#3E5E48', glow: '#F3E9D8', glowK: 0.35, label: 'rgba(243,233,216,.55)' }
  };
  /* i nomi dei mari: sul globo intero l'app mostra solo questi (water-label, Open Sans Italic) */
  var OCEANS = [
    [-38, 28, 'Oceano Atlantico', 'Atlantic Ocean'], [-30, -22, 'Oceano Atlantico', 'Atlantic Ocean'],
    [-150, 18, 'Oceano Pacifico', 'Pacific Ocean'], [-120, -25, 'Oceano Pacifico', 'Pacific Ocean'], [165, 12, 'Oceano Pacifico', 'Pacific Ocean'],
    [78, -22, 'Oceano Indiano', 'Indian Ocean'], [17.5, 35.2, 'Mar Mediterraneo', 'Mediterranean Sea'],
    [0, -62, 'Oceano Antartico', 'Southern Ocean'], [-10, 80, 'Mar Glaciale Artico', 'Arctic Ocean']
  ];

  function Globe(host, o) {
    var self = this;
    this.o = Object.assign({ tex: window.innerWidth < 900 ? 2048 : 4096, lam: 10, tilt: 28, auto: 0.05, interactive: true, pal: 'light', dotR: 5.5, S: 0.9, labels: true }, o || {});
    this.host = host;
    this.pal = GLOBE_PAL[this.o.pal] || GLOBE_PAL.light;
    this.lam = this.o.lam * D2R; this.tilt = this.o.tilt * D2R;
    this.vl = 0; this.vt = 0; this.idleAt = 0; this.fly = null; this.zoom = 1;
    this.dots = []; this.visited = new Set(); this.hover = null;
    this.cv = document.createElement('canvas'); this.ov = document.createElement('canvas');
    host.appendChild(this.cv); host.appendChild(this.ov);
    this.octx = this.ov.getContext('2d');
    this.texCv = document.createElement('canvas');
    this.texCv.width = this.o.tex; this.texCv.height = this.o.tex / 2;
    this.ok = this.initGL();
    this.texReady = false;
    this.resize();
    if ('ResizeObserver' in window) new ResizeObserver(function () { self.resize(); }).observe(host);
    else window.addEventListener('resize', function () { self.resize(); });
    this.running = false; this.last = 0;
    onVisible(host, function (v) {
      self.visible = v;
      if (v && !self.texReady) { self.texReady = true; (self.o.preview ? requestAnimationFrame : idle)(function () { self.drawTexture(); host.classList.add('is-ready'); self.start(); }); return; }
      if (v && self.texReady) self.start();
    }, { rootMargin: '200px' });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && self.visible) self.start(); });
    if (this.o.interactive) this.bindPointer();
  }
  Globe.prototype.initGL = function () {
    var gl = this.cv.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
    if (!gl) return false;
    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
    var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return false;
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
    gl.useProgram(pr);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.u = {}; var u = this.u;
    ['lam', 'tilt', 'px', 'S', 'fog', 'glow', 'glowK', 'tex'].forEach(function (n) { u[n] = gl.getUniformLocation(pr, n); });
    this.texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.clearColor(0, 0, 0, 0);
    this.gl = gl;
    return true;
  };
  Globe.prototype.path = function (ctx, c) {
    var cv = this.texCv, sx = cv.width / 360, sy = cv.height / 180;
    ctx.beginPath();
    for (var p = 0; p < c.polys.length; p++) for (var r = 0; r < c.polys[p].length; r++) {
      var ring = c.polys[p][r];
      ctx.moveTo((ring[0] + 180) * sx, (90 - ring[1]) * sy);
      for (var q = 2; q < ring.length; q += 2) ctx.lineTo((ring[q] + 180) * sx, (90 - ring[q + 1]) * sy);
      ctx.closePath();
    }
  };
  Globe.prototype.paintCountry = function (ctx, c, on) {
    var pal = this.pal, lw = this.texCv.width / 2900;
    this.path(ctx, c);
    ctx.fillStyle = on ? pal.visited : pal.land; ctx.fill('evenodd');
    ctx.strokeStyle = on ? pal.edge : pal.border; ctx.lineWidth = on ? lw * 1.6 : lw; ctx.stroke();
  };
  Globe.prototype.upload = function () {
    if (this.ok) {
      var gl = this.gl;
      gl.bindTexture(gl.TEXTURE_2D, this.texture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.texCv);
    }
    this.dirty = true;
  };
  Globe.prototype.drawTexture = function () {
    var cv = this.texCv, ctx = cv.getContext('2d'), vis = this.visited;
    ctx.fillStyle = this.pal.sea; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.lineJoin = 'round';
    for (var i = 0; i < WORLD.length; i++) this.paintCountry(ctx, WORLD[i], vis.has(WORLD[i].code));
    this.painted = new Set(vis);
    this.upload();
  };
  Globe.prototype.setVisited = function (set) {
    var self = this; this.visited = new Set(set);
    if (!this.texReady || !this.painted) return;
    clearTimeout(this.texT);
    this.texT = setTimeout(function () {
      var removed = false;
      self.painted.forEach(function (k) { if (!self.visited.has(k)) removed = true; });
      if (removed) { self.drawTexture(); return; }
      // aggiungere un paese costa un paese, non il mondo intero
      var ctx = self.texCv.getContext('2d'), any = false;
      ctx.lineJoin = 'round';
      self.visited.forEach(function (k) { if (!self.painted.has(k) && BY_CODE[k]) { self.paintCountry(ctx, BY_CODE[k], true); self.painted.add(k); any = true; } });
      if (any) self.upload();
    }, 30);
  };
  Globe.prototype.resize = function () {
    var w = this.host.clientWidth;
    this.size = w; this.R0 = w / 2 * this.o.S; this.R = this.R0 * this.zoom;
    var px = Math.max(1, Math.round(w * DPR));
    [this.cv, this.ov].forEach(function (c) { c.width = px; c.height = px; });
    if (this.ok) this.gl.viewport(0, 0, px, px);
    this.dirty = true;
  };
  Globe.prototype.start = function () {
    if (this.running) return;
    this.running = true; this.last = now();
    var self = this;
    (function loop() {
      if (!self.visible || document.hidden) { self.running = false; return; }
      self.tick(); requestAnimationFrame(loop);
    })();
  };
  Globe.prototype.tick = function () {
    var t = now(), dt = Math.min(0.05, (t - this.last) / 1000); this.last = t;
    if (this.fly) {
      var f = this.fly, k = clamp((t - f.t0) / f.dur, 0, 1), e = easeInOut(k);
      this.lam = lerp(f.l0, f.l1, e); this.tilt = lerp(f.t0a, f.t1, e);
      this.zoom = Math.exp(lerp(Math.log(f.z0), Math.log(f.z1), e)); this.R = this.R0 * this.zoom;
      if (k >= 1) { this.dirty = true; this.fly = null; this.idleAt = t + (this.o.holdAfterFly || 2500); }
    } else if (!this.dragging) {
      if (Math.abs(this.vl) > 1e-4 || Math.abs(this.vt) > 1e-4) {
        this.lam += this.vl * dt * 60; this.tilt = clamp(this.tilt + this.vt * dt * 60, -1.1, 1.1);
        var d = Math.pow(0.92, dt * 60); this.vl *= d; this.vt *= d;
      } else if (!REDUCE && t > this.idleAt) {
        this.lam -= this.o.auto * dt;
      }
    }
    if (this.o.preview && !this.dirty && !this.fly && !this.dragging && !this.vl && !this.vt &&
        this.dots.every(function (d) { return t - d.born > 1000; })) return;
    this.render(t);
    this.dirty = false;
  };
  Globe.prototype.render = function (t) {
    if (this.ok) {
      var gl = this.gl;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(this.u.lam, this.lam); gl.uniform1f(this.u.tilt, this.tilt);
      gl.uniform1f(this.u.px, 2 / this.cv.width); gl.uniform1f(this.u.S, this.o.S * this.zoom);
      gl.uniform3fv(this.u.fog, this.fogV || (this.fogV = rgb(this.pal.fog)));
      gl.uniform3fv(this.u.glow, this.glowV || (this.glowV = rgb(this.pal.glow)));
      gl.uniform1f(this.u.glowK, this.pal.glowK);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    this.drawOverlay(t || now());
  };
  Globe.prototype.project = function (lon, lat) {
    var f = lat * D2R, th = lon * D2R, cf = Math.cos(f);
    var x = cf * Math.sin(th), y = Math.sin(f), z = cf * Math.cos(th);
    var cl = Math.cos(this.lam), sl = Math.sin(this.lam);
    var x1 = x * cl - z * sl, z1 = x * sl + z * cl;
    var ct = Math.cos(this.tilt), st = Math.sin(this.tilt);
    var y2 = y * ct - z1 * st, z2 = y * st + z1 * ct;
    var h = this.size / 2;
    return { x: h + x1 * this.R, y: h - y2 * this.R, z: z2 };
  };
  Globe.prototype.unproject = function (sx, sy) {
    var h = this.size / 2, X = (sx - h) / this.R, Y = -(sy - h) / this.R, r2 = X * X + Y * Y;
    if (r2 > 1) return null;
    var Z = Math.sqrt(1 - r2);
    var ct = Math.cos(this.tilt), st = Math.sin(this.tilt);
    var Ay = Y * ct + Z * st, Az = -Y * st + Z * ct;
    var cl = Math.cos(this.lam), sl = Math.sin(this.lam);
    var Px = X * cl + Az * sl, Pz = -X * sl + Az * cl;
    return [Math.atan2(Px, Pz) / D2R, Math.asin(clamp(Ay, -1, 1)) / D2R];
  };
  Globe.prototype.drawOverlay = function (t) {
    var ctx = this.octx, s = DPR;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, this.ov.width, this.ov.height);
    ctx.setTransform(s, 0, 0, s, 0, 0);
    // A forte ingrandimento ridisegna i confini dai vettori, senza ingrandire la texture.
    var flat, self = this;
    if (this.o.preview && (!this.ok || this.zoom >= 5)) {
      flat = drawFlat(ctx, this.size, this.size, {
        lon: this.lam / D2R, lat: this.tilt / D2R, span: this.size / (this.R * D2R)
      }, { sea: this.pal.sea, land: this.pal.land, border: this.pal.border,
        fill: function (c) { return self.visited.has(c.code) ? self.pal.visited : null; } });
    }
    if (!flat && this.o.labels && this.zoom < 1.6) {
      ctx.font = 'italic 500 ' + (this.size < 420 ? 10 : 12) + 'px Figtree, system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = this.pal.label;
      if ('letterSpacing' in ctx) ctx.letterSpacing = '1px';
      var seen = {};
      for (var o = 0; o < OCEANS.length; o++) {
        var oc = OCEANS[o], name = lang() === 'it' ? oc[2] : oc[3], lp = this.project(oc[0], oc[1]);
        if (lp.z < 0.35 || seen[name]) continue;
        seen[name] = 1;
        ctx.globalAlpha = clamp((lp.z - 0.35) / 0.25, 0, 1) * 0.85;
        ctx.fillText(name, lp.x, lp.y);
      }
      ctx.globalAlpha = 1;
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    }
    var R0 = this.o.dotR * (this.size < 360 ? 0.8 : 1);
    var list = this.dots;
    if (flat && this.route) {
      ctx.save(); ctx.beginPath();
      list.forEach(function (d) { ctx.lineTo(flat.x(d.lon), flat.y(d.lat)); });
      ctx.strokeStyle = list[0].color; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.restore();
    }
    for (var i = 0; i < list.length; i++) {
      var d = list[i], p = flat ? { x: flat.x(d.lon), y: flat.y(d.lat), z: 1 } : this.project(d.lon, d.lat);
      d._p = p;
      if (p.z < -0.02) continue;
      var a = clamp(p.z / 0.16, 0, 1) * (d.alpha == null ? 1 : d.alpha);
      var age = t - d.born;
      if (age < 0) continue;
      var sc = d.instant || REDUCE ? 1 : easeOut(clamp(age / 420, 0, 1));
      if (!REDUCE && !d.instant && age < 900) {
        var k = age / 900;
        ctx.beginPath(); ctx.arc(p.x, p.y, R0 + k * 26, 0, TAU);
        ctx.strokeStyle = d.color; ctx.globalAlpha = (1 - k) * 0.55 * a; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1;
      }
      if (d.halo) { ctx.beginPath(); ctx.arc(p.x, p.y, R0 * 1.75 * sc, 0, TAU); ctx.fillStyle = d.halo; ctx.globalAlpha = a; ctx.fill(); ctx.globalAlpha = 1; }
      drawDot(ctx, p.x, p.y, R0 * (d === this.hover ? 1.25 : 1), d.color, sc, a);
    }
  };
  Globe.prototype.flyTo = function (lon, lat, dur, zoom) {
    // con lam = lon la longitudine lon sta al centro (vedi project)
    var target = lon * D2R;
    var dl = ((target - this.lam) % TAU + TAU * 1.5) % TAU - Math.PI;
    this.vl = this.vt = 0;
    this.fly = { t0: now(), dur: REDUCE ? 1 : (dur || 1400), l0: this.lam, l1: this.lam + dl, t0a: this.tilt, t1: clamp(lat * D2R, -1.2, 1.2), z0: this.zoom, z1: zoom || 1 };
  };
  Globe.prototype.dotAt = function (x, y) {
    var best = null, bd = 16 * 16;
    this.dots.forEach(function (d) {
      if (!d._p || d._p.z < 0.05) return;
      var dx = d._p.x - x, dy = d._p.y - y, dd = dx * dx + dy * dy;
      if (dd < bd) { bd = dd; best = d; }
    });
    return best;
  };
  Globe.prototype.bindPointer = function () {
    var self = this, el = this.host, sx = 0, sy = 0, lx = 0, ly = 0, id = null, moved = false;
    function pos(e) { var r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    el.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      id = e.pointerId; moved = false; var p = pos(e); sx = lx = p[0]; sy = ly = p[1];
      self.vl = self.vt = 0; self.fly = null; self.dragging = true;
      try { el.setPointerCapture(id); } catch (_) {}
    });
    el.addEventListener('pointermove', function (e) {
      var p = pos(e);
      if (id === e.pointerId) {
        if (!moved && Math.hypot(p[0] - sx, p[1] - sy) > 5) moved = true;
        if (moved) {
          var dl = -(p[0] - lx) / self.R, dt = (p[1] - ly) / self.R;
          self.lam += dl; self.tilt = clamp(self.tilt + (e.pointerType === 'touch' ? 0 : dt), -1.1, 1.1);
          self.vl = dl; self.vt = e.pointerType === 'touch' ? 0 : dt;
          if (self.onDrag) self.onDrag();
        }
        lx = p[0]; ly = p[1];
      } else if (e.pointerType === 'mouse') {
        var d = self.dotAt(p[0], p[1]);
        if (d !== self.hover) { self.dirty = true; self.hover = d; if (self.onHover) self.onHover(d); }
      }
    });
    function end(e) {
      if (id !== e.pointerId) return;
      id = null; self.dragging = false; self.idleAt = now() + 2600;
      if (!moved && e.type === 'pointerup' && self.onTap) { var p = pos(e); self.onTap(p[0], p[1]); }
    }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('pointerleave', function () { if (self.hover) { self.dirty = true; self.hover = null; if (self.onHover) self.onHover(null); } });
  };

  /* =================================================================== timbri */
  var stampN = 0;
  function stampSVG(o) {
    var ink = o.ink || INKS[0], id = 'sp' + (++stampN);
    var label = esc(String(o.label || '').toUpperCase()), value = esc(o.value || ''), sub = esc(String(o.sub || '').toUpperCase());
    var f = 'font-family="Roboto Slab, Georgia, serif" font-weight="700" fill="' + ink + '"';
    var body = '', shape = o.shape || 'round';
    var big = value ? '<text x="0" y="' + (sub ? 8 : 12) + '" text-anchor="middle" ' + f + ' font-size="' + (value.length > 3 ? 26 : 34) + '">' + value + '</text>' : '';
    var star = o.rarity ? '<text x="0" y="' + (value ? 30 : 6) + '" text-anchor="middle" ' + f + ' font-size="11" letter-spacing="3">' + new Array(o.rarity + 1).join('★') + '</text>' : '';
    var lfs = label.length > 12 ? 9.5 : label.length > 8 ? 11 : 12.5;
    if (shape === 'round') {
      body = '<circle r="54" fill="none" stroke="' + ink + '" stroke-width="3.6"/><circle r="40" fill="none" stroke="' + ink + '" stroke-width="1.4"/>' +
        '<path id="' + id + 'a" d="M-42.5 0A42.5 42.5 0 0 1 42.5 0" fill="none"/><path id="' + id + 'b" d="M-50 0A50 50 0 0 0 50 0" fill="none"/>' +
        '<text ' + f + ' font-size="' + lfs + '" letter-spacing="2"><textPath href="#' + id + 'a" startOffset="50%" text-anchor="middle">' + label + '</textPath></text>' +
        (sub ? '<text ' + f + ' font-size="9" letter-spacing="2"><textPath href="#' + id + 'b" startOffset="50%" text-anchor="middle">' + sub + '</textPath></text>' : '') +
        (big || '<circle r="6" fill="' + ink + '"/>') + star;
    } else {
      var outline;
      if (shape === 'oval') outline = '<ellipse rx="60" ry="40" fill="none" stroke="' + ink + '" stroke-width="3.4"/><ellipse rx="52" ry="32" fill="none" stroke="' + ink + '" stroke-width="1.2"/>';
      else if (shape === 'rect') outline = '<rect x="-58" y="-38" width="116" height="76" rx="5" fill="none" stroke="' + ink + '" stroke-width="3.4"/><rect x="-51" y="-31" width="102" height="62" rx="2" fill="none" stroke="' + ink + '" stroke-width="1.2"/>';
      else if (shape === 'postage') outline = '<rect x="-46" y="-52" width="92" height="104" fill="none" stroke="' + ink + '" stroke-width="5" stroke-dasharray="1 5" stroke-linecap="round"/><rect x="-38" y="-44" width="76" height="88" fill="none" stroke="' + ink + '" stroke-width="2"/>';
      else if (shape === 'hexagon') outline = '<polygon points="0,-56 48.5,-28 48.5,28 0,56 -48.5,28 -48.5,-28" fill="none" stroke="' + ink + '" stroke-width="3.4" stroke-linejoin="round"/><polygon points="0,-47 40.7,-23.5 40.7,23.5 0,47 -40.7,23.5 -40.7,-23.5" fill="none" stroke="' + ink + '" stroke-width="1.2"/>';
      else if (shape === 'octagon') outline = '<polygon points="-22,-54 22,-54 54,-22 54,22 22,54 -22,54 -54,22 -54,-22" fill="none" stroke="' + ink + '" stroke-width="3.4" stroke-linejoin="round"/><polygon points="-18,-46 18,-46 46,-18 46,18 18,46 -18,46 -46,18 -46,-18" fill="none" stroke="' + ink + '" stroke-width="1.2"/>';
      else outline = '<path d="M-48 -50H48V0C48 30 24 46 0 56C-24 46 -48 30 -48 0Z" fill="none" stroke="' + ink + '" stroke-width="3.4" stroke-linejoin="round"/><path d="M-40 -42H40V0C40 24 20 38 0 47C-20 38 -40 24 -40 0Z" fill="none" stroke="' + ink + '" stroke-width="1.2"/>';
      var ty = shape === 'postage' ? -24 : shape === 'shield' ? -24 : -14;
      body = outline + '<text x="0" y="' + ty + '" text-anchor="middle" ' + f + ' font-size="' + lfs + '" letter-spacing="1.6">' + label + '</text>' +
        (big ? big.replace(/y="(\d+)"/, 'y="' + (shape === 'oval' || shape === 'rect' ? 13 : 12) + '"') : '<circle r="5" fill="' + ink + '"/>') +
        (sub ? '<text x="0" y="' + (shape === 'oval' || shape === 'rect' ? 28 : 34) + '" text-anchor="middle" ' + f + ' font-size="8.5" letter-spacing="1.6">' + sub + '</text>' : '') + star;
    }
    return '<svg viewBox="-62 -62 124 124" aria-hidden="true" style="--r:' + (o.rot || 0) + 'deg;opacity:.9">' + body + '</svg>';
  }

  /* =================================================================== hero */
  var DEMO = [
    [12.49, 41.9, 'Roma', 'Rome'], [-9.14, 38.72, 'Lisbona', 'Lisbon'], [-73.99, 40.73, 'New York', 'New York'],
    [-21.94, 64.15, 'Reykjavík', 'Reykjavík'], [-71.97, -13.53, 'Cusco', 'Cusco'], [2.17, 41.39, 'Barcellona', 'Barcelona'],
    [18.42, -33.92, 'Città del Capo', 'Cape Town'], [139.69, 35.69, 'Tokyo', 'Tokyo'], [12.33, 45.44, 'Venezia', 'Venice'],
    [151.21, -33.87, 'Sydney', 'Sydney'], [23.73, 37.98, 'Atene', 'Athens'], [135.77, 35.01, 'Kyoto', 'Kyoto']
  ];
  var hero = { globe: null, user: 0, places: [], countries: new Set(), conts: new Set() };

  function countTo(el, to) {
    var from = +el.textContent || 0; if (from === to) return;
    animate(450, function (t) { el.textContent = Math.round(lerp(from, to, easeOut(t))); });
  }
  function heroCounts() {
    countTo($('[data-count="places"]'), hero.places.length);
    countTo($('[data-count="countries"]'), hero.countries.size);
    countTo($('[data-count="continents"]'), hero.conts.size);
  }
  function heroStamp(o) {
    var tray = $('[data-stamp-tray]'); if (!tray) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = stampSVG(o);
    var svg = wrap.firstChild; svg.classList.add('stamp-press');
    svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', L().stamp_new + ': ' + o.label);
    $$('svg', tray).forEach(function (s) { s.classList.remove('stamp-press'); s.classList.add('stamp-fade'); setTimeout(function () { s.remove(); }, 520); });
    tray.appendChild(svg);
    clearTimeout(heroStamp.t);
    heroStamp.t = setTimeout(function () { svg.classList.remove('stamp-press'); svg.classList.add('stamp-fade'); setTimeout(function () { svg.remove(); }, 520); }, 2600);
  }
  function heroAdd(lon, lat, name, opts) {
    opts = opts || {};
    var c = countryNear(lon, lat);
    if (!c) return null;
    var g = hero.globe, t = now() + (opts.delay || 0);
    g.dots.push({ lon: lon, lat: lat, color: C.terracotta, born: t, name: name || fmt(L().dot_in, { c: cname(c) }), country: c, instant: opts.instant });
    hero.places.push(c.code);
    var newC = !hero.countries.has(c.code), k = contOf(c), newK = k && !hero.conts.has(k);
    hero.countries.add(c.code); if (k) hero.conts.add(k);
    if (newC && !opts.batch) g.setVisited(hero.countries);
    if (opts.user) {
      hero.user++;
      var t9 = L();
      if (newK) heroStamp({ shape: 'round', label: t9.cont[k], value: String(hero.conts.size), sub: t9.u_continents, ink: INKS[hero.conts.size % INKS.length], rot: -8 + Math.random() * 16, rarity: hero.conts.size >= 5 ? 2 : 0 });
      else if (newC) heroStamp({ shape: ['oval', 'rect', 'hexagon', 'octagon', 'shield', 'postage'][hero.countries.size % 6], label: cname(c), sub: String(new Date().getFullYear()), ink: INKS[hero.countries.size % INKS.length], rot: -10 + Math.random() * 20 });
      updateClosing();
    }
    heroCounts();
    return c;
  }
  function initHero() {
    var host = $('.globe-host'); if (!host || !WORLD.length) return;
    var g = hero.globe = new Globe(host, { lam: 15, tilt: 30, auto: 0.06, holdAfterFly: 4000 });
    var tip = $('[data-globe-tip]'), tipT;
    function showTip(x, y, text, ms) {
      tip.textContent = text; tip.style.left = x + 'px'; tip.style.top = y + 'px'; tip.hidden = false;
      clearTimeout(tipT); if (ms) tipT = setTimeout(function () { tip.hidden = true; }, ms);
    }
    g.onHover = function (d) { if (d && d._p) showTip(d._p.x, d._p.y, d.name); else tip.hidden = true; };
    g.onDrag = function () { tip.hidden = true; };
    g.onTap = function (x, y) {
      var ll = g.unproject(x, y); if (!ll) return;
      var c = heroAdd(ll[0], ll[1], null, { user: true });
      if (!c) showTip(x, y, L().sea, 1400);
      else showTip(x, y, cname(c), 1200);
    };
    // i posti di esempio cadono uno dopo l'altro quando il globo è in vista
    var started = false;
    onVisible(host, function (v) {
      if (!v || started) return; started = true;
      DEMO.forEach(function (d, i) {
        setTimeout(function () {
          heroAdd(d[0], d[1], lang() === 'it' ? d[2] : d[3], { instant: REDUCE, batch: true });
          if (i === DEMO.length - 1) g.setVisited(hero.countries);
        }, REDUCE ? 0 : 500 + i * 160);
      });
    }, { threshold: 0.2 });
    $('[data-globe-reset]').addEventListener('click', function () {
      g.dots = []; hero.places = []; hero.countries = new Set(); hero.conts = new Set(); hero.user = 0;
      g.setVisited(hero.countries); heroCounts(); updateClosing();
    });
  }

  /* =================================================================== fonti */
  var TIMELINE = [
    [2016, 12.49, 41.9], [2016, 11.25, 43.77], [2016, 9.19, 45.46], [2017, 2.35, 48.86], [2017, -0.13, 51.51], [2017, 4.9, 52.37],
    [2018, 13.4, 52.52], [2018, 14.42, 50.09], [2018, 16.37, 48.21], [2019, -3.7, 40.42], [2019, 2.17, 41.39], [2019, -5.98, 37.39],
    [2019, -73.99, 40.73], [2020, 15.09, 37.5], [2020, 14.27, 40.85], [2021, 25.46, 36.39], [2021, 23.73, 37.98], [2021, 28.98, 41.01],
    [2022, -9.14, 38.72], [2022, -8.61, 41.15], [2022, -21.94, 64.15], [2022, -16.9, 64.0], [2023, 139.69, 35.69], [2023, 135.77, 35.01],
    [2023, 135.5, 34.69], [2023, 100.5, 13.75], [2023, 98.98, 18.79], [2024, -7.99, 31.63], [2024, -5.0, 31.0], [2024, 18.42, -33.92],
    [2024, 31.24, 30.04], [2025, -71.97, -13.53], [2025, -77.04, -12.05], [2025, -68.15, -16.5], [2025, 151.21, -33.87], [2025, 144.96, -37.81]
  ];
  var LIST = [
    ['Time Out Market', -9.146, 38.707], ['Torre de Belém', -9.216, 38.692], ['Palácio da Pena', -9.39, 38.788], ['Cabo da Roca', -9.5, 38.781],
    ['Cascais', -9.421, 38.697], ['Óbidos', -9.157, 39.36], ['Nazaré', -9.071, 39.602], ['Coimbra', -8.426, 40.207],
    ['Livraria Lello', -8.615, 41.147], ['Pinhão', -7.546, 41.19], ['Évora', -7.909, 38.571], ['Praia da Marinha', -8.413, 37.09]
  ];
  var PHOTOS = [
    ['#7FA9C9', 37.5, 15.09, 0, '12/08/23'], ['#D7B98E', 37.07, 15.29, 0, '14/08/23'], ['#8DB0A0', 37.85, 15.29, 0, '17/08/23'],
    ['#A5A1B8', 48.86, 2.35, 1, '27/12/23'], ['#C8A07A', 48.8, 2.12, 1, '28/12/23'], ['#B9C3CF', 48.886, 2.343, 1, '30/12/23'],
    ['#E2B06F', 38.71, -9.14, 2, '01/05/24'], ['#9CC1C0', 38.69, -9.21, 2, '02/05/24'], ['#B7C59A', 38.8, -9.39, 2, '04/05/24']
  ];
  var TRIP_INKS = ['#C04A26', '#457AAF', '#238579'];

  function initSources() {
    var stage = $('[data-src-stage]'); if (!stage || !WORLD.length) return;
    var cv = $('.src-map', stage), ctx = cv.getContext('2d'), panel = $('[data-src-panel]'), res = $('[data-src-result]');
    var tabs = $$('[data-src]'), order = ['timeline', 'list', 'photos'];
    var CAMS = {
      timeline: { lon: 18, lat: 26, span: 250 },
      list: { lon: -8.35, lat: 39.3, span: 6.2 },
      photos: { lon: -9.2, lat: 43.5, span: 41 }
    };
    var cam = Object.assign({}, CAMS.timeline), dots = [], camAnim = null, cur = null, timers = [], auto = true, visible = false, progT0 = 0, progDur = 1, run = null;
    function later(fn, ms) { timers.push(setTimeout(fn, REDUCE ? 0 : ms)); }
    function clear() { timers.forEach(clearTimeout); timers = []; if (run) { run.stop = true; run = null; } }
    function moveCam(to, dur) {
      var from = Object.assign({}, cam), t0 = now(); dur = REDUCE ? 1 : dur;
      camAnim = function (t) {
        var k = clamp((t - t0) / dur, 0, 1), e = easeInOut(k);
        cam.lon = lerp(from.lon, to.lon, e); cam.lat = lerp(from.lat, to.lat, e);
        cam.span = Math.exp(lerp(Math.log(from.span), Math.log(to.span), e));
        if (k >= 1) camAnim = null;
      };
    }
    function draw(t) {
      var s = sizeCanvas(cv);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      var P = drawFlat(ctx, s.w, s.h, cam, { grat: 'rgba(47,95,90,0.14)', gratStep: cam.span > 60 ? 15 : cam.span > 15 ? 5 : 1, lw: DPR * 0.9 });
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      var r = s.cw < 500 ? 5.5 : 6.5;
      dots.forEach(function (d) {
        var age = t - d.born; if (age < 0) return;
        var x = P.x(d.lon) / DPR, y = P.y(d.lat) / DPR, sc = REDUCE ? 1 : easeOut(clamp(age / 380, 0, 1));
        if (!REDUCE && age < 800) { ctx.beginPath(); ctx.arc(x, y, r + age / 800 * 20, 0, TAU); ctx.strokeStyle = d.color; ctx.globalAlpha = (1 - age / 800) * 0.5; ctx.lineWidth = 2; ctx.stroke(); ctx.globalAlpha = 1; }
        drawDot(ctx, x, y, r, d.color, sc);
      });
      // la barra di avanzamento della scheda
      var bar = cur && $('[data-src="' + cur + '"] .src-bar i');
      if (bar) bar.style.transform = 'scaleX(' + clamp((t - progT0) / progDur, 0, 1) + ')';
    }
    (function loop() {
      var t = now();
      if (visible) { if (camAnim) camAnim(t); draw(t); }
      requestAnimationFrame(loop);
    })();
    onVisible(stage, function (v) { visible = v; if (v && !cur) select('timeline'); }, { threshold: 0.25 });

    function result(text) { res.textContent = text; res.classList.add('is-on'); }
    function select(name, byUser) {
      if (byUser) auto = false;
      clear(); cur = name; dots = []; res.classList.remove('is-on');
      tabs.forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-src') === name)); var i = $('.src-bar i', b); if (i) i.style.transform = 'scaleX(0)'; });
      moveCam(CAMS[name], 1300);
      var t = L(), dur = 0;
      panel.className = 'src-panel src-panel--' + name;
      if (name === 'timeline') {
        panel.innerHTML = '<div class="sp-file"><div class="sp-file-row"><span class="sp-file-ico">JSON</span><span><b>' + t.src_file + '</b><small>' + t.src_file_sub + '</small></span></div>' +
          '<div class="sp-year"><b data-y>2016</b><span>' + t.src_years + '</span></div><div class="sp-track"><i data-tr></i></div></div>';
        var yEl = $('[data-y]', panel), tr = $('[data-tr]', panel), y0 = 2016, y1 = 2025;
        later(function () {
          TIMELINE.forEach(function (p) { p.done = false; });
          run = animate(4200, function (k) {
            var y = Math.floor(lerp(y0, y1 + 0.999, k)); yEl.textContent = Math.min(y, y1); tr.style.width = (k * 100) + '%';
            TIMELINE.forEach(function (p) { if (p[0] <= y && !p.done) { p.done = true; dots.push({ lon: p[1], lat: p[2], color: C.terracotta, born: now() }); } });
          }, function () {
            var cs = new Set(); TIMELINE.forEach(function (p) { var c = countryNear(p[1], p[2]); if (c) cs.add(c.code); });
            result(fmt(t.src_res_timeline, { p: TIMELINE.length, c: cs.size, y0: y0, y1: y1 }));
          });
        }, 900);
        dur = 900 + 4200 + 2600;
      } else if (name === 'list') {
        panel.innerHTML = '<div class="gl-card"><div class="gl-head"><i><svg viewBox="0 0 24 24"><path d="M6 4h12v17l-6-4-6 4Z"/></svg></i><span><b>' + t.src_list_title + '</b><small>' + fmt(t.src_list_sub, { n: LIST.length }) + '</small></span></div>' +
          LIST.slice(0, 7).map(function (p) { return '<div class="gl-row">' + esc(p[0]) + '</div>'; }).join('') + '</div>';
        var rows = $$('.gl-row', panel);
        LIST.forEach(function (p, i) {
          later(function () {
            if (rows[i]) rows[i].classList.add('is-on');
            dots.push({ lon: p[1], lat: p[2], color: C.terracotta, born: now() });
          }, 1100 + i * 330);
        });
        later(function () { result(fmt(t.src_res_list, { n: LIST.length })); }, 1100 + LIST.length * 330 + 200);
        dur = 1100 + LIST.length * 330 + 2800;
      } else {
        panel.innerHTML = '<div class="ph-grid">' + PHOTOS.map(function (p) {
          return '<div class="ph-tile" style="--c:' + p[0] + '"><span class="meta">' + p[4] + '<br>' + p[1].toFixed(2) + '°, ' + p[2].toFixed(2) + '°</span></div>';
        }).join('') + '</div><span class="ph-label">' + t.src_photo_only + '</span>';
        var grid = $('.ph-grid', panel), tiles = $$('.ph-tile', panel), lab = $('.ph-label', panel);
        later(function () { grid.classList.add('is-reading'); lab.classList.add('is-on'); }, 1300);
        PHOTOS.forEach(function (p, i) {
          later(function () {
            if (tiles[i]) tiles[i].classList.add('is-gone');
            dots.push({ lon: p[2], lat: p[1], color: TRIP_INKS[p[3]], born: now() });
          }, 2700 + i * 260);
        });
        later(function () { result(t.src_res_photos); }, 2700 + PHOTOS.length * 260 + 300);
        dur = 2700 + PHOTOS.length * 260 + 3000;
      }
      progT0 = now(); progDur = REDUCE ? 1 : dur;
      later(function () { if (auto && visible) select(order[(order.indexOf(name) + 1) % order.length]); }, dur);
    }
    tabs.forEach(function (b) { b.addEventListener('click', function () { select(b.getAttribute('data-src'), true); }); });
    document.addEventListener('langchange', function () { if (cur) select(cur); });
  }

  /* =================================================================== home nel telefono */
  var TRIPS = [
    { it: 'Portogallo on the road', en: 'Portugal on the road', color: '#238579', zoom: 3.2, days: 5, pts: [[-9.14, 38.72], [-9.39, 38.79], [-9.42, 38.7], [-9.16, 39.36], [-9.07, 39.6], [-8.43, 40.21], [-8.61, 41.14], [-7.55, 41.19]] },
    { it: 'Giappone in primavera', en: 'Japan in spring', color: '#B15768', zoom: 2.4, days: 12, pts: [[139.69, 35.69], [139.02, 35.23], [135.77, 35.01], [135.5, 34.69], [135.8, 34.68], [132.46, 34.39], [138.73, 35.36]] },
    { it: "Islanda, il giro dell'isola", en: 'Iceland, around the island', color: '#457AAF', zoom: 3.2, days: 9, pts: [[-21.94, 64.15], [-19.0, 63.42], [-16.23, 64.05], [-18.09, 65.68], [-23.8, 64.8], [-20.12, 64.31]] },
    { it: 'New York a dicembre', en: 'New York in December', color: '#D09126', zoom: 3.6, days: 6, pts: [[-73.99, 40.73], [-73.95, 40.68], [-73.97, 40.78], [-74.04, 40.69]] }
  ];
  var FRIENDS = [
    { name: 'Alice Rossi', ini: 'AR', color: '#5257B0', trips: 3, countries: 5, stamps: 32, pts: [[2.35, 48.86], [-3.7, 40.42], [12.49, 41.9], [11.25, 43.77], [-9.14, 38.72], [4.9, 52.37], [13.4, 52.52], [2.17, 41.39]] },
    { name: 'Matteo Bianchi', ini: 'MB', color: '#245560', trips: 2, countries: 4, stamps: 21, pts: [[-73.99, 40.73], [-118.24, 34.05], [-122.42, 37.77], [-87.63, 41.88], [-99.13, 19.43], [-86.85, 21.16]] }
  ];
  function centroid(pts) {
    var x = 0, y = 0, z = 0;
    pts.forEach(function (p) { var f = p[1] * D2R, l = p[0] * D2R; x += Math.cos(f) * Math.cos(l); y += Math.cos(f) * Math.sin(l); z += Math.sin(f); });
    return [Math.atan2(y, x) / D2R, Math.atan2(z, Math.hypot(x, y)) / D2R];
  }
  function thumb(cv, pts, color) {
    var s = sizeCanvas(cv), ctx = cv.getContext('2d');
    var lons = pts.map(function (p) { return p[0]; }), lats = pts.map(function (p) { return p[1]; });
    var c = { lon: (Math.min.apply(0, lons) + Math.max.apply(0, lons)) / 2, lat: (Math.min.apply(0, lats) + Math.max.apply(0, lats)) / 2 };
    var cs = Math.cos(c.lat * D2R);
    c.span = Math.max(3, (Math.max.apply(0, lons) - Math.min.apply(0, lons)) * cs * 1.9, (Math.max.apply(0, lats) - Math.min.apply(0, lats)) * 1.9 * s.w / s.h);
    var P = drawFlat(ctx, s.w, s.h, c, { lw: DPR * 0.6 });
    pts.forEach(function (p) { drawDot(ctx, P.x(p[0]), P.y(p[1]), 3 * DPR, color); });
  }
  function initPhone() {
    var host = $('[data-phone-globe]'); if (!host || !WORLD.length) return;
    var g = new Globe(host, { preview: true, tex: 2048, lam: 10, tilt: 38, auto: 0, interactive: true, dotR: 4.5, holdAfterFly: 6000 });
    var sheet = $('[data-sheet]'), pages = $('[data-sheet-pages]'), tabsEl = $('[data-ph-tabs]');
    var tab = 'passport', sel = { trips: -1, friends: -1 };
    var myPts = DEMO.map(function (d) { return [d[0], d[1]]; });
    var myCountries = new Set(myPts.map(function (p) { var c = countryNear(p[0], p[1]); return c && c.code; }).filter(Boolean));
    var myConts = new Set(); myCountries.forEach(function (c) { var k = contOf(BY_CODE[c]); if (k) myConts.add(k); });

    function setDots(pts, color, halo) {
      var t0 = now();
      g.dots = pts.map(function (p, i) { return { lon: p[0], lat: p[1], color: color, born: t0 + i * 60, halo: halo }; });
    }
    function build() {
      var t = L(), it = lang() === 'it';
      var byC = {};
      myPts.forEach(function (p) { var c = countryNear(p[0], p[1]); if (c) byC[c.code] = (byC[c.code] || 0) + 1; });
      var since = { ITA: 2016, PRT: 2022, USA: 2019, ISL: 2022, PER: 2025, ESP: 2019, ZAF: 2024, JPN: 2023, AUS: 2025, GRC: 2021 };
      var countriesHtml = Object.keys(byC).sort(function (a, b) { return byC[b] - byC[a]; }).slice(0, 6).map(function (code) {
        return '<div class="ph-country"><span class="n">' + byC[code] + '</span><b>' + esc(cname(BY_CODE[code])) + '</b><small>' + fmt(t.ph_since, { y: since[code] || 2020 }) + '</small></div>';
      }).join('');
      pages.innerHTML =
        '<div class="ph-page" data-page="passport"><div class="ph-h"><b>' + t.ph_passport + '</b></div>' +
        '<a class="ph-card ph-pcard" href="#libretto"><span class="ph-mini-cover cover">' + coverFace(t.book_cover_word) + '</span><span><b>' + t.ph_custom + '</b><small>' + fmt(t.ph_stats, { c: myCountries.size, k: myConts.size }) + '</small><span class="pill">' + t.ph_open + ' ›</span></span></a>' +
        '<div class="ph-countries">' + t.ph_countries + '</div>' + countriesHtml + '</div>' +
        '<div class="ph-page" data-page="trips"><div class="ph-h"><b>' + t.ph_trips + '</b></div><div class="ph-rows">' +
        TRIPS.map(function (tr, i) { return '<button type="button" class="ph-row" style="--rc:' + tr.color + '" data-trip-i="' + i + '"><canvas></canvas><span><b>' + esc(it ? tr.it : tr.en) + '</b><small>' + fmt(t.ph_days, { d: tr.days, p: tr.pts.length }) + '</small></span><i class="dotc"></i></button>'; }).join('') + '</div></div>' +
        '<div class="ph-page" data-page="friends"><div class="ph-h"><b>' + t.ph_friends + '</b></div>' +
        '<div class="ph-rows">' +
        FRIENDS.map(function (f, i) { return '<button type="button" class="ph-row" style="--rc:' + f.color + '" data-friend-i="' + i + '"><span class="ph-avatar-i">' + f.ini + '</span><span><b>' + f.name + '</b><small>' + fmt(t.ph_fr_line, { t: f.trips, c: f.countries }) + ' · ' + fmt(t.ph_stamps_n, { n: f.stamps }) + '</small></span></button>'; }).join('') + '</div></div>';
      $$('[data-trip-i]', pages).forEach(function (b) {
        var tr = TRIPS[+b.getAttribute('data-trip-i')];
        requestAnimationFrame(function () { thumb($('canvas', b), tr.pts, tr.color); });
        b.addEventListener('click', function () { pickTrip(+b.getAttribute('data-trip-i')); });
      });
      $$('[data-friend-i]', pages).forEach(function (b) { b.addEventListener('click', function () { pickFriend(+b.getAttribute('data-friend-i')); }); });
      show(tab, true);
    }
    function pickTrip(i) {
      sel.trips = i; var tr = TRIPS[i];
      $$('[data-trip-i]', pages).forEach(function (b) { b.classList.toggle('is-on', +b.getAttribute('data-trip-i') === i); });
      setDots(tr.pts, tr.color); var c = centroid(tr.pts); g.flyTo(c[0], c[1] - 4 / tr.zoom, 1500, tr.zoom);
    }
    function pickFriend(i) {
      sel.friends = i; var f = FRIENDS[i];
      $$('[data-friend-i]', pages).forEach(function (b) { b.classList.toggle('is-on', +b.getAttribute('data-friend-i') === i); });
      setDots(f.pts, f.color); var c = centroid(f.pts); g.flyTo(c[0], c[1] - 8, 1500, 1.25);
    }
    function show(name, silent) {
      tab = name; g.route = name === 'trips';
      var idx = ['passport', 'trips', 'friends'].indexOf(name);
      tabsEl.style.setProperty('--ti', idx);
      $$('[data-ph-tab]', tabsEl).forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-ph-tab') === name)); });
      $$('.ph-page', pages).forEach(function (p) { p.inert = p.getAttribute('data-page') !== name; p.classList.toggle('is-on', !p.inert); });
      if (silent) return;
      if (at === 2) setStop(1);
      if (name === 'passport') { setDots(myPts, C.terracotta); g.setVisited(myCountries); g.flyTo(12, 43, 900, 1.28); }
      else { g.setVisited([]); if (name === 'trips') pickTrip(sel.trips < 0 ? 0 : sel.trips); else pickFriend(sel.friends < 0 ? 0 : sel.friends); }
    }
    $$('[data-ph-tab]', tabsEl).forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute('data-ph-tab')); }); });

    // il foglio: tre altezze, come nell'app
    var STOPS = [0.16, 0.51, 0.66], at = 1;
    function setStop(i) { at = i; sheet.style.setProperty('--sy', (STOPS[i] * 100) + '%'); }
    setStop(1);
    var grab = $('[data-sheet-grab]'), y0 = 0, s0 = 0, h = 0, drag = false, lastY = 0, lastT = 0, vy = 0;
    function down(e) {
      drag = true; h = sheet.parentNode.getBoundingClientRect().height; y0 = lastY = e.clientY; lastT = now();
      s0 = STOPS[at]; sheet.classList.add('is-dragging'); try { e.target.setPointerCapture(e.pointerId); } catch (_) {}
    }
    function move(e) {
      if (!drag) return;
      var s = clamp(s0 + (e.clientY - y0) / h, 0.1, 0.72); sheet.style.setProperty('--sy', (s * 100) + '%');
      var t = now(); vy = (e.clientY - lastY) / Math.max(1, t - lastT); lastY = e.clientY; lastT = t;
    }
    function up(e) {
      if (!drag) return; drag = false; sheet.classList.remove('is-dragging');
      var s = s0 + (e.clientY - y0) / h + vy * 0.25, best = 0;
      STOPS.forEach(function (v, i) { if (Math.abs(v - s) < Math.abs(STOPS[best] - s)) best = i; });
      if (Math.abs(e.clientY - y0) < 4) best = at === 0 ? 1 : 0;
      setStop(best);
    }
    grab.addEventListener('pointerdown', down); grab.addEventListener('pointermove', move);
    grab.addEventListener('pointerup', up); grab.addEventListener('pointercancel', up);

    build();
    setDots(myPts, C.terracotta); g.setVisited(myCountries); g.flyTo(12, 43, 10, 1.28);
    // Un viaggio dimostrativo. Qualunque gesto sul telefono restituisce il controllo.
    var phone = $('[data-phone]'), tour = $('[data-tour]'), route = $('[data-route]');
    var timer, started = false, playing = false;
    function stopTour() {
      started = true;
      if (!playing) return;
      clearTimeout(timer);
      playing = false;
      route.hidden = true;
      tour.classList.remove('playing');
      $('span', tour).textContent = L().home_caption;
      g.fly = null;
    }
    function playTour() {
      started = playing = true;
      tour.classList.add('playing');
      $('span', tour).textContent = L().tour_stop;
      setStop(1);
      sel.trips = 0;
      show('trips');
      $('[data-page="trips"]').scrollTop = 0;
      var stops = [[-9.13, 38.71, lang() === 'it' ? 'Lisbona' : 'Lisbon'], [-9.39, 38.79, 'Sintra'], [-8.61, 41.15, 'Porto']];
      function visit(i) {
        if (i === stops.length) { stopTour(); show('passport'); return; }
        var city = stops[i];
        route.textContent = city[2];
        route.hidden = false;
        g.flyTo(city[0], city[1], 840, 17);
        timer = setTimeout(function () { visit(i + 1); }, 1450);
      }
      timer = setTimeout(function () { visit(0); }, 1200);
    }
    tour.addEventListener('click', function () {
      if (playing) { stopTour(); show('passport'); return; }
      phone.scrollIntoView({ block: 'center', behavior: REDUCE ? 'instant' : 'smooth' });
      playTour();
    });
    phone.addEventListener('keydown', stopTour);
    phone.addEventListener('click', stopTour);
    phone.addEventListener('pointerdown', function () { if (playing) stopTour(); });
    phone.addEventListener('wheel', function () { if (playing) stopTour(); }, { passive: true });
    grab.addEventListener('pointerdown', stopTour);
    g.onDrag = stopTour;
    if (!REDUCE) window.addEventListener('scroll', function firstScroll() {
      if (window.scrollY < 48) return;
      var r = phone.getBoundingClientRect();
      if (!started && r.top > innerHeight * 0.38) return;
      window.removeEventListener('scroll', firstScroll);
      if (!started && r.top > 0 && r.top < innerHeight * 0.38 && r.bottom > innerHeight * 0.55) playTour();
    });
    onVisible(phone, function (visible) { if (!visible && playing) { stopTour(); show('passport'); } });
    document.addEventListener('langchange', stopTour);
    document.addEventListener('langchange', build);
  }

  /* =================================================================== passaporto */
  function emblemSVG(color) {
    color = color || '#DCBB78';
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="' + color + '" stroke-width="4.2"><circle cx="50" cy="50" r="40"/><ellipse cx="50" cy="50" rx="17" ry="40"/><path d="M10 50h80M50 10v80M16 30h68M16 70h68"/></g><circle cx="50" cy="50" r="12" fill="rgba(192,74,38,.35)"/><circle cx="50" cy="50" r="7.5" fill="#C04A26"/></svg>';
  }
  function coverFace(word) {
    return '<div class="cover-in"><span class="cover-word">' + word + '</span>' +
      '<svg class="cover-emblem" viewBox="-43 -43 86 86" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.35"><circle r="41"/><ellipse rx="19.5" ry="41"/><path d="M-41 0h82M0 -41v82M-34.4 -22.3Q0 -11 34.4 -22.3M-34.4 22.3Q0 11 34.4 22.3"/></g></svg>' +
      '<span class="cover-brand">Dotted</span>' + CHIP + '</div>';
  }
  var CHIP = '<svg class="cover-chip" viewBox="0 0 48 30" aria-hidden="true"><g fill="none" stroke="#DCBB78" stroke-width="2.6"><rect x="2" y="2" width="44" height="26" rx="3"/><circle cx="24" cy="15" r="7"/><path d="M2 15h10M36 15h10"/></g></svg>';
  /* Copertine e colori della mappa: passport_screen.dart (passportCovers, coverThemes) e render/palette.dart */
  var COVERS = { foresta: '#1F3527', notte: '#1C2742', bordeaux: '#611C33', terracotta: '#8F3618', inchiostro: '#2A1E17' };
  var MAP_THEMES = {
    foresta: { band: '#172A1F', land: '#34523E', visited: '#F0B13F', dot: '#D0502E', ring: '#F3E9D8', border: 'rgba(243,233,216,.18)' },
    lavanda: { band: '#A2A5E2', land: '#FBF6EC', visited: '#7B3B41', dot: '#2A1E17', ring: '#FBF6EC', border: 'rgba(42,30,23,.18)' },
    terracotta: { band: '#E2D0B2', land: '#FBF6EC', visited: '#D0502E', dot: '#2A1E17', ring: '#FBF6EC', border: 'rgba(42,30,23,.18)' },
    senape: { band: '#E29C2A', land: '#FBF1DA', visited: '#C04A26', dot: '#2A1E17', ring: '#FBF1DA', border: 'rgba(42,30,23,.2)' }
  };
  var COVER_THEME = { foresta: 'foresta', notte: 'lavanda', bordeaux: 'terracotta', terracotta: 'senape', inchiostro: 'terracotta' };
  function guilloche(R, r, d, turns, n) {
    var pts = [];
    for (var k = 0; k <= n; k++) {
      var a = k / n * TAU * turns;
      pts.push(((R - r) * Math.cos(a) + d * Math.cos((R - r) / r * a)).toFixed(1) + ' ' + ((R - r) * Math.sin(a) - d * Math.sin((R - r) / r * a)).toFixed(1));
    }
    return '<svg viewBox="-100 -100 200 200" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><path d="M' + pts.join('L') + '" fill="none" stroke="currentColor" stroke-width=".3"/></svg>';
  }
  var GUILLOCHE = guilloche(90, 53, 37, 53, 1800);
  var ROSETTE = guilloche(60, 23, 30, 23, 900);
  var WAVES = (function () {
    var p = '';
    for (var i = 0; i < 16; i++) {
      var y = i * 7 - 4, d = 'M-5 ' + y;
      for (var x = -5; x <= 205; x += 10) d += ' Q' + (x + 5) + ' ' + (y + (i % 2 ? 4 : -4)) + ' ' + (x + 10) + ' ' + y;
      p += '<path d="' + d + '"/>';
    }
    return '<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".35">' + p + '</g></svg>';
  })();

  function initPassport() {
    var book = $('[data-book]'); if (!book) return;
    var stage = $('[data-book-stage]'), nameIn = $('[data-book-name]'), cnt = $('[data-book-count]'), studio = $('.studio');
    var prev = $('[data-book-prev]'), next = $('[data-book-next]');
    var state = { i: 0, cover: 'foresta', name: nameIn.placeholder }, LEAVES = 3, busy = 0;
    var myCountries = new Set(DEMO.map(function (d) { var c = countryNear(d[0], d[1]); return c && c.code; }).filter(Boolean));
    var STATS = { places: DEMO.length, stamps: 27, regions: 31, continents: 6 };

    function lbl(it, en) { return lang() === 'it' ? (it === en ? it : it + ' / ' + en) : en; }
    var ti = TB_I18N.it, te = TB_I18N.en;
    function holder() { return (state.name || '').trim(); }
    function shownName() { return holder() || L().bp_default; }
    function mrzName() { return shownName().normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '<'); }
    function pad44(s) { return (s + new Array(45).join('<')).slice(0, 44); }
    function pad(n, k) { return ('0000' + n).slice(-k); }
    function mrzP() { return esc(pad44('P<DOT' + mrzName())) + '<br>' + esc(pad44(pad(myCountries.size, 3) + '<' + STATS.continents + '<<' + pad(STATS.places, 5) + '<<' + pad(STATS.stamps, 3))); }
    function mrzV() { return esc(pad44('V<DOT' + mrzName())) + '<br>' + esc(pad44(pad(myCountries.size, 3) + '<' + STATS.continents + '<<' + pad(STATS.places, 5) + '<<' + pad(STATS.stamps, 3))); }
    function initials() { return holder().split(/\s+/).filter(Boolean).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase(); }
    function firstTrip() { return lang() === 'it' ? '14 MAG/MAY 2016' : '14 MAY 2016'; }

    function build() {
      var t = L();
      var cover =
        '<div class="leaf-face leaf-front cover">' + coverFace(t.book_cover_word) + '</div>' +
        '<div class="leaf-face leaf-back endpaper">' + GUILLOCHE + '<span class="ep-emblem">' + emblemSVG() + '</span></div>';
      var f = function (it, en, v, cls) { return '<div class="dp-f' + (cls ? ' ' + cls : '') + '"><small>' + lbl(it, en) + '</small><b' + (cls === 'dp-f--big' ? ' data-holder' : '') + '>' + esc(v) + '</b></div>'; };
      var data =
        '<div class="leaf-face leaf-front paper"><div class="dp"><span class="dp-rosette">' + ROSETTE + '</span>' +
        '<div class="dp-top"><span class="dp-title">' + (lang() === 'it' ? 'Passaporto · Passport' : 'Passport') + '</span>' +
          f(ti.bk_type, te.bk_type, 'P') + f(ti.bk_code, te.bk_code, 'DOT') + f(ti.bk_no, te.bk_no, 'DT0482913') + '</div>' +
        '<div class="dp-mid"><div class="dp-photo" data-initials>' + (initials() || emblemSVG('#4D5E57')) + '</div><div class="dp-fields">' +
          f(ti.bk_holder, te.bk_holder, shownName(), 'dp-f--big') +
          '<div class="dp-row">' + f(ti.bk_first, te.bk_first, firstTrip()) + f(ti.bp_countries, te.bp_countries, String(myCountries.size)) + '</div>' +
          '<div class="dp-sig"><div class="dp-sig-pen dp-f"><i data-sig>' + esc(holder()) + '</i><small>' + lbl(ti.bk_sig, te.bk_sig) + '</small></div><span class="dp-ghost" aria-hidden="true"></span></div>' +
        '</div></div>' +
        '<div class="dp-stats">' + [[ti.bp_places, te.bp_places, STATS.places], [ti.ph_stamps, te.ph_stamps, STATS.stamps], [ti.bp_regions, te.bp_regions, STATS.regions], [ti.bp_cont, te.bp_cont, STATS.continents]].map(function (s) {
          return '<div class="dp-f"><small>' + esc(lang() === 'it' ? s[0] : s[1]) + '</small>' + (lang() === 'it' && s[0] !== s[1] ? '<small>' + esc(s[1]) + '</small>' : '') + '<b>' + s[2] + '</b></div>'; }).join('') + '</div>' +
        '<div class="mrz" data-mrz-p>' + mrzP() + '</div></div></div>';
      var visa =
        '<div class="leaf-face leaf-back paper"><div class="vp"><div class="vp-label">' + WAVES +
        '<div class="vp-head"><b>' + (lang() === 'it' ? 'VISTO · VISA' : 'VISA') + '</b><span>DOTTED</span></div>' +
        '<div class="vp-fields"><div class="vp-f"><small>' + lbl(ti.vs_valid, te.vs_valid) + '</small><b>' + esc(t.vs_world) + '</b></div>' +
          '<div class="vp-f"><small>' + lbl(ti.vs_stay, te.vs_stay) + '</small><b>' + esc(t.vs_forever) + '</b></div>' +
          '<div class="vp-f"><small>' + lbl(ti.bk_first, te.bk_first) + '</small><b>' + firstTrip() + '</b></div></div>' +
        '<div class="vp-map"><canvas data-visa></canvas></div><div class="mrz" data-mrz-v>' + mrzV() + '</div></div></div></div>';
      var stamps =
        '<div class="leaf-face leaf-front paper"><img class="paper-img" src="assets/passport/timbri-1.jpg" alt="" draggable="false" loading="lazy" decoding="async"></div>' +
        '<div class="leaf-face leaf-back paper"><img class="paper-img" src="assets/passport/timbri-3.jpg" alt="" draggable="false" loading="lazy" decoding="async"><span class="page-no">— 2 —</span></div>';
      var base = '<div class="leaf-face endpaper base" style="transform:translateZ(-' + (LEAVES * 1.2 + 2) + 'px)">' + GUILLOCHE + '<span class="ep-emblem">' + emblemSVG() + '</span></div>';
      book.innerHTML = '<div class="book-shadow" aria-hidden="true"></div><div class="book-block" aria-hidden="true"></div>' + base +
        [cover, data + visa, stamps].map(function (h, k) { return '<div class="leaf" data-leaf="' + k + '">' + h + '</div>'; }).join('');
      applyCover(); layout(true); drawVisa(); fit();
    }
    // come il FittedBox dell'app: le righe che non entrano si stringono, senza perdere parole
    function fit() {
      requestAnimationFrame(function () {
        $$('.dp-title, .dp-f small, .dp-f b, .vp-f small, .vp-f b, .mrz', book).forEach(function (el) {
          el.style.fontSize = '';
          var sw = el.scrollWidth, cw = el.clientWidth;
          if (cw && sw > cw + 1) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * cw / sw * 0.96) + "px";
        });
      });
    }
    function drawVisa() {
      var cv = $('[data-visa]', book); if (!cv) return;
      requestAnimationFrame(function () {
        var w = cv.offsetWidth, h = cv.offsetHeight; if (!w) return;
        cv.width = Math.round(w * DPR * 1.4); cv.height = Math.round(h * DPR * 1.4);
        var th = MAP_THEMES[COVER_THEME[state.cover]], ctx = cv.getContext('2d');
        var P = drawFlat(ctx, cv.width, cv.height, { lon: 10, lat: 16, span: 330 }, { sea: th.band, land: th.land, border: th.border, lw: 0.7 * DPR, fill: function (c) { return myCountries.has(c.code) ? th.visited : null; } });
        var r = 3.2 * DPR * 1.4;
        DEMO.forEach(function (d) {
          var x = P.x(d[0]), y = P.y(d[1]);
          ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = th.ring; ctx.fill();
          ctx.beginPath(); ctx.arc(x, y, r * 0.66, 0, TAU); ctx.fillStyle = th.dot; ctx.fill();
        });
      });
    }
    function applyCover() {
      book.style.setProperty('--cover', COVERS[state.cover]);
      studio.style.setProperty('--cover', COVERS[state.cover]);
      $('[data-phone]').style.setProperty('--cover', COVERS[state.cover]);
      $$('.swatch').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-cover') === state.cover)); });
    }
    function layout(instant) {
      var leaves = $$('.leaf', book);
      leaves.forEach(function (lf, k) {
        var turned = k < state.i, was = lf.classList.contains('is-turned');
        lf.style.transform = (turned ? 'rotateX(178deg) ' : '') + 'translateZ(' + (-k * 1.2) + 'px)';
        lf.classList.toggle('is-turned', turned);
        if (instant) { lf.style.transition = 'none'; lf.offsetWidth; lf.style.transition = ''; }
        else if (was !== turned) { lf.classList.add('is-moving'); setTimeout(function () { lf.classList.remove('is-moving'); }, 1000); }
      });
      var t = L();
      cnt.textContent = state.i === 0 ? t.book_cover_label : fmt(t.book_page, { a: state.i, b: LEAVES });
      prev.disabled = state.i === 0;
      stage.setAttribute('aria-label', t.ph_passport);
      prev.setAttribute('aria-label', lang() === 'it' ? 'Pagina precedente' : 'Previous page');
      next.setAttribute('aria-label', state.i === LEAVES ? (lang() === 'it' ? 'Chiudi' : 'Close') : (lang() === 'it' ? 'Pagina successiva' : 'Next page'));
      next.classList.toggle('is-close', state.i === LEAVES);
      if (state.i === LEAVES) cnt.textContent = lang() === 'it' ? 'Chiudi il passaporto' : 'Close passport';
    }
    function setI(n) {
      n = clamp(n, 0, LEAVES); if (n === state.i) return;
      clearTimeout(busy);
      var opening = state.i === 0;
      state.i = n;
      if (opening) {
        book.classList.add('is-open');
        layout();
      } else if (n === 0) {
        layout();
        busy = setTimeout(function () { book.classList.remove('is-open'); }, REDUCE ? 0 : 760);
      } else { layout(); }
    }
    function advance() { setI(state.i === LEAVES ? 0 : state.i + 1); }
    cnt.addEventListener('click', advance);
    next.addEventListener('click', advance);
    stage.addEventListener('pointercancel', function () { px = null; });
    onVisible(stage, function (v) { if (v) stage.classList.add('presented'); }, { threshold: 0.4 });
    prev.addEventListener('click', function () { setI(state.i - 1); });
    var px = null, py = null;
    stage.addEventListener('pointerdown', function (e) { px = e.clientX; py = e.clientY; });
    stage.addEventListener('pointerup', function (e) {
      if (px == null) return; var dx = e.clientX - px, dy = e.clientY - py; px = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { setI(state.i + (dx < 0 ? 1 : -1)); return; }
      if (Math.abs(dy) > 12) return;
      if (!book.classList.contains('is-open')) { setI(1); return; }
      // come nell'app: la metà di sotto va avanti, quella di sopra torna indietro
      var r = book.getBoundingClientRect();
      if (e.clientY >= r.top) advance(); else setI(state.i - 1);
    });
    stage.tabIndex = 0;
    stage.setAttribute('role', 'group');
    stage.addEventListener('keydown', function (e) {
      if (['ArrowRight', 'ArrowDown', 'Enter', ' '].indexOf(e.key) >= 0) { e.preventDefault(); advance(); }
      if (['ArrowLeft', 'ArrowUp'].indexOf(e.key) >= 0) { e.preventDefault(); setI(state.i - 1); }
    });
    var sw = $('[data-book-covers]');
    function buildSwatches() {
      var t = L();
      sw.innerHTML = Object.keys(COVERS).map(function (k) { return '<button type="button" class="swatch" style="--c:' + COVERS[k] + '" data-cover="' + k + '" aria-pressed="false"><i aria-hidden="true"></i>' + esc(t.covers[k]) + '</button>'; }).join('');
      applyCover();
    }
    sw.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cover]'); if (!b) return;
      state.cover = b.getAttribute('data-cover'); applyCover(); drawVisa(); setI(0);
    });
    nameIn.addEventListener('input', function () {
      setI(1);
      state.name = nameIn.value.replace(/[<>]/g, '').trim().slice(0, 24) || nameIn.placeholder;
      var set = function (sel, v, html) { var el = $(sel, book); if (el) el[html ? 'innerHTML' : 'textContent'] = v; };
      set('[data-holder]', shownName()); set('[data-sig]', holder());
      set('[data-initials]', initials() || emblemSVG('#4D5E57'), true);
      set('[data-mrz-p]', mrzP(), true); set('[data-mrz-v]', mrzV(), true); fit();
    });
    nameIn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { nameIn.blur(); stage.scrollIntoView({ block: 'center' }); }
    });
    buildSwatches(); build();
    if (document.fonts) document.fonts.ready.then(fit);
    document.addEventListener('langchange', function () { var i = state.i; buildSwatches(); build(); state.i = i; layout(true); });
    var re; window.addEventListener('resize', function () { clearTimeout(re); re = setTimeout(function () { drawVisa(); fit(); }, 200); });
  }

  /* =================================================================== viaggio giorno per giorno */
  var TRIP_DAYS = [
    [[-9.13, 38.712], [-9.146, 38.707], [-9.133, 38.719]],
    [[-9.39, 38.788], [-9.499, 38.781], [-9.421, 38.697]],
    [[-9.157, 39.36], [-9.071, 39.602]],
    [[-8.426, 40.207], [-8.43, 40.211]],
    [[-8.613, 41.14], [-7.546, 41.19]]
  ];
  var TRIP_COLOR = '#238579';
  function fitCam(pts, w, h, pad, minSpan) {
    var lons = pts.map(function (p) { return p[0]; }), lats = pts.map(function (p) { return p[1]; });
    var lon = (Math.min.apply(0, lons) + Math.max.apply(0, lons)) / 2, lat = (Math.min.apply(0, lats) + Math.max.apply(0, lats)) / 2;
    var cs = Math.cos(lat * D2R);
    var spanW = (Math.max.apply(0, lons) - Math.min.apply(0, lons)) * cs, spanH = (Math.max.apply(0, lats) - Math.min.apply(0, lats)) * (w / h);
    return { lon: lon, lat: lat, span: Math.max(minSpan || 0.3, Math.max(spanW, spanH) * (pad || 1.6)) };
  }
  function initTrip() {
    var card = $('[data-trip]'); if (!card || !WORLD.length) return;
    var cv = $('[data-trip-canvas]'), ctx = cv.getContext('2d'), chips = $('[data-day-chips]'), listEl = $('[data-day-list]');
    var scv = $('[data-story-canvas]'), sctx = scv.getContext('2d');
    var all = [].concat.apply([], TRIP_DAYS), day = -1, cam = null, camAnim = null, prog = 1, progT0 = 0, visible = false;
    function target(w, h) { return fitCam(day < 0 ? all : TRIP_DAYS[day], w, h, day < 0 ? 1.5 : 2.6, day < 0 ? 2 : 0.35); }
    function renderMap(c, x, w, h, camv, opts) {
      x.setTransform(1, 0, 0, 1, 0, 0);
      var P = drawFlat(x, w, h, camv, { lw: DPR * 1, land: '#F4EAD7' });
      x.setTransform(1, 0, 0, 1, 0, 0);
      var s = opts.scale;
      // il percorso, disegnato fino a dove è arrivato
      var flat = []; TRIP_DAYS.forEach(function (d, di) { d.forEach(function (p) { flat.push({ p: p, d: di }); }); });
      var upto = opts.prog * (flat.length - 1);
      x.lineCap = 'round'; x.lineJoin = 'round';
      for (var i = 1; i < flat.length; i++) {
        if (i - 1 > upto) break;
        var a = flat[i - 1], b = flat[i], k = clamp(upto - (i - 1), 0, 1);
        var on = opts.day < 0 || b.d === opts.day;
        x.beginPath(); x.moveTo(P.x(a.p[0]), P.y(a.p[1]));
        x.lineTo(lerp(P.x(a.p[0]), P.x(b.p[0]), k), lerp(P.y(a.p[1]), P.y(b.p[1]), k));
        x.strokeStyle = on ? TRIP_COLOR : 'rgba(35,133,121,.28)'; x.lineWidth = (on ? 3 : 2) * s;
        x.setLineDash(on ? [] : [2 * s, 5 * s]); x.stroke();
      }
      x.setLineDash([]);
      flat.forEach(function (f, i) {
        if (i > upto + 0.5) return;
        var on = opts.day < 0 || f.d === opts.day;
        drawDot(x, P.x(f.p[0]), P.y(f.p[1]), (on ? 7 : 5) * s, on ? TRIP_COLOR : '#8DB9B2');
      });
      if (opts.labels) {
        var t = L(), names = t.days;
        x.font = '600 ' + (12 * s) + 'px Figtree, system-ui, sans-serif';
        TRIP_DAYS.forEach(function (d, di) {
          if (opts.day >= 0 && di !== opts.day) return;
          d.forEach(function (p, pi) {
            var label = (names[di].s[pi] || '').split(' · ')[1]; if (!label) return;
            if (opts.day < 0 && pi > 0) return;
            if (opts.day < 0) label = names[di].t;
            var px = P.x(p[0]) + 12 * s, py = P.y(p[1]) + 4 * s;
            x.lineWidth = 4 * s; x.strokeStyle = 'rgba(244,234,215,.95)'; x.strokeText(label, px, py);
            x.fillStyle = C.ink; x.fillText(label, px, py);
          });
        });
      }
    }
    function frame() {
      if (!visible) return;
      var s = sizeCanvas(cv), t = now();
      if (!cam) cam = target(s.w, s.h);
      if (camAnim) camAnim(t);
      prog = clamp((t - progT0) / 2200, 0, 1);
      renderMap(cv, ctx, s.w, s.h, cam, { day: day, prog: REDUCE ? 1 : easeInOut(prog), scale: DPR, labels: true });
      var ss = sizeCanvas(scv);
      renderMap(scv, sctx, ss.w, ss.h, fitCam(day < 0 ? all : TRIP_DAYS[day], ss.w, ss.h, day < 0 ? 1.4 : 3, day < 0 ? 2 : 0.4), { day: day, prog: 1, scale: DPR * 0.7 });
      if (camAnim || prog < 1) requestAnimationFrame(frame);
    }
    function pick(d) {
      day = d;
      var s = sizeCanvas(cv), to = target(s.w, s.h), from = cam ? Object.assign({}, cam) : to, t0 = now();
      camAnim = function (t) {
        var k = clamp((t - t0) / (REDUCE ? 1 : 1100), 0, 1), e = easeInOut(k);
        cam = { lon: lerp(from.lon, to.lon, e), lat: lerp(from.lat, to.lat, e), span: Math.exp(lerp(Math.log(from.span), Math.log(to.span), e)) };
        if (k >= 1) camAnim = null;
      };
      $$('button', chips).forEach(function (b) { b.setAttribute('aria-selected', String(+b.getAttribute('data-day') === d)); });
      renderList();
      requestAnimationFrame(frame);
    }
    function renderList() {
      var t = L(), it = lang() === 'it';
      var days = day < 0 ? t.days.map(function (x, i) { return i; }) : [day];
      listEl.innerHTML = days.map(function (di, n) {
        var dd = t.days[di];
        if (day < 0) return '<li style="--i:' + n + '"><span class="dn">' + (di + 1) + '</span><span><b>' + esc(dd.t) + '</b><small>' + esc(dd.s.map(function (x) { return x.split(' · ')[1]; }).join(' · ')) + '</small></span></li>';
        return dd.s.map(function (x, k) { var p = x.split(' · '); return '<li style="--i:' + k + '"><span class="dn">' + (k + 1) + '</span><span><b>' + esc(p[1]) + '</b><small>' + esc(p[0]) + '</small></span></li>'; }).join('');
      }).join('');
      $('[data-story-title]').textContent = day < 0 ? t.trip_name : fmt(t.trip_day, { n: day + 1 }) + ' · ' + t.days[day].t;
      var np = day < 0 ? all.length : TRIP_DAYS[day].length;
      $('[data-story-sub]').textContent = plural(np, t.n_place) + (it ? ' · maggio 2025' : ' · May 2025');
    }
    function build() {
      var t = L();
      chips.innerHTML = '<button type="button" role="tab" data-day="-1">' + t.trip_all + '</button>' + TRIP_DAYS.map(function (_, i) { return '<button type="button" role="tab" data-day="' + i + '">' + fmt(t.trip_day, { n: i + 1 }) + '</button>'; }).join('');
      $('[data-trip-meta]').textContent = fmt(t.trip_meta, { d: TRIP_DAYS.length, p: all.length, r: 5 });
      $$('button', chips).forEach(function (b) { b.addEventListener('click', function () { pick(+b.getAttribute('data-day')); }); });
      pick(day);
    }
    onVisible(card, function (v) {
      var was = visible; visible = v;
      if (v && !was) { if (!progT0) progT0 = now(); requestAnimationFrame(frame); }
    }, { threshold: 0.2 });
    window.addEventListener('resize', function () { cam = null; requestAnimationFrame(frame); });
    build();
    document.addEventListener('langchange', build);
  }

  /* =================================================================== amici */
  function initFriends() {
    var pc = $('[data-postcard]'); if (!pc) return;
    var cv = $('[data-friends-canvas]'), drawn = false;
    var me = [[12.49, 41.9], [11.25, 43.77], [9.19, 45.46], [-9.14, 38.72], [2.17, 41.39], [23.73, 37.98], [14.27, 40.85], [-0.13, 51.51]];
    var alice = FRIENDS[0].pts;
    function key(p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }
    function draw() {
      var s = sizeCanvas(cv), ctx = cv.getContext('2d');
      var P = drawFlat(ctx, s.w, s.h, { lon: 6, lat: 45.5, span: 34 }, { lw: DPR * 0.9, grat: 'rgba(47,95,90,.12)', gratStep: 5 });
      var both = new Set(me.map(key).filter(function (k) { return alice.some(function (p) { return key(p) === k; }); }));
      alice.forEach(function (p) { if (!both.has(key(p))) drawDot(ctx, P.x(p[0]), P.y(p[1]), 7 * DPR, C.lavender); });
      me.forEach(function (p) {
        if (both.has(key(p))) {
          ctx.beginPath(); ctx.arc(P.x(p[0]), P.y(p[1]), 13 * DPR, 0, TAU); ctx.fillStyle = 'rgba(192,74,38,.28)'; ctx.fill();
        }
        drawDot(ctx, P.x(p[0]), P.y(p[1]), 7 * DPR, C.terracotta);
      });
      drawn = true;
    }
    pc.addEventListener('click', function () {
      var on = pc.getAttribute('aria-pressed') !== 'true';
      pc.setAttribute('aria-pressed', String(on));
      if (on && !drawn) draw();
    });
    onVisible(pc, function (v) { if (v && !drawn) requestAnimationFrame(draw); });
    window.addEventListener('resize', function () { if (drawn) draw(); });
  }

  /* =================================================================== formati */
  function initShare() {
    var fan = $('[data-fan]'); if (!fan) return;
    var cards = $$('.fan-card', fan), chips = $$('[data-share]'), sel = 0, n = cards.length;
    var SLOTS = [
      { x: 0, y: 0, r: 0, s: 1, o: 1, z: 4 },
      { x: 30, y: 4, r: 8, s: 0.78, o: 1, z: 3 },
      { x: 0, y: -8, r: 0, s: 0.62, o: 0.55, z: 1 },
      { x: -30, y: 4, r: -8, s: 0.78, o: 1, z: 2 }
    ];
    function layout() {
      cards.forEach(function (c, j) {
        var sl = SLOTS[(j - sel + n) % n];
        c.style.transform = 'translate(-50%,-50%) translate(' + sl.x + '%,' + sl.y + '%) rotate(' + sl.r + 'deg) scale(' + sl.s + ')';
        c.style.zIndex = sl.z; c.style.opacity = sl.o;
        c.style.filter = sl.z === 4 ? '' : (c.classList.contains('fan-card--sticker') ? 'drop-shadow(0 18px 24px rgba(42,30,23,.3)) saturate(.85)' : 'saturate(.85)');
      });
      chips.forEach(function (b) { b.setAttribute('aria-selected', String(+b.getAttribute('data-share') === sel)); });
    }
    chips.forEach(function (b) { b.addEventListener('click', function () { sel = +b.getAttribute('data-share'); layout(); }); });
    cards.forEach(function (c, j) { c.addEventListener('click', function () { sel = j; layout(); }); });
    layout();
  }

  /* =================================================================== chiusura */
  var closingGlobe = null;
  function updateClosing() {
    var el = $('[data-closing-sub]'); if (!el) return;
    var t = L();
    el.innerHTML = hero.user > 0 ? fmt(t.cl_sub_n, { n: plural(hero.user, t.n_dot) }) : t.cl_sub;
    if (closingGlobe && hero.globe) {
      closingGlobe.dots = hero.globe.dots.map(function (d) { return { lon: d.lon, lat: d.lat, color: '#F0B13F', born: 0, instant: true }; });
      closingGlobe.setVisited(hero.countries);
    }
  }
  function initClosing() {
    var host = $('[data-closing-globe]'); if (!host || !WORLD.length) return;
    closingGlobe = new Globe(host, { tex: 2048, pal: 'forest', lam: -20, tilt: 20, auto: 0.03, interactive: false, dotR: 6, S: 0.92, labels: false });
    onVisible(host, function (v) { if (v) updateClosing(); });
  }

  /* =================================================================== cornice */
  function initChrome() {
    var nav = $('[data-nav]');
    var onScroll = function () { nav.classList.toggle('is-stuck', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    var links = $$('.nav-links a');
    if ('IntersectionObserver' in window && links.length) {
      var spy = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (l) { if (l.getAttribute('href') === '#' + e.target.id) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      ['top', 'fonti', 'home', 'passaporto', 'viaggi', 'amici', 'condividi', 'scarica'].forEach(function (id) { var el = document.getElementById(id); if (el) spy.observe(el); });
    }
    // comparsa allo scroll, una volta
    var items = $$('.section-head, .src-grid, .home-copy, .hero-stage, .pp-grid, .trip-card, .friends-copy, .postcard-wrap, .share-copy, .fan, .promise-item, .closing-inner');
    if ('IntersectionObserver' in window && !REDUCE) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
      items.forEach(function (el, i) { el.classList.add('reveal'); if (el.classList.contains('promise-item')) el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });
    }
  }

  /* =================================================================== avvio */
  function boot() {
    renderStores();
    initChrome();
    initHero();
    initSources();
    initPhone();
    initPassport();
    initTrip();
    initFriends();
    initShare();
    initClosing();
    updateClosing();
    document.addEventListener('langchange', function () { renderStores(); updateClosing(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
