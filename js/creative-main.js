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
} from './creative-data.js?v=19';
import { initCreativeScene, CREATIVE_ROOMS, drawSwissEditorialPoster } from './creative-scene.js?v=22';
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
    document.body.classList.toggle('is-gaeo-open', roomId === 'gaeo');
    setAccent(roomId);
    topbarEl?.classList.add('is-receded');
    tornRailEl?.classList.add('is-hidden');
    globalBackBtn?.classList.add('is-visible');
    leftPanelEl?.classList.remove('is-open', 'is-half-screen', 'is-compact-stack');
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
        if (!rightContentEl) return;
        rightContentEl.innerHTML = '';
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
        rightContentEl.appendChild(shell);
      };
      mountArtReviewsPanel();
      studio?.setPeerReviewNote?.(artPeerReviews[artReviewIdx] || null, artReviewIdx, artPeerReviews.length, true);
      rightPanelEl?.classList.add('is-open', 'is-wide-single', 'is-reviews-panel');
      rightPanelEl?.setAttribute('aria-hidden', 'false');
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
    if (artGaeoTimer) { clearTimeout(artGaeoTimer); artGaeoTimer = null; }
    if (activeRoom === 'gaeo') studio?.setArtGaeoMood?.('idle');
    activeRoom = null;
    document.body.classList.remove('is-gaeo-open');
    stopCreativeTour({ closePanel: true, resetIdx: true });
    topbarEl?.classList.remove('is-receded');
    tornRailEl?.classList.remove('is-hidden');
    globalBackBtn?.classList.remove('is-visible');
    leftPanelEl?.classList.remove('is-open', 'is-half-screen', 'is-compact-stack');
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
  if (artPeerReviews.length) {
    studio?.setPeerReviewNote?.(artPeerReviews[0], 0, artPeerReviews.length, true);
  }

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

  // =========================================================================
  // Guided Studio Auto-Tour (Calm Full-Scroll Choreography + Single-Icon Toggle)
  // =========================================================================
  const CREATIVE_TOUR_ORDER = [
    { id: 'monograph', label: 'Portfolio Book', accent: '#14161c' },
    { id: 'pubmats', label: 'Pubmats & Campaigns', accent: '#2563eb' },
    { id: 'editorial', label: 'Editorial & Prints', accent: '#d9532f' },
    { id: 'branding', label: 'Brand Systems', accent: '#1f8a5b' },
    { id: 'motion', label: 'Motion & Reels', accent: '#e5a928' },
    { id: 'artifacts', label: 'Visual Artifacts', accent: '#be4b6d' },
    { id: 'stack', label: 'Creative Suite', accent: '#0ea5e9' },
    { id: 'reviews', label: 'Peer Reviews', accent: '#d97706' },
    { id: 'watch', label: 'Dev Portfolio', accent: '#6366f1' },
    { id: 'contact', label: 'Contact', accent: '#7c3aed' },
    { id: 'coffee', label: 'Buy Me a Coffee', accent: '#b45309' }
  ];

  const PLAY_ICON_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><polygon points="7,5 19,12 7,19"/></svg>';
  const STOP_ICON_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.5"/></svg>';

  const tourPanelEl = document.getElementById('creative-tour-panel');
  const tourListEl = document.getElementById('creative-tour-list');
  const tourCounterEl = document.getElementById('creative-tour-counter');
  const tourPlayBtn = document.getElementById('creative-tour-play-btn');
  const cornerSummaryBtn = document.getElementById('creative-corner-summary-btn');

  let tourOpen = false;
  let tourPlaying = false;
  let tourIdx = 0;
  let tourToken = 0;
  let tourTimers = [];
  let tourScrollTweens = [];

  const clearTourTimers = () => {
    tourTimers.forEach((id) => clearTimeout(id));
    tourTimers = [];
    tourScrollTweens.forEach((tw) => tw?.kill?.());
    tourScrollTweens = [];
  };

  const setCreativeTourBarProgress = (idx, ratio) => {
    const bar = tourListEl?.querySelector(`[data-tour-idx="${idx}"] .tour-item-bar`);
    if (bar) bar.style.transform = `scaleX(${Math.max(0, Math.min(1, ratio))})`;
  };

  const syncTourUI = () => {
    if (tourPlayBtn) {
      tourPlayBtn.innerHTML = tourPlaying ? STOP_ICON_SVG : PLAY_ICON_SVG;
      tourPlayBtn.classList.toggle('is-playing', tourPlaying);
      tourPlayBtn.setAttribute('aria-label', tourPlaying ? 'Stop Guided Tour' : 'Play Guided Tour');
      tourPlayBtn.setAttribute('title', tourPlaying ? 'Stop Guided Tour' : 'Play Guided Tour');
    }
    if (tourCounterEl) {
      tourCounterEl.textContent = `${String(tourIdx + 1).padStart(2, '0')} / ${String(CREATIVE_TOUR_ORDER.length).padStart(2, '0')}`;
    }
    tourPanelEl?.classList.toggle('is-open', tourOpen);
    tourPanelEl?.setAttribute('aria-hidden', tourOpen ? 'false' : 'true');
    document.body.classList.toggle('is-tour-open', tourOpen);

    if (tourListEl) {
      tourListEl.querySelectorAll('.tour-item-btn').forEach((btn, i) => {
        const active = tourOpen && i === tourIdx;
        btn.classList.toggle('is-active', active);
        const bar = btn.querySelector('.tour-item-bar');
        if (bar && !active) bar.style.transform = 'scaleX(0)';
        if (active) btn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
    }
  };

  function stopCreativeTour({ closePanel = false, resetIdx = false } = {}) {
    tourToken++;
    clearTourTimers();
    tourPlaying = false;
    if (closePanel) tourOpen = false;
    if (resetIdx) tourIdx = 0;
    syncTourUI();
  }

  const waitCreativeTour = (ms, token) => new Promise((resolve) => {
    if (token !== tourToken || !tourPlaying) { resolve(false); return; }
    const tid = setTimeout(() => resolve(token === tourToken && tourPlaying), ms);
    tourTimers.push(tid);
  });

  const smoothScrollArtPanel = (el, token) => new Promise((resolve) => {
    if (!el || token !== tourToken || !tourPlaying) { resolve(token === tourToken && tourPlaying); return; }
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
    if (maxScroll <= 18) { resolve(true); return; }
    const dur = Math.min(5.2, Math.max(1.8, maxScroll / 150));
    if (window.gsap) {
      const tw = window.gsap.to(el, {
        scrollTop: maxScroll,
        duration: dur,
        ease: 'sine.inOut',
        onComplete: () => resolve(token === tourToken && tourPlaying)
      });
      tourScrollTweens.push(tw);
    } else {
      el.scrollTo({ top: maxScroll, behavior: 'smooth' });
      const tid = setTimeout(() => resolve(token === tourToken && tourPlaying), dur * 1000);
      tourTimers.push(tid);
    }
  });

  const highlightArtCardCalm = (selector, containerEl) => {
    if (!containerEl) return;
    const card = containerEl.querySelector(selector);
    if (!card) return;
    containerEl.querySelectorAll('.is-active').forEach((el) => el.classList.remove('is-active'));
    card.classList.add('is-active');
    const targetTop = Math.max(0, card.offsetTop - Math.max(40, (containerEl.clientHeight - card.offsetHeight) * 0.35));
    if (window.gsap) {
      const tw = window.gsap.to(containerEl, { scrollTop: targetTop, duration: 0.72, ease: 'power2.out' });
      tourScrollTweens.push(tw);
    } else {
      containerEl.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  const runCreativeTourAt = async (idx) => {
    if (!tourPlaying) return;
    if (idx >= CREATIVE_TOUR_ORDER.length) {
      stopCreativeTour({ closePanel: true, resetIdx: true });
      closeFocusPanels();
      return;
    }

    const token = ++tourToken;
    clearTourTimers();
    tourIdx = idx;
    tourOpen = true;
    syncTourUI();
    setCreativeTourBarProgress(idx, 0.06);

    const step = CREATIVE_TOUR_ORDER[idx];
    if (activeRoom !== step.id) {
      studio?.focusRoom(step.id);
    }

    // 1. Wait for camera flight + 3D prop choreography + panel fade-in to completely settle first
    const settleMs = step.id === 'watch' ? 2400 : 1900;
    if (!(await waitCreativeTour(settleMs, token))) return;
    setCreativeTourBarProgress(idx, 0.18);

    if (step.id === 'monograph') {
      const total = Math.max((data.notebookSpreads || []).length, 1);
      // Let Spread 1 (portrait + overview) settle clearly before turning
      if (!(await waitCreativeTour(2200, token))) return;
      for (let s = 1; s < total; s++) {
        spreadIdx = s;
        const sp = data.notebookSpreads[s];
        if (sp) studio?.setNotebookSpread(sp.left, sp.right, 1, false);
        updateNotebookButtons();
        setCreativeTourBarProgress(idx, 0.18 + (s / total) * 0.78);
        if (!(await waitCreativeTour(2900, token))) return;
      }
      setCreativeTourBarProgress(idx, 1);
      if (!(await waitCreativeTour(900, token))) return;
      runCreativeTourAt(idx + 1);
      return;
    }

    if (step.id === 'pubmats') {
      const list = data.pubmats || [];
      for (let i = 0; i < list.length; i++) {
        const it = list[i];
        studio?.previewPubmat(it.id);
        highlightArtCardCalm(`[data-hover-item="pubmats:${CSS.escape(it.id)}"]`, leftContentEl);
        highlightArtCardCalm(`[data-hover-item="pubmats:${CSS.escape(it.id)}"]`, rightContentEl);
        setCreativeTourBarProgress(idx, 0.18 + ((i + 1) / Math.max(list.length, 1)) * 0.78);
        if (!(await waitCreativeTour(2400, token))) return;
      }
      setCreativeTourBarProgress(idx, 1);
      if (!(await waitCreativeTour(850, token))) return;
      runCreativeTourAt(idx + 1);
      return;
    }

    if (step.id === 'editorial') {
      const list = data.editorial || [];
      for (let i = 0; i < list.length; i++) {
        if (i > 0) {
          canvasIdx = i;
          if (rightContentEl && activeRoom === 'editorial') rightContentEl.innerHTML = renderCanvasEaselPanel();
          studio?.flipCanvasSheet(list[i], false);
          if (!(await waitCreativeTour(1200, token))) return;
        }
        setCreativeTourBarProgress(idx, 0.18 + ((i + 0.65) / Math.max(list.length, 1)) * 0.76);
        if (!(await waitCreativeTour(1900, token))) return;
      }
      if (!(await smoothScrollArtPanel(rightContentEl, token))) return;
      setCreativeTourBarProgress(idx, 1);
      if (!(await waitCreativeTour(850, token))) return;
      runCreativeTourAt(idx + 1);
      return;
    }

    if (step.id === 'branding') {
      const list = data.branding || [];
      for (let i = 0; i < list.length; i++) {
        const it = list[i];
        studio?.previewBrandPalette(it.palette);
        highlightArtCardCalm(`[data-hover-item="branding:${CSS.escape(it.id)}"]`, rightContentEl);
        setCreativeTourBarProgress(idx, 0.18 + ((i + 1) / Math.max(list.length, 1)) * 0.78);
        if (!(await waitCreativeTour(2400, token))) return;
      }
      setCreativeTourBarProgress(idx, 1);
      if (!(await waitCreativeTour(850, token))) return;
      runCreativeTourAt(idx + 1);
      return;
    }

    if (step.id === 'motion') {
      const list = data.motion || [];
      for (let i = 0; i < list.length; i++) {
        const it = list[i];
        studio?.previewMotion(it);
        highlightArtCardCalm(`[data-hover-item="motion:${CSS.escape(it.id)}"]`, rightContentEl);
        setCreativeTourBarProgress(idx, 0.18 + ((i + 1) / Math.max(list.length, 1)) * 0.78);
        if (!(await waitCreativeTour(2400, token))) return;
      }
      setCreativeTourBarProgress(idx, 1);
      if (!(await waitCreativeTour(850, token))) return;
      runCreativeTourAt(idx + 1);
      return;
    }

    if (step.id === 'artifacts') {
      const list = data.artifacts || [];
      const count = Math.max(list.length, 1);
      for (let i = 0; i < count; i++) {
        if (i > 0) {
          const nextIdx = studio?.swapArtifactCard();
          artifactIdx = typeof nextIdx === 'number' ? nextIdx : (artifactIdx + 1) % count;
          if (rightContentEl && activeRoom === 'artifacts') rightContentEl.innerHTML = renderArtifactCardsPanel();
          if (!(await waitCreativeTour(1300, token))) return;
        }
        setCreativeTourBarProgress(idx, 0.18 + ((i + 0.65) / count) * 0.76);
        if (!(await smoothScrollArtPanel(rightContentEl, token))) return;
        if (!(await waitCreativeTour(1900, token))) return;
      }
      setCreativeTourBarProgress(idx, 1);
      if (!(await waitCreativeTour(850, token))) return;
      runCreativeTourAt(idx + 1);
      return;
    }

    if (step.id === 'reviews') {
      if (artPeerReviews.length) {
        for (let i = 0; i < artPeerReviews.length; i++) {
          if (i > 0) {
            artReviewIdx = i;
            studio?.setPeerReviewNote?.(artPeerReviews[i], i, artPeerReviews.length, false);
            if (!(await waitCreativeTour(900, token))) return;
          }
          const cards = rightContentEl?.querySelectorAll('.review-note-card');
          if (cards?.[i]) {
            cards.forEach((c, ci) => c.classList.toggle('is-selected', ci === i));
            cards[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          }
          setCreativeTourBarProgress(idx, 0.2 + ((i + 1) / artPeerReviews.length) * 0.76);
          if (!(await waitCreativeTour(2300, token))) return;
        }
      } else {
        if (!(await smoothScrollArtPanel(rightContentEl, token))) return;
        if (!(await waitCreativeTour(2200, token))) return;
      }
      setCreativeTourBarProgress(idx, 1);
      if (!(await waitCreativeTour(850, token))) return;
      runCreativeTourAt(idx + 1);
      return;
    }

    if (step.id === 'watch') {
      const list = data.devProjects || [];
      for (let i = 0; i < list.length; i++) {
        if (i > 0) {
          watchIdx = i;
          studio?.setWatchSlide(i);
          updateWatchText(true);
        }
        setCreativeTourBarProgress(idx, 0.18 + ((i + 1) / Math.max(list.length, 1)) * 0.78);
        if (!(await waitCreativeTour(2500, token))) return;
      }
      setCreativeTourBarProgress(idx, 1);
      if (!(await waitCreativeTour(900, token))) return;
      runCreativeTourAt(idx + 1);
      return;
    }

    // stack, contact, coffee — calmly scroll any overflowing panel + settle
    setCreativeTourBarProgress(idx, 0.45);
    await Promise.all([
      smoothScrollArtPanel(leftContentEl, token),
      smoothScrollArtPanel(rightContentEl, token)
    ]);
    if (token !== tourToken || !tourPlaying) return;
    setCreativeTourBarProgress(idx, 1);
    if (!(await waitCreativeTour(2400, token))) return;
    runCreativeTourAt(idx + 1);
  };

  if (tourListEl) {
    tourListEl.innerHTML = CREATIVE_TOUR_ORDER.map((item, i) => `
      <button type="button" class="tour-item-btn" data-tour-idx="${i}" style="--tour-accent:${item.accent}">
        <span class="tour-item-swatch" aria-hidden="true"></span>
        <span class="tour-item-label">${esc(item.label)}</span>
        <span class="tour-item-bar" aria-hidden="true"></span>
      </button>
    `).join('');

    tourListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tour-idx]');
      if (!btn) return;
      const picked = parseInt(btn.dataset.tourIdx, 10);
      if (Number.isNaN(picked) || !CREATIVE_TOUR_ORDER[picked]) return;
      // Clicking a section during play STOPS auto-play and focuses that section; pressing Play resumes from here!
      stopCreativeTour({ closePanel: false, resetIdx: false });
      tourIdx = picked;
      tourOpen = true;
      syncTourUI();
      studio?.focusRoom(CREATIVE_TOUR_ORDER[picked].id);
    });
  }

  tourPlayBtn?.addEventListener('click', () => {
    if (tourPlaying) {
      stopCreativeTour({ closePanel: false, resetIdx: false });
      return;
    }
    if (!activeRoom) {
      tourIdx = 0;
    } else {
      const match = CREATIVE_TOUR_ORDER.findIndex((x) => x.id === activeRoom);
      if (match >= 0) tourIdx = match;
    }
    tourOpen = true;
    tourPlaying = true;
    syncTourUI();
    runCreativeTourAt(tourIdx);
  });

  cornerSummaryBtn?.addEventListener('click', () => {
    if (tourPlaying) stopCreativeTour({ closePanel: false, resetIdx: false });
    summaryOverlay?.classList.add('is-open');
    summaryOverlay?.setAttribute('aria-hidden', 'false');
    studio?.pause();
  });

  yesBtn?.addEventListener('click', () => {
    inStudio = true;
    landingEl?.classList.add('is-hidden');
    evaluateOrientationGate();
    if (!isMobilePortrait()) studio?.playDoorArrival?.();
  });
  summaryBtn?.addEventListener('click', () => { summaryOverlay?.classList.add('is-open'); summaryOverlay?.setAttribute('aria-hidden', 'false'); studio?.pause(); });
  summaryBackBtn?.addEventListener('click', () => { summaryOverlay?.classList.remove('is-open'); summaryOverlay?.setAttribute('aria-hidden', 'true'); if (inStudio && !isMobilePortrait()) studio?.resume(); });
  summaryEnterBtn?.addEventListener('click', () => {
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
