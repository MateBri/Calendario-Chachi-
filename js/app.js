/* ==========================================================================
   app.js  —  La lógica del calendario
   --------------------------------------------------------------------------
   No hace falta tocar este archivo para cargar contenido (eso va en data.js).
   Lo único que sí vas a querer ver es la sección "DESBLOQUEO POR FECHA",
   que está comentada para que la actives cuando termines de editar.

   Índice
     1. Utilidades
     2. DESBLOQUEO POR FECHA (comentado)
     3. Armado de la grilla
     4. Contenido de cada regalito (bloques)
     5. Abrir y cerrar con zoom
     6. Visor de fotos, avisos, bienvenida
     7. Verificación de la grilla (consola)
     8. Arranque
   ========================================================================== */
(() => {
  'use strict';

  /* ─────────────── 1. Utilidades ─────────────── */
  const $ = (sel, root = document) => root.querySelector(sel);
  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE_OPEN = 'cubic-bezier(.22,.8,.24,1)';
  const EASE_CLOSE = 'cubic-bezier(.55,.05,.3,1)';
  const FONT_CYCLE = ['romantica', 'manuscrita', 'cursiva', 'antigua', 'parisina', 'suave'];
  const STORE_KEY = 'calendario-priscila:abiertos:v1';

  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));

  /* Convierte un texto con saltos de línea en párrafos (línea en blanco = párrafo nuevo) */
  const paragraphs = (text) => String(text ?? '')
    .trim()
    .split(/\n\s*\n/)
    .map((p) => `<p>${esc(p.trim()).replace(/\n/g, '<br>')}</p>`)
    .join('');

  function dateLabel(day) {
    const dt = new Date(CONFIG.year, CONFIG.month - 1, day);
    const s = new Intl.DateTimeFormat('es-AR', { weekday: 'long', day: 'numeric', month: 'long' }).format(dt);
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  const opened = new Set();
  function loadOpened() {
    if (!CONFIG.rememberOpened) return;
    try { JSON.parse(localStorage.getItem(STORE_KEY) || '[]').forEach((n) => opened.add(n)); } catch (e) { /* sin almacenamiento */ }
  }
  function saveOpened() {
    if (!CONFIG.rememberOpened) return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify([...opened])); } catch (e) { /* sin almacenamiento */ }
  }


  /* ==========================================================================
     2. DESBLOQUEO POR FECHA  (DESACTIVADO A PROPÓSITO)
     --------------------------------------------------------------------------
     Mientras editás, todos los regalitos se pueden abrir. Cuando termines y
     quieras probar el desbloqueo con la fecha real:

       1) En isUnlocked(): borrá la línea  "return true;"  y descomentá el bloque.
       2) En isToday():    borrá la línea  "return false;" y descomentá el bloque.
       3) Al final de este archivo (sección 8), descomentá el setInterval para que
          se actualice solo al pasar la medianoche.

     Modo prueba: con el bloque activo, abrí la página con  ?preview  al final
     de la dirección (ej: index.html?preview) y se abren todos los días sin
     importar la fecha. Así vos podés revisar todo y ella no.
     ========================================================================== */

  function isUnlocked(day) {
    const PREVIEW = new URLSearchParams(window.location.search).has('preview');
    const now = new Date();                                              // fecha y hora reales del dispositivo
    const unlockAt = new Date(CONFIG.year, CONFIG.month - 1, day, 0, 0); // las 00:00 de ese día
    return now >= unlockAt;
  }

  function isToday(day) {

    const now = new Date();
    return now.getFullYear() === CONFIG.year
        && now.getMonth() + 1 === CONFIG.month
        && now.getDate() === day;
  }

  function lockedMessage(day) {
    return `Este regalito se abre el ${dateLabel(day).toLowerCase()}. ¡Paciencia, ${CONFIG.nickname}!`;
  }

  /* Aplica a cada regalito su estado: bloqueado, de hoy o ya abierto */
  function refreshStates() {
    document.querySelectorAll('.gift').forEach((el) => {
      const day = Number(el.dataset.day);
      const locked = !isUnlocked(day);
      el.classList.toggle('is-locked', locked);
      el.classList.toggle('is-today', !locked && isToday(day));
      el.classList.toggle('is-opened', !locked && opened.has(day));
      el.setAttribute('aria-label', `Regalito del día ${day}${locked ? ', todavía bloqueado' : ''}${opened.has(day) ? ', ya abierto' : ''}`);
    });
  }


  /* ─────────────── 3. Armado de la grilla ─────────────── */
  const grid = $('#grid');

  const DECO_POS = [[12, 30, 0], [76, 24, .8], [22, 54, 1.6], [84, 58, 2.4], [50, 20, 3.1]];
  function decoMarkup(theme) {
    if (theme !== 'love' && theme !== 'newyear') return '';
    const icon = theme === 'love' ? 'heart' : 'sparkle';
    return DECO_POS.map(([l, t, d]) =>
      `<span class="gift__deco" style="left:${l}%;top:${t}%;--d:${d}s"><svg><use href="#${icon}"/></svg></span>`
    ).join('');
  }

  function buildGift(d, i) {
    const size = SIZES[d.size] || SIZES.sm;
    const theme = d.theme || 'default';
    const shape = theme === 'love' ? 'shape-heart' : theme === 'newyear' ? 'shape-burst' : 'shape-circle';

    const li = document.createElement('li');
    li.className = 'slot';
    li.style.setProperty('--c', size.cols);
    li.style.setProperty('--r', size.rows);
    li.style.setProperty('--i', i);
    li.innerHTML = `
      <button type="button" class="gift c-${esc(d.color || 'mint')}" data-day="${d.day}" data-theme="${esc(theme)}">
        <span class="gift__art">
          <span class="gift__shadow"></span>
          <span class="gift__box"></span>
          <span class="gift__rib"></span>
          <span class="gift__lid"></span>
          <span class="gift__bow"><svg viewBox="0 0 120 80"><use href="#bow"/></svg></span>
          <span class="gift__sticker"><svg><use href="#${shape}"/></svg><b class="gift__num">${d.day}</b></span>
          ${d.badge ? `<span class="gift__badge">${esc(d.badge)}</span>` : ''}
          ${decoMarkup(theme)}
          <span class="gift__mark"><svg class="m-lock"><use href="#lock"/></svg><svg class="m-done"><use href="#check"/></svg></span>
          <span class="gift__today">Hoy</span>
        </span>
      </button>`;
    return li;
  }

  function buildGrid() {
    const frag = document.createDocumentFragment();
    DAYS.forEach((d, i) => frag.appendChild(buildGift(d, i)));
    grid.appendChild(frag);
    refreshStates();
  }


  /* ─────────────── 4. Contenido de cada regalito ─────────────── */
  const ph = (msg, code) => `<div class="ph"><span>${msg}</span>${code ? `<code>${esc(code)}</code>` : ''}</div>`;

  function spotifyInfo(url) {
    const u = String(url || '');
    const m = u.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]+)/i)
           || u.match(/spotify:(track|album|playlist|episode|show|artist):([A-Za-z0-9]+)/i);
    return m ? { kind: m[1].toLowerCase(), id: m[2] } : null;
  }

  function youtubeSrc(url, start) {
    const u = String(url || '').trim();
    let m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|shorts\/|live\/|v\/)|[?&]v=)([A-Za-z0-9_-]{11})/);
    const t = start ? `&start=${parseInt(start, 10) || 0}` : '';
    if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0&modestbranding=1${t}`;
    m = u.match(/[?&]list=([A-Za-z0-9_-]+)/);
    if (m) return `https://www.youtube-nocookie.com/embed/videoseries?list=${m[1]}&rel=0`;
    return null;
  }

  const photoHTML = (img) => `
    <figure class="polaroid">
      <img src="${esc(img.src)}" alt="${esc(img.caption || img.alt || 'Foto')}" loading="lazy" decoding="async">
      <figcaption>${esc(img.caption || '')}</figcaption>
    </figure>`;

  const BLOCKS = {
    letter: (b) => `<div class="blk blk--letter"><div class="txt">${paragraphs(b.text)}</div>${b.signature ? `<p class="sign">${esc(b.signature)}</p>` : ''}</div>`,

    text: (b) => `<div class="blk blk--text"><div class="txt">${paragraphs(b.text)}</div></div>`,

    quote: (b) => `<div class="blk blk--quote"><blockquote><p>${esc(b.text)}</p>${b.author ? `<cite>${esc(b.author)}</cite>` : ''}</blockquote></div>`,

    spotify: (b) => {
      const info = spotifyInfo(b.url);
      if (!info) return `<div class="blk">${ph('Falta pegar el link de Spotify en <b>js/data.js</b>')}</div>`;
      const h = b.height || (info.kind === 'track' || info.kind === 'episode' ? 152 : 352);
      return `<div class="blk blk--spotify"><iframe title="Spotify" loading="lazy" height="${h}"
        src="https://open.spotify.com/embed/${info.kind}/${info.id}?utm_source=generator"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe></div>`;
    },

    youtube: (b) => {
      const src = youtubeSrc(b.url, b.start);
      if (!src) return `<div class="blk">${ph('Falta pegar el link de YouTube en <b>js/data.js</b>')}</div>`;
      return `<div class="blk"><div class="ratio"><iframe title="Video de YouTube" loading="lazy" src="${esc(src)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div></div>`;
    },

    photo: (b) => `<div class="blk">${photoHTML(b)}</div>`,

    gallery: (b) => `<div class="blk gallery">${(b.images || []).map(photoHTML).join('')}</div>`,

    voucher: (b) => `<div class="blk voucher-wrap"><div class="voucher"><h3>${esc(b.title)}</h3>${b.text ? `<p>${esc(b.text)}</p>` : ''}${b.note ? `<span class="stamp">${esc(b.note)}</span>` : ''}</div></div>`,

    stat: (b) => `<div class="blk stat"><b>${esc(b.value)}</b><span>${esc(b.label)}</span></div>`,

    deco: (b) => `<div class="blk deco deco--${esc(b.kind || 'dachshund')}">${(ART[b.kind] || ART.dachshund)()}</div>`,

    html: (b) => `<div class="blk">${b.html || ''}</div>`,

    quiz: (b) => {
      const questions = Array.isArray(b.questions) ? b.questions : [];
      if (!questions.length) return '<div class="blk quiz"><p class="quiz__empty">No hay preguntas todavía.</p></div>';

      const panels = questions.map((q, i) => {
        const options = q.options || {};
        return `
          <section class="quiz__question${i === 0 ? ' is-current' : ''}" data-quiz-question="${i}" ${i === 0 ? '' : 'hidden'}>
            <p class="quiz__prompt">${esc(q.question)}</p>
            <div class="quiz__answers">
              <button type="button" class="quiz__answer" data-answer="A" data-correct="${esc(q.correct === 'A')}">
                <span class="quiz__letter">A</span><span>${esc(options.A)}</span>
              </button>
              <button type="button" class="quiz__answer" data-answer="B" data-correct="${esc(q.correct === 'B')}">
                <span class="quiz__letter">B</span><span>${esc(options.B)}</span>
              </button>
            </div>
            <p class="quiz__feedback" role="status" aria-live="polite"></p>
          </section>`;
      }).join('');

      return `
        <div class="blk quiz" data-quiz data-step="0" data-total="${questions.length}">
          <div class="quiz__progress"><span>Pregunta 1 de ${questions.length}</span><i></i></div>
          ${panels}
          <div class="quiz__success" hidden>
            <span class="quiz__success-icon" aria-hidden="true">♥</span>
            <p>${esc(b.success || '¡Felicitaciones! Respondiste todas bien.')}</p>
          </div>
        </div>`;
    },
  };

  function renderBlocks(blocks) {
    return blocks.map((b) => (BLOCKS[b.type] ? BLOCKS[b.type](b) : '')).join('');
  }

  function showQuizStep(quiz, step) {
    const total = Number(quiz.dataset.total);
    quiz.querySelectorAll('[data-quiz-question]').forEach((panel, i) => {
      panel.hidden = i !== step;
      panel.classList.toggle('is-current', i === step);
    });
    const progress = $('.quiz__progress', quiz);
    progress.querySelector('span').textContent = `Pregunta ${step + 1} de ${total}`;
    progress.querySelector('i').style.setProperty('--progress', `${((step + 1) / total) * 100}%`);
  }

  function finishQuiz(quiz) {
    quiz.querySelectorAll('[data-quiz-question]').forEach((panel) => { panel.hidden = true; });
    quiz.querySelector('.quiz__progress').hidden = true;
    const success = $('.quiz__success', quiz);
    success.hidden = false;
    quiz.dataset.completed = 'true';
    if (window.FX) FX.celebrate('love', quiz.getBoundingClientRect());
  }

  function handleQuizAnswer(button) {
    const quiz = button.closest('[data-quiz]');
    if (!quiz || quiz.dataset.busy === 'true' || quiz.dataset.completed === 'true') return;

    const panel = button.closest('[data-quiz-question]');
    const feedback = $('.quiz__feedback', panel);
    const correct = button.dataset.correct === 'true';

    if (!correct) {
      button.classList.add('is-wrong');
      button.disabled = true;
      feedback.textContent = 'Casi… probá con la otra opción.';
      feedback.className = 'quiz__feedback is-wrong';
      return;
    }

    quiz.dataset.busy = 'true';
    panel.querySelectorAll('.quiz__answer').forEach((answer) => { answer.disabled = true; });
    button.classList.add('is-correct');
    feedback.textContent = '¡Muy bien!';
    feedback.className = 'quiz__feedback is-correct';

    const advance = () => {
      if (!quiz.isConnected) return;
      const step = Number(quiz.dataset.step);
      const total = Number(quiz.dataset.total);
      if (step + 1 >= total) {
        finishQuiz(quiz);
      } else {
        quiz.dataset.step = String(step + 1);
        showQuizStep(quiz, step + 1);
      }
      quiz.dataset.busy = 'false';
    };

    if (REDUCED) advance();
    else setTimeout(advance, 520);
  }

  const CHACHI_FORMSPREE_URL = 'https://formspree.io/f/xaejvddw';

  async function sendCapsuleToFormspree(payload) {
    const res = await fetch(CHACHI_FORMSPREE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        _subject: `💌 Cápsula 2027 de ${CONFIG.nickname} (Día 29)`,
        '📅 Día': '29 de diciembre · Cápsula 2027',
        '💖 De': `${CONFIG.herName} (${CONFIG.nickname})`,
        '🌟 Momento favorito del 2026': payload.moment,
        '✨ Plan estrella para 2027': payload.wish,
        '📝 Su mensaje para el 1 de enero': `“${payload.note}”`,
      }),
    });
    if (!res.ok) throw new Error('Formspree error');
  }

  function renderCapsuleSealed(box, payload) {
    $('#cap-form', box).hidden = true;
    $('#cap-sealed', box).hidden = false;
    const momEl = $('#cap-summary-moment', box);
    if (momEl) momEl.textContent = `Momento fav 2026: ${payload.moment}`;
    $('#cap-summary-wish', box).textContent = payload.wish;
    $('#cap-summary-note', box).textContent = `“${payload.note}”`;
  }

  /* ─────────────── 5. Abrir y cerrar con zoom ─────────────── */
  const modal = $('#modal');
  const card = $('#card');
  const skin = $('.card__skin', card);
  const scroller = $('#card-scroll');
  const closeBtn = $('#card-close');
  const cardBody = $('#card-body');

  let current = null;   // { giftEl, slot, data }
  let busy = false;
  let lightbox = null;

  cardBody.addEventListener('click', (e) => {
    const answer = e.target.closest('.quiz__answer');
    if (answer) {
      handleQuizAnswer(answer);
      return;
    }
    const spinBtn = e.target.closest('[data-chachi-spin]');
    if (spinBtn) {
      handleChachiSpin();
      return;
    }

    const momentChip = e.target.closest('[data-cap-moment]');
    if (momentChip) {
      const box = $('#chachi-capsule', cardBody);
      if (!box) return;
      box.querySelectorAll('[data-cap-moment]').forEach((b) => {
        b.style.background = '#fff';
        b.style.borderColor = 'var(--accent-soft)';
      });
      momentChip.style.background = 'var(--accent-soft)';
      momentChip.style.borderColor = 'var(--accent)';
      box.dataset.moment = momentChip.dataset.capMoment;
      const custom = $('#cap-moment-custom', box);
      if (custom) custom.value = '';
      return;
    }

    const wishChip = e.target.closest('[data-cap-wish]');
    if (wishChip) {
      const box = $('#chachi-capsule', cardBody);
      if (!box) return;
      box.querySelectorAll('[data-cap-wish]').forEach((b) => {
        b.style.background = '#fff';
        b.style.borderColor = 'var(--accent-soft)';
      });
      wishChip.style.background = 'var(--accent-soft)';
      wishChip.style.borderColor = 'var(--accent)';
      box.dataset.wish = wishChip.dataset.capWish;
      return;
    }

    if (e.target.closest('[data-chachi-seal]')) {
      const box = $('#chachi-capsule', cardBody);
      if (!box) return;
      const customMoment = ($('#cap-moment-custom', box)?.value || '').trim();
      const moment = customMoment || box.dataset.moment || '';
      const wish = box.dataset.wish || '';
      const note = ($('#cap-note', box)?.value || '').trim();

      if (!moment && !wish && !note) {
        const status = $('#cap-copied', box);
        if (status) status.textContent = 'Elegí o escribí algo antes de sellar.';
        return;
      }

      const payload = {
        moment: moment || 'Sin elegir',
        wish: wish || 'Sin elegir',
        note: note || '',
      };
      renderCapsuleSealed(box, payload);
      if (window.FX) FX.celebrate('newyear', box.getBoundingClientRect());
      return;
    }

    if (e.target.closest('[data-chachi-reset]')) {
      const box = $('#chachi-capsule', cardBody);
      if (!box) return;
      try { localStorage.removeItem('calendario-priscila:d29-capsula:v1'); } catch (err) {}
      delete box.dataset.moment;
      delete box.dataset.wish;
      box.querySelectorAll('[data-cap-moment], [data-cap-wish]').forEach((b) => {
        b.style.background = '#fff';
        b.style.borderColor = 'var(--accent-soft)';
      });
      const mInput = $('#cap-moment-custom', box);
      const nInput = $('#cap-note', box);
      if (mInput) mInput.value = '';
      if (nInput) nInput.value = '';
      $('#cap-sealed', box).hidden = true;
      $('#cap-form', box).hidden = false;
      const status = $('#cap-copied', box);
      if (status) status.textContent = '';
      return;
    }

    if (e.target.closest('[data-chachi-copy]')) {
      const box = $('#chachi-capsule', cardBody);
      const wish = $('#cap-summary-wish', box)?.textContent || '';
      const note = $('#cap-summary-note', box)?.textContent || '';
      const msg = `Cápsula 2027 (Día 29): ${wish} — ${note}`;
      navigator.clipboard?.writeText(msg).catch(() => {});
      const status = $('#cap-copied', box);
      if (status) status.textContent = '¡Copiado! Pegámelo cuando quieras.';
      return;
    }

    const mailBtn = e.target.closest('[data-chachi-mail]');
    if (mailBtn) {
      const box = $('#chachi-capsule', cardBody);
      if (!box || mailBtn.dataset.sending === 'true') return;

      const rawMoment = $('#cap-summary-moment', box)?.textContent || '';
      const moment = rawMoment.replace(/^Momento fav 2026:\s*/i, '').trim() || 'Sin elegir';
      const wish = $('#cap-summary-wish', box)?.textContent || 'Sin elegir';
      const rawNote = $('#cap-summary-note', box)?.textContent || '';
      const note = rawNote.replace(/^[“"]|[”"]$/g, '').trim();

      const anim = $('#cap-sending-anim', box);
      const actions = $('#cap-actions', box);
      const ticket = $('#cap-ticket', box);
      const status = $('#cap-copied', box);

      mailBtn.dataset.sending = 'true';
      if (ticket) ticket.style.opacity = '.45';
      if (actions) actions.hidden = true;
      if (anim) anim.hidden = false;
      if (status) status.textContent = '';

      const waitMin = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

      Promise.all([
        sendCapsuleToFormspree({ moment, wish, note }),
        waitMin(REDUCED ? 0 : 2200),
      ])
        .then(() => {
          if (status) status.textContent = '¡Listo! Tu cápsula ya le llegó a Matu 💖✨';
          if (window.FX) FX.celebrate('love', box.getBoundingClientRect());
        })
        .catch(() => {
          if (status) status.textContent = 'Ups, no se pudo enviar ahora; probá de nuevo en un ratito.';
        })
        .finally(() => {
          mailBtn.dataset.sending = 'false';
          if (anim) anim.hidden = true;
          if (ticket) ticket.style.opacity = '1';
          if (actions) actions.hidden = false;
        });
    }
    
    const trackBtn = e.target.closest('.d30-track');
    if (trackBtn) {
      const box = $('#chachi-vinyl', cardBody);
      if (!box) return;
      box.querySelectorAll('.d30-track').forEach((b) => b.classList.toggle('is-active', b === trackBtn));

      $('#d30-track-note', box).textContent = trackBtn.dataset.note || '';
      $('#d30-excerpt', box).innerHTML = (trackBtn.dataset.excerpt || '').replaceAll('|', '<br>');

      const iframe = $('#d30-spotify', box);
      const audio = $('#d30-audio', box);

      if (trackBtn.dataset.audio) {
        iframe.hidden = true;
        iframe.src = '';
        audio.hidden = false;
        audio.src = trackBtn.dataset.audio;
        audio.play().catch(() => {});
        box.classList.add('is-playing');
        audio.onpause = () => box.classList.remove('is-playing');
        audio.onplay = () => box.classList.add('is-playing');
      } else {
        audio.pause();
        audio.hidden = true;
        iframe.hidden = false;
        iframe.src = `${trackBtn.dataset.spotify}?utm_source=generator`;
        box.classList.add('is-playing');
      }
      return;
    }
    
    const kissArt = e.target.closest('.art-dachshund-kiss');
  if (kissArt) {
    kissArt.classList.remove('is-kissing');
    void kissArt.offsetWidth;
    kissArt.classList.add('is-kissing');
    clearTimeout(kissArt._kissTimer);
    kissArt._kissTimer = setTimeout(() => kissArt.classList.remove('is-kissing'), 1350);
  }
  });

  const CHACHI_D20_REASONS = [
    'Por siempre estar para escuchar las tonteras de mis problemas',
    'Porque hasta cuando te enojás ponés una carita super tierna que me hace imposible molestarme con vos.',
    'Por ayudarme siempre, apesar de ser un poco terco a veces, y tenerme paciencia cuando me explicas cosas.',
    'Por siempre hacer que cada momentito de la vida que pasamos juntitos sea más y más especial que el anterior.',
    'Por los momentos gagas y las risitas que nos sacamos para despues darnos besitos tiquititos.',
    'Porque estamos a nada de cumplir 15 mesesitos y me tenés MUCHISIMO MÁS enamorado que el primer día mi amorcito.',
  ];
  let chachiSeen = [];
  let chachiLastIdx = null;


  function syncChachiRoulette(lastIdx) {
    const box = $('#chachi-roulette', cardBody);
    if (!box) return;
    const reasonEl = $('#chachi-reason', box);
    const counterEl = $('#chachi-counter', box);
    const teaserEl = $('#chachi-teaser', box);
    const idx = typeof lastIdx === 'number' ? lastIdx : chachiLastIdx;

    if (typeof idx === 'number' && CHACHI_D20_REASONS[idx]) {
      reasonEl.textContent = `“${CHACHI_D20_REASONS[idx]}”`;
    }
    counterEl.textContent = `${chachiSeen.length} / ${CHACHI_D20_REASONS.length} descubiertas`;
    if (teaserEl) teaserEl.hidden = chachiSeen.length < 3;
  }

  function handleChachiSpin() {
    const box = $('#chachi-roulette', cardBody);
    if (!box || box.dataset.busy === 'true') return;

    const remaining = CHACHI_D20_REASONS.map((_, i) => i).filter((i) => !chachiSeen.includes(i));
    const idx = remaining.length
      ? remaining[Math.floor(Math.random() * remaining.length)]
      : Math.floor(Math.random() * CHACHI_D20_REASONS.length);

    if (!chachiSeen.includes(idx)) {
      chachiSeen.push(idx);
    }
    chachiLastIdx = idx;

    const reasonEl = $('#chachi-reason', box);
    const apply = () => {
      syncChachiRoulette(idx);
      if (reasonEl) reasonEl.style.opacity = '1';
      box.dataset.busy = 'false';
      if (window.FX) FX.celebrate('love', box.getBoundingClientRect());
    };

    if (REDUCED || !reasonEl) {
      apply();
      return;
    }

    box.dataset.busy = 'true';
    reasonEl.style.opacity = '.2';
    setTimeout(apply, 140);
  }

  function renderCard(d, giftEl) {
    const hasContent = Array.isArray(d.content) && d.content.length > 0;
    const font = d.font || FONT_CYCLE[(d.day - 1) % FONT_CYCLE.length];

    card.className = `card f-${font}`;
    card.dataset.theme = d.theme || 'default';

    // La cubierta que se ve durante el zoom toma los colores de la caja
    const cs = getComputedStyle(giftEl);
    card.style.setProperty('--g-box', cs.getPropertyValue('--box').trim() || '#bfe5cd');
    card.style.setProperty('--g-rib', cs.getPropertyValue('--rib').trim() || '#f7bfcb');

    $('#card-day').textContent = d.day;
    $('#card-date').textContent = dateLabel(d.day);
    $('#card-title').textContent = hasContent ? d.title : CONFIG.emptyDay.title;
    $('#card-sub').textContent = hasContent ? (d.subtitle || '') : '';

    if (hasContent) {
      cardBody.innerHTML = renderBlocks(d.content);
    } else {
      cardBody.innerHTML = `<div class="blk empty"><div class="deco">${ART.dachshund()}</div><div class="blk--text"><div class="txt"><p>${esc(CONFIG.emptyDay.text)}</p></div></div></div>`;
    }

    // Si no tiene carta con firma propia, se usa la firma general
    const hasSignedLetter = (d.content || []).some((b) => b.type === 'letter' && b.signature);
    $('#card-foot').textContent = d.signature ?? (hasContent && !hasSignedLetter ? CONFIG.signature : '');

    // Foto que no se encuentra → cartelito que dice qué archivo falta
    cardBody.querySelectorAll('.polaroid img').forEach((img) => {
      img.addEventListener('error', () => {
        const src = img.getAttribute('src');
        img.replaceWith(Object.assign(document.createElement('div'), {
          className: 'ph',
          innerHTML: `<span>No encuentro esta foto. Subila a la carpeta y revisá el nombre:</span><code>${esc(src)}</code>`,
        }));
      }, { once: true });
    });

  syncChachiRoulette();
  syncChachiCapsule();
    scroller.scrollTop = 0;
  }
  function renderCapsuleSealed(box, payload) {
  $('#cap-form', box).hidden = true;
  const sealed = $('#cap-sealed', box);
  sealed.hidden = false;
  const momEl = $('#cap-summary-moment', box);
  if (momEl) momEl.textContent = `Momento fav 2026: ${payload.moment || 'Cada ratito que pasamos juntos'}`;
  $('#cap-summary-wish', box).textContent = payload.wish;
  $('#cap-summary-note', box).textContent = `“${payload.note}”`;
}

  function syncChachiCapsule() {
  const box = $('#chachi-capsule', cardBody);
  if (!box) return;
  try { localStorage.removeItem('calendario-priscila:d29-capsula:v1'); } catch (e) {}
  delete box.dataset.moment;
  delete box.dataset.wish;
  $('#cap-sealed', box).hidden = true;
  $('#cap-form', box).hidden = false;
}

  function openGift(giftEl) {
    if (busy || current) return;
    const day = Number(giftEl.dataset.day);
    const data = DAYS.find((d) => d.day === day);
    if (!data) return;

    busy = true;
    const slot = giftEl.closest('.slot');
    renderCard(data, giftEl);
    giftEl.classList.add('is-opening');

    setTimeout(() => {
      modal.hidden = false;
      document.documentElement.classList.add('modal-open');
      void modal.offsetWidth;                       // fuerza el layout para poder medir y animar
      modal.classList.add('is-visible');

      const from = slot.getBoundingClientRect();
      const to = card.getBoundingClientRect();
      current = { giftEl, slot, data };

      const finish = () => {
        busy = false;
        closeBtn.focus({ preventScroll: true });
        opened.add(day);
        saveOpened();
        if (window.FX) FX.celebrate(data.theme || 'default', from);
      };

      if (REDUCED) { finish(); return; }

      const dx = from.left - to.left, dy = from.top - to.top;
      const sx = from.width / to.width, sy = from.height / to.height;
      card.style.transformOrigin = '0 0';

      const dur = 680;
      card.animate(
        [{ transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }, { transform: 'none' }],
        { duration: dur, easing: EASE_OPEN }
      ).onfinish = finish;
      skin.animate([{ opacity: 1 }, { opacity: 1, offset: 0.4 }, { opacity: 0 }], { duration: dur, easing: 'linear' });
      scroller.animate(
        [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 0, offset: 0.5 }, { opacity: 1, transform: 'none' }],
        { duration: dur + 120, easing: EASE_OPEN }
      );
    }, REDUCED ? 0 : 260);
  }

  function closeGift() {
    if (!current || busy) return;
    busy = true;
    const { giftEl, slot } = current;
    modal.classList.remove('is-visible');

    const cleanup = () => {
      modal.hidden = true;
      document.documentElement.classList.remove('modal-open');
      card.getAnimations().forEach((a) => a.cancel());
      skin.getAnimations().forEach((a) => a.cancel());
      scroller.getAnimations().forEach((a) => a.cancel());
      cardBody.innerHTML = '';                       // corta cualquier canción o video que esté sonando
      giftEl.classList.remove('is-opening');
      giftEl.classList.add('is-opened', 'is-landing');
      setTimeout(() => giftEl.classList.remove('is-landing'), 700);
      current = null;
      busy = false;
      giftEl.focus({ preventScroll: true });
    };

    if (REDUCED) { cleanup(); return; }

    const from = card.getBoundingClientRect();
    const to = slot.getBoundingClientRect();
    const dx = to.left - from.left, dy = to.top - from.top;
    const sx = to.width / from.width, sy = to.height / from.height;
    card.style.transformOrigin = '0 0';

    const dur = 520;
    card.animate(
      [{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` }],
      { duration: dur, easing: EASE_CLOSE, fill: 'forwards' }
    ).onfinish = cleanup;
    skin.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], { duration: dur, easing: 'linear', fill: 'forwards' });
    scroller.animate([{ opacity: 1 }, { opacity: 0 }], { duration: dur * 0.45, easing: 'ease-out', fill: 'forwards' });
  }

  /* Clic en un regalito */
  grid.addEventListener('click', (e) => {
    const gift = e.target.closest('.gift');
    if (!gift) return;
    const day = Number(gift.dataset.day);
    if (!isUnlocked(day)) {
      gift.classList.remove('is-shaking');
      void gift.offsetWidth;
      gift.classList.add('is-shaking');
      setTimeout(() => gift.classList.remove('is-shaking'), 600);
      toast(lockedMessage(day));
      return;
    }
    openGift(gift);
  });

  closeBtn.addEventListener('click', closeGift);
  $('#modal-backdrop').addEventListener('click', closeGift);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox) closeLightbox();
      else closeGift();
      return;
    }
    // Mantiene el foco del teclado dentro del regalito abierto
    if (e.key === 'Tab' && current && !modal.hidden) {
      const f = [...card.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter((n) => !n.disabled);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });


  /* ─────────────── 6. Visor de fotos, avisos, bienvenida ─────────────── */
  function openLightbox(src, alt) {
    closeLightbox(true);
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.innerHTML = `<img src="${esc(src)}" alt="${esc(alt)}">`;
    lb.addEventListener('click', () => closeLightbox());
    document.body.appendChild(lb);
    requestAnimationFrame(() => lb.classList.add('is-on'));
    lightbox = lb;
  }
  function closeLightbox(instant) {
    if (!lightbox) return;
    const lb = lightbox;
    lightbox = null;
    lb.classList.remove('is-on');
    setTimeout(() => lb.remove(), instant ? 0 : 300);
  }
  cardBody.addEventListener('click', (e) => {
    const img = e.target.closest('.polaroid img');
    if (img) openLightbox(img.currentSrc || img.src, img.alt);
  });

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 2800);
  }

  function startCalendar() {
    document.body.classList.add('is-ready');
  }

  function buildWelcome() {
    const w = CONFIG.welcome;
    const el = $('#welcome');
    if (!w || !w.enabled) { startCalendar(); return; }

    el.hidden = false;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', w.title);
    el.innerHTML = `
      <span class="welcome__lily welcome__lily--l">${ART.lily()}</span>
      <span class="welcome__lily welcome__lily--r">${ART.lily()}</span>
      <div class="welcome__inner">
        <h2 class="welcome__title">${esc(w.title)}</h2>
        <div class="welcome__lines">${(w.lines || []).map((l) => `<p>${esc(l)}</p>`).join('')}</div>
        <button type="button" class="welcome__btn">${esc(w.button)}</button>
        <div class="welcome__dog">${ART.dachshund()}</div>
      </div>`;

    const btn = $('.welcome__btn', el);
    btn.addEventListener('click', () => {
      if (window.FX) FX.celebrate('default', btn.getBoundingClientRect());
      el.classList.add('is-leaving');
      startCalendar();
      setTimeout(() => { el.hidden = true; el.innerHTML = ''; }, 950);
    }, { once: true });
    setTimeout(() => btn.focus({ preventScroll: true }), 50);
  }

  /* Destellitos que siguen al cursor (solo con mouse) */
  function setupCursorSparkles() {
    if (CONFIG.cursorSparkles === false || !window.FX) return;
    let lastT = 0;
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || current) return;
      const now = performance.now();
      if (now - lastT < 70) return;
      lastT = now;
      FX.trail(e.clientX, e.clientY);
    }, { passive: true });
  }


  /* ─────────────── 7. Verificación de la grilla (consola) ─────────────── */
  function checkGrid() {
    const cs = getComputedStyle(grid);
    const cols = cs.gridTemplateColumns.split(' ').length;
    const rows = cs.gridTemplateRows.split(' ').length;
    const used = DAYS.reduce((n, d) => { const s = SIZES[d.size] || SIZES.sm; return n + s.cols * s.rows; }, 0);
    const holes = cols * rows - used;

    // ¿Quedaron los días en orden de lectura?
    const rects = [...grid.children].map((li) => li.getBoundingClientRect());
    let outOfOrder = 0;
    for (let i = 1; i < rects.length; i++) {
      const a = rects[i - 1], b = rects[i];
      if (b.top < a.top - 1 || (Math.abs(b.top - a.top) <= 1 && b.left < a.left)) outOfOrder++;
    }
    const result = { cols, rows, casillerosUsados: used, huecos: holes, diasFueraDeOrden: outOfOrder };

    if (CONFIG.debug) {
      if (holes > 0 || outOfOrder > 0) {
        console.warn(`[Calendario] Con ${cols} columnas hay ${holes} hueco(s) y ${outOfOrder} día(s) fuera de orden. ` +
          'Revisá los tamaños (size) en data.js: la suma de casilleros tiene que ser múltiplo de las columnas.', result);
      } else {
        console.info(`[Calendario] Grilla perfecta con ${cols} columnas (${rows} filas, 0 huecos).`);
      }
    }
    return result;
  }
  window.__calendarCheck = checkGrid;

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(checkGrid, 250);
  });


  /* ─────────────── 8. Arranque ─────────────── */
  function init() {
    const h = CONFIG.header;
    document.title = h.title;
    $('#head-kicker').textContent = h.kicker;
    $('#head-title').textContent = h.title;
    $('#head-sub').textContent = h.subtitle;
    $('#head-hint').textContent = h.hint;
    $('#foot-text').textContent = CONFIG.footer;

    ART.mount();
    loadOpened();
    buildGrid();
    buildWelcome();
    setupCursorSparkles();
    requestAnimationFrame(checkGrid);

    /* Al activar el desbloqueo por fecha, descomentá esta línea: revisa cada minuto
       si cambió el día (así se desbloquea solo a la medianoche).    */
    setInterval(refreshStates, 60 * 1000);

  }

  init();
})();
