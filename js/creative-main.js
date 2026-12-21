/**
 * Ricksmer · Creative Edition — Full Application Controller
 * Wires all 10 3D Art Atelier sections, flippable canvas stand, swappable artifact cards,
 * Summary Notebook (with Portrait Page 1), Rubik's Cube contact, Tools Drawer, Window vista,
 * Buy Me a Coffee mug, Stealth 3D Safe -> Unified Studio Editor, and 3D Door Portal!
 */

import {
  loadCreativeWorkspace,
  resolveDevAtelierUrl,
  resolveUnifiedStudioUrl,
  signInUnifiedStudio,
  CREATIVE_DRAWER_TOOLS
} from './creative-data.js?v=14';
import { initCreativeScene, CREATIVE_ROOMS, drawSwissEditorialPoster } from './creative-scene.js?v=14';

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
  return `
    <button type="button" class="focus-work-card" data-open-plate="${sectionKey}:${esc(item.id)}" data-hover-item="${sectionKey}:${esc(item.id)}" ${extraAttr}>
      <div class="work-card-kicker">${esc(item.kicker || item.year || '')}</div>
      <div class="work-card-title">${esc(item.title)}</div>
      ${swatches}
      <div class="work-card-sub">${esc(item.summary)}</div>
      <div class="work-card-foot">
        <span>${esc(item.client || item.deliverables || 'View Plate')}</span>
        <span>&#8599;</span>
      </div>
    </button>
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
  const data = await loadCreativeWorkspace();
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
  let canvasIdx = 0;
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

  const renderCanvasEaselPanel = () => {
    const list = data.editorial || [];
    const cur = list[canvasIdx % Math.max(list.length, 1)];
    return `
      <div class="focus-header">
        <div class="focus-kicker">EDITORIAL &amp; PRINT PROOFS &middot; ${canvasIdx + 1} / ${list.length}</div>
        <h2 class="focus-title">Editorial &amp; Prints</h2>
        <p class="focus-hint">Flip through print proofs, event posters, and editorial layouts on the studio easel.</p>
      </div>
      <div class="focus-icon-pager">
        <button type="button" class="icon-circle-btn" data-canvas-flip="-1" aria-label="Previous Canvas Sheet">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button type="button" class="icon-circle-btn" data-canvas-flip="1" aria-label="Next Canvas Sheet">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>
      ${cur ? `<div class="focus-card-stack" style="margin-bottom:18px;">${renderCardHtml(cur, 'editorial')}</div>` : ''}
      <div class="focus-card-stack">
        ${list.map((it, i) => `
          <button type="button" class="focus-work-card ${i === canvasIdx ? 'is-active' : ''}" data-canvas-jump="${i}" style="padding:12px 14px;">
            <div class="work-card-kicker">SHEET 0${i + 1} &middot; ${esc(it.year || '2026')}</div>
            <div class="work-card-title" style="margin-bottom:0;font-size:0.9rem;">${esc(it.title)}</div>
          </button>
        `).join('')}
      </div>
    `;
  };

  const renderArtifactCardsPanel = () => {
    const list = data.artifacts || [];
    const cur = list[artifactIdx % Math.max(list.length, 1)];
    return `
      <div class="focus-header">
        <div class="focus-kicker">ARTIFACT CARD STACK &middot; ${(artifactIdx % Math.max(list.length, 1)) + 1} / ${list.length}</div>
        <h2 class="focus-title">Visual Artifacts</h2>
        <p class="focus-hint">Click the 3D card stack or press swap to cycle the front artifact card cleanly to the back.</p>
      </div>
      <div class="focus-icon-pager">
        <button type="button" class="icon-circle-btn" data-swap-artifact="1" aria-label="Swap Top Card to Back">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>
        </button>
      </div>
      ${cur ? `<div class="focus-card-stack">${renderCardHtml(cur, 'artifacts')}</div>` : ''}
    `;
  };

  const openFocusPanels = (roomId) => {
    activeRoom = roomId;
    setAccent(roomId);
    topbarEl?.classList.add('is-receded');
    tornRailEl?.classList.add('is-hidden');
    globalBackBtn?.classList.add('is-visible');
    leftPanelEl?.classList.remove('is-open', 'is-half-screen', 'is-compact-stack');
    rightPanelEl?.classList.remove('is-open', 'is-wide-single', 'is-compact-stack');
    lookbookBarEl?.classList.remove('is-open');
    watchPanelEl?.classList.remove('is-open');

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
          <div class="focus-kicker">CORKBOARD MOODBOARD</div>
          <h2 class="focus-title">Pubmats</h2>
          <p class="focus-hint">Hover a campaign to lift its pinned poster on the corkboard.</p>
        </div>
        <div class="focus-card-stack">${list.slice(0, half).map((it) => renderCardHtml(it, 'pubmats')).join('')}</div>
      `;
      rightContentEl.innerHTML = `
        <div class="focus-header">
          <div class="focus-kicker">VISUAL CAMPAIGNS</div>
          <h2 class="focus-title">Publications</h2>
          <p class="focus-hint">Community campaigns, institutional releases, and startup pitch visuals.</p>
        </div>
        <div class="focus-card-stack">${list.slice(half).map((it) => renderCardHtml(it, 'pubmats')).join('')}</div>
      `;
      leftPanelEl?.classList.add('is-open');
      rightPanelEl?.classList.add('is-open');
      if (list[0]) studio?.previewPubmat(list[0].id);
      return;
    }

    if (roomId === 'stack') {
      const designTools = CREATIVE_DRAWER_TOOLS.filter((t) => t.group === 'DESIGN');
      const motionTools = CREATIVE_DRAWER_TOOLS.filter((t) => t.group === 'MOTION');
      const renderChips = (arr) => `<div class="tool-chip-grid">${arr.map((t) => `<div class="tool-chip"><img src="https://cdn.simpleicons.org/${t.slug}/14161c" alt="" onerror="this.style.display='none'" /><span>${esc(t.name)}</span></div>`).join('')}</div>`;
      leftContentEl.innerHTML = `
        <div class="focus-header">
          <div class="focus-kicker">BACK ROW · DESIGN</div>
          <h2 class="focus-title">Visual Suite</h2>
          <p class="focus-hint">Hover the 3D tool cards inside the open drawer to lift them.</p>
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
      if (data.editorial?.[0]) studio?.flipCanvasSheet(data.editorial[0], true);
      return;
    }

    if (roomId === 'artifacts') {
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
      branding: { kicker: 'PANTONE SWATCH DECK', title: 'Brand Systems', hint: 'Hover a brand system to shift the 3D Pantone fan blades to its palette.', list: data.branding || [] },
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
  };

  const closeFocusPanels = () => {
    if (!activeRoom) return;
    activeRoom = null;
    topbarEl?.classList.remove('is-receded');
    tornRailEl?.classList.remove('is-hidden');
    globalBackBtn?.classList.remove('is-visible');
    leftPanelEl?.classList.remove('is-open', 'is-half-screen', 'is-compact-stack');
    rightPanelEl?.classList.remove('is-open', 'is-wide-single', 'is-compact-stack');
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

    plateContent.innerHTML = `
      <header class="plate-masthead">
        <div class="plate-kicker">${esc(item.kicker || item.year)}</div>
        <h1 class="plate-title">${esc(item.title)}</h1>
        <p class="plate-lead">${esc(item.summary)}</p>
      </header>
      <div class="plate-specimen">
        ${item.coverImage ? `<img src="${esc(item.coverImage)}" alt="${esc(item.title)}" />` : `<canvas id="plate-swiss-canvas" width="960" height="600"></canvas>`}
      </div>
      <div class="plate-body">${(item.body || []).map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <div class="plate-meta-grid">
        <div class="plate-meta-cell"><span>CLIENT / CONTEXT</span><strong>${esc(item.client || 'Ricksmer Studio')}</strong></div>
        <div class="plate-meta-cell"><span>YEAR</span><strong>${esc(item.year || '2026')}</strong></div>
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
      const flipBtn = e.target.closest('[data-canvas-flip]');
      if (flipBtn) {
        const list = data.editorial || [];
        if (!list.length) return;
        const delta = parseInt(flipBtn.dataset.canvasFlip, 10);
        canvasIdx = (canvasIdx + delta + list.length) % list.length;
        rightContentEl.innerHTML = renderCanvasEaselPanel();
        studio?.flipCanvasSheet(list[canvasIdx], false);
        return;
      }
      const jumpBtn = e.target.closest('[data-canvas-jump]');
      if (jumpBtn) {
        const list = data.editorial || [];
        canvasIdx = parseInt(jumpBtn.dataset.canvasJump, 10) || 0;
        rightContentEl.innerHTML = renderCanvasEaselPanel();
        if (list[canvasIdx]) studio?.flipCanvasSheet(list[canvasIdx], false);
        return;
      }
      const swapBtn = e.target.closest('[data-swap-artifact]');
      if (swapBtn) {
        const nextIdx = studio?.swapArtifactCard();
        artifactIdx = typeof nextIdx === 'number' ? nextIdx : (artifactIdx + 1) % Math.max((data.artifacts || []).length, 1);
        rightContentEl.innerHTML = renderArtifactCardsPanel();
        return;
      }
      const btn = e.target.closest('[data-open-plate]');
      if (!btn) return;
      const [sec, id] = btn.dataset.openPlate.split(':');
      openPlate(sec, id);
    });
    el.addEventListener('pointerover', (e) => {
      const btn = e.target.closest('[data-hover-item]');
      if (!btn) return;
      const [sec, id] = btn.dataset.hoverItem.split(':');
      const item = (data[sec] || []).find((x) => x.id === id);
      if (!item) return;
      if (sec === 'pubmats') studio?.previewPubmat(item.id);
      if (sec === 'branding') studio?.previewBrandPalette(item.palette);
      if (sec === 'motion') studio?.previewMotion(item);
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
    onSelectRoom: (roomId) => setTimeout(() => openFocusPanels(roomId), 200),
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
    }
  });

  yesBtn?.addEventListener('click', () => { inStudio = true; landingEl?.classList.add('is-hidden'); evaluateOrientationGate(); });
  summaryBtn?.addEventListener('click', () => { summaryOverlay?.classList.add('is-open'); summaryOverlay?.setAttribute('aria-hidden', 'false'); studio?.pause(); });
  summaryBackBtn?.addEventListener('click', () => { summaryOverlay?.classList.remove('is-open'); summaryOverlay?.setAttribute('aria-hidden', 'true'); });
  summaryEnterBtn?.addEventListener('click', () => { summaryOverlay?.classList.remove('is-open'); summaryOverlay?.setAttribute('aria-hidden', 'true'); inStudio = true; landingEl?.classList.add('is-hidden'); evaluateOrientationGate(); });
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
