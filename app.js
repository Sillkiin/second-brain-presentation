/* ==========================================================================
   Second Brain v1.2 — Interactive Keynote Controller & Liquid Glass Canvas
   ========================================================================== */

(() => {
  'use strict';

  const i18n = window.SB_I18N;
  const t = (key) => (i18n ? i18n.t(key) : key);

  const slides = Array.from(document.querySelectorAll('.slide'));
  const total = slides.length;
  let current = 0;
  let motionEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const progressFill = document.getElementById('progress-fill');
  const progressTrack = document.querySelector('.progress-track');
  const hudCounter = document.getElementById('hud-counter');
  const hudSection = document.getElementById('hud-section');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnTheme = document.getElementById('btn-theme');
  const btnThemeIco = document.getElementById('btn-theme-ico');
  const btnThemeLbl = document.getElementById('btn-theme-lbl');
  const btnMotion = document.getElementById('btn-motion');
  const btnOverview = document.getElementById('btn-overview');
  const btnLang = document.getElementById('btn-lang');
  const dotsWrap = document.getElementById('slide-dots');
  const overview = document.getElementById('overview');
  const overviewGrid = document.getElementById('overview-grid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCap = document.getElementById('lightbox-cap');

  // --- Build Dots & Overview Grid ---
  slides.forEach((slide, idx) => {
    const dot = document.createElement('button');
    dot.className = 'slide-dot';
    dot.addEventListener('click', () => goTo(idx));
    dotsWrap.appendChild(dot);

    const tile = document.createElement('button');
    tile.className = 'overview-item';
    tile.innerHTML = `
      <div class="overview-num">${idx + 1} / ${total}</div>
      <div class="overview-title"></div>
      <div class="overview-sec"></div>
    `;
    tile.addEventListener('click', () => {
      goTo(idx);
      closeOverview();
    });
    overviewGrid.appendChild(tile);
  });

  const dots = Array.from(dotsWrap.querySelectorAll('.slide-dot'));
  const overviewItems = Array.from(overviewGrid.querySelectorAll('.overview-item'));

  function syncSlideMetaUI() {
    const slideWord = t('nav.slideWord') || 'Slide';
    slides.forEach((slide, idx) => {
      const title = slide.dataset.title || '';
      const section = slide.dataset.section || '';
      const dot = dots[idx];
      if (dot) {
        dot.setAttribute('aria-label', `${slideWord} ${idx + 1}: ${title}`);
        dot.title = `${idx + 1}. ${title}`;
      }
      const tile = overviewItems[idx];
      if (tile) {
        const titleEl = tile.querySelector('.overview-title');
        const secEl = tile.querySelector('.overview-sec');
        if (titleEl) titleEl.textContent = title;
        if (secEl) secEl.textContent = section;
      }
    });
    if (hudSection && slides[current]) {
      hudSection.textContent = slides[current].dataset.section || '';
    }
  }

  // --- Navigation ---
  function goTo(index) {
    const nextIdx = Math.max(0, Math.min(total - 1, index));
    current = nextIdx;

    slides.forEach((s, i) => {
      s.classList.remove('active', 'prev');
      if (i === current) {
        s.classList.add('active');
        s.scrollTop = 0;
      } else if (i < current) {
        s.classList.add('prev');
      }
    });

    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    overviewItems.forEach((o, i) => o.classList.toggle('active', i === current));

    const pct = ((current + 1) / total) * 100;
    progressFill.style.width = `${pct}%`;
    progressTrack.setAttribute('aria-valuemax', String(total));
    progressTrack.setAttribute('aria-valuenow', String(current + 1));
    hudCounter.textContent = `${current + 1} / ${total}`;
    hudSection.textContent = slides[current].dataset.section || '';

    btnPrev.disabled = current === 0;
    btnNext.disabled = current === total - 1;

    if (current === 0) animateCounters();
  }

  btnPrev.addEventListener('click', () => goTo(current - 1));
  btnNext.addEventListener('click', () => goTo(current + 1));
  document.getElementById('btn-start')?.addEventListener('click', () => goTo(1));
  document.getElementById('btn-restart')?.addEventListener('click', () => goTo(0));

  // --- Theme Switcher ---
  function updateThemeButton(theme) {
    const isDark = theme === 'dark';
    if (btnThemeIco) btnThemeIco.textContent = isDark ? '☀' : '☾';
    if (btnThemeLbl) btnThemeLbl.textContent = isDark ? t('hud.themeLight') : t('hud.themeDark');
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeButton(theme);
    try { localStorage.setItem('sb_pres_theme', theme); } catch (_) {}
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    setTheme(cur === 'dark' ? 'light' : 'dark');
  }

  btnTheme.addEventListener('click', toggleTheme);
  document.getElementById('btn-hero-theme')?.addEventListener('click', toggleTheme);
  document.getElementById('btn-slide9-theme')?.addEventListener('click', toggleTheme);

  try {
    const saved = localStorage.getItem('sb_pres_theme');
    if (saved === 'light' || saved === 'dark') setTheme(saved);
  } catch (_) {}

  // --- Language Switcher ---
  function toggleLang() {
    if (!i18n) return;
    const next = i18n.getLang() === 'ru' ? 'en' : 'ru';
    i18n.applyLang(next, { persist: true, updateUrl: true });
  }

  btnLang?.addEventListener('click', toggleLang);

  // --- Overview Overlay ---
  function openOverview() { overview.classList.add('open'); }
  function closeOverview() { overview.classList.remove('open'); }
  btnOverview.addEventListener('click', () => overview.classList.contains('open') ? closeOverview() : openOverview());
  document.getElementById('btn-final-overview')?.addEventListener('click', openOverview);
  document.getElementById('overview-close')?.addEventListener('click', closeOverview);
  overview.addEventListener('click', (e) => { if (e.target === overview) closeOverview(); });

  // --- Lightbox for All Screenshots ---
  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCap.textContent = caption || '';
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
  }

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

  document.querySelectorAll('.shot-frame, .phone-screen').forEach((frame) => {
    frame.addEventListener('click', () => {
      const img = frame.querySelector('img');
      const capEl = frame.querySelector('.shot-caption span');
      if (img) openLightbox(img.getAttribute('src'), capEl ? capEl.textContent : img.alt);
    });
  });

  // --- Interactive Screenshot Galleries inside Slides ---
  document.querySelectorAll('.seg-tabs[data-gallery]').forEach((group) => {
    const key = group.dataset.gallery;
    const buttons = Array.from(group.querySelectorAll('.seg-tab'));
    const imgEl = document.getElementById(`img-${key}`);
    const capEl = document.getElementById(`cap-${key}`);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        if (imgEl) {
          imgEl.style.opacity = '0.35';
          setTimeout(() => {
            imgEl.src = btn.dataset.img;
            if (capEl) capEl.textContent = btn.dataset.cap || '';
            imgEl.style.opacity = '1';
          }, 120);
        }
      });
    });
  });

  // --- Interactive Flow Inspector (Slide 3) ---
  const pipeNodes = Array.from(document.querySelectorAll('.pipe-node[data-pipe]'));
  const pipeDetailBox = document.getElementById('pipeline-detail');
  let pipeTourTimer = null;
  let activePipeKey = null;

  function selectPipeNode(key) {
    activePipeKey = key;
    pipeNodes.forEach((n) => n.classList.toggle('selected', n.dataset.pipe === key));
    const details = i18n ? i18n.getPipeDetails() : {};
    if (pipeDetailBox && details[key]) {
      const span = pipeDetailBox.querySelector('span');
      if (span) span.innerHTML = details[key];
    }
  }

  pipeNodes.forEach((node) => {
    node.addEventListener('click', () => {
      if (pipeTourTimer) { clearInterval(pipeTourTimer); pipeTourTimer = null; }
      selectPipeNode(node.dataset.pipe);
    });
  });

  document.getElementById('btn-pipe-tour')?.addEventListener('click', () => {
    if (pipeTourTimer) { clearInterval(pipeTourTimer); pipeTourTimer = null; return; }
    const order = ['query', 'understand', 'verify', 'verified', 'clarify', 'source', 'guard'];
    let step = 0;
    selectPipeNode(order[0]);
    pipeTourTimer = setInterval(() => {
      step = (step + 1) % order.length;
      selectPipeNode(order[step]);
      if (step === order.length - 1) {
        clearInterval(pipeTourTimer);
        pipeTourTimer = null;
      }
    }, 1800);
  });

  // --- Animated KPI Counters ---
  let countersAnimated = false;
  function animateCounters() {
    if (countersAnimated || !motionEnabled) return;
    countersAnimated = true;
    document.querySelectorAll('.kpi-value[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      const getPrefix = () => el.dataset.prefix || '';
      const getSuffix = () => el.dataset.suffix || '';
      if (!target) { el.textContent = `${getPrefix()}0${getSuffix()}`; return; }
      const duration = 680;
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${getPrefix()}${Math.round(target * eased)}${getSuffix()}`;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // --- Keyboard Navigation ---
  window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

    if (e.key === 'Escape') {
      if (lightbox.classList.contains('open')) { closeLightbox(); return; }
      if (overview.classList.contains('open')) { closeOverview(); return; }
    }

    if (lightbox.classList.contains('open') || overview.classList.contains('open')) return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(total - 1);
    } else if (e.key === 't' || e.key === 'T' || e.key === 'е' || e.key === 'Е') {
      toggleTheme();
    } else if (e.key === 'g' || e.key === 'G' || e.key === 'п' || e.key === 'П') {
      openOverview();
    } else if (e.key === 'm' || e.key === 'M' || e.key === 'ь' || e.key === 'Ь') {
      toggleMotion();
    } else if (e.key === 'l' || e.key === 'L' || e.key === 'д' || e.key === 'Д') {
      toggleLang();
    }
  });

  // Touch Swipe Support (ignores horizontal diagram/table scroll)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchIgnore = false;
  window.addEventListener('touchstart', (e) => {
    const t0 = e.changedTouches[0];
    touchStartX = t0.screenX;
    touchStartY = t0.screenY;
    touchIgnore = Boolean(e.target.closest('.pipeline-scroll, .compare-scroll'));
  }, { passive: true });
  window.addEventListener('touchend', (e) => {
    if (touchIgnore || lightbox.classList.contains('open') || overview.classList.contains('open')) return;
    const t0 = e.changedTouches[0];
    const dx = t0.screenX - touchStartX;
    const dy = t0.screenY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goTo(dx < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });

  // --- Ambient Liquid Glass Particle Canvas (Frosted Steel Palette) ---
  const canvas = document.getElementById('ambient-particles');
  const ctx = canvas.getContext('2d');
  let rafId = null;
  let nodes = [];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(32, Math.max(16, Math.floor(window.innerWidth / 50)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      r: 1.4 + Math.random() * 2.1
    }));
  }

  function renderCanvas() {
    if (!motionEnabled) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const dotColor = isLight ? 'rgba(43, 56, 90, 0.24)' : 'rgba(156, 172, 206, 0.34)';
    const lineColor = isLight ? 'rgba(43, 56, 90, 0.08)' : 'rgba(156, 172, 206, 0.12)';

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > window.innerWidth) a.vx *= -1;
      if (a.y < 0 || a.y > window.innerHeight) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 165) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = (1 - dist / 165) * 1.1;
          ctx.stroke();
        }
      }
    }
    rafId = requestAnimationFrame(renderCanvas);
  }

  function updateMotionButton() {
    btnMotion.classList.toggle('active', motionEnabled);
    btnMotion.setAttribute('aria-pressed', String(motionEnabled));
    btnMotion.textContent = motionEnabled ? t('hud.motionOn') : t('hud.motionOff');
    document.body.classList.toggle('motion-paused', !motionEnabled);
  }

  function toggleMotion() {
    motionEnabled = !motionEnabled;
    updateMotionButton();
    document.querySelectorAll('.orb').forEach((o) => {
      o.style.animationPlayState = motionEnabled ? 'running' : 'paused';
    });
    document.querySelectorAll('.slide-media-bg video').forEach((v) => {
      if (motionEnabled) v.play().catch(() => {});
      else v.pause();
    });
    if (motionEnabled) {
      renderCanvas();
    } else if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  // React to language changes
  window.addEventListener('sb:langchange', () => {
    syncSlideMetaUI();
    updateThemeButton(document.documentElement.getAttribute('data-theme') || 'dark');
    updateMotionButton();
    if (activePipeKey) {
      selectPipeNode(activePipeKey);
    }
  });

  btnMotion.addEventListener('click', toggleMotion);
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  if (motionEnabled) renderCanvas();

  // Initialize language & Slide 1
  if (i18n) {
    i18n.applyLang(i18n.getInitialLang(), { persist: false });
  } else {
    syncSlideMetaUI();
    updateThemeButton(document.documentElement.getAttribute('data-theme') || 'dark');
    updateMotionButton();
  }
  goTo(0);
})();
