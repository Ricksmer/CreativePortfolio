/**
 * Ricksmer · Creative Edition — Full Application Controller
 * Wires all 10 3D Art Atelier sections, flippable canvas stand, swappable artifact cards,
 * Summary Notebook (with Portrait Page 1), Rubik's Cube contact, Tools Drawer, Window vista,
 * Buy Me a Coffee mug, Stealth 3D Safe -> Unified Studio Editor, and 3D Door Portal!
 */

import {
  loadCreativeWorkspace,
  loadCreativePeerReviews,
  submitCreativePeerReview,
  resolveDevAtelierUrl,
  resolveUnifiedStudioUrl,
  signInUnifiedStudio,
  CREATIVE_DRAWER_TOOLS
} from './creative-data.js?v=25';
import { initCreativeScene, CREATIVE_ROOMS, drawSwissEditorialPoster } from './creative-scene.js?v=28';
import { createArtGaeoSession, ART_GAEO_QUICK_PROMPTS } from './creative-gaeo.js?v=2';

function esc(s = '') {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function initClock() {
  const el = document.getElementById('studio-live-time');
  if (!el) return;
  const tick = () => {
    try {
      const t = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', hour12: false
      }).format(new Date());
      el.textContent = `CEBU ${t} PHT`;
    } catch { el.textContent = 'CEBU PHT'; }
  };
  tick();
  setInterval(tick, 15000);
}

function isMobilePortrait() {
  const coarse = window.matchMedia('(pointer: coarse)').matches || Math.min(window.innerWidth, window.innerHeight) <= 768;
  return coarse && window.innerHeight > window.innerWidth;
}

function renderCardHtml(item, sectionKey, extraAttr = '') {
  const swatches = Array.isArray(item.palette) && item.palette.length
    ? `<div class="swatch-row">${item.palette.map((hex) => `<span class="swatch-chip" style="background:${esc(hex)}"></span>`).join('')}</div>`
    : '';
  const brandSpec = sectionKey === 'branding' && (item.fonts || item.coverImage)
    ? `
      <div class="brand-spec-bar">
        ${item.coverImage ? `<img class="brand-spec-logo" src="${esc(item.coverImage)}" alt="" loading="lazy" />` : ''}
        <div class="brand-spec-type">
          <span class="brand-spec-specimen">${esc(item.fonts?.specimen || `Aa · ${item.logoMark || 'ID'}`)}</span>
          <span class="brand-spec-fonts">${esc([item.fonts?.display, item.fonts?.body].filter(Boolean).join(' + ') || 'Brand Typography')}</span>
        </div>
      </div>
    `
    : '';
  const seriesWorks = sectionKey === 'pubmats' && Array.isArray(item.works) && item.works.length > 0
    ? `
      <div class="series-works-strip">
        ${item.works.map((w, wi) => `
          <div class="series-work-thumb" data-series-work="${esc(item.id)}:${wi}">
            ${w.image ? `<img src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy" />` : ''}
            <span>${esc(w.title)}</span>
          </div>
        `).join('')}
      </div>
    `
    : '';
  return `
    <div class="focus-work-card" role="button" tabindex="0" data-open-plate="${sectionKey}:${esc(item.id)}" data-hover-item="${sectionKey}:${esc(item.id)}" ${extraAttr}>
      <div class="work-card-kicker">${esc(item.seriesCode ? `${item.seriesCode} · ` : '')}${esc(item.kicker || item.year || '')}</div>
      <div class="work-card-title">${esc(item.title)}</div>
      ${brandSpec}
      ${swatches}
      <div class="work-card-sub">${esc(item.summary)}</div>
      ${seriesWorks}
      <div class="work-card-foot">
        <span>${esc(item.client || item.deliverables || 'View Series')}</span>
        <span>&#8599;</span>
      </div>
    </div>
  `;
}

function renderLightweightSummary(data) {
  const groups = [
    { title: 'Pubmats & Visual Campaigns', items: data.pubmats || [] },
    { title: 'Editorial & Print Proofs', items: data.editorial || [] },
    { title: 'Brand Systems & Visual Identity', items: data.branding || [] },
    { title: 'Motion & Visual Artifacts', items: [...(data.motion || []), ...(data.artifacts || [])] }
  ];
  return `
    <div class="summary-wrap">
      <header class="summary-hero">
        <div class="focus-kicker">CREATIVE EDITION · ARCHIVE</div>
        <h1>${esc(data.profile.name)}</h1>
        <p>${esc(data.profile.lead)}</p>
      </header>
      ${groups.map((g) => `
        <section class="summary-section">
          <h2 class="summary-sec-title">${esc(g.title)}</h2>
          <div class="summary-grid">
            ${g.items.map((it) => `
              <article class="summary-card">
                <div class="work-card-kicker">${esc(it.kicker || it.year)}</div>
                <h3>${esc(it.title)}</h3>
                ${Array.isArray(it.palette) ? `<div class="swatch-row">${it.palette.map((c) => `<span class="swatch-chip" style="background:${esc(c)}"></span>`).join('')}</div>` : ''}
                <p>${esc(it.summary)}</p>
              </article>
            `).join('')}
          </div>
        </section>
      `).join('')}
    </div>
  `;
}

async function bootstrap() {
  initClock();
  const [data, initialArtReviews] = await Promise.all([
    loadCreativeWorkspace(),
    loadCreativePeerReviews()
  ]);
  let artPeerReviews = Array.isArray(initialArtReviews) ? initialArtReviews : [];
  let artReviewIdx = 0;
  let artReviewFormOpen = false;
  const artGaeoSession = createArtGaeoSession();
  let artGaeoTimer = null;
  const devUrl = resolveDevAtelierUrl(data.devPortfolioUrl);
  const unifiedStudioUrl = resolveUnifiedStudioUrl(data.devPortfolioUrl);

  const landingEl = document.getElementById('creative-landing');
  const landingStatusEl = document.getElementById('landing-status');
  const landingActionsEl = document.getElementById('landing-actions');
  const yesBtn = document.getElementById('landing-yes-btn');
  const summaryBtn = document.getElementById('landing-summary-btn');
  const portalVeil = document.getElementById('portal-veil');

  const landscapeGateEl = document.getElementById('landscape-gate');
  const landscapeSummaryBtn = document.getElementById('landscape-summary-btn');
  const landscapeBackBtn = document.getElementById('landscape-back-btn');

  const summaryOverlay = document.getElementById('summary-overlay');
  const summaryContent = document.getElementById('summary-content');
  const summaryBackBtn = document.getElementById('summary-back-btn');
  const summaryEnterBtn = document.getElementById('summary-enter-3d-btn');
  const summaryDevBtn = document.getElementById('summary-dev-btn');

  const topbarEl = document.getElementById('studio-topbar');
  const tornRailEl = document.getElementById('torn-rail');
  const globalBackBtn = document.getElementById('studio-global-back');
  const leftPanelEl = document.getElementById('studio-focus-left');
  const rightPanelEl = document.getElementById('studio-focus-right');
  const leftContentEl = document.getElementById('studio-focus-left-content');
  const rightContentEl = document.getElementById('studio-focus-right-content');
  const lookbookBarEl = document.getElementById('lookbook-flip-bar');
  const lbPrevBtn = document.getElementById('lookbook-prev-btn');
  const lbNextBtn = document.getElementById('lookbook-next-btn');

  // Bottom-only Wristwatch Dev Hologram Projector HUD
  const watchPanelEl = document.getElementById('watch-carousel-panel');
  const watchPrevBtn = document.getElementById('watch-prev-btn');
  const watchNextBtn = document.getElementById('watch-next-btn');
  const watchTextEl = document.getElementById('watch-carousel-text');
  const watchCatEl = document.getElementById('watch-item-cat');
  const watchTitleEl = document.getElementById('watch-item-title');
  const watchDescEl = document.getElementById('watch-item-desc');
  const watchPortalBtn = document.getElementById('watch-portal-btn');

  const plateOverlay = document.getElementById('plate-overlay');
  const plateContent = document.getElementById('plate-content');
  const plateBreadcrumb = document.getElementById('plate-breadcrumb-room');
  const plateBackBtn = document.getElementById('plate-back-btn');

  // Stealth Unified Studio Auth Modal
  const authModal = document.getElementById('creative-auth-modal');
  const authForm = document.getElementById('creative-auth-form');
  const authPass = document.getElementById('creative-auth-pass');
  const authErr = document.getElementById('creative-auth-error');
  const authClose = document.getElementById('creative-auth-close');

  const openAuthModal = () => {
    if (!authModal) return;
    if (authErr) authErr.hidden = true;
    if (authPass) authPass.value = '';
    authModal.classList.add('is-open');
    authModal.setAttribute('aria-hidden', 'false');
    setTimeout(() => authPass?.focus(), 80);
  };
  const closeAuthModal = () => {
    authModal?.classList.remove('is-open');
    authModal?.setAttribute('aria-hidden', 'true');
  };
  authClose?.addEventListener('click', closeAuthModal);
  authModal?.addEventListener('click', (e) => { if (e.target === authModal) closeAuthModal(); });
  authForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('creative-auth-submit');
    if (btn) btn.disabled = true;
    if (authErr) authErr.hidden = true;
    try {
      await signInUnifiedStudio(authPass?.value || '');
      window.location.href = unifiedStudioUrl;
    } catch (err) {
      if (authErr) { authErr.textContent = err.message || 'Incorrect password.'; authErr.hidden = false; }
      if (btn) btn.disabled = false;
    }
  });

  if (summaryContent) summaryContent.innerHTML = renderLightweightSummary(data);

  let activeRoom = null;
  let inStudio = false;
  let spreadIdx = 0;
  let canvasSeriesIdx = 0;
  let canvasIdx = 0;
  let artifactSeriesIdx = 0;
  let artifactIdx = 0;
  let watchIdx = 0;
  let watchFadeTimer = null;

  const updateWatchText = (animate = true) => {
    const list = data.devProjects || [];
    if (!list.length) return;
    const item = list[((watchIdx % list.length) + list.length) % list.length];
    const apply = () => {
      if (watchCatEl) watchCatEl.textContent = `${item.kicker || 'DEV PROJECT'} · ${item.year || '2026'}`;
      if (watchTitleEl) watchTitleEl.textContent = item.title || '';
      if (watchDescEl) watchDescEl.textContent = item.summary || '';
      watchTextEl?.classList.remove('is-fading');
    };
    if (watchFadeTimer) clearTimeout(watchFadeTimer);
    if (animate && watchTextEl) {
      watchTextEl.classList.add('is-fading');
      watchFadeTimer = setTimeout(apply, 150);
    } else {
      apply();
    }
  };

  const params = new URLSearchParams(window.location.search);
  const arrivedViaDoor = params.get('portal') === 'door';
  const initialFocusRoom = params.get('focus') || '';
  const initialNight = params.get('night') === '1';
  const isStudioModelMode = params.get('studioMode') === 'model';
  if (arrivedViaDoor || initialFocusRoom || initialNight || isStudioModelMode) {
    if (!isStudioModelMode) history.replaceState(null, '', window.location.pathname);
    if (arrivedViaDoor) portalVeil?.classList.add('is-active');
    if (landingEl) {
      landingEl.style.transition = 'none';
      landingEl.style.display = 'none';
      landingEl.classList.add('is-hidden');
    }
    if (isStudioModelMode) {
      if (topbarEl) topbarEl.style.display = 'none';
      if (tornRailEl) tornRailEl.style.display = 'none';
      if (globalBackBtn) globalBackBtn.style.display = 'none';
      document.getElementById('creative-corner-fab')?.setAttribute('style', 'display:none');
      document.getElementById('creative-tour-panel')?.setAttribute('style', 'display:none');
      document.querySelector('.paper-grain')?.setAttribute('style', 'display:none');
    }
    inStudio = true;
  }

  let studio = null;

  const evaluateOrientationGate = () => {
    if (!inStudio) { landscapeGateEl?.classList.remove('is-visible'); return; }
    if (isMobilePortrait()) {
      landscapeGateEl?.classList.add('is-visible');
      studio?.pause();
    } else {
      landscapeGateEl?.classList.remove('is-visible');
      studio?.resize();
      studio?.resume();
    }
  };
  window.addEventListener('resize', evaluateOrientationGate);
  window.addEventListener('orientationchange', () => setTimeout(evaluateOrientationGate, 120));

  const setAccent = (roomId) => {
    const r = CREATIVE_ROOMS.find((x) => x.id === roomId);
    document.documentElement.style.setProperty('--section-accent', r?.accent || '#2563eb');
  };

  const updateNotebookButtons = () => {
    const max = Math.max((data.notebookSpreads || []).length - 1, 0);
    if (lbPrevBtn) lbPrevBtn.disabled = spreadIdx <= 0;
    if (lbNextBtn) lbNextBtn.disabled = spreadIdx >= max;
  };

  const getEditorialWorks = (sIdx = canvasSeriesIdx) => {
    const seriesList = data.editorial || [];
    const series = seriesList[sIdx] || seriesList[0];
    if (!series) return { series: null, works: [] };
    if (Array.isArray(series.works) && series.works.length) {
      return {
        series,
        works: series.works.map((w) => ({
          ...series,
          id: w.id || series.id,
          title: w.title || series.title,
          summary: w.caption || series.summary,
          coverImage: w.image ?? series.coverImage,
          year: w.year || series.year
        }))
      };
    }
    return { series, works: [series] };
  };

  const formatSeriesShortTitle = (title = '') => {
    const clean = String(title || 'Untitled')
      .split('·')[0]
      .replace(/^["“]|["”]$/g, '')
      .replace(/\b(poster|publication|campaign|apparel|merch|design)\s+series\b/gi, '')
      .replace(/\bseries\b/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
    return clean || String(title || 'Series').trim();
  };

  const renderSeriesTabsHtml = (seriesList, activeIdx, dataAttr) => `
    <div class="series-switcher" role="tablist" aria-label="Switch Series">
      <div class="series-switcher-label">
        <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
        <span>Select Series</span>
      </div>
      <div class="series-tabs-row">
        ${seriesList.map((s, si) => {
          const isActive = si === activeIdx;
          const accent = (Array.isArray(s.palette) && s.palette[0]) ? s.palette[0] : '#d9532f';
          const count = Array.isArray(s.works) && s.works.length ? s.works.length : 1;
          const thumb = s.coverImage || s.works?.[0]?.image || '';
          const shortName = formatSeriesShortTitle(s.title);
          return `
            <button type="button" role="tab" aria-selected="${isActive ? 'true' : 'false'}" class="series-tab-chip ${isActive ? 'is-active' : ''}" style="--chip-accent:${esc(accent)}" ${dataAttr}="${si}" title="${esc(s.title)}">
              <span class="series-chip-thumb" aria-hidden="true">
                ${thumb ? `<img src="${esc(thumb)}" alt="" loading="lazy" />` : `<span class="series-chip-dot"></span>`}
              </span>
              <span class="series-chip-meta">
                <span class="series-chip-name">${esc(shortName)}</span>
              </span>
              <span class="series-chip-count" title="${count} ${count === 1 ? 'piece' : 'pieces'}">${count}</span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  const renderCanvasEaselPanel = () => {
    const seriesList = data.editorial || [];
    const { series, works } = getEditorialWorks(canvasSeriesIdx);
    const cur = works[canvasIdx % Math.max(works.length, 1)];
    return `
      <div class="focus-header">
        <div class="focus-kicker">${esc(series?.seriesCode || 'POSTER SERIES')} &middot; SHEET ${(canvasIdx % Math.max(works.length, 1)) + 1} / ${Math.max(works.length, 1)}</div>
        <h2 class="focus-title">Posters &amp; Prints</h2>
        <p class="focus-hint">Choose a poster series below, then flip through every sheet on the easel.</p>
      </div>
      ${renderSeriesTabsHtml(seriesList, canvasSeriesIdx, 'data-canvas-series')}
      <div class="focus-icon-pager">
        <button type="button" class="icon-circle-btn" data-canvas-flip="-1" aria-label="Previous Canvas Sheet">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button type="button" class="icon-circle-btn" data-canvas-flip="1" aria-label="Next Canvas Sheet">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
      ${series ? `<div class="focus-card-stack" style="margin-bottom:14px;">${renderCardHtml(series, 'editorial')}</div>` : ''}
      <div class="focus-card-stack">
        ${works.map((w, i) => `
          <button type="button" class="focus-work-card ${i === canvasIdx ? 'is-active' : ''}" data-canvas-jump="${i}" style="padding:11px 14px;">
            <div class="work-card-kicker">SHEET 0${i + 1} &middot; ${esc(w.year || '2026')}</div>
            <div class="work-card-title" style="margin-bottom:2px;font-size:0.88rem;">${esc(w.title)}</div>
            <div class="work-card-sub" style="margin-bottom:0;font-size:0.74rem;">${esc(w.summary)}</div>
          </button>
        `).join('')}
      </div>
    `;
  };

  const getArtifactWorks = (sIdx = artifactSeriesIdx) => {
    const seriesList = data.artifacts || [];
    const series = seriesList[sIdx] || seriesList[0];
    if (!series) return { series: null, works: [] };
    if (Array.isArray(series.works) && series.works.length) {
      return {
        series,
        works: series.works.map((w) => ({
          ...series,
          id: w.id || series.id,
          title: w.title || series.title,
          summary: w.caption || series.summary,
          coverImage: w.image ?? series.coverImage,
          year: w.year || series.year
        }))
      };
    }
    return { series, works: [series] };
  };

  const renderArtifactCardsPanel = () => {
    const seriesList = data.artifacts || [];
    const { series, works } = getArtifactWorks(artifactSeriesIdx);
    const cur = works[artifactIdx % Math.max(works.length, 1)];
    return `
      <div class="focus-header">
        <div class="focus-kicker">RING-BOUND CARD SERIES &middot; ${(artifactIdx % Math.max(works.length, 1)) + 1} / ${Math.max(works.length, 1)}</div>
        <h2 class="focus-title">Assets &amp; Components</h2>
        <p class="focus-hint">Choose a card series below, then click the stack or swap button.</p>
      </div>
      ${renderSeriesTabsHtml(seriesList, artifactSeriesIdx, 'data-artifact-series')}
      <div class="focus-icon-pager">
        <button type="button" class="icon-circle-btn" data-swap-artifact="1" aria-label="Swap Top Card to Back">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>
        </button>
      </div>
      ${series ? `<div class="focus-card-stack" style="margin-bottom:14px;">${renderCardHtml(series, 'artifacts')}</div>` : ''}
      ${cur ? `
        <div class="focus-card-stack">
          ${works.map((w, wi) => `
            <div class="focus-work-card ${wi === (artifactIdx % Math.max(works.length, 1)) ? 'is-active' : ''}" style="padding:11px 14px;cursor:default;">
              <div class="work-card-kicker">CARD 0${wi + 1} &middot; ${esc(w.year || '2026')}</div>
              <div class="work-card-title" style="margin-bottom:2px;font-size:0.86rem;">${esc(w.title)}</div>
              <div class="work-card-sub" style="margin-bottom:0;font-size:0.74rem;">${esc(w.summary)}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  };

  const syncTourNavAlign = () => {
    const leftOpen = !!leftPanelEl?.classList.contains('is-open');
    const rightOpen = !!rightPanelEl?.classList.contains('is-open');
    if (leftOpen) leftPanelEl.setAttribute('aria-hidden', 'false');
    if (rightOpen) rightPanelEl.setAttribute('aria-hidden', 'false');
    // Slide bottom navigation horizontally into the item's free viewport half when a single side panel is open!
    document.body.classList.toggle('nav-align-left', rightOpen && !leftOpen);
    document.body.classList.toggle('nav-align-right', leftOpen && !rightOpen);
  };

  const openFocusPanels = (roomId) => {
    try {
    activeRoom = roomId;
    document.body.classList.toggle('is-gaeo-open', roomId === 'gaeo');
    document.body.classList.toggle('is-watch-carousel-open', roomId === 'watch');
    setAccent(roomId);
    topbarEl?.classList.add('is-receded');
    tornRailEl?.classList.add('is-hidden');
    globalBackBtn?.classList.add('is-visible');
    leftPanelEl?.classList.remove('is-open', 'is-half-screen', 'is-compact-stack', 'is-reviews-panel');
    rightPanelEl?.classList.remove('is-open', 'is-wide-single', 'is-compact-stack', 'is-gaeo-chat', 'is-reviews-panel');
    leftPanelEl?.setAttribute('aria-hidden', 'true');
    rightPanelEl?.setAttribute('aria-hidden', 'true');
    lookbookBarEl?.classList.remove('is-open');
    watchPanelEl?.classList.remove('is-open');

    if (roomId === 'gaeo') {
      const mountArtGaeoPanel = () => {
        if (!rightContentEl) return;
        rightContentEl.innerHTML = '';
        const shell = document.createElement('div');
        shell.className = 'gaeo-chat-shell';

        const head = document.createElement('div');
        head.className = 'gaeo-chat-head';
        head.innerHTML = `
          <div class="gaeo-chat-head-row">
            <div>
              <div class="focus-kicker">WINDOW COMPANION &middot; SESSION ONLY</div>
              <h2 class="focus-title" style="margin-bottom:2px;">Art-Gaeo</h2>
            </div>
            <button type="button" class="icon-circle-btn gaeo-reset-btn" id="art-gaeo-reset" title="Clear session chat" aria-label="Clear session chat">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
            </button>
          </div>
          <div class="gaeo-security-badge">
            <span class="gaeo-status-dot" aria-hidden="true"></span>
            <span>CREATIVE-SCOPED &middot; NO WEB ACCESS &middot; PRIVATE SESSION</span>
          </div>
        `;
        shell.appendChild(head);

        const logEl = document.createElement('div');
        logEl.className = 'gaeo-chat-log';
        logEl.setAttribute('role', 'log');
        logEl.setAttribute('aria-live', 'polite');
        shell.appendChild(logEl);

        const renderMsgs = () => {
          logEl.innerHTML = '';
          artGaeoSession.getMessages().forEach((m) => {
            const b = document.createElement('div');
            b.className = `gaeo-msg gaeo-msg--${m.role}${m.mood === 'shield' ? ' gaeo-msg--shield' : ''}`;
            const meta = document.createElement('div');
            meta.className = 'gaeo-msg-meta';
            meta.textContent = m.role === 'user' ? 'YOU' : (m.mood === 'shield' ? 'ART-GAEO · SHIELD' : 'ART-GAEO');
            const txt = document.createElement('div');
            txt.className = 'gaeo-msg-text';
            txt.textContent = m.text;
            b.append(meta, txt);
            logEl.appendChild(b);
          });
          logEl.scrollTop = logEl.scrollHeight;
        };

        const chips = document.createElement('div');
        chips.className = 'gaeo-chips';
        ART_GAEO_QUICK_PROMPTS.forEach((p) => {
          const c = document.createElement('button');
          c.type = 'button'; c.className = 'gaeo-chip'; c.textContent = p;
          c.addEventListener('click', () => submitArtQuery(p));
          chips.appendChild(c);
        });
        shell.appendChild(chips);

        const form = document.createElement('form');
        form.className = 'gaeo-chat-form';
        form.setAttribute('autocomplete', 'off');
        const input = document.createElement('input');
        input.type = 'text'; input.className = 'gaeo-chat-input'; input.maxLength = 260;
        input.placeholder = 'Ask Art-Gaeo about this Creative Studio…';
        input.setAttribute('aria-label', 'Message Art-Gaeo');
        const sendBtn = document.createElement('button');
        sendBtn.type = 'submit'; sendBtn.className = 'gaeo-send-btn'; sendBtn.setAttribute('aria-label', 'Send');
        sendBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
        form.append(input, sendBtn);
        shell.appendChild(form);

        const submitArtQuery = (raw) => {
          const cleaned = String(raw || '').trim();
          if (!cleaned) return;
          if (artGaeoTimer) { clearTimeout(artGaeoTimer); artGaeoTimer = null; }
          logEl.innerHTML = '';
          [...artGaeoSession.getMessages(), { role: 'user', text: cleaned.slice(0, 260) }].forEach((m) => {
            const b = document.createElement('div');
            b.className = `gaeo-msg gaeo-msg--${m.role}${m.mood === 'shield' ? ' gaeo-msg--shield' : ''}`;
            const meta = document.createElement('div'); meta.className = 'gaeo-msg-meta';
            meta.textContent = m.role === 'user' ? 'YOU' : (m.mood === 'shield' ? 'ART-GAEO · SHIELD' : 'ART-GAEO');
            const txt = document.createElement('div'); txt.className = 'gaeo-msg-text'; txt.textContent = m.text;
            b.append(meta, txt); logEl.appendChild(b);
          });
          const typing = document.createElement('div');
          typing.className = 'gaeo-msg gaeo-msg--gaeo';
          typing.innerHTML = '<div class="gaeo-msg-meta">ART-GAEO</div><div class="gaeo-typing-dots"><span></span><span></span><span></span></div>';
          logEl.appendChild(typing);
          logEl.scrollTop = logEl.scrollHeight;
          studio?.setArtGaeoMood?.('thinking');
          input.value = '';
          artGaeoTimer = setTimeout(() => {
            artGaeoTimer = null;
            const reply = artGaeoSession.respond(cleaned, data);
            renderMsgs();
            studio?.setArtGaeoMood?.(reply?.mood || 'idle');
          }, 340);
        };

        form.addEventListener('submit', (e) => { e.preventDefault(); submitArtQuery(input.value); });
        head.querySelector('#art-gaeo-reset')?.addEventListener('click', () => {
          if (artGaeoTimer) { clearTimeout(artGaeoTimer); artGaeoTimer = null; }
          artGaeoSession.clear();
          renderMsgs();
          studio?.setArtGaeoMood?.('happy');
        });
        rightContentEl.appendChild(shell);
        renderMsgs();
      };
      mountArtGaeoPanel();
      rightPanelEl?.classList.add('is-open', 'is-wide-single', 'is-gaeo-chat');
      rightPanelEl?.setAttribute('aria-hidden', 'false');
      return;
    }

    if (roomId === 'reviews') {
      artReviewFormOpen = false;
      const getInit = (n = '') => String(n || 'PR').split(/\s+/).map((w) => w[0] || '').join('').slice(0, 2).toUpperCase() || 'PR';
      const mountArtReviewsPanel = () => {
        if (!leftContentEl) return;
        leftContentEl.innerHTML = '';
        const shell = document.createElement('div');
        shell.className = 'reviews-panel-shell';

        const head = document.createElement('div');
        head.className = 'reviews-panel-head';
        const tw = document.createElement('div');
        tw.innerHTML = '<div class="focus-kicker">CORKBOARD STICKY NOTES &middot; CREATIVE</div><h2 class="focus-title" style="margin-bottom:2px;">Peer Reviews</h2>';
        const tBtn = document.createElement('button');
        tBtn.type = 'button'; tBtn.className = 'reviews-toggle-btn';
        tBtn.textContent = artReviewFormOpen ? '← View Notes' : '+ Add Review';
        tBtn.addEventListener('click', () => { artReviewFormOpen = !artReviewFormOpen; mountArtReviewsPanel(); });
        head.append(tw, tBtn);
        shell.appendChild(head);

        if (artReviewFormOpen) {
          const note = document.createElement('p');
          note.className = 'reviews-sub-note';
          note.textContent = 'Collaborated with Ricksmer on design, branding, pubmats, or motion? Pin a creative review — Ricksmer will approve it before it appears on the corkboard.';
          shell.appendChild(note);

          const form = document.createElement('form');
          form.className = 'reviews-form'; form.setAttribute('autocomplete', 'off');

          let avFile = null;
          const avRow = document.createElement('div'); avRow.className = 'reviews-avatar-row';
          const avPrev = document.createElement('div'); avPrev.className = 'reviews-avatar-preview'; avPrev.textContent = 'PR';
          const avCtrl = document.createElement('div'); avCtrl.className = 'reviews-avatar-controls';
          const fLbl = document.createElement('label'); fLbl.className = 'reviews-upload-btn'; fLbl.textContent = 'Upload Profile Photo';
          const fInp = document.createElement('input'); fInp.type = 'file'; fInp.accept = 'image/jpeg,image/png,image/webp'; fInp.hidden = true;
          fLbl.appendChild(fInp);
          const fHint = document.createElement('span'); fHint.className = 'reviews-upload-hint'; fHint.textContent = 'Optional · JPG, PNG or WebP';
          avCtrl.append(fLbl, fHint); avRow.append(avPrev, avCtrl); form.appendChild(avRow);

          fInp.addEventListener('change', () => {
            const f = fInp.files?.[0]; if (!f) return;
            avFile = f; fHint.textContent = f.name.slice(0, 32);
            const rd = new FileReader();
            rd.onload = () => { avPrev.innerHTML = ''; const img = document.createElement('img'); img.src = rd.result; img.alt = ''; avPrev.appendChild(img); };
            rd.readAsDataURL(f);
          });

          const mk = (lbl, ph, max, req, ta = false) => {
            const w = document.createElement('div'); w.className = 'reviews-field';
            const l = document.createElement('label'); l.textContent = lbl;
            const e = document.createElement(ta ? 'textarea' : 'input');
            if (!ta) e.type = 'text';
            e.className = ta ? 'reviews-textarea' : 'reviews-input';
            e.placeholder = ph; e.maxLength = max; if (req) e.required = true;
            w.append(l, e); return { w, e };
          };
          const fName = mk('Your Name *', 'e.g., Jamie Cruz', 80, true);
          const fPos = mk('Position / Role *', 'e.g., Co-Designer · Officer', 120, true);
          const fOrg = mk('Organization / Affiliation *', 'e.g., GDGoC CIT-U · CMAP', 120, true);
          const fTxt = mk('Creative Review / Experience *', 'What was it like collaborating creatively with Ricksmer?', 480, true, true);
          const cnt = document.createElement('div'); cnt.className = 'reviews-char-count'; cnt.textContent = '0 / 480';
          fTxt.w.appendChild(cnt);
          fTxt.e.addEventListener('input', () => { cnt.textContent = `${fTxt.e.value.length} / 480`; });
          fName.e.addEventListener('input', () => { if (!avFile) avPrev.textContent = getInit(fName.e.value); });

          const gr = document.createElement('div'); gr.className = 'reviews-form-grid'; gr.append(fPos.w, fOrg.w);
          const stBox = document.createElement('div'); stBox.className = 'reviews-form-status'; stBox.hidden = true;
          const subBtn = document.createElement('button'); subBtn.type = 'submit'; subBtn.className = 'reviews-submit-btn'; subBtn.textContent = 'Submit Review for Approval';
          form.append(fName.w, gr, fTxt.w, stBox, subBtn);
          shell.appendChild(form);

          form.addEventListener('submit', async (e) => {
            e.preventDefault();
            stBox.hidden = true; subBtn.disabled = true; subBtn.textContent = 'Submitting…';
            try {
              await submitCreativePeerReview({
                reviewer_name: fName.e.value, position: fPos.e.value, organization: fOrg.e.value,
                review_text: fTxt.e.value, avatarFile: avFile
              });
              stBox.hidden = false; stBox.className = 'reviews-form-status is-success';
              stBox.textContent = 'Submitted! Your sticky note is waiting for Ricksmer’s approval in Studio Edit Mode.';
              form.reset(); avFile = null; avPrev.innerHTML = 'PR'; cnt.textContent = '0 / 480';
              fHint.textContent = 'Optional · JPG, PNG or WebP';
            } catch (err) {
              stBox.hidden = false; stBox.className = 'reviews-form-status is-error';
              stBox.textContent = err?.message || 'Could not submit review right now.';
            } finally {
              subBtn.disabled = false; subBtn.textContent = 'Submit Review for Approval';
            }
          });
        } else if (!artPeerReviews.length) {
          const emp = document.createElement('div'); emp.className = 'reviews-empty-card';
          emp.innerHTML = '<h3>No approved creative notes pinned yet</h3><p>Collaborated with Ricksmer on design, campaigns, or creative direction? Pin the first sticky note — once Ricksmer approves it, it will appear right on the corkboard.</p>';
          const cta = document.createElement('button'); cta.type = 'button'; cta.className = 'reviews-submit-btn'; cta.textContent = '+ Be the First to Pin a Review';
          cta.addEventListener('click', () => { artReviewFormOpen = true; mountArtReviewsPanel(); });
          emp.appendChild(cta);
          shell.appendChild(emp);
        } else {
          const list = document.createElement('div'); list.className = 'reviews-list';
          artPeerReviews.forEach((rev, i) => {
            const card = document.createElement('article');
            card.className = `review-note-card${i === artReviewIdx ? ' is-selected' : ''}`;
            const top = document.createElement('div'); top.className = 'review-card-top';
            const av = document.createElement('div'); av.className = 'review-card-avatar';
            if (rev.avatar_url) {
              const img = document.createElement('img'); img.src = rev.avatar_url; img.alt = ''; img.loading = 'lazy';
              img.onerror = () => { av.textContent = getInit(rev.reviewer_name); }; av.appendChild(img);
            } else av.textContent = getInit(rev.reviewer_name);
            const meta = document.createElement('div'); meta.className = 'review-card-meta';
            const nm = document.createElement('div'); nm.className = 'review-card-name'; nm.textContent = rev.reviewer_name || 'Creative Peer';
            const sb = document.createElement('div'); sb.className = 'review-card-sub'; sb.textContent = [rev.position, rev.organization].filter(Boolean).join(' · ') || 'Collaborator';
            meta.append(nm, sb); top.append(av, meta);
            const qt = document.createElement('p'); qt.className = 'review-card-quote'; qt.textContent = `“${rev.review_text || ''}”`;
            card.append(top, qt);
            card.addEventListener('click', () => {
              artReviewIdx = i;
              studio?.setPeerReviewNote?.(rev, i, artPeerReviews.length, false);
              list.querySelectorAll('.review-note-card').forEach((c, idx) => c.classList.toggle('is-selected', idx === i));
            });
            list.appendChild(card);
          });
          shell.appendChild(list);
        }
        leftContentEl.appendChild(shell);
      };
      mountArtReviewsPanel();
      studio?.setPeerReviewNote?.(artPeerReviews[artReviewIdx] || null, artReviewIdx, artPeerReviews.length, true);
      leftPanelEl?.classList.add('is-open', 'is-half-screen', 'is-reviews-panel');
      leftPanelEl?.setAttribute('aria-hidden', 'false');
      return;
    }

    if (roomId === 'watch') {
      watchIdx = 0;
      studio?.setWatchSlide(0);
      updateWatchText(false);
      watchPanelEl?.classList.add('is-open');
      return;
    }

    if (roomId === 'monograph') {
      spreadIdx = 0;
      const sp = data.notebookSpreads?.[0];
      if (sp) studio?.setNotebookSpread(sp.left, sp.right, 1, true);
      updateNotebookButtons();
      lookbookBarEl?.classList.add('is-open');
      return;
    }

    if (roomId === 'pubmats') {
      const list = data.pubmats || [];
      const half = Math.ceil(list.length / 2);
      leftContentEl.innerHTML = `
        <div class="focus-header">
          <div class="focus-kicker">CORKBOARD SERIES STACKS</div>
          <h2 class="focus-title">Pubmat Series</h2>
          <p class="focus-hint">Hover a series or any thumbnail inside it to peel its cover on the corkboard.</p>
        </div>
        <div class="focus-card-stack">${list.slice(0, half).map((it) => renderCardHtml(it, 'pubmats')).join('')}</div>
      `;
      rightContentEl.innerHTML = `
        <div class="focus-header">
          <div class="focus-kicker">EVENTS &amp; CAMPAIGNS</div>
          <h2 class="focus-title">Series Archive</h2>
          <p class="focus-hint">Grouped campaign stacks — click any series to inspect every piece in full view.</p>
        </div>
        <div class="focus-card-stack">${list.slice(half).map((it) => renderCardHtml(it, 'pubmats')).join('')}</div>
      `;
      leftPanelEl?.classList.add('is-open');
      rightPanelEl?.classList.add('is-open');
      if (list[0]) studio?.previewPubmat(list[0].id, list[0].works?.[0] || null);
      return;
    }

    if (roomId === 'stack') {
      const designTools = CREATIVE_DRAWER_TOOLS.filter((t) => t.group === 'DESIGN');
      const motionTools = CREATIVE_DRAWER_TOOLS.filter((t) => t.group === 'MOTION');
      const renderChips = (arr) => `<div class="tool-chip-grid">${arr.map((t) => `<div class="tool-chip" data-hover-tool="${esc(t.name)}"><img src="https://cdn.simpleicons.org/${t.slug}/14161c" alt="" onerror="this.style.display='none'" /><span>${esc(t.name)}</span></div>`).join('')}</div>`;
      leftContentEl.innerHTML = `
        <div class="focus-header">
          <div class="focus-kicker">BACK ROW · DESIGN</div>
          <h2 class="focus-title">Visual Suite</h2>
          <p class="focus-hint">Hover any chip here or 3D card inside the drawer to levitate it.</p>
        </div>
        ${renderChips(designTools)}
      `;
      rightContentEl.innerHTML = `
        <div class="focus-header">
          <div class="focus-kicker">FRONT ROW · MOTION</div>
          <h2 class="focus-title">Motion &amp; 3D</h2>
          <p class="focus-hint">Editing, kinetic type, 3D WebGL scenes, and studio workflow tools.</p>
        </div>
        ${renderChips(motionTools)}
      `;
      leftPanelEl?.classList.add('is-open', 'is-compact-stack');
      rightPanelEl?.classList.add('is-open', 'is-compact-stack');
      return;
    }

    if (roomId === 'contact') {
      const p = data.profile;
      leftContentEl.innerHTML = `
        <div class="focus-header">
          <div class="focus-kicker">DIRECT CHANNELS</div>
          <h2 class="focus-title">Contact Me</h2>
          <p class="focus-hint">Click the floating Rubik’s Cube on the right to compose an email directly, or connect below.</p>
        </div>
        <div class="focus-contact-row"><span>EMAIL</span><a href="${esc(p.email)}">${esc(p.emailDisplay)} &#8599;</a></div>
        <div class="focus-contact-row"><span>GITHUB</span><a href="${esc(p.github)}" target="_blank" rel="noopener">github.com/Ricksmer &#8599;</a></div>
        <div class="focus-contact-row"><span>MOBILE</span><a href="${esc(p.phone)}">${esc(p.phoneDisplay)}</a></div>
        <div class="focus-contact-row"><span>STUDIO</span><strong>${esc(p.based)}</strong></div>
      `;
      leftPanelEl?.classList.add('is-open', 'is-half-screen');
      return;
    }

    if (roomId === 'editorial') {
      canvasIdx = 0;
      rightContentEl.innerHTML = renderCanvasEaselPanel();
      rightPanelEl?.classList.add('is-open', 'is-wide-single');
      const { works } = getEditorialWorks(canvasSeriesIdx);
      if (works[0]) studio?.flipCanvasSheet(works[0], true);
      return;
    }

    if (roomId === 'artifacts') {
      const { series } = getArtifactWorks(artifactSeriesIdx);
      if (series) studio?.setArtifactSeries?.(series);
      artifactIdx = 0;
      rightContentEl.innerHTML = renderArtifactCardsPanel();
      rightPanelEl?.classList.add('is-open', 'is-wide-single');
      return;
    }

    if (roomId === 'coffee') {
      rightContentEl.innerHTML = `
        <div class="focus-header">
          <div class="focus-kicker">STUDIO ESPRESSO</div>
          <h2 class="focus-title">Buy Me a Coffee</h2>
          <p class="focus-hint">Fuel late-night art direction, posters, open-source tools, and 3D web experiments.</p>
        </div>
        <p style="font-size:0.95rem;line-height:1.7;color:var(--ink-secondary);margin-bottom:22px;">
          Enjoyed stepping into the Art Atelier? If any visual work, poster system, or interactive detail sparked an idea, you can support the studio with a cup of coffee.
        </p>
        <a class="landing-yes-btn" style="display:inline-block;" href="${esc(data.profile.buyMeACoffee || 'https://buymeacoffee.com/ricksmer')}" target="_blank" rel="noopener">BUY ME A COFFEE &#8599;</a>
      `;
      rightPanelEl?.classList.add('is-open', 'is-wide-single');
      return;
    }

    const singleMap = {
      branding: { kicker: 'COLOR · TYPOGRAPHY · LOGO DECK', title: 'Brand Systems', hint: 'Hover a brand system to update the 3D fan strips with its colors, typography, and logo mark.', list: data.branding || [] },
      motion: { kicker: 'STYLUS & DRAWING PAD', title: 'Motion & Reels', hint: 'Hover a piece to preview its kinetic color rhythm on the desk pad.', list: data.motion || [] }
    };
    const cfg = singleMap[roomId];
    if (!cfg) return;
    rightContentEl.innerHTML = `
      <div class="focus-header">
        <div class="focus-kicker">${cfg.kicker}</div>
        <h2 class="focus-title">${cfg.title}</h2>
        <p class="focus-hint">${cfg.hint}</p>
      </div>
      <div class="focus-card-stack">${cfg.list.map((it) => renderCardHtml(it, roomId)).join('')}</div>
    `;
    rightPanelEl?.classList.add('is-open', 'is-wide-single');
    } finally {
      syncTourNavAlign();
    }
  };

  const closeFocusPanels = () => {
    if (!activeRoom) return;
    if (artGaeoTimer) { clearTimeout(artGaeoTimer); artGaeoTimer = null; }
    if (activeRoom === 'gaeo') studio?.setArtGaeoMood?.('idle');
    activeRoom = null;
    document.body.classList.remove('is-gaeo-open', 'is-watch-carousel-open', 'nav-align-left', 'nav-align-right');
    stopCreativeTour({ closePanel: true, resetIdx: true });
    topbarEl?.classList.remove('is-receded');
    tornRailEl?.classList.remove('is-hidden');
    globalBackBtn?.classList.remove('is-visible');
    leftPanelEl?.classList.remove('is-open', 'is-half-screen', 'is-compact-stack', 'is-reviews-panel');
    rightPanelEl?.classList.remove('is-open', 'is-wide-single', 'is-compact-stack', 'is-gaeo-chat', 'is-reviews-panel');
    leftPanelEl?.setAttribute('aria-hidden', 'true');
    rightPanelEl?.setAttribute('aria-hidden', 'true');
    lookbookBarEl?.classList.remove('is-open');
    watchPanelEl?.classList.remove('is-open');
    studio?.resetCamera();
  };

  const openPlate = (sectionKey, itemId) => {
    const list = data[sectionKey] || [];
    const item = list.find((x) => x.id === itemId);
    if (!item || !plateOverlay || !plateContent) return;
    setAccent(sectionKey);
    if (plateBreadcrumb) plateBreadcrumb.textContent = `${sectionKey.toUpperCase()} // ${item.title.toUpperCase()}`;

    const seriesGalleryHtml = Array.isArray(item.works) && item.works.length > 0
      ? `
        <div class="plate-series-gallery">
          ${item.works.map((w) => `
            <figure class="plate-series-card">
              ${w.image ? `<img src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy" />` : ''}
              <figcaption class="plate-series-card-meta">
                <strong>${esc(w.title)}</strong>
                <span>${esc(w.caption || '')}</span>
              </figcaption>
            </figure>
          `).join('')}
        </div>
      `
      : '';
    const brandTypeHtml = item.fonts
      ? `<div class="plate-meta-cell"><span>TYPOGRAPHY</span><strong>${esc([item.fonts.display, item.fonts.body].filter(Boolean).join(' · '))}</strong></div>`
      : '';

    plateContent.innerHTML = `
      <header class="plate-masthead">
        <div class="plate-kicker">${esc(item.seriesCode ? `${item.seriesCode} · ` : '')}${esc(item.kicker || item.year)}</div>
        <h1 class="plate-title">${esc(item.title)}</h1>
        <p class="plate-lead">${esc(item.summary)}</p>
      </header>
      <div class="plate-specimen">
        ${item.coverImage ? `<img src="${esc(item.coverImage)}" alt="${esc(item.title)}" />` : `<canvas id="plate-swiss-canvas" width="960" height="600"></canvas>`}
      </div>
      ${seriesGalleryHtml}
      <div class="plate-body">${(item.body || []).map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="plate-meta-grid">
        <div class="plate-meta-cell"><span>CLIENT / CONTEXT</span><strong>${esc(item.client || 'Ricksmer Studio')}</strong></div>
        <div class="plate-meta-cell"><span>YEAR</span><strong>${esc(item.year || '2026')}</strong></div>
        ${brandTypeHtml}
        <div class="plate-meta-cell"><span>DELIVERABLES</span><strong>${esc(item.deliverables || 'Visual Direction')}</strong></div>
      </div>
    `;
    const swissCanvas = plateContent.querySelector('#plate-swiss-canvas');
    if (swissCanvas) drawSwissEditorialPoster(swissCanvas.getContext('2d'), swissCanvas.width, swissCanvas.height, item);
    plateOverlay.classList.add('is-open');
    plateOverlay.setAttribute('aria-hidden', 'false');
    studio?.pause();
  };

  const closePlate = () => {
    plateOverlay?.classList.remove('is-open');
    plateOverlay?.setAttribute('aria-hidden', 'true');
    if (!isMobilePortrait()) studio?.resume();
  };

  const wirePanelContainer = (el) => {
    if (!el) return;
    el.addEventListener('click', (e) => {
      const seriesWorkThumb = e.target.closest('[data-series-work]');
      if (seriesWorkThumb) {
        e.stopPropagation();
        const [sid, wIdxStr] = seriesWorkThumb.dataset.seriesWork.split(':');
        const series = (data.pubmats || []).find((x) => x.id === sid);
        const work = series?.works?.[parseInt(wIdxStr, 10)];
        if (series) studio?.previewPubmat(series.id, work || null);
        return;
      }
      const cSeriesBtn = e.target.closest('[data-canvas-series]');
      if (cSeriesBtn) {
        canvasSeriesIdx = parseInt(cSeriesBtn.dataset.canvasSeries, 10) || 0;
        canvasIdx = 0;
        const { works } = getEditorialWorks(canvasSeriesIdx);
        rightContentEl.innerHTML = renderCanvasEaselPanel();
        if (works[0]) studio?.flipCanvasSheet(works[0], false);
        return;
      }
      const flipBtn = e.target.closest('[data-canvas-flip]');
      if (flipBtn) {
        const { works } = getEditorialWorks(canvasSeriesIdx);
        if (!works.length) return;
        const delta = parseInt(flipBtn.dataset.canvasFlip, 10);
        canvasIdx = (canvasIdx + delta + works.length) % works.length;
        rightContentEl.innerHTML = renderCanvasEaselPanel();
        studio?.flipCanvasSheet(works[canvasIdx], false);
        return;
      }
      const jumpBtn = e.target.closest('[data-canvas-jump]');
      if (jumpBtn) {
        const { works } = getEditorialWorks(canvasSeriesIdx);
        canvasIdx = parseInt(jumpBtn.dataset.canvasJump, 10) || 0;
        rightContentEl.innerHTML = renderCanvasEaselPanel();
        if (works[canvasIdx]) studio?.flipCanvasSheet(works[canvasIdx], false);
        return;
      }
      const aSeriesBtn = e.target.closest('[data-artifact-series]');
      if (aSeriesBtn) {
        artifactSeriesIdx = parseInt(aSeriesBtn.dataset.artifactSeries, 10) || 0;
        artifactIdx = 0;
        const { series } = getArtifactWorks(artifactSeriesIdx);
        if (series) studio?.setArtifactSeries?.(series);
        rightContentEl.innerHTML = renderArtifactCardsPanel();
        return;
      }
      const swapBtn = e.target.closest('[data-swap-artifact]');
      if (swapBtn) {
        const { works } = getArtifactWorks(artifactSeriesIdx);
        const nextIdx = studio?.swapArtifactCard();
        artifactIdx = typeof nextIdx === 'number' ? nextIdx : (artifactIdx + 1) % Math.max(works.length, 1);
        rightContentEl.innerHTML = renderArtifactCardsPanel();
        return;
      }
      const btn = e.target.closest('[data-open-plate]');
      if (!btn) return;
      const [sec, id] = btn.dataset.openPlate.split(':');
      openPlate(sec, id);
    });
    el.addEventListener('pointerover', (e) => {
      const toolChip = e.target.closest('[data-hover-tool]');
      if (toolChip) {
        studio?.hoverDrawerTool?.(toolChip.dataset.hoverTool);
        return;
      }
      const thumb = e.target.closest('[data-series-work]');
      if (thumb) {
        const [sid, wIdxStr] = thumb.dataset.seriesWork.split(':');
        const series = (data.pubmats || []).find((x) => x.id === sid);
        const work = series?.works?.[parseInt(wIdxStr, 10)];
        if (series) {
          studio?.previewPubmat(series.id, work || null);
          studio?.focusCorkSeries?.(series.id);
        }
        return;
      }
      const btn = e.target.closest('[data-hover-item]');
      if (!btn) return;
      const [sec, id] = btn.dataset.hoverItem.split(':');
      const item = (data[sec] || []).find((x) => x.id === id);
      if (!item) return;
      if (sec === 'pubmats') {
        studio?.previewPubmat(item.id, item.works?.[0] || null);
        studio?.focusCorkSeries?.(item.id);
      }
      if (sec === 'branding') studio?.previewBrandPalette(item);
      if (sec === 'motion') studio?.previewMotion(item);
    });
    el.addEventListener('pointerout', (e) => {
      if (e.target.closest('[data-hover-tool]') && !e.relatedTarget?.closest?.('[data-hover-tool]')) {
        studio?.hoverDrawerTool?.(null);
      }
      const leftPubCard = e.target.closest('[data-hover-item^="pubmats:"]');
      if (leftPubCard && !e.relatedTarget?.closest?.('[data-hover-item^="pubmats:"]')) {
        studio?.focusCorkSeries?.(null);
      }
    });
  };
  wirePanelContainer(leftContentEl);
  wirePanelContainer(rightContentEl);

  studio = initCreativeScene({
    hostEl: document.getElementById('studio-canvas-host'),
    pinsLayerEl: document.getElementById('studio-pins-layer'),
    data,
    drawerTools: CREATIVE_DRAWER_TOOLS,
    modelMode: isStudioModelMode,
    artLayout: data.artLayout || null,
    onSelectRoom: (roomId) => {
      const mIdx = CREATIVE_TOUR_ORDER.findIndex((x) => x.id === roomId);
      if (mIdx >= 0) {
        tourIdx = mIdx;
        if (tourOpen) syncTourUI();
      }
      setTimeout(() => openFocusPanels(roomId), 200);
    },
    onArtifactSwap: (topIdx) => {
      artifactIdx = topIdx;
      if (activeRoom === 'artifacts' && rightContentEl) rightContentEl.innerHTML = renderArtifactCardsPanel();
    },
    onWatchIndexChange: (idx) => {
      if (idx !== watchIdx) {
        watchIdx = idx;
        updateWatchText(true);
      }
    },
    onSafeClick: () => openAuthModal(),
    onThemeChange: (isNight) => {
      document.body.classList.toggle('is-night', !!isNight);
    },
    onModelSelect: (payload) => {
      if (isStudioModelMode && window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'ART_MODEL_SELECT', payload }, '*');
      }
    },
    onModelTransform: (payload) => {
      if (isStudioModelMode && window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'ART_MODEL_TRANSFORM', payload }, '*');
      }
    },
    onDoorPortal: () => {
      portalVeil?.classList.remove('is-cleared');
      portalVeil?.classList.add('is-obsidian', 'is-active');
      setTimeout(() => { window.location.href = devUrl; }, 920);
    },
    onReady: () => {
      if (landingStatusEl) landingStatusEl.textContent = 'STUDIO READY';
      landingActionsEl?.classList.add('is-ready');
    }
  });
  // Keep corkboard sticky note on clean "Peer Notes & Reviews" cover until Peer Reviews section is opened!

  if (isStudioModelMode && window.parent && window.parent !== window) {
    portalVeil?.classList.add('is-cleared');
    document.documentElement.classList.remove('is-portal-entry');
    window.parent.postMessage({ type: 'ART_MODEL_READY', rooms: CREATIVE_ROOMS, camera: studio?.getCameraSnapshot?.() }, '*');
  } else {
    if (initialNight) {
      studio?.setNightMode?.(true, true);
    }
    if (arrivedViaDoor) {
      studio?.playDoorArrival?.();
      const autoStartArtMusic = () => { studio?.ensureAudioPlaying?.(); };
      window.addEventListener('pointerdown', autoStartArtMusic, { once: true });
      requestAnimationFrame(() => {
        setTimeout(() => {
          portalVeil?.classList.remove('is-active');
          portalVeil?.classList.add('is-cleared');
          setTimeout(() => document.documentElement.classList.remove('is-portal-entry'), 1000);
        }, 180);
      });
      evaluateOrientationGate();
    }
    if (initialFocusRoom) {
      setTimeout(() => studio?.focusRoom(initialFocusRoom, true), 120);
    }
  }

  // Listen for live commands from the Unified Studio Editor parent window (both Model & Render sync!)
  window.addEventListener('message', (e) => {
    const msg = e.data;
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'ART_MODEL_SELECT_OBJ') {
      studio?.selectArtObject?.(msg.id);
    } else if (msg.type === 'ART_MODEL_APPLY_LAYOUT') {
      studio?.applyArtLayout?.(msg.artLayout);
      if (msg.selectedId) studio?.selectArtObject?.(msg.selectedId);
    } else if (msg.type === 'ART_MODEL_GET_CAM') {
      window.parent?.postMessage({ type: 'ART_MODEL_CAM_SNAP', purpose: msg.purpose, camera: studio?.getCameraSnapshot?.() }, '*');
    } else if (msg.type === 'ART_MODEL_SET_CAM') {
      studio?.setCameraSnapshot?.(msg.camera);
    } else if (msg.type === 'ART_MODEL_NUDGE') {
      studio?.nudgeArtObject?.(msg.dx || 0, msg.dy || 0, msg.dz || 0);
    }
  });

  // Forward keyboard shortcuts (Ctrl+Z, Ctrl+Y, Ctrl+S, Arrows, 1/2/3, R, 0, Escape) to parent Unified Studio Editor!
  if (isStudioModelMode && window.parent && window.parent !== window) {
    window.addEventListener('keydown', (e) => {
      const mod = e.ctrlKey || e.metaKey;
      const k = e.key.toLowerCase();
      const forward =
        (mod && (k === 'z' || k === 'y' || k === 's')) ||
        (!mod && ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', '1', '2', '3', 'r', '0', 'escape'].includes(k));
      if (!forward) return;
      e.preventDefault();
      window.parent.postMessage({
        type: 'STUDIO_KEY_SHORTCUT',
        key: e.key,
        ctrlKey: e.ctrlKey,
        metaKey: e.metaKey,
        shiftKey: e.shiftKey
      }, '*');
    });
  }

  // =========================================================================
  // Guided Studio Navigator (Bottom Fluid Dock · Upward Expand · Icons + Captions · Heat-Map Ripple!)
  // =========================================================================
  const ART_NAV_ICONS = {
    monograph: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    pubmats: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="7" y="7" width="4" height="5" rx="0.5"/><rect x="13" y="7" width="4" height="4" rx="0.5"/><rect x="7" y="14" width="10" height="3" rx="0.5"/></svg>',
    editorial: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="1.5"/><path d="M9 17l-2 4"/><path d="M15 17l2 4"/><path d="M12 17v4"/></svg>',
    branding: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r="0.8" fill="currentColor"/><circle cx="17.5" cy="10.5" r="0.8" fill="currentColor"/><circle cx="8.5" cy="7.5" r="0.8" fill="currentColor"/><circle cx="6.5" cy="12.5" r="0.8" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.5-.75 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c3.31 0 6-2.69 6-6 0-4.96-4.49-9-10-9z"/></svg>',
    motion: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><polygon points="10 8.5 16 12 10 15.5 10 8.5"/></svg>',
    artifacts: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="14" height="14" rx="2"/><path d="M8 6V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/></svg>',
    stack: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    reviews: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    watch: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="6"/><polyline points="12 9 12 12 14 13.5"/><path d="M9 2h6l1 4H8l1-4z"/><path d="M8 18h8l-1 4H9l-1-4z"/></svg>',
    contact: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>',
    coffee: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/></svg>'
  };

  const CREATIVE_TOUR_ORDER = [
    { id: 'monograph', label: 'Portfolio Book', caption: 'Creative Overview', accent: '#14161c', hint: 'Use left & right arrows to flip spreads.' },
    { id: 'pubmats', label: 'Pubmat Series', caption: 'Pinned Corkboard Stacks', accent: '#2563eb', hint: 'Hover a series to zoom & peel · click to view.' },
    { id: 'editorial', label: 'Posters & Prints', caption: 'Ring-Bound Easel Series', accent: '#d9532f', hint: 'Pick a poster series & flip sheets on the easel.' },
    { id: 'branding', label: 'Brand Systems', caption: 'Color, Type & Logos', accent: '#1f8a5b', hint: 'Hover a brand to fan its logo, fonts & palette.' },
    { id: 'motion', label: 'Motion & Reels', caption: 'Kinetic & WebGL Works', accent: '#e5a928', hint: 'Hover any motion work to preview on the pad.' },
    { id: 'artifacts', label: 'Assets & Cards', caption: 'Game Art & UI Systems', accent: '#be4b6d', hint: 'Pick a card series, then click or swap cards.' },
    { id: 'stack', label: 'Creative Suite', caption: 'Design & Motion Tools', accent: '#0ea5e9', hint: 'Hover any tool chip or card to levitate it.' },
    { id: 'reviews', label: 'Peer Reviews', caption: 'Corkboard Sticky Notes', accent: '#d97706', hint: 'Click notes to preview, or tap + Add Review.' },
    { id: 'contact', label: 'Contact', caption: 'Floating Rubik’s Cube', accent: '#7c3aed', hint: 'Click the floating Rubik’s Cube to email.' },
    { id: 'coffee', label: 'Buy Me a Coffee', caption: 'Studio Espresso', accent: '#b45309', hint: 'Click the espresso button to support the studio.' }
  ];

  const PLAY_ICON_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><polygon points="7,5 19,12 7,19"/></svg>';
  const STOP_ICON_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>';

  const tourPanelEl = document.getElementById('creative-tour-panel');
  const tourListEl = document.getElementById('creative-tour-list');
  const tourCounterEl = document.getElementById('creative-tour-counter');
  const tourTitleEl = document.getElementById('creative-tour-title');
  const tourCaptionEl = document.getElementById('creative-tour-caption');
  const tourIconEl = document.getElementById('creative-tour-icon');
  const tourTriggerEl = document.getElementById('creative-tour-trigger');
  const tourPrevEl = document.getElementById('creative-tour-prev');
  const tourNextEl = document.getElementById('creative-tour-next');
  const tourHintTextEl = document.getElementById('creative-tour-hint-text');
  const tourPlayBtn = document.getElementById('creative-tour-play-btn');
  const tourExitBtn = document.getElementById('creative-tour-exit-btn');
  const cornerSummaryBtn = document.getElementById('creative-corner-summary-btn');
  const artInterstitialEl = document.getElementById('creative-tour-interstitial');
  const artInterstitialKicker = document.getElementById('creative-tour-interstitial-kicker');
  const artInterstitialPhrase = document.getElementById('creative-tour-interstitial-phrase');
  let isArtInterstitialRunning = false;

  const playArtTourInterstitial = (phrase, kicker, onMidpoint) => {
    if (!artInterstitialEl || !window.gsap) {
      onMidpoint?.();
      return;
    }
    if (isArtInterstitialRunning) return;
    isArtInterstitialRunning = true;
    const inner = artInterstitialEl.querySelector('.tour-interstitial-inner');
    if (artInterstitialKicker) artInterstitialKicker.textContent = kicker || '';
    if (artInterstitialPhrase) artInterstitialPhrase.textContent = phrase || '';
    artInterstitialEl.classList.add('is-visible');
    artInterstitialEl.setAttribute('aria-hidden', 'false');

    const gsap = window.gsap;
    gsap.killTweensOf([artInterstitialEl, inner]);
    const tl = gsap.timeline({
      onComplete: () => {
        artInterstitialEl.classList.remove('is-visible');
        artInterstitialEl.setAttribute('aria-hidden', 'true');
        isArtInterstitialRunning = false;
      }
    });
    tl.fromTo(artInterstitialEl, { opacity: 0 }, { opacity: 1, duration: 0.32, ease: 'power2.out' }, 0)
      .fromTo(inner, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.36, ease: 'power3.out' }, 0.06)
      .add(() => { onMidpoint?.(); }, 0.42)
      .to(inner, { opacity: 0, y: -10, duration: 0.32, ease: 'power2.in' }, 1.04)
      .to(artInterstitialEl, { opacity: 0, duration: 0.38, ease: 'power2.inOut' }, 1.12);
  };

  let tourOpen = false;
  let tourIdx = 0;

  // Fluid watery heat-map droplet ripple on Art navigation interactions
  const spawnArtFluidRipple = (originEl, dir = 1) => {
    if (!originEl || !window.gsap) return;
    originEl.classList.remove('is-fluid-pulse');
    void originEl.offsetWidth;
    originEl.classList.add('is-fluid-pulse');
    setTimeout(() => originEl.classList.remove('is-fluid-pulse'), 850);

    const rect = originEl.getBoundingClientRect();
    const ox = rect.left + rect.width * 0.5;
    const oy = rect.top + rect.height * 0.5;
    for (let i = 0; i < 4; i++) {
      const d = document.createElement('span');
      d.className = 'art-fluid-drop';
      d.style.left = `${ox - 7}px`;
      d.style.top = `${oy - 7}px`;
      document.body.appendChild(d);
      window.gsap.fromTo(
        d,
        { opacity: 0.78, scaleX: 1.35, scaleY: 0.72, x: 0, y: 0 },
        {
          opacity: 0,
          scaleX: 0.4,
          scaleY: 1.45,
          x: dir * (24 + i * 14) + (Math.random() - 0.5) * 18,
          y: -14 - Math.random() * 24,
          duration: 0.58 + i * 0.08,
          ease: 'power2.out',
          onComplete: () => d.remove()
        }
      );
    }
  };

  const setCreativeDropdownExpanded = (expanded) => {
    tourPanelEl?.classList.toggle('is-expanded', !!expanded);
    tourTriggerEl?.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  };

  const syncTourUI = () => {
    const item = CREATIVE_TOUR_ORDER[tourIdx] || CREATIVE_TOUR_ORDER[0];
    document.body.classList.toggle('is-tour-active', tourOpen);
    if (tourPlayBtn) {
      tourPlayBtn.innerHTML = `${PLAY_ICON_SVG}<span class="corner-pill-label">Explore</span>`;
      tourPlayBtn.classList.toggle('is-playing', tourOpen);
      tourPlayBtn.setAttribute('aria-label', 'Explore Creative Studio');
      tourPlayBtn.setAttribute('title', 'Explore Creative Studio');
    }
    if (tourCounterEl) {
      tourCounterEl.textContent = `${String(tourIdx + 1).padStart(2, '0')}/${String(CREATIVE_TOUR_ORDER.length).padStart(2, '0')}`;
    }
    if (tourTitleEl && item) tourTitleEl.textContent = item.label;
    if (tourCaptionEl && item) tourCaptionEl.textContent = item.caption;
    if (tourIconEl && item) {
      tourIconEl.innerHTML = ART_NAV_ICONS[item.id] || '';
      tourIconEl.style.color = item.accent;
    }
    if (tourHintTextEl && item) tourHintTextEl.textContent = item.hint;
    tourPanelEl?.classList.toggle('is-open', tourOpen);
    tourPanelEl?.setAttribute('aria-hidden', tourOpen ? 'false' : 'true');
    if (!tourOpen) setCreativeDropdownExpanded(false);

    if (tourListEl) {
      tourListEl.querySelectorAll('.tour-item-btn').forEach((btn, i) => {
        btn.classList.toggle('is-active', tourOpen && i === tourIdx);
      });
    }
  };

  function stopCreativeTour({ closePanel = false, resetIdx = false } = {}) {
    if (closePanel) tourOpen = false;
    if (resetIdx) tourIdx = 0;
    setCreativeDropdownExpanded(false);
    syncTourUI();
  }

  const jumpCreativeTourSection = (idx, dir = 1, srcEl = tourTriggerEl) => {
    const total = CREATIVE_TOUR_ORDER.length;
    tourIdx = ((idx % total) + total) % total;
    tourOpen = true;
    setCreativeDropdownExpanded(false);
    syncTourUI();
    spawnArtFluidRipple(srcEl, dir);
    studio?.focusRoom(CREATIVE_TOUR_ORDER[tourIdx].id);
  };

  if (tourListEl) {
    tourListEl.innerHTML = CREATIVE_TOUR_ORDER.map((item, i) => `
      <button type="button" class="tour-item-btn" data-tour-idx="${i}" style="--tour-accent:${item.accent}">
        <span class="tour-item-icon" aria-hidden="true">${ART_NAV_ICONS[item.id] || ''}</span>
        <span class="tour-item-copy">
          <span class="tour-item-label">${esc(item.label)}</span>
          <span class="tour-item-cap">${esc(item.caption)}</span>
        </span>
        <span class="tour-item-idx">${String(i + 1).padStart(2, '0')}</span>
      </button>
    `).join('');

    tourListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tour-idx]');
      if (!btn) return;
      const picked = parseInt(btn.dataset.tourIdx, 10);
      if (Number.isNaN(picked) || !CREATIVE_TOUR_ORDER[picked]) return;
      jumpCreativeTourSection(picked, picked >= tourIdx ? 1 : -1, tourTriggerEl);
    });
  }

  tourTriggerEl?.addEventListener('click', (e) => {
    e.stopPropagation();
    const next = !tourPanelEl?.classList.contains('is-expanded');
    setCreativeDropdownExpanded(next);
    if (next) spawnArtFluidRipple(tourTriggerEl, 0);
  });

  tourPrevEl?.addEventListener('click', (e) => {
    e.stopPropagation();
    jumpCreativeTourSection(tourIdx - 1, -1, tourPrevEl);
  });

  tourNextEl?.addEventListener('click', (e) => {
    e.stopPropagation();
    jumpCreativeTourSection(tourIdx + 1, 1, tourNextEl);
  });

  document.addEventListener('click', (e) => {
    if (tourOpen && tourPanelEl?.classList.contains('is-expanded') && !tourPanelEl.contains(e.target)) {
      setCreativeDropdownExpanded(false);
    }
  });

  tourPlayBtn?.addEventListener('click', () => {
    if (tourOpen || isArtInterstitialRunning) return;
    playArtTourInterstitial('Exploring the studio…', 'GUIDED STUDIO TOUR', () => {
      if (!activeRoom) {
        jumpCreativeTourSection(0);
      } else {
        const match = CREATIVE_TOUR_ORDER.findIndex((x) => x.id === activeRoom);
        tourIdx = match >= 0 ? match : 0;
        tourOpen = true;
        syncTourUI();
      }
    });
  });

  tourExitBtn?.addEventListener('click', () => {
    if (!tourOpen || isArtInterstitialRunning) return;
    playArtTourInterstitial('Returning to the studio desk…', 'FREE EXPLORATION', () => {
      stopCreativeTour({ closePanel: true, resetIdx: false });
      closeFocusPanels();
    });
  });

  cornerSummaryBtn?.addEventListener('click', () => {
    if (tourOpen) stopCreativeTour({ closePanel: true, resetIdx: false });
    summaryOverlay?.classList.add('is-open');
    summaryOverlay?.setAttribute('aria-hidden', 'false');
    studio?.pause();
  });

  // =========================================================================
  // Landing Quote -> Organic Water / Fluid Droplet Morph into Play Button -> Glide to Corner!
  // =========================================================================
  let isArtLandingMorphing = false;

  const runArtFluidMorph = () => {
    if (isArtLandingMorphing) return;
    studio?.ensureAudioPlaying?.();
    if (isMobilePortrait() || !window.gsap || !landingEl) {
      inStudio = true;
      landingEl?.classList.add('is-hidden');
      evaluateOrientationGate();
      return;
    }
    isArtLandingMorphing = true;
    const gsap = window.gsap;
    const innerEl = document.getElementById('art-landing-inner');
    const tornEl = document.getElementById('art-landing-torn');
    const swatchesEl = document.getElementById('art-landing-swatches');
    const quoteEl = document.getElementById('art-landing-quote');
    const musicCreditEl = document.getElementById('art-music-credit');
    const backdropEl = document.getElementById('art-landing-backdrop');
    const canvas = document.getElementById('art-fluid-canvas');
    const morphBtn = document.getElementById('art-morph-btn');
    const morphSvg = morphBtn?.querySelector('svg');
    const morphLabel = morphBtn?.querySelector('.landing-morph-label');

    // Reveal live 3D Creative Studio right beneath the opaque landing backdrop!
    inStudio = true;
    evaluateOrientationGate();
    landingEl.classList.add('is-morphing');
    if (tourPlayBtn) tourPlayBtn.style.opacity = '0';

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    const cx = W * 0.5;
    const cy = H * 0.5;
    const maxR = Math.hypot(cx, cy) * 1.18;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const targetRect = tourPlayBtn?.getBoundingClientRect();
    const targetDx = targetRect ? (targetRect.left + targetRect.width * 0.5 - cx) : (W * 0.5 - 64);
    const targetDy = targetRect ? (targetRect.top + targetRect.height * 0.5 - cy) : (H * 0.5 - 43);

    // 6 organic satellite liquid droplets that merge via real SVG gooey metaballs into the pill!
    const satDrops = [
      { ang: 0.3, dist: 84, r: 16 },
      { ang: 1.35, dist: 92, r: 13 },
      { ang: 2.4, dist: 78, r: 15 },
      { ang: 3.55, dist: 88, r: 14 },
      { ang: 4.65, dist: 82, r: 12 },
      { ang: 5.55, dist: 94, r: 15 }
    ];

    const fluid = { progress: 0, alpha: 0, phase: 0, gooMerge: 0, gooAlpha: 0, glideT: 0, trailAlpha: 0 };
    let fRaf = null;

    const traceLiquidBlob = (c, ox, oy, baseR, amp, ph, phaseShift = 0) => {
      const steps = 84;
      c.beginPath();
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const wave =
          Math.sin(a * 3 + ph * 2.1 + phaseShift) * 0.46 +
          Math.cos(a * 5 - ph * 1.7 + phaseShift * 1.3) * 0.32 +
          Math.sin(a * 7 + ph * 2.6) * 0.22;
        const r = Math.max(16, baseR + wave * amp);
        const x = ox + Math.cos(a) * r;
        const y = oy + Math.sin(a) * r;
        if (i === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.closePath();
    };

    const renderFluidFrame = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, W, H);
      fluid.phase += 0.055;

      // 1. Contracting full-screen cotton-paper liquid sheet (zero desk flash!)
      if (fluid.alpha > 0.005) {
        const p = fluid.progress;
        const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        const baseR = maxR * (1 - eased) + 22 * eased;
        const wobble = Math.sin(p * Math.PI) * Math.min(52, baseR * 0.24);
        ctx.save();
        ctx.globalAlpha = fluid.alpha;
        traceLiquidBlob(ctx, cx, cy, baseR, wobble, fluid.phase, 0);
        ctx.fillStyle = '#f4efe8';
        ctx.fill();
        ctx.restore();
      }

      // 2. Real Gooey Terracotta Metaball Droplets merging into the [ ▶ Explore ] pill!
      if (fluid.gooAlpha > 0.005) {
        const m = fluid.gooMerge;
        const pull = 1 - Math.pow(1 - m, 3);
        ctx.save();
        ctx.globalAlpha = fluid.gooAlpha;
        ctx.fillStyle = '#d9532f';
        // Center liquid core
        ctx.beginPath();
        ctx.arc(cx, cy, 18 + pull * 8, 0, Math.PI * 2);
        ctx.fill();
        // Satellite drops pulling in & fusing through the goo filter!
        for (let i = 0; i < satDrops.length; i++) {
          const sd = satDrops[i];
          const curDist = sd.dist * (1 - pull) + Math.sin(fluid.phase + i) * 4 * (1 - pull);
          const a = sd.ang + pull * 0.45;
          const dx = cx + Math.cos(a) * curDist;
          const dy = cy + Math.sin(a) * curDist;
          const rad = Math.max(4, sd.r * (1 - pull * 0.45));
          ctx.beginPath();
          ctx.arc(dx, dy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 3. Sticky Gooey Liquid Trail stretching & re-absorbing as the pill glides into the corner!
      if (fluid.trailAlpha > 0.005) {
        const gt = fluid.glideT;
        const bx = cx + targetDx * gt;
        const by = cy + targetDy * gt;
        ctx.save();
        ctx.globalAlpha = fluid.trailAlpha;
        ctx.fillStyle = '#d9532f';
        // Leading pill core + 3 lagging gooey tail droplets that bridge via SVG metaball filter
        const lags = [0, 0.045, 0.095, 0.145];
        const radii = [20, 15, 11, 7];
        for (let i = 0; i < lags.length; i++) {
          const lt = Math.max(0, gt - lags[i]);
          const lx = cx + targetDx * lt;
          const ly = cy + targetDy * lt;
          ctx.beginPath();
          ctx.arc(lx, ly, radii[i], 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    };

    const drawFluid = () => {
      renderFluidFrame();
      fRaf = requestAnimationFrame(drawFluid);
    };

    const tl = gsap.timeline({
      onComplete: () => {
        if (fRaf) cancelAnimationFrame(fRaf);
        ctx?.clearRect(0, 0, W, H);
        if (tourPlayBtn) {
          tourPlayBtn.style.opacity = '';
          tourPlayBtn.classList.add('is-intro-arrived');
          setTimeout(() => tourPlayBtn.classList.remove('is-intro-arrived'), 620);
        }
        landingEl.classList.remove('is-morphing');
        landingEl.classList.add('is-hidden');
        isArtLandingMorphing = false;
      }
    });

    // 1. Fade out "Get to know Ricksmer?", torn strip, swatches & buttons
    tl.to([innerEl, tornEl, swatchesEl].filter(Boolean), { opacity: 0, y: -12, duration: 0.36, ease: 'power2.in' }, 0)
      // 2. Reveal single-line Creative quote interstitial + subtle bottom-left music credit ("Circe by Zak Azoury")
      .to(quoteEl, { opacity: 1, y: '-50%', duration: 0.52, ease: 'power3.out' }, 0.34)
      .to(musicCreditEl, { opacity: 1, y: 0, duration: 0.48, ease: 'power2.out' }, 0.42)
      // 3. Fade quote & credit out cleanly, leaving solid warm cotton backdrop (ZERO desk flash!)
      .to(quoteEl, { opacity: 0, y: '-58%', duration: 0.42, ease: 'power2.in' }, 2.45)
      .to(musicCreditEl, { opacity: 0, y: 6, duration: 0.38, ease: 'power2.in' }, 2.45)
      // 4. Paint full-coverage liquid canvas SYNCHRONOUSLY FIRST, then hide backdrop 2 frames later (mathematically zero flash!)
      .add(() => {
        fluid.alpha = 1;
        fluid.progress = 0;
        renderFluidFrame();
        fRaf = requestAnimationFrame(drawFluid);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (backdropEl) backdropEl.style.opacity = '0';
        }));
      }, 2.86)
      .to(fluid, { progress: 1, duration: 1.08, ease: 'power2.inOut' }, 2.90)
      // 5. Pull 6 gooey terracotta liquid drops together to form the button with organic squash-and-stretch!
      .to(fluid, { gooAlpha: 1, duration: 0.16, ease: 'power2.out' }, 3.66)
      .to(fluid, { gooMerge: 1, duration: 0.44, ease: 'power3.inOut' }, 3.68)
      .to(fluid, { alpha: 0, duration: 0.22, ease: 'power2.out' }, 3.84)
      .fromTo(
        morphBtn,
        { opacity: 0, scaleX: 0.65, scaleY: 1.32 },
        { opacity: 1, scaleX: 1.14, scaleY: 0.88, duration: 0.26, ease: 'power2.out' },
        3.92
      )
      .to(morphBtn, { scaleX: 1, scaleY: 1, duration: 0.34, ease: 'elastic.out(1.1, 0.55)' }, 4.16)
      .to(fluid, { gooAlpha: 0, duration: 0.18, ease: 'power2.out' }, 4.10)
      .to(morphSvg, { opacity: 1, scale: 1, duration: 0.28, ease: 'back.out(2.0)' }, 4.04)
      .to(morphBtn, { paddingLeft: 14, paddingRight: 18, duration: 0.34, ease: 'power3.out' }, 4.18)
      .to(morphLabel, { maxWidth: 96, opacity: 1, marginLeft: 8, duration: 0.34, ease: 'power3.out' }, 4.18)
      // 6. Glide to bottom-right corner with sticky gooey liquid tail + subtle directional stretch!
      .to(fluid, { trailAlpha: 0.92, duration: 0.12, ease: 'power1.out' }, 4.54)
      .to(fluid, { glideT: 1, duration: 0.72, ease: 'power3.inOut' }, 4.56)
      .to(morphBtn, {
        x: targetDx,
        y: targetDy,
        duration: 0.72,
        ease: 'power3.inOut'
      }, 4.56)
      .to(morphBtn, { scaleX: 1.12, scaleY: 0.9, duration: 0.26, ease: 'power1.out' }, 4.62)
      .to(morphBtn, { scaleX: 1, scaleY: 1, duration: 0.3, ease: 'power2.out' }, 4.96)
      .to(fluid, { trailAlpha: 0, duration: 0.18, ease: 'power2.out' }, 5.14)
      .to(morphBtn, { opacity: 0, duration: 0.12, ease: 'power1.out' }, 5.22);
  };

  yesBtn?.addEventListener('click', runArtFluidMorph);
  summaryBtn?.addEventListener('click', () => { summaryOverlay?.classList.add('is-open'); summaryOverlay?.setAttribute('aria-hidden', 'false'); studio?.pause(); });
  summaryBackBtn?.addEventListener('click', () => { summaryOverlay?.classList.remove('is-open'); summaryOverlay?.setAttribute('aria-hidden', 'true'); if (inStudio && !isMobilePortrait()) studio?.resume(); });
  summaryEnterBtn?.addEventListener('click', () => {
    studio?.ensureAudioPlaying?.();
    summaryOverlay?.classList.remove('is-open');
    summaryOverlay?.setAttribute('aria-hidden', 'true');
    const wasInStudio = inStudio;
    inStudio = true;
    landingEl?.classList.add('is-hidden');
    evaluateOrientationGate();
    if (!wasInStudio && !isMobilePortrait()) studio?.playDoorArrival?.();
  });
  summaryDevBtn?.addEventListener('click', () => { window.location.href = devUrl; });

  landscapeSummaryBtn?.addEventListener('click', () => { landscapeGateEl?.classList.remove('is-visible'); summaryOverlay?.classList.add('is-open'); });
  landscapeBackBtn?.addEventListener('click', () => { inStudio = false; landscapeGateEl?.classList.remove('is-visible'); landingEl?.classList.remove('is-hidden'); });

  document.getElementById('studio-home-link')?.addEventListener('click', (e) => { e.preventDefault(); closeFocusPanels(); });
  document.getElementById('topbar-archive-btn')?.addEventListener('click', () => { summaryOverlay?.classList.add('is-open'); summaryOverlay?.setAttribute('aria-hidden', 'false'); studio?.pause(); });

  watchPrevBtn?.addEventListener('click', () => {
    const len = (data.devProjects || []).length;
    if (!len) return;
    watchIdx = (watchIdx - 1 + len) % len;
    studio?.setWatchSlide(watchIdx);
    updateWatchText(true);
  });
  watchNextBtn?.addEventListener('click', () => {
    const len = (data.devProjects || []).length;
    if (!len) return;
    watchIdx = (watchIdx + 1) % len;
    studio?.setWatchSlide(watchIdx);
    updateWatchText(true);
  });
  watchPortalBtn?.addEventListener('click', () => {
    stopCreativeTour({ closePanel: true, resetIdx: true });
    watchPanelEl?.classList.remove('is-open');
    globalBackBtn?.classList.remove('is-visible');
    studio?.openDevDoorPortal();
  });

  tornRailEl?.querySelectorAll('[data-room-nav]').forEach((btn) => {
    btn.addEventListener('click', () => studio?.focusRoom(btn.dataset.roomNav));
  });

  globalBackBtn?.addEventListener('click', closeFocusPanels);
  plateBackBtn?.addEventListener('click', closePlate);

  lbPrevBtn?.addEventListener('click', () => {
    if (spreadIdx <= 0) return;
    spreadIdx--;
    const sp = data.notebookSpreads[spreadIdx];
    studio?.setNotebookSpread(sp.left, sp.right, -1, false);
    updateNotebookButtons();
  });
  lbNextBtn?.addEventListener('click', () => {
    const max = (data.notebookSpreads || []).length - 1;
    if (spreadIdx >= max) return;
    spreadIdx++;
    const sp = data.notebookSpreads[spreadIdx];
    studio?.setNotebookSpread(sp.left, sp.right, 1, false);
    updateNotebookButtons();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (authModal?.classList.contains('is-open')) closeAuthModal();
      else if (plateOverlay?.classList.contains('is-open')) closePlate();
      else if (summaryOverlay?.classList.contains('is-open')) summaryBackBtn?.click();
      else closeFocusPanels();
    }
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootstrap);
else bootstrap();
