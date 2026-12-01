(function () {
  'use strict';
  var WA = '919136843072';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canHover = window.matchMedia('(hover: hover)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var play = function (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
  function loadVid(v) {
    if (v.dataset.loaded || !v.dataset.src) return;
    v.src = v.dataset.src; v.dataset.loaded = '1'; v.preload = 'metadata'; v.load();
  }

  $('#year').textContent = new Date().getFullYear();

  /* ---- WhatsApp pre-filled links ---- */
  $$('[data-wa]').forEach(function (el) {
    el.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(el.getAttribute('data-wa'));
    el.target = '_blank'; el.rel = 'noopener';
  });

  /* ---- Loader, then start reveals ---- */
  var loader = $('#loader'), started = false;
  function startReveals() {
    var els = $$('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      els.forEach(function (el) { io.observe(el); });
    } else { els.forEach(function (el) { el.classList.add('in'); }); }
  }
  function hideLoader() {
    if (started) return; started = true;
    loader.classList.add('hide');
    setTimeout(function () { loader.remove(); }, 800);
    startReveals();
  }
  window.addEventListener('load', function () { setTimeout(hideLoader, 900); });
  setTimeout(hideLoader, 3200);

  /* ---- Nav + progress bar + mobile menu ---- */
  var nav = $('#nav'), burger = $('#burger'), links = $('#navLinks'), prog = $('#progress');
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  }
  onScroll();
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
  });
  $$('a', links).forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open'); burger.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---- Parallax ---- */
  var par = $$('[data-speed]'), ticking = false;
  function parallax() {
    var y = window.scrollY;
    par.forEach(function (el) {
      var sp = parseFloat(el.getAttribute('data-speed')) || 0;
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      if (el.classList.contains('hero-media')) el.style.transform = 'translate3d(0,' + (y * sp) + 'px,0)';
      else el.style.translate = '0 ' + ((r.top + r.height / 2 - window.innerHeight / 2) * sp) + 'px';
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    onScroll();
    if (!reduce && !ticking) { ticking = true; requestAnimationFrame(parallax); }
  }, { passive: true });
  if (!reduce) parallax();

  /* ---- Cursor glow ---- */
  var cg = $('#cursorGlow');
  if (cg && canHover && !reduce) {
    var tx = 0, ty = 0, cx = 0, cy = 0;
    window.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; cg.style.opacity = 1; });
    (function loop() { cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12; cg.style.transform = 'translate(' + cx + 'px,' + cy + 'px)'; requestAnimationFrame(loop); })();
  }

  /* ---- Generic 3D pointer-tilt for a set of children ---- */
  function pointerTilt(box, kids) {
    var set = function (x, y) { kids.forEach(function (k) { k.style.setProperty('--mx', x.toFixed(3)); k.style.setProperty('--my', y.toFixed(3)); }); };
    var move = function (cx, cy) {
      var r = box.getBoundingClientRect();
      var x = Math.max(-1, Math.min(1, ((cx - r.left) / r.width - 0.5) * 2));
      var y = Math.max(-1, Math.min(1, ((cy - r.top) / r.height - 0.5) * 2));
      set(x, y);
    };
    box.addEventListener('mousemove', function (e) { move(e.clientX, e.clientY); });
    box.addEventListener('mouseleave', function () { set(0, 0); });
    box.addEventListener('touchmove', function (e) { var t = e.touches[0]; move(t.clientX, t.clientY); }, { passive: true });
    box.addEventListener('touchend', function () { set(0, 0); });
  }

  /* ---- Magnet stage ---- */
  var stage = $('#stage');
  if (stage) {
    var mags = $$('.magnet', stage);
    mags.forEach(function (m) {
      m.style.setProperty('--d', m.getAttribute('data-depth'));
      m.addEventListener('click', function () { m.classList.toggle('flipped'); });
    });
    if (!reduce) pointerTilt(stage, mags);
  }

  /* ---- Hero: ambient video, 3D reel cards, dust ---- */
  var hero = $('#hero'), hv = $('#heroVideo'), hf = $('.hero-fallback');
  function noHeroVideo() { hv.style.display = 'none'; hf.style.zIndex = '0'; }
  if (hv) {
    hv.querySelector('source').addEventListener('error', noHeroVideo);
    hv.addEventListener('error', noHeroVideo);
    if (saveData) { hv.removeAttribute('autoplay'); hv.pause(); } else play(hv);
  }
  var rcards = $$('.rcard', hero), rvids = rcards.map(function (c) { return $('video', c); });
  if (!reduce) pointerTilt(hero, rcards);
  var heroVisible = true;
  function heroVideos(on) {
    rvids.forEach(function (v) {
      if (v.offsetParent === null) return;
      if (on && !saveData && !reduce) { loadVid(v); play(v); } else v.pause();
    });
  }
  var dust = $('#dust'), dctx = dust && dust.getContext('2d'), parts = [];
  function sizeDust() { dust.width = hero.clientWidth; dust.height = hero.clientHeight; }
  function initDust() {
    sizeDust(); parts = [];
    var n = window.innerWidth < 760 ? 36 : 70;
    for (var i = 0; i < n; i++) parts.push({ x: Math.random() * dust.width, y: Math.random() * dust.height, r: Math.random() * 1.8 + .4, v: Math.random() * .35 + .1, a: Math.random() * .6 + .2, p: Math.random() * 6 });
  }
  function drawDust(t) {
    if (heroVisible) {
      dctx.clearRect(0, 0, dust.width, dust.height);
      parts.forEach(function (p) {
        p.y -= p.v; p.x += Math.sin(t / 1800 + p.p) * 0.25;
        if (p.y < -5) { p.y = dust.height + 5; p.x = Math.random() * dust.width; }
        dctx.beginPath(); dctx.fillStyle = 'rgba(243,223,168,' + (p.a * (0.6 + 0.4 * Math.sin(t / 900 + p.p))).toFixed(2) + ')';
        dctx.arc(p.x, p.y, p.r, 0, 6.283); dctx.fill();
      });
    }
    requestAnimationFrame(drawDust);
  }
  if (dust && !reduce) { initDust(); requestAnimationFrame(drawDust); window.addEventListener('resize', initDust); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      heroVisible = en[0].isIntersecting; heroVideos(heroVisible);
      if (hv && !saveData) { heroVisible ? play(hv) : hv.pause(); }
    }, { threshold: 0.05 }).observe(hero);
  } else heroVideos(true);

  /* ---- Card tilt (steps, services) ---- */
  if (!reduce && canHover) {
    $$('.tilt').forEach(function (c) {
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 12).toFixed(2) + 'deg');
        c.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - 0.5) * 12).toFixed(2) + 'deg');
      });
      c.addEventListener('mouseleave', function () { c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); });
    });
  }

  /* ---- 3D reel carousel ---- */
  var carousel = $('#carousel'), items = $$('.reel', carousel), n = items.length, cur = 0;
  var cTitle = $('#carTitle'), cText = $('#carText'), dotsBox = $('#carDots');
  var userTouched = false, carVisible = false, autoTimer = null, swiped = false;
  var dots = items.map(function (_, i) {
    var d = document.createElement('i'); d.setAttribute('role', 'button'); d.setAttribute('aria-label', 'Reel ' + (i + 1));
    d.addEventListener('click', function () { userTouched = true; go(i); }); dotsBox.appendChild(d); return d;
  });
  function offset(i) {
    var o = i - cur;
    if (o > n / 2) o -= n; if (o < -n / 2) o += n; if (o === -n / 2 && n % 2 === 0) o = n / 2;
    return o;
  }
  function render() {
    items.forEach(function (it, i) {
      var o = offset(i), ao = Math.abs(o), v = $('video', it);
      it.style.setProperty('--o', o); it.style.setProperty('--ao', ao);
      it.classList.toggle('active', o === 0);
      it.classList.toggle('hidden', ao > 1.5);
      if (o === 0 && carVisible && !saveData) { loadVid(v); v.muted = true; play(v); } else v.pause();
    });
    dots.forEach(function (d, i) { d.classList.toggle('on', i === cur); });
    cTitle.textContent = items[cur].dataset.title; cText.textContent = items[cur].dataset.text;
  }
  function go(i) { cur = (i + n) % n; render(); }
  $('#carPrev').addEventListener('click', function () { userTouched = true; go(cur - 1); });
  $('#carNext').addEventListener('click', function () { userTouched = true; go(cur + 1); });
  document.addEventListener('keydown', function (e) {
    if (!carVisible || modal.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') { userTouched = true; go(cur - 1); }
    if (e.key === 'ArrowRight') { userTouched = true; go(cur + 1); }
  });
  var sx = null, stg = $('#carStage');
  stg.addEventListener('pointerdown', function (e) { sx = e.clientX; swiped = false; });
  window.addEventListener('pointerup', function (e) {
    if (sx === null) return; var dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 45) { swiped = true; userTouched = true; go(cur + (dx < 0 ? 1 : -1)); }
  });
  var modal = $('#reelModal'), mv = $('#modalVideo');
  function openModal(i) {
    var v = $('video', items[i]); mv.src = v.dataset.src; mv.poster = v.getAttribute('poster');
    mv.muted = false; modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
    items.forEach(function (it) { $('video', it).pause(); }); play(mv);
  }
  function closeModal() {
    modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock');
    mv.pause(); mv.removeAttribute('src'); mv.load(); render();
  }
  items.forEach(function (it, i) {
    it.addEventListener('click', function () {
      if (swiped) { swiped = false; return; }
      userTouched = true;
      if (i === cur) openModal(i); else go(i);
    });
  });
  $('#reelClose').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  function autoAdvance() {
    clearInterval(autoTimer);
    autoTimer = setInterval(function () {
      if (carVisible && !userTouched && !modal.classList.contains('open') && !reduce) go(cur + 1);
    }, 7500);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      carVisible = en[0].isIntersecting;
      if (carVisible) items.forEach(function (it) { loadVid($('video', it)); });
      render();
    }, { rootMargin: '200px 0px', threshold: 0.1 }).observe(carousel);
  } else { carVisible = true; }
  render(); autoAdvance();

  /* ---- Gallery lightbox ---- */
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbTitle = $('#lbTitle');
  $$('.tile').forEach(function (t) {
    t.addEventListener('click', function () {
      var img = $('img', t);
      lbImg.src = img.getAttribute('src'); lbImg.alt = img.alt;
      lbTitle.textContent = t.getAttribute('data-title');
      lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock');
    });
  });
  function closeLb() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); }
  $('#lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeLb(); if (modal.classList.contains('open')) closeModal(); } });

  /* ---- Enquiry form -> WhatsApp ---- */
  $('#enquiry').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('#fName').value.trim(), type = $('#fType').value, date = $('#fDate').value, msg = $('#fMsg').value.trim();
    if (!name) { $('#fName').focus(); $('#fName').style.borderColor = '#e66'; return; }
    var text = 'Hello Serene Studio & Events!\nName: ' + name + '\nEvent type: ' + type + '\n' +
      (date ? 'Event date: ' + date + '\n' : '') + (msg ? 'Message: ' + msg : '');
    window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });
})();
