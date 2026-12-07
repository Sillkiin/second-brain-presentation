/* ==========================================================================
   Second Brain v1.0.0 — Interactive Keynote Controller & Liquid Glass Canvas
   ========================================================================== */

(() => {
  'use strict';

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
  const btnMotion = document.getElementById('btn-motion');
  const btnOverview = document.getElementById('btn-overview');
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
    dot.setAttribute('aria-label', `Слайд ${idx + 1}: ${slide.dataset.title || ''}`);
    dot.title = `${idx + 1}. ${slide.dataset.title || ''}`;
    dot.addEventListener('click', () => goTo(idx));
    dotsWrap.appendChild(dot);

    const tile = document.createElement('button');
    tile.className = 'overview-item';
    tile.innerHTML = `
      <div class="overview-num">${idx + 1} / ${total}</div>
      <div class="overview-title">${slide.dataset.title || ''}</div>
      <div class="overview-sec">${slide.dataset.section || ''}</div>
    `;
    tile.addEventListener('click', () => {
      goTo(idx);
      closeOverview();
    });
    overviewGrid.appendChild(tile);
  });

  const dots = Array.from(dotsWrap.querySelectorAll('.slide-dot'));
  const overviewItems = Array.from(overviewGrid.querySelectorAll('.overview-item'));

  // --- Navigation ---
  function goTo(index) {
    const nextIdx = Math.max(0, Math.min(total - 1, index));
    current = nextIdx;

    slides.forEach((s, i) => {
      s.classList.remove('active', 'prev');
      if (i === current) {
        s.classList.add('active');
        s.scrollTop = 0;
      }
      else if (i < current) s.classList.add('prev');
    });

    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    overviewItems.forEach((o, i) => o.classList.toggle('active', i === current));

    const pct = ((current + 1) / total) * 100;
    progressFill.style.width = `${pct}%`;
    progressTrack.setAttribute('aria-valuenow', String(current + 1));
    hudCounter.textContent = `${current + 1} / ${total}`;
    hudSection.textContent = slides[current].dataset.section || '';

    btnPrev.disabled = current === 0;
    btnNext.disabled = current === total - 1;

    // Trigger KPI counters on Hero slide
    if (current === 0) animateCounters();
  }

  btnPrev.addEventListener('click', () => goTo(current - 1));
  btnNext.addEventListener('click', () => goTo(current + 1));
  document.getElementById('btn-start')?.addEventListener('click', () => goTo(1));
  document.getElementById('btn-restart')?.addEventListener('click', () => goTo(0));

  // --- Theme Switcher ---
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    btnTheme.textContent = theme === 'dark' ? '☀ Светлая' : '☾ Тёмная';
    try { localStorage.setItem('sb_pres_theme', theme); } catch (_) {}
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    setTheme(cur === 'dark' ? 'light' : 'dark');
  }

  btnTheme.addEventListener('click', toggleTheme);
  document.getElementById('btn-hero-theme')?.addEventListener('click', toggleTheme);
  document.getElementById('btn-slide8-theme')?.addEventListener('click', toggleTheme);

  try {
    const saved = localStorage.getItem('sb_pres_theme');
    if (saved === 'light' || saved === 'dark') setTheme(saved);
  } catch (_) {}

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

  // --- Interactive Pipeline Inspector (Slide 2) ---
  const pipeDetails = {
    query: '<strong>1. Входной запрос:</strong> принимает вопрос до 1000 символов и необязательные поля <code class="inline">product</code>, <code class="inline">model</code>, <code class="inline">version</code>. Поиск по правилам и FTS5 работает полностью локально без LLM.',
    signals: '<strong>2. support_signals.py:</strong> извлекает коды ошибок (2–8 цифр, hex <code class="inline">0x...</code>, коды с дефисом/подчёркиванием), делит фразу на клаузы и отсекает отрицания, прошлое время, цитаты и примеры.',
    sha: '<strong>3. Сверка SHA-256:</strong> перед выдачей <code class="inline">verified_step</code> или <code class="inline">conflict</code> проверяется SHA-256 не только целевого файла, но и всего корпуса карточек (<code class="inline">cards_current()</code>, до 8 потоков от 64 файлов).',
    verified: '<strong>verified_step:</strong> одна применимая проверенная карточка → выдаёт точный первый шаг, <code class="inline">файл:строка</code>, ID, ревизию и дату проверки.',
    clarify: '<strong>clarify:</strong> задаёт ровно один уточняющий вопрос и до 5 кнопок-вариантов, если не хватает продукта/модели/версии, в запросе несколько кодов или исправлена опечатка.',
    source_found: '<strong>source_found:</strong> лексический поиск SQLite FTS5 (<code class="inline">bm25(search,4,1)</code>) + опциональный гибридный RRF. Всегда помечен как материал для сверки.',
    guard: '<strong>conflict / source_changed:</strong> при нескольких применимых карточках или изменении файла на диске система удерживает шаг и просит уточнить условие или обновить индекс.'
  };

  const pipeNodes = Array.from(document.querySelectorAll('.pipe-node[data-pipe]'));
  const pipeDetailBox = document.getElementById('pipeline-detail');
  let pipeTourTimer = null;

  function selectPipeNode(key) {
    pipeNodes.forEach((n) => n.classList.toggle('selected', n.dataset.pipe === key));
    if (pipeDetailBox && pipeDetails[key]) {
      const span = pipeDetailBox.querySelector('span');
      if (span) span.innerHTML = pipeDetails[key];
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
    const order = ['query', 'signals', 'sha', 'verified', 'clarify', 'source_found', 'guard'];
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

  // --- Interactive MCP Client Config Switcher (Slide 11) ---
  const mcpConfigs = {
    codex: `# ~/.codex/config.toml
[mcp_servers.second-brain]
url = "http://127.0.0.1:<порт>/mcp"

[mcp_servers.second-brain.http_headers]
"Authorization" = "Bearer <локальный_секрет>"`,
    antigravity: `{
  "mcpServers": {
    "second-brain": {
      "serverUrl": "http://127.0.0.1:<порт>/mcp",
      "headers": {
        "Authorization": "Bearer <локальный_секрет>"
      }
    }
  }
}`,
    claude: `{
  "mcpServers": {
    "second-brain": {
      "type": "http",
      "url": "http://127.0.0.1:<порт>/mcp",
      "headers": {
        "Authorization": "Bearer <локальный_секрет>"
      }
    }
  }
}`,
    cursor: `{
  "mcpServers": {
    "second-brain": {
      "url": "http://127.0.0.1:<порт>/mcp",
      "headers": {
        "Authorization": "Bearer <локальный_секрет>"
      }
    }
  }
}`,
    stdio: `# Прямой запуск MCP по stdio (JSON-RPC 2.0)
py -3.14 -X utf8 -B .\\project_memory.py support mcp

# Или закрепление за одним проектом:
py -3.14 -X utf8 -B .\\project_memory.py support mcp --project "<ID>"`
  };

  const mcpCodeText = document.getElementById('mcp-code-text');
  const mcpCodeBox = document.getElementById('mcp-code-box');
  const mcpTabBtns = Array.from(document.querySelectorAll('#mcp-tabs .seg-tab'));

  function setMcpConfig(key) {
    const code = mcpConfigs[key] || mcpConfigs.codex;
    if (mcpCodeText) mcpCodeText.textContent = code;
    if (mcpCodeBox) mcpCodeBox.dataset.copy = code;
    mcpTabBtns.forEach((b) => b.classList.toggle('active', b.dataset.mcp === key));
  }

  mcpTabBtns.forEach((btn) => btn.addEventListener('click', () => setMcpConfig(btn.dataset.mcp)));
  setMcpConfig('antigravity');

  // --- Copy Buttons ---
  document.querySelectorAll('.code-block .copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const parent = btn.closest('.code-block');
      const text = parent?.dataset.copy || parent?.textContent.replace('Копировать', '').trim() || '';
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = '✓ Скопировано';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove('copied');
        }, 1600);
      } catch (_) {}
    });
  });

  // --- Animated KPI Counters ---
  let countersAnimated = false;
  function animateCounters() {
    if (countersAnimated || !motionEnabled) return;
    countersAnimated = true;
    document.querySelectorAll('.kpi-value[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      if (!target) { el.textContent = `0${suffix}`; return; }
      const duration = 700;
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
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
    }
  });

  // Touch Swipe Support (ignores vertical scroll and horizontal code/diagram scroll)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchIgnore = false;
  window.addEventListener('touchstart', (e) => {
    const t = e.changedTouches[0];
    touchStartX = t.screenX;
    touchStartY = t.screenY;
    touchIgnore = Boolean(e.target.closest('.pipeline-scroll, .code-block'));
  }, { passive: true });
  window.addEventListener('touchend', (e) => {
    if (touchIgnore || lightbox.classList.contains('open') || overview.classList.contains('open')) return;
    const t = e.changedTouches[0];
    const dx = t.screenX - touchStartX;
    const dy = t.screenY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      goTo(dx < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });

  // --- Ambient Liquid Glass Particle / Caustic Canvas ---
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

    const count = Math.min(34, Math.max(16, Math.floor(window.innerWidth / 48)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 1.4 + Math.random() * 2.2
    }));
  }

  function renderCanvas() {
    if (!motionEnabled) return;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const dotColor = isLight ? 'rgba(37, 99, 235, 0.28)' : 'rgba(96, 165, 250, 0.35)';
    const lineColor = isLight ? 'rgba(37, 99, 235, 0.08)' : 'rgba(96, 165, 250, 0.11)';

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

  function toggleMotion() {
    motionEnabled = !motionEnabled;
    btnMotion.classList.toggle('active', motionEnabled);
    btnMotion.setAttribute('aria-pressed', String(motionEnabled));
    btnMotion.textContent = motionEnabled ? '✦ Анимация' : '✦ Пауза';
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

  btnMotion.addEventListener('click', toggleMotion);
  btnMotion.classList.toggle('active', motionEnabled);
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  if (motionEnabled) renderCanvas();

  // Initialize Slide 1
  goTo(0);
})();
