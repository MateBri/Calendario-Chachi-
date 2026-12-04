/* ==========================================================================
   effects.js  —  Partículas
   --------------------------------------------------------------------------
   Stars  → estrellitas que caen suavemente por toda la pantalla (fondo)
   FX     → confeti, corazones y fuegos artificiales al abrir los regalitos

   Ajustes rápidos (abajo, en STARS_CFG): cantidad, tamaño y velocidad.
   Todo se apaga solo si la persona tiene activado "reducir movimiento"
   en su sistema.
   ========================================================================== */
(() => {
  'use strict';

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  const TAU = Math.PI * 2;

  /* ← Cosas que podés tocar */
  const STARS_CFG = {
    density: 30000,          // más chico = más estrellitas (píxeles de pantalla por estrellita)
    min: 14, max: 46,        // cantidad mínima y máxima
    size: [4, 10],           // radio mínimo y máximo
    speed: [0.28, 0.75],     // velocidad de caída
    colors: ['#f2cf6b', '#8fcaa6', '#f5b4c6', '#fff0b8', '#b9e2c8'],
  };

  /* ───────── Formas ───────── */
  function starPath(ctx, r, inner = 0.46) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? r * inner : r;
      const a = (Math.PI * i) / 5 - Math.PI / 2;
      const x = Math.cos(a) * rad, y = Math.sin(a) * rad;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath();
  }
  function sparklePath(ctx, r) {
    const k = r * 0.14;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(k, -k, r, 0);
    ctx.quadraticCurveTo(k, k, 0, r);
    ctx.quadraticCurveTo(-k, k, -r, 0);
    ctx.quadraticCurveTo(-k, -k, 0, -r);
    ctx.closePath();
  }
  function heartPath(ctx, s) {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.4);
    ctx.bezierCurveTo(-s * 1.15, -s * 0.3, -s * 0.6, -s * 1.1, 0, -s * 0.5);
    ctx.bezierCurveTo(s * 0.6, -s * 1.1, s * 1.15, -s * 0.3, 0, s * 0.4);
    ctx.closePath();
  }

  function setupCanvas(cv) {
    const ctx = cv.getContext('2d');
    const size = { W: 0, H: 0, DPR: 1 };
    const fit = () => {
      size.DPR = Math.min(2, window.devicePixelRatio || 1);
      size.W = window.innerWidth;
      size.H = window.innerHeight;
      cv.width = Math.round(size.W * size.DPR);
      cv.height = Math.round(size.H * size.DPR);
      ctx.setTransform(size.DPR, 0, 0, size.DPR, 0, 0);
    };
    fit();
    return { ctx, size, fit };
  }


  /* ==========================================================================
     STARS  —  estrellitas de fondo
     ========================================================================== */
  const Stars = (() => {
    const cv = document.getElementById('stars');
    if (!cv) return {};
    const { ctx, size, fit } = setupCanvas(cv);
    const mouse = { x: -999, y: -999 };
    let list = [], raf = 0, last = 0;

    function make(initial) {
      const bx = rnd(0, size.W);
      return {
        bx, x: bx,
        y: initial ? rnd(0, size.H) : rnd(-40, -8),
        r: rnd(...STARS_CFG.size),
        vy: rnd(...STARS_CFG.speed),
        sway: rnd(8, 26), ph: rnd(0, TAU), sp: rnd(0.012, 0.03),
        rot: rnd(0, TAU), vr: rnd(-0.015, 0.015),
        a: rnd(0.35, 0.8), tw: rnd(0, TAU),
        c: pick(STARS_CFG.colors),
        k: Math.random() < 0.55 ? 0 : 1,
      };
    }

    function target() {
      const n = Math.round((size.W * size.H) / STARS_CFG.density);
      return Math.max(STARS_CFG.min, Math.min(STARS_CFG.max, n));
    }
    function sync() {
      const n = target();
      while (list.length < n) list.push(make(true));
      if (list.length > n) list.length = n;
    }

    function draw(s) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rot);
      ctx.globalAlpha = s.a * (0.65 + 0.35 * Math.sin(s.tw));
      ctx.fillStyle = s.c;
      s.k ? sparklePath(ctx, s.r * 1.25) : starPath(ctx, s.r);
      ctx.fill();
      ctx.restore();
    }

    function frame(t) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(2.5, (t - last) / 16.67 || 1);
      last = t;
      ctx.clearRect(0, 0, size.W, size.H);
      for (let i = 0; i < list.length; i++) {
        const s = list[i];
        s.y += s.vy * dt;
        s.ph += s.sp * dt;
        s.rot += s.vr * dt;
        s.tw += 0.04 * dt;
        // el cursor las empuja suavemente
        const dx = s.x - mouse.x, dy = s.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 12100 && d2 > 1) {
          const d = Math.sqrt(d2);
          s.bx += (dx / d) * (110 - d) * 0.035 * dt;
        }
        s.x = s.bx + Math.sin(s.ph) * s.sway;
        if (s.y > size.H + 20) list[i] = make(false);
        draw(list[i]);
      }
    }

    function start() { if (!raf && !REDUCED) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function stop() { cancelAnimationFrame(raf); raf = 0; }

    function init() {
      sync();
      if (REDUCED) {                       // sin movimiento: se dibujan quietas una sola vez
        ctx.clearRect(0, 0, size.W, size.H);
        list.forEach(draw);
        return;
      }
      start();
    }

    window.addEventListener('resize', () => { fit(); sync(); if (REDUCED) init(); });
    window.addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    window.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

    init();
    return { start, stop };
  })();


  /* ==========================================================================
     FX  —  confeti, corazones, fuegos artificiales
     ========================================================================== */
  const FX = (() => {
    const noop = () => {};
    const none = { confetti: noop, hearts: noop, fireworks: noop, celebrate: noop, trail: noop };
    const cv = document.getElementById('fx');
    if (!cv || REDUCED) return none;

    const { ctx, size, fit } = setupCanvas(cv);
    const parts = [];
    let raf = 0, last = 0;

    const CONFETTI = ['#9fd3b4', '#f5b4c6', '#f2cf6b', '#cdbcf0', '#ffffff', '#bfe5cd'];
    const LOVE = ['#f08aa5', '#f6b6c7', '#d9668a', '#ffd1dc', '#fff'];
    const GOLD = ['#f2cf6b', '#fff3c4', '#ffffff', '#e9c46a', '#f7e4a0'];
    const FIRE = [['#f2cf6b', '#fff3c4', '#ffffff'], ['#f5b4c6', '#fff', '#f08aa5'], ['#9fd3b4', '#e4f6ec', '#fff'], ['#cdbcf0', '#fff', '#f2cf6b']];

    function add(p) {
      parts.push(p);
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    }

    function step(p, dt) {
      switch (p.k) {
        case 'conf':
          p.vx *= 0.985; p.vy = Math.min(p.vy + 0.14 * dt, 5.5);
          p.x += p.vx * dt; p.y += p.vy * dt;
          p.rot += p.vr * dt; p.wob += 0.18 * dt;
          break;
        case 'heart':
          p.ph += 0.05 * dt;
          p.y += p.vy * dt; p.x += Math.sin(p.ph) * p.sway * dt;
          break;
        case 'spark':
          p.px = p.x; p.py = p.y;
          p.vx *= 0.968; p.vy = p.vy * 0.968 + 0.05 * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          break;
        case 'star':
          p.x += p.vx * dt; p.y += p.vy * dt; p.rot += 0.04 * dt;
          break;
      }
    }

    function draw(p) {
      const f = p.life / p.max;
      ctx.save();
      ctx.fillStyle = p.c; ctx.strokeStyle = p.c;
      if (p.k === 'conf') {
        ctx.globalAlpha = Math.min(1, f * 2.2);
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.scale(1, Math.cos(p.wob));
        ctx.fillRect(-p.s, -p.s * 0.55, p.s * 2, p.s * 1.1);
      } else if (p.k === 'heart') {
        ctx.globalAlpha = Math.min(1, f * 2.4) * 0.92;
        ctx.translate(p.x, p.y); ctx.rotate(Math.sin(p.ph) * 0.3);
        heartPath(ctx, p.s); ctx.fill();
      } else if (p.k === 'spark') {
        ctx.globalAlpha = Math.min(1, f * 1.8);
        ctx.lineWidth = p.s; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
      } else {
        ctx.globalAlpha = Math.min(1, f * 2) * 0.9;
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        sparklePath(ctx, p.s); ctx.fill();
      }
      ctx.restore();
    }

    function frame(t) {
      const dt = Math.min(2.5, (t - last) / 16.67 || 1);
      last = t;
      ctx.clearRect(0, 0, size.W, size.H);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life -= dt;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        step(p, dt);
        draw(p);
      }
      if (parts.length) raf = requestAnimationFrame(frame);
      else { raf = 0; ctx.clearRect(0, 0, size.W, size.H); }
    }

    /* ───────── Efectos públicos ───────── */
    function confetti(x, y, { count = 60, colors = CONFETTI } = {}) {
      for (let i = 0; i < count; i++) {
        const a = -Math.PI / 2 + rnd(-1, 1) * 1.25, v = rnd(4, 10.5);
        const life = rnd(90, 150);
        add({ k: 'conf', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: rnd(3, 6.5), c: pick(colors),
              rot: rnd(0, TAU), vr: rnd(-0.25, 0.25), wob: rnd(0, TAU), life, max: life });
      }
    }

    function hearts(x, y, { count = 22, spread = 60 } = {}) {
      for (let i = 0; i < count; i++) {
        const life = rnd(100, 170);
        add({ k: 'heart', x: x + rnd(-spread, spread), y: y + rnd(-10, 30), vy: rnd(-2.6, -1.1),
              s: rnd(7, 15), c: pick(LOVE), ph: rnd(0, TAU), sway: rnd(0.15, 0.6), life, max: life });
      }
    }

    function burst(x, y) {
      const palette = pick(FIRE), n = 46;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + rnd(-0.08, 0.08), v = rnd(2.2, 6.2), life = rnd(60, 100);
        add({ k: 'spark', x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
              s: rnd(1.6, 2.8), c: pick(palette), life, max: life });
      }
      for (let i = 0; i < 6; i++) {
        const life = rnd(50, 80);
        add({ k: 'star', x: x + rnd(-14, 14), y: y + rnd(-14, 14), vx: rnd(-0.6, 0.6), vy: rnd(-0.2, 0.7),
              s: rnd(5, 9), c: pick(GOLD), rot: rnd(0, TAU), life, max: life });
      }
    }

    function fireworks({ bursts = 5 } = {}) {
      for (let i = 0; i < bursts; i++) {
        setTimeout(() => burst(rnd(size.W * 0.15, size.W * 0.85), rnd(size.H * 0.12, size.H * 0.5)), i * 430);
      }
    }

    function trail(x, y) {
      const life = rnd(34, 52);
      add({ k: 'star', x: x + rnd(-6, 6), y: y + rnd(-6, 6), vx: rnd(-0.3, 0.3), vy: rnd(0.2, 0.7),
            s: rnd(3, 5.5), c: pick(STARS_CFG.colors), rot: rnd(0, TAU), life, max: life });
    }

    /* theme: 'default' | 'love' | 'newyear'   ·   rect: zona desde donde salen */
    function celebrate(theme, rect) {
      const r = rect || { left: size.W / 2, top: size.H / 2, width: 0, height: 0 };
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      if (theme === 'love') {
        hearts(cx, cy, { count: 30, spread: Math.max(60, r.width / 3) });
        setTimeout(() => hearts(cx, cy + 20, { count: 20, spread: Math.max(60, r.width / 3) }), 320);
        confetti(cx, cy, { count: 36, colors: LOVE });
      } else if (theme === 'newyear') {
        fireworks({ bursts: 6 });
        confetti(cx, cy, { count: 56, colors: GOLD.concat(['#cdbcf0']) });
      } else {
        confetti(cx, cy, { count: 58 });
      }
    }

    window.addEventListener('resize', fit);
    return { confetti, hearts, fireworks, celebrate, trail };
  })();

  window.Stars = Stars;
  window.FX = FX;
})();
