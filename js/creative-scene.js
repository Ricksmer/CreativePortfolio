/**
 * 3D Daytime Art Atelier — Balanced Contrast, Studio Furniture & Full Interactive Desk
 * - Balanced mid-tone warm linen/walnut/slate lighting (zero blown-out white, zero crushed black)
 * - Direct front 0° yaw camera, slightly elevated & tilted gently down to show full desk & drawer
 * - Single-panel focus cameras mathematically offset so every item sits centered in the left 60%
 * - New 3D objects: Under-desk Creative Tools Drawer, Buy Me a Coffee Cup + Fly, Floating 3x3x3 Rubik's Cube
 *   (Contact Me), Summary Notebook (with Portrait Page 1), Flippable Canvas Stand (right), Swappable
 *   Visual Artifact Cards (left), Clickable Window Outside Vista, Stealth 3D Safe Box, & Subtle Side Door
 */

import { createCreativeAudio } from './creative-audio.js?v=4';

export const CREATIVE_ROOMS = [
  {
    id: 'pubmats',
    label: 'Pubmats & Campaigns',
    objectName: 'Corkboard Moodboard',
    accent: '#2563eb',
    // Dual panels -> centered at x = 0.56
    cameraPos: [0.56, 1.66, 0.96],
    cameraTarget: [0.56, 1.66, -1.72],
    pinOffset: [0.56, 2.38, -1.68]
  },
  {
    id: 'reviews',
    label: 'Peer Reviews',
    objectName: 'Corkboard Sticky Notes',
    accent: '#d97706',
    // Tucked lower into bottom-right corkboard corner (1.32, 1.17, -1.72); Left 50% panel -> shift -X so notes sit centered in RIGHT 50%!
    cameraPos: [1.02, 1.17, -0.58],
    cameraTarget: [1.04, 1.17, -1.72],
    pinOffset: [1.32, 1.44, -1.66]
  },
  {
    id: 'editorial',
    label: 'Editorial & Prints',
    objectName: 'Canvas Easel Stand',
    accent: '#d9532f',
    // 50/50 split -> shift +X so easel sits centered in LEFT 50%!
    cameraPos: [-0.22, 1.24, 0.36],
    cameraTarget: [-0.22, 1.04, -1.04],
    pinOffset: [-0.56, 1.46, -1.04]
  },
  {
    id: 'artifacts',
    label: 'Visual Artifacts',
    objectName: 'Leaning Artifact Cards',
    accent: '#be4b6d',
    // 50/50 split -> shift +X so leaned cards at (-1.12, -0.60) sit centered in LEFT 50%!
    cameraPos: [-0.80, 1.36, 0.56],
    cameraTarget: [-0.82, 0.94, -0.60],
    pinOffset: [-1.12, 1.22, -0.60]
  },
  {
    id: 'monograph',
    label: 'Summary',
    objectName: 'Creative Summary Notebook',
    accent: '#c98a1e',
    // Zoomed closer over the opened 2-page spread so both portrait & summary text are large and crisp with clean margins!
    cameraPos: [0.0, 1.72, -0.02],
    cameraTarget: [0.0, 0.78, -0.52],
    pinOffset: [0.0, 1.04, -0.52]
  },
  {
    id: 'branding',
    label: 'Brand Systems',
    objectName: 'Pantone Swatch Deck',
    accent: '#1f8a5b',
    // 50/50 split -> shift +X so 8-blade Brand Fan at (-0.76, -0.22) sits centered in LEFT 50%!
    cameraPos: [-0.46, 1.44, 0.56],
    cameraTarget: [-0.48, 0.78, -0.22],
    pinOffset: [-0.76, 0.96, -0.22]
  },
  {
    id: 'motion',
    label: 'Motion & Reels',
    objectName: 'Stylus & Drawing Pad',
    accent: '#6366f1',
    // 50/50 split -> shift +X so pad at (0.72, -0.24) sits centered in LEFT 50%!
    cameraPos: [1.02, 1.52, 0.68],
    cameraTarget: [1.00, 0.78, -0.24],
    pinOffset: [0.72, 1.00, -0.24]
  },
  {
    id: 'stack',
    label: 'Creative Tools',
    objectName: 'Studio Drawer',
    accent: '#0284c7',
    // Dual compact panels -> zoomed out & elevated so all 12 tool cards sit centered & clear!
    cameraPos: [0.0, 2.38, 1.72],
    cameraTarget: [0.0, 0.54, 0.34],
    pinOffset: [0.0, 0.58, 0.10]
  },
  {
    id: 'coffee',
    label: 'Buy Me a Coffee',
    objectName: 'Studio Espresso Mug',
    accent: '#b4693a',
    // 50/50 split -> shift +X so mug at (-1.28, -0.20) sits centered in LEFT 50%!
    cameraPos: [-0.98, 1.24, 0.64],
    cameraTarget: [-1.00, 0.86, -0.20],
    pinOffset: [-1.28, 1.06, -0.20]
  },
  {
    id: 'contact',
    label: 'Contact Me',
    objectName: 'Floating Rubik Cube',
    accent: '#d9532f',
    // Placed where easel used to be (0.86, -0.92); Left half-screen 50% panel -> shift -X so cube sits centered in RIGHT 50%!
    cameraPos: [0.52, 1.32, 0.24],
    cameraTarget: [0.58, 0.98, -0.92],
    pinOffset: [0.86, 1.34, -0.92]
  },
  {
    id: 'watch',
    label: 'Dev Projects',
    objectName: 'Hologram Wristwatch',
    accent: '#6366f1',
    // Bottom-only HUD -> watch dead-centered with enlarged hologram matching Dev Pen scale!
    cameraPos: [1.32, 1.50, 1.62],
    cameraTarget: [1.32, 1.38, -0.44],
    pinOffset: [1.32, 0.98, -0.44]
  }
];

// Direct frontal 0° yaw, tilted gently UP to see above pin board & slightly closer so less floor shows!
const OVERVIEW_CAM_POS = { x: 0.0, y: 2.16, z: 3.34 };
const OVERVIEW_CAM_TARGET = { x: 0.0, y: 1.18, z: -0.82 };

const _imgCache = new Map();
function drawContainImage(ctx, url, x, y, w, h, onReady) {
  if (!url) return false;
  const cached = _imgCache.get(url);
  if (cached === 'error') return false;
  if (cached && cached.complete && cached.naturalWidth > 0) {
    const scale = Math.min(w / cached.naturalWidth, h / cached.naturalHeight);
    const dw = cached.naturalWidth * scale;
    const dh = cached.naturalHeight * scale;
    ctx.drawImage(cached, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    return true;
  }
  if (!cached) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => onReady?.();
    img.onerror = () => _imgCache.set(url, 'error');
    img.src = url;
    _imgCache.set(url, img);
  }
  return false;
}

function drawCoverImage(ctx, url, x, y, w, h, onReady) {
  if (!url) return false;
  const cached = _imgCache.get(url);
  if (cached === 'error') return false;
  if (cached && cached.complete && cached.naturalWidth > 0) {
    const scale = Math.max(w / cached.naturalWidth, h / cached.naturalHeight);
    const dw = cached.naturalWidth * scale;
    const dh = cached.naturalHeight * scale;
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.drawImage(cached, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    ctx.restore();
    return true;
  }
  if (!cached) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => onReady?.();
    img.onerror = () => _imgCache.set(url, 'error');
    img.src = url;
    _imgCache.set(url, img);
  }
  return false;
}

// ============================================================================
// Balanced Mid-Tone Architectural PBR Textures (Subtle Wall Pattern + Warm Wood)
// ============================================================================

function createBalancedEnv(THREE, renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xd8cfc2);
  const sunStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 5),
    new THREE.MeshBasicMaterial({ color: 0xfff3dd, side: THREE.DoubleSide })
  );
  sunStrip.position.set(-5, 4.5, 1.5); sunStrip.lookAt(0, 0, 0); envScene.add(sunStrip);
  const skyBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 6),
    new THREE.MeshBasicMaterial({ color: 0xcbdcf0, side: THREE.DoubleSide })
  );
  skyBounce.position.set(4, 5, 4); skyBounce.lookAt(0, 0, 0); envScene.add(skyBounce);
  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt;
}

// Subtle Architectural Linen-Grid & Plaster Wall (Color + Subtle Bump Relief!)
function createPatternedWallTexture(THREE, maxAniso) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ddd4c6';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle architectural drafting wallpaper grid
  ctx.strokeStyle = 'rgba(110, 96, 80, 0.095)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(104, 90, 74, 0.16)';
  for (let y = 0; y < 512; y += 64) {
    for (let x = 0; x < 512; x += 64) ctx.fillRect(x - 1, y - 1, 2.5, 2.5);
  }
  // Organic lime-plaster stipple & fine vertical linen fibers
  for (let i = 0; i < 6200; i++) {
    const a = 0.018 + Math.random() * 0.032;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(255,250,242,${a})` : `rgba(88,74,58,${a})`;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 1.5 + Math.random() * 3.2, 1.5 + Math.random() * 3.2);
  }
  for (let i = 0; i < 220; i++) {
    ctx.fillStyle = 'rgba(95, 82, 66, 0.03)';
    ctx.fillRect(Math.random() * 512, 0, 1, 512);
  }

  const bc = document.createElement('canvas'); bc.width = 256; bc.height = 256;
  const bctx = bc.getContext('2d');
  bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 5500; i++) {
    const v = 104 + Math.floor(Math.random() * 48);
    bctx.fillStyle = `rgb(${v},${v},${v})`;
    bctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3.2, 2.4);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAniso;

  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(6, 4.5);
  return { map, bumpMap };
}

function createTiledFloorTexture(THREE, maxAniso) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c8bfb1';
  ctx.fillRect(0, 0, 512, 512);
  const step = 256;
  for (let y = 0; y < 512; y += step) {
    for (let x = 0; x < 512; x += step) {
      ctx.fillStyle = ((x / step + y / step) % 2 === 0) ? '#cfc6b8' : '#c6bdb0';
      ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
    }
  }
  ctx.strokeStyle = 'rgba(78, 68, 56, 0.28)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 512; i += step) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createWarmOakTexture(THREE, maxAniso) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 1024, 0);
  g.addColorStop(0, '#c69e6f'); g.addColorStop(0.5, '#d3ae81'); g.addColorStop(1, '#bd9465');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 512);
  // Subtle plank seams + fine oak woodgrain + open wood pores
  for (let p = 1; p < 5; p++) {
    ctx.fillStyle = 'rgba(84, 52, 24, 0.11)';
    ctx.fillRect(0, Math.round((p * 512) / 5), 1024, 2);
  }
  for (let i = 0; i < 360; i++) {
    const y = Math.random() * 512;
    ctx.strokeStyle = i % 3 === 0 ? `rgba(255, 236, 208, ${0.06 + Math.random() * 0.08})` : `rgba(96, 62, 28, ${0.07 + Math.random() * 0.12})`;
    ctx.lineWidth = 0.8 + Math.random() * 2.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(320, y + (Math.random() - 0.5) * 16, 700, y + (Math.random() - 0.5) * 16, 1024, y);
    ctx.stroke();
  }
  for (let i = 0; i < 2400; i++) {
    ctx.fillStyle = 'rgba(84, 52, 24, 0.12)';
    ctx.fillRect(Math.random() * 1024, Math.random() * 512, 6 + Math.random() * 16, 1);
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAniso;

  const bc = document.createElement('canvas'); bc.width = 512; bc.height = 256;
  const bctx = bc.getContext('2d');
  bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 320; i++) {
    const y = Math.random() * 256;
    const v = 96 + Math.floor(Math.random() * 64);
    bctx.strokeStyle = `rgb(${v},${v},${v})`;
    bctx.lineWidth = 1 + Math.random() * 1.8;
    bctx.beginPath(); bctx.moveTo(0, y); bctx.lineTo(512, y + (Math.random() - 0.5) * 6); bctx.stroke();
  }
  const bumpMap = new THREE.CanvasTexture(bc);
  return { map, bumpMap };
}

function createWalnutWoodTexture(THREE, maxAniso) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 0);
  g.addColorStop(0, '#6e4f34'); g.addColorStop(0.5, '#7e5d40'); g.addColorStop(1, '#65462d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 280; i++) {
    const y = Math.random() * 512;
    ctx.strokeStyle = i % 4 === 0 ? 'rgba(218, 178, 134, 0.08)' : `rgba(42, 24, 12, ${0.09 + Math.random() * 0.14})`;
    ctx.lineWidth = 0.8 + Math.random() * 2.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + (Math.random() - 0.5) * 14, 340, y + (Math.random() - 0.5) * 14, 512, y);
    ctx.stroke();
  }
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAniso;

  const bc = document.createElement('canvas'); bc.width = 256; bc.height = 256;
  const bctx = bc.getContext('2d');
  bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 220; i++) {
    const y = Math.random() * 256;
    const v = 90 + Math.floor(Math.random() * 72);
    bctx.strokeStyle = `rgb(${v},${v},${v})`;
    bctx.beginPath(); bctx.moveTo(0, y); bctx.lineTo(256, y + (Math.random() - 0.5) * 4); bctx.stroke();
  }
  const bumpMap = new THREE.CanvasTexture(bc);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  return { map, bumpMap };
}

function createWovenFabricTexture(THREE, maxAniso, baseHex, weaveDark, weaveLight, rep = 4) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex; ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? weaveDark : weaveLight;
    ctx.fillRect(0, y, 256, 1.5);
  }
  for (let x = 0; x < 256; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? weaveDark : weaveLight;
    ctx.fillRect(x, 0, 1.5, 256);
  }
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(rep, rep);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = maxAniso;
  const bumpMap = new THREE.CanvasTexture(c);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(rep, rep);
  return { map, bumpMap };
}

function hexLuminance(hex = '#2563eb') {
  const clean = String(hex).replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  if (full.length !== 6) return 0.35;
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Vibrant Colorful Editorial Top Cover Sheet for Corkboard Series Stacks (ONLY Big Bold Title + Subtitle!)
function drawCorkSeriesCover(ctx, w, h, series, idx) {
  const fallbackColors = ['#2563eb', '#d97706', '#0f5c49', '#059669'];
  const pal = Array.isArray(series?.palette) && series.palette.length ? series.palette : [fallbackColors[idx % 4], '#e5a928'];
  const baseColor = pal[0] || fallbackColors[idx % 4];
  const accentColor = pal[1] || '#f59e0b';
  const accentThird = pal[2] || '#ffffff';
  const isLightBg = hexLuminance(baseColor) > 0.58;
  const primaryInk = isLightBg ? '#111318' : '#ffffff';
  const subInk = isLightBg ? 'rgba(17, 19, 24, 0.78)' : 'rgba(255, 255, 255, 0.86)';

  // Rich colorful themed card background with soft studio lighting gradient
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, baseColor);
  grad.addColorStop(1, baseColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle tonal depth vignette & warm paper grain
  const shade = ctx.createLinearGradient(0, 0, 0, h);
  shade.addColorStop(0, 'rgba(255, 255, 255, 0.14)');
  shade.addColorStop(0.55, 'rgba(0, 0, 0, 0.02)');
  shade.addColorStop(1, 'rgba(0, 0, 0, 0.22)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.055)' : 'rgba(0,0,0,0.045)';
    ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }

  // Crisp graphic color block accent in bottom-right corner
  ctx.save();
  ctx.globalAlpha = 0.24;
  ctx.fillStyle = accentColor;
  ctx.beginPath();
  ctx.arc(w - 58, h - 54, 108, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = accentThird;
  ctx.fillRect(28, 28, w - 56, 12);
  ctx.restore();

  // Subtle editorial border
  ctx.strokeStyle = isLightBg ? 'rgba(17, 19, 24, 0.22)' : 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, w - 40, h - 40);

  // BIG BOLD SERIES TITLE (Cleanly auto-wrapped, high legibility!)
  const rawTitle = String(series?.title || 'Campaign Series')
    .replace(/\s*Series\s*$/i, '')
    .trim();
  ctx.fillStyle = primaryInk;
  ctx.font = '800 48px "Plus Jakarta Sans", sans-serif';
  const words = rawTitle.split(/\s+/);
  const titleLines = [];
  let line = '';
  const maxW = w - 84;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxW && line) {
      titleLines.push(line);
      line = words[i];
    } else {
      line = test;
    }
  }
  if (line) titleLines.push(line);

  const lineH = 56;
  const startY = Math.round(h * 0.44 - ((titleLines.length - 1) * lineH) * 0.42);
  titleLines.slice(0, 4).forEach((ln, li) => {
    ctx.fillText(ln, 42, startY + li * lineH);
  });

  // Crisp divider line between Title and Subtitle
  const divY = startY + Math.min(titleLines.length, 4) * lineH + 14;
  ctx.fillStyle = accentColor;
  ctx.fillRect(42, divY, 72, 6);

  // Clean Bold SUBTITLE ONLY (no extra clutter!)
  const subtitle = String(series?.subtitle || series?.client || 'Visual Series').trim();
  ctx.fillStyle = subInk;
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  const subWords = subtitle.split(/\s+/);
  let subLine = '';
  let subY = divY + 42;
  for (let i = 0; i < subWords.length; i++) {
    const test = subLine ? `${subLine} ${subWords[i]}` : subWords[i];
    if (ctx.measureText(test).width > maxW && subLine) {
      ctx.fillText(subLine, 42, subY);
      subLine = subWords[i];
      subY += 30;
    } else {
      subLine = test;
    }
  }
  if (subLine) ctx.fillText(subLine, 42, subY);
}

// 8 Distinct Brand Systems Swatch Fan Strips (NO Repeating Fonts!)
// idx 7 (TOP): Brand Logo | idx 6: 2 Fonts Used | idx 5: Logo Pattern | idx 4: Moodboard Photo | idx 3..0: Color Palette
function drawBrandStripCanvas(ctx, w, h, hex, brand, bladeIdx, onReady) {
  const pal = Array.isArray(brand?.palette) && brand.palette.length
    ? brand.palette
    : ['#2563eb', '#d9532f', '#1f8a5b', '#e5a928'];
  const c0 = pal[0] || '#2563eb';
  const c1 = pal[1] || c0;
  const mark = String(brand?.logoMark || String(brand?.title || 'RC').slice(0, 3).toUpperCase()).trim();

  ctx.clearRect(0, 0, w, h);

  // STRIP 1 (TOP, idx === 7): BRAND LOGO STRIP
  if (bladeIdx === 7) {
    ctx.fillStyle = '#fbf8f2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = c0;
    ctx.fillRect(0, 0, 14, h);

    // Draw actual brand logo image cleanly on the right/center area (or bold typographic emblem)
    const hasLogo = brand?.coverImage
      ? drawContainImage(ctx, brand.coverImage, 26, 10, w * 0.44, h - 20, onReady)
      : false;
    if (!hasLogo) {
      ctx.fillStyle = c0;
      ctx.fillRect(28, 16, 128, h - 32);
      ctx.fillStyle = hexLuminance(c0) > 0.58 ? '#111318' : '#ffffff';
      ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(mark.slice(0, 6), 92, h / 2 + 1);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
    }
    ctx.fillStyle = '#6c7280';
    ctx.font = '700 12px "Space Mono", monospace';
    ctx.fillText('01 · BRAND LOGO', Math.round(w * 0.51), 32);
    ctx.fillStyle = '#14161c';
    ctx.font = '800 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(String(brand?.title || 'Brand Identity').split('·')[0].trim().slice(0, 16), Math.round(w * 0.51), 62);
    ctx.fillStyle = c0;
    ctx.font = '700 13px "Space Mono", monospace';
    ctx.fillText(mark.slice(0, 12), Math.round(w * 0.51), 86);
  }
  // STRIP 2 (idx === 6): 2 FONTS USED (Display + Body — Shown Once, Never Repeated!)
  else if (bladeIdx === 6) {
    ctx.fillStyle = '#f8f4ec';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = c1;
    ctx.fillRect(0, 0, 12, h);

    const fDisp = String(brand?.fonts?.display || 'Instrument Serif').slice(0, 18);
    const fBody = String(brand?.fonts?.body || 'Plus Jakarta Sans').slice(0, 18);

    // Left Half: Font 1 (Display)
    ctx.fillStyle = '#14161c';
    ctx.font = '800 34px "Instrument Serif", Georgia, serif';
    ctx.fillText('Aa', 24, 52);
    ctx.fillStyle = '#64748b';
    ctx.font = '700 11px "Space Mono", monospace';
    ctx.fillText('DISPLAY', 76, 30);
    ctx.fillStyle = '#14161c';
    ctx.font = '700 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(fDisp.slice(0, 13), 76, 52);

    // Center Divider
    ctx.fillStyle = 'rgba(20, 22, 28, 0.16)';
    ctx.fillRect(Math.round(w * 0.52), 16, 2, h - 32);

    // Right Half: Font 2 (Body)
    const rx = Math.round(w * 0.56);
    ctx.fillStyle = c0;
    ctx.font = '700 30px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Aa', rx, 52);
    ctx.fillStyle = '#64748b';
    ctx.font = '700 11px "Space Mono", monospace';
    ctx.fillText('BODY', rx + 46, 30);
    ctx.fillStyle = '#14161c';
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(fBody.slice(0, 12), rx + 46, 52);

    ctx.fillStyle = '#6c7280';
    ctx.font = '700 11px "Space Mono", monospace';
    ctx.fillText('02 · TYPOGRAPHY PAIR (DISPLAY + BODY)', 24, 88);
  }
  // STRIP 3 (idx === 5): REPEATED LOGO MARK PATTERN STRIP
  else if (bladeIdx === 5) {
    ctx.fillStyle = c0;
    ctx.fillRect(0, 0, w, h);
    const ink = hexLuminance(c0) > 0.58 ? '#111318' : '#ffffff';
    ctx.save();
    ctx.translate(w * 0.5, h * 0.5);
    ctx.rotate(-0.22);
    ctx.fillStyle = ink;
    ctx.font = '800 22px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const token = mark.slice(0, 5) || 'RC';
    for (let row = -3; row <= 3; row++) {
      for (let col = -4; col <= 4; col++) {
        ctx.globalAlpha = (row + col) % 2 === 0 ? 0.36 : 0.16;
        ctx.fillText(token, col * 74 + (row % 2) * 34, row * 34);
      }
    }
    ctx.restore();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    // Crisp small badge so user immediately recognizes the pattern strip
    ctx.fillStyle = 'rgba(17, 19, 24, 0.72)';
    ctx.fillRect(w - 122, h - 30, 112, 22);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 11px "Space Mono", monospace';
    ctx.fillText('03 · PATTERN', w - 112, h - 15);
  }
  // STRIP 4 (idx === 4): RELATED MOODBOARD PHOTO STRIP (Real Image, NOT Plain Color!)
  else if (bladeIdx === 4) {
    ctx.fillStyle = '#1b1f27';
    ctx.fillRect(0, 0, w, h);
    const moodUrl = brand?.moodImage || brand?.coverImage || '';
    const drewMood = moodUrl ? drawCoverImage(ctx, moodUrl, 0, 0, w, h, onReady) : false;
    if (!drewMood) {
      // Soft atmospheric photographic gradient fallback while loading
      const mg = ctx.createLinearGradient(0, 0, w, h);
      mg.addColorStop(0, c0);
      mg.addColorStop(0.55, c1);
      mg.addColorStop(1, '#14161c');
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.fillStyle = 'rgba(12, 14, 20, 0.72)';
    ctx.fillRect(w - 134, h - 30, 124, 22);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 11px "Space Mono", monospace';
    ctx.fillText('04 · MOODBOARD', w - 124, h - 15);
  }
  // STRIPS 5–8 (idx === 3, 2, 1, 0): PURE COLOR PALETTE SWATCH STRIPS
  else {
    const colorSlot = 3 - bladeIdx;
    const swatchHex = pal[colorSlot % pal.length] || hex || '#2563eb';
    const isLight = hexLuminance(swatchHex) > 0.62;
    ctx.fillStyle = swatchHex;
    ctx.fillRect(0, 0, w, h);

    // Subtle matte finish sheen + clean color tag on the right edge (visible when fanned!)
    ctx.fillStyle = isLight ? 'rgba(17, 19, 24, 0.86)' : 'rgba(255, 255, 255, 0.94)';
    ctx.font = '800 22px "Space Mono", monospace';
    ctx.fillText(String(swatchHex).toUpperCase(), w - 132, h * 0.56);
    ctx.fillStyle = isLight ? 'rgba(17, 19, 24, 0.56)' : 'rgba(255, 255, 255, 0.68)';
    ctx.font = '700 11px "Space Mono", monospace';
    ctx.fillText(`COLOR 0${colorSlot + 1}`, w - 132, h * 0.56 + 22);
  }

  ctx.strokeStyle = 'rgba(20, 22, 28, 0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, w - 2, h - 2);
}

function createCorkTexture(THREE, maxAniso) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#a87645';
  ctx.fillRect(0, 0, 512, 512);
  const tones = ['#8f5e32', '#bc8b57', '#7a4e26', '#c69864', '#6d441f'];
  for (let i = 0; i < 9000; i++) {
    ctx.fillStyle = tones[i % tones.length];
    ctx.globalAlpha = 0.28 + Math.random() * 0.42;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2 + Math.random() * 4, 1.5 + Math.random() * 3.5);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.4, 1.6);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

// Balanced Mid-Slate Cutting Mat (Not harsh pitch black!)
function createCuttingMatTexture(THREE, maxAniso) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#363e45';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = 'rgba(226, 238, 234, 0.44)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(28, 28, 968, 456);

  ctx.strokeStyle = 'rgba(218, 232, 228, 0.16)';
  ctx.lineWidth = 1;
  for (let x = 28; x <= 996; x += 22) {
    ctx.beginPath(); ctx.moveTo(x, 28); ctx.lineTo(x, 484); ctx.stroke();
  }
  for (let y = 28; y <= 484; y += 22) {
    ctx.beginPath(); ctx.moveTo(28, y); ctx.lineTo(996, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(232, 244, 240, 0.28)';
  ctx.lineWidth = 1.4;
  for (let x = 28; x <= 996; x += 110) {
    ctx.beginPath(); ctx.moveTo(x, 28); ctx.lineTo(x, 484); ctx.stroke();
  }
  for (let y = 28; y <= 484; y += 110) {
    ctx.beginPath(); ctx.moveTo(28, y); ctx.lineTo(996, y); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(232, 244, 240, 0.52)';
  ctx.font = '600 11px monospace';
  for (let i = 0; i <= 8; i++) ctx.fillText(String(i * 5), 24 + i * 110, 498);
  ctx.fillText('A2 ARCHITECTURAL CUTTING MAT · CM', 36, 20);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

// Live Animated Daytime Outdoor Cebu Hills & Garden Vista Through Window!
function lerpHexColor(a, b, t) {
  const ct = Math.max(0, Math.min(1, t));
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ar = (pa >> 16) & 255, ag = (pa >> 8) & 255, ab = pa & 255;
  const br = (pb >> 16) & 255, bg = (pb >> 8) & 255, bb = pb & 255;
  const r = Math.round(ar + (br - ar) * ct);
  const g = Math.round(ag + (bg - ag) * ct);
  const bl = Math.round(ab + (bb - ab) * ct);
  return `rgb(${r},${g},${bl})`;
}

function triLerpHex(dayHex, sunsetHex, nightHex, p) {
  if (p <= 0.5) return lerpHexColor(dayHex, sunsetHex, p * 2);
  return lerpHexColor(sunsetHex, nightHex, (p - 0.5) * 2);
}

function createLiveWindowScenery(THREE, maxAniso) {
  // 256x512 canvas with 0.5 logical scale -> 4x lighter GPU texture uploads with identical crisp visuals!
  const c = document.createElement('canvas'); c.width = 256; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.scale(0.5, 0.5);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAniso, 4);

  const stars = Array.from({ length: 48 }, (_, i) => ({
    x: 90 + ((i * 73) % 332),
    y: 190 + ((i * 97) % 360),
    r: 1.4 + (i % 3) * 0.9,
    tw: i * 0.9
  }));

  const draw = (t = 0, phase = 0, timeBoost = 0) => {
    const p = Math.max(0, Math.min(1, phase));

    // Smooth Day -> Golden Coral Sunset -> Deep Midnight Sky
    const sky = ctx.createLinearGradient(0, 140, 0, 740);
    sky.addColorStop(0.0, triLerpHex('#4a96e0', '#364685', '#080d1d', p));
    sky.addColorStop(0.45, triLerpHex('#88c3f5', '#c86662', '#131d38', p));
    sky.addColorStop(0.82, triLerpHex('#d9eefc', '#f5a15c', '#203052', p));
    sky.addColorStop(1.0, triLerpHex('#f2f6e4', '#fde09b', '#27385c', p));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 512, 1024);

    // Twinkling stars fade in clearly across the visible window sky as night arrives
    const starAlpha = Math.max(0, (p - 0.44) / 0.56);
    if (starAlpha > 0.01) {
      stars.forEach((s) => {
        const tw = 0.55 + Math.sin(t * 2.6 + s.tw) * 0.45;
        ctx.fillStyle = `rgba(235, 244, 255, ${(starAlpha * tw * 0.95).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      });
    }

    // Radiant Sun centered cleanly inside the visible upper window sky! Arcs down behind the hills as time passes!
    const sunProgress = Math.min(1, p / 0.65);
    const sunAlpha = Math.max(0, 1 - Math.max(0, (p - 0.45) / 0.22));
    if (sunAlpha > 0.01) {
      const sx = 238 - sunProgress * 72;
      const sy = 355 + sunProgress * 310;
      const haloR = 132 + Math.sin(t * 1.4) * 6;
      const sunHalo = ctx.createRadialGradient(sx, sy, 22, sx, sy, haloR);
      sunHalo.addColorStop(0.0, `rgba(255, 248, 200, ${(0.96 * sunAlpha).toFixed(3)})`);
      sunHalo.addColorStop(0.36, p < 0.32
        ? `rgba(255, 218, 118, ${(0.58 * sunAlpha).toFixed(3)})`
        : `rgba(255, 138, 68, ${(0.68 * sunAlpha).toFixed(3)})`);
      sunHalo.addColorStop(1.0, 'rgba(255, 180, 96, 0)');
      ctx.fillStyle = sunHalo;
      ctx.beginPath(); ctx.arc(sx, sy, haloR, 0, Math.PI * 2); ctx.fill();

      // Crisp warm golden sun disc
      ctx.fillStyle = lerpHexColor('#fff4b8', '#ff8c42', sunProgress);
      ctx.globalAlpha = sunAlpha;
      ctx.beginPath(); ctx.arc(sx, sy, 38, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Luminous Crescent Moon rises smoothly up into the center-upper window sky as night falls!
    const moonProgress = Math.max(0, Math.min(1, (p - 0.40) / 0.60));
    if (moonProgress > 0.01) {
      const mx = 285 - moonProgress * 44;
      const my = 620 - moonProgress * 272;
      const moonHalo = ctx.createRadialGradient(mx, my, 16, mx, my, 125);
      moonHalo.addColorStop(0.0, `rgba(219, 234, 254, ${(0.58 * moonProgress).toFixed(3)})`);
      moonHalo.addColorStop(0.48, `rgba(147, 197, 253, ${(0.22 * moonProgress).toFixed(3)})`);
      moonHalo.addColorStop(1.0, 'rgba(147, 197, 253, 0)');
      ctx.fillStyle = moonHalo;
      ctx.beginPath(); ctx.arc(mx, my, 125, 0, Math.PI * 2); ctx.fill();

      ctx.save();
      ctx.globalAlpha = moonProgress;
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.arc(mx, my, 34, 0, Math.PI * 2); ctx.fill();
      // Cutout crescent shadow matching night sky
      ctx.fillStyle = triLerpHex('#364685', '#131d38', '#0f172e', p);
      ctx.beginPath(); ctx.arc(mx + 14, my - 8, 28, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Drifting clouds (accelerate smoothly during passing-time transition!)
    const drift = ((t * 8) + timeBoost * 240) % 680;
    const cloudCol = triLerpHex('#ffffff', '#ffd5b8', '#33466b', p);
    const cloudOp = 0.86 - p * 0.45;
    const drawCloud = (cx, cy, r) => {
      const x = ((cx + drift) % 680) - 80;
      const cg = ctx.createRadialGradient(x, cy, r * 0.1, x, cy, r);
      cg.addColorStop(0, cloudCol);
      cg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.save();
      ctx.globalAlpha = cloudOp;
      ctx.fillStyle = cg;
      ctx.beginPath(); ctx.arc(x, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };
    drawCloud(80, 220, 92); drawCloud(180, 240, 80); drawCloud(400, 320, 110); drawCloud(520, 190, 72);

    // Distant mountain ridge
    ctx.fillStyle = triLerpHex('#6e9891', '#5a4d66', '#1a253d', p);
    ctx.beginPath();
    ctx.moveTo(0, 620); ctx.quadraticCurveTo(140, 535, 290, 595); ctx.quadraticCurveTo(410, 635, 512, 565);
    ctx.lineTo(512, 1024); ctx.lineTo(0, 1024); ctx.closePath(); ctx.fill();

    // Mid-distance hills
    ctx.fillStyle = triLerpHex('#5c8c58', '#46414b', '#141f31', p);
    ctx.beginPath();
    ctx.moveTo(0, 700); ctx.quadraticCurveTo(180, 640, 360, 690); ctx.quadraticCurveTo(460, 715, 512, 668);
    ctx.lineTo(512, 1024); ctx.lineTo(0, 1024); ctx.closePath(); ctx.fill();

    // Gliding birds (fade out after sunset)
    if (p < 0.65) {
      ctx.strokeStyle = `rgba(42, 66, 94, ${(0.55 * (1 - p / 0.65)).toFixed(3)})`;
      ctx.lineWidth = 2.5;
      for (let b = 0; b < 3; b++) {
        const bx = ((120 + b * 70 + t * (16 + b * 3)) % 560) - 24;
        const by = 290 + b * 28 + Math.sin(t * 2.2 + b) * 6;
        const wing = Math.sin(t * 6.5 + b * 1.4) * 5;
        ctx.beginPath();
        ctx.moveTo(bx - 10, by - wing); ctx.quadraticCurveTo(bx - 4, by - 5, bx, by);
        ctx.quadraticCurveTo(bx + 4, by - 5, bx + 10, by - wing);
        ctx.stroke();
      }
    }

    // Swaying lush foreground botanical trees & leaves
    const sway = Math.sin(t * 1.1) * 8;
    const layers = [
      { col: triLerpHex('#4a7a42', '#343638', '#111c29', p), pts: [[40, 790, 78], [140, 820, 66], [260, 860, 74], [380, 810, 70], [480, 780, 82]] },
      { col: triLerpHex('#386334', '#26282b', '#0c1420', p), pts: [[80, 880, 72], [210, 910, 78], [340, 890, 74], [450, 900, 80]] },
      { col: triLerpHex('#79ad55', '#544a42', '#192a3d', p), pts: [[55, 740, 42], [150, 768, 38], [390, 756, 44], [460, 728, 38]] },
      { col: triLerpHex('#a4ca6d', '#8c694b', '#233b56', p), pts: [[64, 724, 24], [160, 754, 22], [405, 742, 26], [468, 714, 22]] }
    ];
    layers.forEach((L, li) => {
      ctx.fillStyle = L.col;
      L.pts.forEach(([px, py, pr], pi) => {
        ctx.beginPath();
        ctx.arc(px + sway * (0.4 + li * 0.25) * (pi % 2 === 0 ? 1 : -0.7), py, pr, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    // Sunlit/Moonlit tree branch peeking in at top-left
    ctx.fillStyle = triLerpHex('#4e8442', '#333638', '#101b29', p);
    [[24, 420, 46], [76, 446, 38], [116, 472, 28], [46, 488, 34]].forEach(([px, py, pr], i) => {
      ctx.beginPath(); ctx.arc(px + sway * (0.7 + i * 0.1), py, pr, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = triLerpHex('#92be5e', '#755c48', '#1d324a', p);
    [[42, 412, 20], [88, 440, 16]].forEach(([px, py, pr]) => {
      ctx.beginPath(); ctx.arc(px + sway * 0.9, py, pr, 0, Math.PI * 2); ctx.fill();
    });

    tex.needsUpdate = true;
  };
  draw(0, 0, 0);
  return { texture: tex, render: draw };
}

// ============================================================================
// Crisp Swiss-Editorial Poster & Summary Notebook Renderers (Zero AI Art!)
// ============================================================================

export function drawSwissEditorialPoster(ctx, w, h, item, onImageReady) {
  const pal = item?.palette?.length >= 3 ? item.palette : ['#2563eb', '#d9532f', '#e5a928', '#1f8a5b'];
  ctx.fillStyle = '#f9f5ed';
  ctx.fillRect(0, 0, w, h);

  const pad = Math.round(w * 0.065);
  const iw = w - pad * 2;
  const ih = h - pad * 2;

  if (item?.coverImage) {
    ctx.fillStyle = '#efe9de';
    ctx.fillRect(pad, pad, iw, ih);
    const drew = drawContainImage(ctx, item.coverImage, pad, pad, iw, ih, onImageReady);
    if (drew) {
      ctx.strokeStyle = 'rgba(20, 22, 28, 0.14)';
      ctx.lineWidth = 2;
      ctx.strokeRect(pad, pad, iw, ih);
      return;
    }
  }

  const motif = item?.motif || 'bauhaus';
  const headerH = Math.round(ih * 0.24);
  const gridY = pad + headerH;
  const gridH = ih - headerH - Math.round(ih * 0.12);

  ctx.fillStyle = '#14161c';
  ctx.textAlign = 'left';
  ctx.font = `800 ${Math.round(w * 0.105)}px "Plus Jakarta Sans", sans-serif`;
  const bigWord = motif === 'gdgoc' ? 'GDGoC'
    : motif === 'cmap' ? 'CMAP'
    : motif === 'dost' ? 'DOST VII'
    : motif === 'butilense' ? 'BUTILENSE'
    : motif === 'sarismart' ? 'SARISMART'
    : motif === 'klaro' ? 'KLARO'
    : motif === 'kinetic' ? 'MOTION'
    : (item?.title || 'ARCHIVE').split(' ')[0].toUpperCase().slice(0, 9);
  ctx.fillText(bigWord, pad, pad + Math.round(w * 0.10));

  ctx.fillStyle = 'rgba(20, 22, 28, 0.58)';
  ctx.font = `700 ${Math.round(w * 0.032)}px monospace`;
  ctx.fillText((item?.kicker || 'SWISS EDITION · 2026').slice(0, 34), pad, pad + Math.round(w * 0.145));

  ctx.strokeStyle = 'rgba(20, 22, 28, 0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(pad, gridY - 8); ctx.lineTo(w - pad, gridY - 8); ctx.stroke();

  const cols = 3, rows = 3;
  const cw = iw / cols, ch = gridH / rows;
  const seedBase = (item?.id || 'seed').split('').reduce((acc, ch0) => acc + ch0.charCodeAt(0), 0);

  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const idx = r * cols + col;
      const cx = pad + col * cw, cy = gridY + r * ch;
      const c1 = pal[(idx + seedBase) % pal.length];
      const c2 = pal[(idx + seedBase + 1) % pal.length];
      const shapeType = (idx + seedBase) % 4;
      ctx.fillStyle = (idx % 2 === 0) ? '#ece5d9' : c1;
      ctx.fillRect(cx, cy, cw, ch);
      ctx.save();
      ctx.beginPath(); ctx.rect(cx, cy, cw, ch); ctx.clip();
      if (shapeType === 0) {
        ctx.fillStyle = c2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, Math.max(cw, ch), 0, Math.PI * 0.5); ctx.closePath(); ctx.fill();
      } else if (shapeType === 1) {
        ctx.fillStyle = c2;
        ctx.beginPath(); ctx.arc(cx + cw / 2, cy + ch / 2, Math.min(cw, ch) * 0.38, 0, Math.PI * 2); ctx.fill();
      } else if (shapeType === 2) {
        ctx.fillStyle = c2;
        ctx.beginPath(); ctx.moveTo(cx, cy + ch); ctx.lineTo(cx + cw, cy); ctx.lineTo(cx + cw, cy + ch); ctx.closePath(); ctx.fill();
      } else {
        ctx.fillStyle = c2;
        ctx.fillRect(cx + cw * 0.16, cy + ch * 0.16, cw * 0.28, ch * 0.68);
        ctx.fillStyle = '#14161c';
        ctx.fillRect(cx + cw * 0.56, cy + ch * 0.16, cw * 0.28, ch * 0.68);
      }
      ctx.restore();
    }
  }

  const footY = h - pad - 4;
  ctx.fillStyle = '#14161c';
  ctx.font = `700 ${Math.round(w * 0.03)}px monospace`;
  ctx.fillText(`RICKSMER · ${(item?.year || '2026')}`, pad, footY);
  ctx.textAlign = 'right';
  ctx.fillStyle = pal[0];
  ctx.fillText('EDITION PROOF', w - pad, footY);
  ctx.textAlign = 'left';
}

// Summary Notebook Canvas (Supports Portrait Page 1 matching Dev Atelier's ARCHIVUM!)
function createNotebookPageCanvas(THREE, maxAniso) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 960;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;

  const draw = (page) => {
    ctx.fillStyle = '#f8f3ea';
    ctx.fillRect(0, 0, 768, 960);
    ctx.strokeStyle = 'rgba(20, 22, 28, 0.15)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(36, 36, 696, 888);

    if (!page) { tex.needsUpdate = true; return; }

    // Dedicated Portrait Page (Spread 1 Left — synced with Studio portrait upload!)
    if (page.portrait) {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#d9532f';
      ctx.font = '700 20px monospace';
      ctx.fillText('CREATIVE EDITION · PORTRAIT', 68, 96);

      const px = 68, py = 126, pw = 632, ph = 660;
      ctx.fillStyle = '#ebe3d5';
      ctx.fillRect(px, py, pw, ph);

      const drewPhoto = drawCoverImage(ctx, page.portraitImage, px, py, pw, ph, () => draw(page));
      if (!drewPhoto) {
        // Clean tactile architectural portrait placeholder until user uploads their photo
        ctx.strokeStyle = 'rgba(20, 22, 28, 0.18)';
        ctx.lineWidth = 2;
        ctx.strokeRect(px + 24, py + 24, pw - 48, ph - 48);
        ctx.fillStyle = 'rgba(20, 22, 28, 0.12)';
        ctx.beginPath(); ctx.arc(px + pw / 2, py + ph * 0.42, 74, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(px + pw / 2, py + ph * 0.82, 148, Math.PI, 0); ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(20, 22, 28, 0.56)';
        ctx.font = '700 22px monospace';
        ctx.fillText('PORTRAIT PLACEHOLDER', px + pw / 2, py + ph - 52);
        ctx.font = '400 17px sans-serif';
        ctx.fillText('Upload photo via Unified Studio Editor', px + pw / 2, py + ph - 24);
      }
      ctx.strokeStyle = 'rgba(20, 22, 28, 0.25)';
      ctx.lineWidth = 2;
      ctx.strokeRect(px, py, pw, ph);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#14161c';
      ctx.font = '700 28px Georgia, serif';
      ctx.fillText(page.name || 'Ricksmer Cabatingan', 68, 844);
      ctx.fillStyle = 'rgba(20, 22, 28, 0.55)';
      ctx.font = '700 17px monospace';
      ctx.fillText('CEBU CITY · ART & ENGINEERING', 68, 880);
      ctx.textAlign = 'right';
      ctx.fillText(`PAGE ${page.pageLabel || '01'}`, 700, 880);
      tex.needsUpdate = true;
      return;
    }

    ctx.textAlign = 'left';
    ctx.fillStyle = '#d9532f';
    ctx.font = '700 20px monospace';
    ctx.fillText(page.kicker || 'SUMMARY NOTEBOOK', 68, 102);

    ctx.fillStyle = '#14161c';
    ctx.font = '700 54px Georgia, serif';
    let y = 176;
    String(page.title || '').split('\n').forEach((ln) => { ctx.fillText(ln, 68, y); y += 62; });

    ctx.strokeStyle = 'rgba(20, 22, 28, 0.24)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(68, y - 16); ctx.lineTo(700, y - 16); ctx.stroke();
    y += 28;

    if (Array.isArray(page.palette)) {
      page.palette.forEach((hex, idx) => { ctx.fillStyle = hex; ctx.fillRect(68 + idx * 54, y - 14, 42, 16); });
      y += 38;
    }

    if (Array.isArray(page.body) && page.body.length) {
      ctx.fillStyle = '#2d3340';
      ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
      page.body.forEach((para) => {
        let line = '';
        para.split(' ').forEach((w) => {
          const test = line ? `${line} ${w}` : w;
          if (ctx.measureText(test).width > 624) { ctx.fillText(line, 68, y); y += 36; line = w; } else line = test;
        });
        if (line) { ctx.fillText(line, 68, y); y += 48; }
      });
    }

    if (Array.isArray(page.items) && page.items.length) {
      page.items.forEach((it) => {
        ctx.fillStyle = '#14161c'; ctx.font = '700 26px "Plus Jakarta Sans", sans-serif'; ctx.fillText(it.heading, 68, y); y += 30;
        ctx.fillStyle = '#2563eb'; ctx.font = '700 18px monospace'; ctx.fillText(it.sub, 68, y); y += 30;
        ctx.fillStyle = '#3f4552'; ctx.font = '400 21px "Plus Jakarta Sans", sans-serif';
        let line = '';
        (it.desc || '').split(' ').forEach((w) => {
          const test = line ? `${line} ${w}` : w;
          if (ctx.measureText(test).width > 624) { ctx.fillText(line, 68, y); y += 30; line = w; } else line = test;
        });
        if (line) { ctx.fillText(line, 68, y); y += 46; }
      });
    }

    ctx.fillStyle = 'rgba(20, 22, 28, 0.48)';
    ctx.font = '700 18px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`PAGE ${page.pageLabel || '02'}`, 700, 892);
    tex.needsUpdate = true;
  };
  return { texture: tex, draw };
}

function createDrawerToolTexture(THREE, maxAniso, tool) {
  const c = document.createElement('canvas'); c.width = 320; c.height = 240;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;

  const paint = (img = null) => {
    ctx.fillStyle = '#f8f4ec';
    ctx.fillRect(0, 0, 320, 240);
    ctx.strokeStyle = 'rgba(20, 22, 28, 0.22)';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 300, 220);
    if (img) {
      ctx.drawImage(img, 118, 36, 84, 84);
    } else {
      ctx.fillStyle = '#14161c';
      ctx.font = '800 32px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(tool.name.slice(0, 2).toUpperCase(), 160, 92);
    }
    ctx.fillStyle = '#14161c';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(tool.name, 160, 186);
    tex.needsUpdate = true;
  };
  paint(null);
  const img = new Image(); img.crossOrigin = 'anonymous';
  img.onload = () => paint(img);
  img.src = `https://cdn.simpleicons.org/${tool.slug}/14161c`;
  return tex;
}

function createMotionPadCanvas(THREE, maxAniso) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 512;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;

  let activeItem = null;
  const render = (t = 0) => {
    ctx.fillStyle = '#1d222c';
    ctx.fillRect(0, 0, 768, 512);
    const pal = activeItem?.palette || ['#6366f1', '#2563eb', '#f43f5e', '#facc15'];
    for (let i = 0; i < 6; i++) {
      const bx = 56 + i * 114;
      const bh = 84 + Math.sin(t * 2.2 + i * 0.9) * 56;
      ctx.fillStyle = pal[i % pal.length];
      ctx.fillRect(bx, 315 - bh, 72, bh);
    }
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(56, 390, 656, 8);
    ctx.fillStyle = pal[0];
    ctx.fillRect(56, 390, (Math.sin(t * 0.7) * 0.5 + 0.5) * 656, 8);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 32px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText((activeItem?.title || 'Motion & Kinetic Direction').slice(0, 34), 56, 84);
    ctx.fillStyle = 'rgba(220, 228, 244, 0.72)';
    ctx.font = '600 16px monospace';
    ctx.fillText(activeItem?.kicker || 'AFTER EFFECTS · THREE.JS · 60FPS', 56, 118);
    tex.needsUpdate = true;
  };
  render(0);
  return { texture: tex, setItem: (it) => { activeItem = it; render(0); }, render };
}

function createClosedNotebookCoverTexture(THREE, maxAniso) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 960;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 768, 960);
  g.addColorStop(0, '#5a422c'); g.addColorStop(0.5, '#6a4f36'); g.addColorStop(1, '#4b3623');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 768, 960);
  // Subtle bookbinding spine band
  ctx.fillStyle = '#382617';
  ctx.fillRect(0, 0, 72, 960);
  // Subtle embossed gold-cream geometric frame
  ctx.strokeStyle = 'rgba(244, 234, 214, 0.42)'; ctx.lineWidth = 3;
  ctx.strokeRect(108, 72, 592, 816);
  // Color discipline stripes
  ['#2563eb', '#d9532f', '#1f8a5b', '#e5a928'].forEach((col, i) => {
    ctx.fillStyle = col;
    ctx.fillRect(154 + i * 54, 138, 42, 12);
  });
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(244, 234, 214, 0.72)';
  ctx.font = '700 22px monospace';
  ctx.fillText('SUMMARY NOTEBOOK · VOL. II', 154, 224);
  ctx.fillStyle = '#faf5eb';
  ctx.font = '700 68px Georgia, serif';
  ctx.fillText('CREATIVE', 154, 344);
  ctx.fillText('EDITION', 154, 420);
  ctx.strokeStyle = 'rgba(244, 234, 214, 0.32)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(154, 474); ctx.lineTo(620, 474); ctx.stroke();
  ctx.fillStyle = 'rgba(244, 234, 214, 0.82)';
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Ricksmer Cabatingan', 154, 812);
  ctx.fillStyle = 'rgba(244, 234, 214, 0.48)';
  ctx.font = '600 18px monospace';
  ctx.fillText('OPEN TO READ SUMMARY', 154, 848);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
  return tex;
}

function createWatchDialTexture(THREE, maxAniso) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
  const draw = (t = 0) => {
    ctx.clearRect(0, 0, 512, 512);
    const bg = ctx.createRadialGradient(256, 220, 20, 256, 256, 256);
    bg.addColorStop(0, '#182032'); bg.addColorStop(1, '#090c14');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(256, 256, 252, 0, Math.PI * 2); ctx.fill();
    // Crisp hour markers
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const r1 = i % 3 === 0 ? 186 : 202;
      ctx.strokeStyle = i % 3 === 0 ? '#e2e8f0' : 'rgba(180,196,220,0.55)';
      ctx.lineWidth = i % 3 === 0 ? 7 : 3.5;
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(a) * r1, 256 + Math.sin(a) * r1);
      ctx.lineTo(256 + Math.cos(a) * 228, 256 + Math.sin(a) * 228);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(147, 197, 253, 0.8)';
    ctx.font = '700 20px monospace'; ctx.textAlign = 'center';
    ctx.fillText('DEV · HOLO', 256, 178);
    // Live clock hands
    const secA = (t * 0.6) - Math.PI / 2;
    const minA = 0.8 - Math.PI / 2;
    const hrA = -0.7 - Math.PI / 2;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(256, 256); ctx.lineTo(256 + Math.cos(hrA) * 110, 256 + Math.sin(hrA) * 110); ctx.stroke();
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(256, 256); ctx.lineTo(256 + Math.cos(minA) * 158, 256 + Math.sin(minA) * 158); ctx.stroke();
    ctx.strokeStyle = '#818cf8'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(256, 256); ctx.lineTo(256 + Math.cos(secA) * 184, 256 + Math.sin(secA) * 184); ctx.stroke();
    ctx.fillStyle = '#e2e8f0'; ctx.beginPath(); ctx.arc(256, 256, 11, 0, Math.PI * 2); ctx.fill();
    tex.needsUpdate = true;
  };
  draw(0);
  return { texture: tex, render: draw };
}

function createHoloGlowTexture(THREE) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 172, 6, 128, 128, 126);
  g.addColorStop(0.0, 'rgba(165, 180, 252, 0.82)');
  g.addColorStop(0.35, 'rgba(99, 102, 241, 0.36)');
  g.addColorStop(0.75, 'rgba(56, 189, 248, 0.08)');
  g.addColorStop(1.0, 'rgba(56, 189, 248, 0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function createDevHoloCardTexture(THREE, maxAniso, proj) {
  const c = document.createElement('canvas'); c.width = 768; c.height = 480;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;

  const paint = () => {
    ctx.fillStyle = '#090d16'; ctx.fillRect(0, 0, 768, 480);
    const drew = drawContainImage(ctx, proj?.coverImage, 22, 54, 724, 368, paint);
    if (!drew) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#eef2ff'; ctx.font = '700 44px sans-serif';
      ctx.fillText(proj?.title || 'Dev Project', 384, 232);
      ctx.fillStyle = '#93c5fd'; ctx.font = '600 18px monospace';
      ctx.fillText(proj?.kicker || 'OBSIDIAN ATELIER', 384, 278);
    }
    // Holographic scanline & glowing chrome rim
    ctx.fillStyle = 'rgba(129, 140, 248, 0.07)';
    for (let y = 0; y < 480; y += 6) ctx.fillRect(0, y, 768, 1.5);
    ctx.fillStyle = 'rgba(9, 13, 22, 0.85)'; ctx.fillRect(0, 0, 768, 44);
    ctx.textAlign = 'left'; ctx.fillStyle = '#a5b4fc'; ctx.font = '700 15px monospace';
    ctx.fillText((proj?.title || 'DEV PROJECT').toUpperCase(), 24, 28);
    ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(226,232,240,0.65)';
    ctx.fillText('OBSIDIAN ATELIER PREVIEW', 744, 28);
    ctx.strokeStyle = 'rgba(165, 180, 252, 0.72)'; ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 760, 472);
    tex.needsUpdate = true;
  };
  paint();
  return tex;
}

function createRubikTopScreenCanvas(THREE, maxAniso) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;

  const draw = (active = false) => {
    ctx.fillStyle = active ? '#151820' : '#f7f3eb';
    ctx.fillRect(0, 0, 512, 512);
    if (!active) {
      // Classic 3x3 top white Rubik face tiles when idle!
      ctx.strokeStyle = '#181a20'; ctx.lineWidth = 14;
      for (let r = 0; r < 3; r++) {
        for (let col = 0; col < 3; col++) {
          ctx.fillStyle = '#f4efe6';
          ctx.fillRect(14 + col * 164, 14 + r * 164, 152, 152);
          ctx.strokeRect(14 + col * 164, 14 + r * 164, 152, 152);
        }
      }
      tex.needsUpdate = true;
      return;
    }
    ctx.strokeStyle = '#d9532f'; ctx.lineWidth = 10;
    ctx.strokeRect(26, 26, 460, 460);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7;
    ctx.strokeRect(196, 118, 120, 82);
    ctx.beginPath(); ctx.moveTo(198, 122); ctx.lineTo(256, 168); ctx.lineTo(314, 122); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SEND AN', 256, 286);
    ctx.fillText('EMAIL', 256, 338);
    ctx.fillStyle = '#fbbf24';
    ctx.font = '700 22px monospace';
    ctx.fillText('CLICK CUBE ↗', 256, 404);
    tex.needsUpdate = true;
  };
  draw(false);
  return { texture: tex, draw };
}

// ============================================================================
// Main 3D Art Atelier Scene Factory
// ============================================================================

function createArtGaeoFaceCanvas(THREE, maxAniso) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 416;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;

  const drawRR = (x, y, w, h, r) => {
    const rr = Math.min(r, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  };

  const render = (t = 0, mood = 'idle', lookX = 0, lookY = 0, focused = false) => {
    const bg = ctx.createRadialGradient(256, 175, 24, 256, 208, 310);
    bg.addColorStop(0, '#1f1c1a');
    bg.addColorStop(0.6, '#141214');
    bg.addColorStop(1, '#09080a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 416);

    // Subtle warm studio glass sheen
    const sheen = ctx.createLinearGradient(0, 0, 0, 128);
    sheen.addColorStop(0, 'rgba(255, 242, 220, 0.1)');
    sheen.addColorStop(1, 'rgba(255, 242, 220, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, 512, 128);

    // Top tiny lens pill
    ctx.fillStyle = '#080708';
    ctx.beginPath(); ctx.arc(256, 36, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#332b24';
    ctx.beginPath(); ctx.arc(256, 36, 7, 0, Math.PI * 2); ctx.fill();

    const blinkCycle = (t % 4.0);
    let blinkScale = 1;
    if (mood !== 'shield' && mood !== 'thinking' && blinkCycle > 3.82) {
      blinkScale = Math.max(0.08, Math.abs(Math.cos(((blinkCycle - 3.82) / 0.18) * Math.PI)));
    }

    const ox = Math.max(-22, Math.min(22, lookX * 20));
    const oy = Math.max(-15, Math.min(15, -lookY * 13));
    const pulse = 0.95 + Math.sin(t * 3.0) * 0.05;

    const eyeColor = mood === 'shield' ? '#ff9d42' : '#ffcf5c';
    const glowColor = mood === 'shield' ? 'rgba(255, 145, 50, 0.68)' : 'rgba(255, 204, 88, 0.72)';

    ctx.save();
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = focused ? 32 : 24;
    ctx.fillStyle = eyeColor;
    ctx.strokeStyle = eyeColor;

    const leftX = 176 + ox, rightX = 336 + ox, baseY = 222 + oy;

    if (mood === 'happy') {
      ctx.lineWidth = 24;
      ctx.lineCap = 'round';
      [leftX, rightX].forEach((cx) => {
        ctx.beginPath();
        ctx.arc(cx, baseY + 18, 44, Math.PI * 1.14, Math.PI * 1.86);
        ctx.stroke();
      });
      ctx.shadowBlur = 16;
      ctx.fillStyle = 'rgba(235, 108, 76, 0.5)';
      ctx.beginPath(); ctx.ellipse(leftX - 42, baseY + 46, 20, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(rightX + 42, baseY + 46, 20, 10, 0, 0, Math.PI * 2); ctx.fill();
    } else if (mood === 'thinking') {
      const ey = baseY - 12;
      drawRR(leftX - 52, ey - 24, 104, 48, 20); ctx.fill();
      drawRR(rightX - 52, ey - 24, 104, 48, 20); ctx.fill();
      for (let i = 0; i < 3; i++) {
        const bounce = Math.sin(t * 7.5 - i * 0.9) * 8;
        ctx.globalAlpha = 0.55 + Math.max(0, Math.sin(t * 7.5 - i * 0.9)) * 0.45;
        ctx.beginPath(); ctx.arc(216 + i * 40, 326 + bounce, 9, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (mood === 'shield') {
      ctx.save(); ctx.translate(leftX, baseY - 6); ctx.rotate(0.14); drawRR(-52, -26, 104, 52, 16); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(rightX, baseY - 6); ctx.rotate(-0.14); drawRR(-52, -26, 104, 52, 16); ctx.fill(); ctx.restore();
      ctx.shadowBlur = 10; ctx.font = '700 22px monospace'; ctx.textAlign = 'center';
      ctx.fillStyle = '#ffc178'; ctx.fillText('SHIELD ACTIVE', 256, 344);
    } else {
      const lw = 104 * pulse, lh = 94 * blinkScale * pulse;
      const rw = 112 * pulse, rh = 102 * blinkScale * pulse;
      drawRR(leftX - lw * 0.5, baseY - lh * 0.5 + 4, lw, lh, 28); ctx.fill();
      drawRR(rightX - rw * 0.5, baseY - rh * 0.5, rw, rh, 30); ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = 'rgba(255, 248, 224, 0.55)';
      if (blinkScale > 0.3) {
        drawRR(leftX - lw * 0.36, baseY - lh * 0.34 + 4, lw * 0.72, lh * 0.52, 16); ctx.fill();
        drawRR(rightX - rw * 0.36, baseY - rh * 0.34, rw * 0.72, rh * 0.52, 18); ctx.fill();
      }
    }
    ctx.restore();

    if (focused) {
      ctx.fillStyle = mood === 'shield' ? 'rgba(255,165,80,0.62)' : 'rgba(255,208,108,0.52)';
      ctx.font = '600 15px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ART-GAEO // CREATIVE EDITION', 256, 392);
    }
    tex.needsUpdate = true;
  };
  render(0, 'idle', 0, 0, false);
  return { texture: tex, render };
}

function createCreativeReviewNoteCanvas(THREE, maxAniso) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;

  const draw = (review = null, idx = 0, total = 0) => {
    const bg = ctx.createLinearGradient(0, 0, 512, 512);
    bg.addColorStop(0, '#f8eba9');
    bg.addColorStop(1, '#ecd882');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    ctx.fillStyle = 'rgba(145, 110, 35, 0.14)';
    ctx.fillRect(0, 0, 512, 74);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#6c4b14';
    ctx.font = '700 17px monospace';
    ctx.fillText('CREATIVE REVIEWS', 30, 48);

    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(56, 40, 14, 0.65)';
    ctx.font = '600 15px monospace';
    ctx.fillText(total > 0 ? `${String(idx + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}` : 'PIN NOTE', 482, 48);

    if (!review) {
      ctx.textAlign = 'left';
      ctx.fillStyle = '#1b1812';
      ctx.font = '700 38px serif';
      ctx.fillText('Peer Notes', 30, 156);
      ctx.fillText('& Reviews', 30, 202);
      ctx.fillStyle = 'rgba(30, 26, 18, 0.78)';
      ctx.font = '400 20px sans-serif';
      ['Endorsements from', 'creative collaborators,', 'org teams & friends.', '', 'Click to read or pin', 'your own sticky note!'].forEach((l, i) => ctx.fillText(l, 30, 258 + i * 32));
      tex.needsUpdate = true;
      return;
    }

    const avX = 64, avY = 134, avR = 32;
    ctx.save();
    ctx.beginPath(); ctx.arc(avX, avY, avR, 0, Math.PI * 2); ctx.closePath();
    ctx.fillStyle = '#25211a'; ctx.fill(); ctx.clip();
    const drew = review.avatar_url
      ? drawContainImage(ctx, review.avatar_url, avX - avR, avY - avR, avR * 2, avR * 2, () => draw(review, idx, total))
      : false;
    if (!drew) {
      const init = String(review.reviewer_name || 'PR').split(/\s+/).map((w) => w[0] || '').join('').slice(0, 2).toUpperCase();
      ctx.fillStyle = '#f8eba9'; ctx.font = '700 24px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(init || 'PR', avX, avY + 1);
    }
    ctx.restore();

    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#181410'; ctx.font = '700 24px sans-serif';
    ctx.fillText(String(review.reviewer_name || 'Peer').slice(0, 22), 112, 128);
    ctx.fillStyle = '#6c4b14'; ctx.font = '600 14px monospace';
    const sub = [review.position, review.organization].filter(Boolean).join(' · ') || 'Creative Peer';
    ctx.fillText(sub.slice(0, 30), 112, 154);

    ctx.fillStyle = '#1f1b15'; ctx.font = '400 20px sans-serif';
    const words = String(review.review_text || '').split(/\s+/);
    const lines = []; let cur = '';
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(test).width > 448 && cur) { lines.push(cur); cur = w; } else cur = test;
    }
    if (cur) lines.push(cur);
    lines.slice(0, 8).forEach((l, i) => ctx.fillText(l, 32, 214 + i * 32));
    tex.needsUpdate = true;
  };
  draw(null, 0, 0);
  return { texture: tex, draw };
}

export function initCreativeScene({
  hostEl,
  pinsLayerEl,
  data,
  drawerTools = [],
  modelMode = false,
  artLayout = null,
  onSelectRoom,
  onDoorPortal,
  onSafeClick,
  onArtifactSwap,
  onWatchIndexChange,
  onThemeChange,
  onModelSelect,
  onModelTransform,
  onReady
}) {
  const THREE = window.THREE;
  if (!THREE || !hostEl) return null;

  const isTouch = window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xd8cfc2);
  scene.fog = new THREE.FogExp2(0xd8cfc2, 0.02);

  const camera = new THREE.PerspectiveCamera(38, Math.max(hostEl.clientWidth, 1) / Math.max(hostEl.clientHeight, 1), 0.1, 40);
  const lookTarget = new THREE.Vector3(OVERVIEW_CAM_TARGET.x, OVERVIEW_CAM_TARGET.y, OVERVIEW_CAM_TARGET.z);
  camera.position.set(OVERVIEW_CAM_POS.x, OVERVIEW_CAM_POS.y, OVERVIEW_CAM_POS.z);
  camera.lookAt(lookTarget);
  scene.add(camera);

  // =========================================================================
  // First-Person POV Right Arm/Hand (World-Space Handle Contact!) + Floor Shadow
  // =========================================================================
  const createPovTransitionRig = () => {
    const S = 1.0; // Art Atelier is 1 unit = 1 meter
    const rigRoot = new THREE.Group();
    rigRoot.visible = false;
    camera.add(rigRoot);

    const matSleeve = new THREE.MeshStandardMaterial({ color: 0x1c202a, roughness: 0.78, metalness: 0.06 });
    const matCuff = new THREE.MeshStandardMaterial({ color: 0xf1ece3, roughness: 0.74, metalness: 0.02 });
    const matSkin = new THREE.MeshStandardMaterial({ color: 0xd8b49a, roughness: 0.62, metalness: 0.02 });

    const armBridge = new THREE.Group();
    rigRoot.add(armBridge);
    // Unified single-axis forearm + cuff + wrist so hand & sleeve NEVER kink, detach, or overlap!
    const sleeveGeo = new THREE.CylinderGeometry(0.039 * S, 0.052 * S, 1.0, 18);
    sleeveGeo.rotateX(Math.PI / 2);
    sleeveGeo.translate(0, 0, 0.5);
    const sleeveMesh = new THREE.Mesh(sleeveGeo, matSleeve);
    sleeveMesh.position.z = 0.068 * S;
    armBridge.add(sleeveMesh);
    const cuffGeo = new THREE.CylinderGeometry(0.035 * S, 0.040 * S, 0.034 * S, 18);
    cuffGeo.rotateX(Math.PI / 2);
    const cuffMesh = new THREE.Mesh(cuffGeo, matCuff);
    cuffMesh.position.z = 0.056 * S;
    armBridge.add(cuffMesh);
    const wristGeo = new THREE.CylinderGeometry(0.027 * S, 0.033 * S, 0.052 * S, 16);
    wristGeo.rotateX(Math.PI / 2);
    const wrist = new THREE.Mesh(wristGeo, matSkin);
    wrist.position.z = 0.026 * S;
    armBridge.add(wrist);
    const wristBall = new THREE.Mesh(new THREE.SphereGeometry(0.028 * S, 14, 12), matSkin);
    wristBall.scale.set(1.06, 0.72, 1.0);
    armBridge.add(wristBall);

    const handGroup = new THREE.Group();
    rigRoot.add(handGroup);

    const handPivot = new THREE.Group();
    handGroup.add(handPivot);
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.072 * S, 0.022 * S, 0.076 * S), matSkin);
    palm.position.set(0, 0, -0.026 * S); handPivot.add(palm);
    const palmBack = new THREE.Mesh(new THREE.SphereGeometry(0.036 * S, 14, 10), matSkin);
    palmBack.scale.set(1.04, 0.34, 1.06);
    palmBack.position.set(0, 0.004 * S, -0.024 * S); handPivot.add(palmBack);

    const fingerSpecs = [
      { x: -0.026 * S, len: 0.056 * S, r: 0.0082 * S },
      { x: -0.009 * S, len: 0.062 * S, r: 0.0085 * S },
      { x: 0.009 * S, len: 0.058 * S, r: 0.0082 * S },
      { x: 0.026 * S, len: 0.046 * S, r: 0.0072 * S }
    ];
    const fingerPivots = fingerSpecs.map((f) => {
      const base = new THREE.Group();
      base.position.set(f.x, 0, -0.062 * S); handPivot.add(base);
      const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(f.r * 0.88, f.r, f.len * 0.56, 10), matSkin);
      seg1.rotation.x = Math.PI / 2; seg1.position.z = -f.len * 0.28; base.add(seg1);
      const tipPivot = new THREE.Group(); tipPivot.position.z = -f.len * 0.55; base.add(tipPivot);
      const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(f.r * 0.66, f.r * 0.86, f.len * 0.48, 10), matSkin);
      seg2.rotation.x = Math.PI / 2; seg2.position.z = -f.len * 0.24; tipPivot.add(seg2);
      return { base, tipPivot };
    });

    const thumbBase = new THREE.Group();
    thumbBase.position.set(-0.040 * S, -0.004 * S, -0.024 * S);
    thumbBase.rotation.set(0.18, 0.52, -0.15);
    handPivot.add(thumbBase);
    const thumbMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.0076 * S, 0.0094 * S, 0.050 * S, 10), matSkin);
    thumbMesh.rotation.x = Math.PI / 2; thumbMesh.position.z = -0.024 * S; thumbBase.add(thumbMesh);

    const handFill = new THREE.PointLight(0xf3ece2, 0.55, 1.4, 1.8);
    handFill.position.set(-0.22 * S, 0.24 * S, -0.16 * S);
    handGroup.add(handFill);

    // Feathered projected humanoid floor shadow (follows camera along the studio floor!)
    const sc = document.createElement('canvas'); sc.width = 512; sc.height = 512;
    const sctx = sc.getContext('2d');
    sctx.filter = 'blur(18px)';
    sctx.fillStyle = 'rgba(12, 14, 20, 0.78)';
    sctx.beginPath(); sctx.arc(256, 118, 42, 0, Math.PI * 2); sctx.fill();
    sctx.beginPath(); sctx.ellipse(256, 265, 96, 128, 0, 0, Math.PI * 2); sctx.fill();
    sctx.beginPath(); sctx.ellipse(144, 295, 28, 86, 0.14, 0, Math.PI * 2); sctx.fill();
    sctx.beginPath(); sctx.ellipse(368, 295, 28, 86, -0.14, 0, Math.PI * 2); sctx.fill();
    sctx.filter = 'none';
    const shadowTex = new THREE.CanvasTexture(sc);
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0, depthWrite: false });
    const shadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.55), shadowMat);
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.set(0, 0.014, 0);
    shadowMesh.visible = false;
    shadowMesh.userData.skipOutline = true;
    scene.add(shadowMesh);

    const shoulderLocal = new THREE.Vector3(0.34 * S, -0.42 * S, 0.16 * S);
    const zAxis = new THREE.Vector3(0, 0, 1);
    const tmpDir = new THREE.Vector3();
    const tmpHandleW = new THREE.Vector3();
    const tmpBackW = new THREE.Vector3();
    const tmpHandleL = new THREE.Vector3();
    const tmpCurL = new THREE.Vector3();

    const setCurl = (c) => {
      fingerPivots.forEach(({ base, tipPivot }, idx) => {
        const k = 0.85 + idx * 0.08;
        base.rotation.x = -c * 0.78 * k;
        tipPivot.rotation.x = -c * 0.90 * k;
      });
      thumbBase.rotation.y = 0.52 - c * 0.30;
    };

    const placeHand = (localPos, rx, ry, rz, curl) => {
      const clampedZ = Math.min(-0.34 * S, localPos.z);
      armBridge.position.set(localPos.x, localPos.y, clampedZ);
      tmpDir.copy(shoulderLocal).sub(armBridge.position);
      const len = Math.max(0.28 * S, tmpDir.length());
      tmpDir.normalize();
      armBridge.quaternion.setFromUnitVectors(zAxis, tmpDir);
      sleeveMesh.scale.set(1, 1, len);
      // Align hand seamlessly along the exact forearm axis so wrist & sleeve stay anatomically continuous!
      handGroup.position.set(localPos.x, localPos.y, clampedZ);
      handGroup.quaternion.copy(armBridge.quaternion);
      handPivot.rotation.set(rx * 0.45, ry * 0.35, rz * 0.55);
      setCurl(curl);
    };

    const placeHandWithHandle = (idleLocalPos, handleObj, gripWeight, rx, ry, rz, curl) => {
      if (gripWeight > 0.001 && handleObj) {
        camera.updateMatrixWorld(true);
        handleObj.updateWorldMatrix(true, false);
        handleObj.getWorldPosition(tmpHandleW);
        // Offset cleanly toward the camera by 0.08m so fingers wrap directly onto the handle WITHOUT clipping the door!
        tmpBackW.copy(camera.position).sub(tmpHandleW).normalize().multiplyScalar(0.08);
        tmpHandleW.add(tmpBackW);
        tmpHandleL.copy(tmpHandleW);
        camera.worldToLocal(tmpHandleL);
        tmpCurL.copy(idleLocalPos).lerp(tmpHandleL, gripWeight);
        placeHand(tmpCurL, rx, ry, rz, curl);
      } else {
        placeHand(idleLocalPos, rx, ry, rz, curl);
      }
    };

    const updateShadow = (px, pz, lookX, lookZ, sway = 0) => {
      const heading = Math.atan2(lookX - px, lookZ - pz);
      shadowMesh.position.set(px + Math.sin(heading) * 0.34, 0.014, pz + Math.cos(heading) * 0.34);
      shadowMesh.rotation.z = -heading + Math.PI + sway * 0.05;
    };

    return { rigRoot, shadowMesh, shadowMat, placeHand, placeHandWithHandle, updateShadow, S };
  };
  const povRig = createPovTransitionRig();

  const renderer = new THREE.WebGLRenderer({ antialias: !isTouch || modelMode, powerPreference: 'high-performance' });
  // Smart GPU-tier detection + adaptive dynamic resolution scaling so integrated Windows laptops stay smooth!
  let gpuRendererStr = '';
  try {
    const glCtx = renderer.getContext();
    const dbg = glCtx?.getExtension('WEBGL_debug_renderer_info');
    if (dbg) gpuRendererStr = String(glCtx.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
  } catch {}
  const isSoftwareGpu = /swiftshader|llvmpipe|software|microsoft basic render/i.test(gpuRendererStr);
  const isIntegratedLaptopGpu = !isTouch && /intel\(r\)\s*(uhd|hd|iris)|radeon\(tm\)\s*graphics|vega\s*[3678]/i.test(gpuRendererStr);
  const nativeDpr = window.devicePixelRatio || 1;
  const maxDpr = isSoftwareGpu ? 0.75 : (isIntegratedLaptopGpu ? Math.min(nativeDpr, 1.0) : Math.min(nativeDpr, isTouch ? 1.15 : 1.25));
  let currentDpr = maxDpr;
  let ecoPerfMode = isSoftwareGpu || isIntegratedLaptopGpu;

  renderer.setPixelRatio(currentDpr);
  renderer.setSize(hostEl.clientWidth, hostEl.clientHeight);
  renderer.domElement.style.touchAction = 'none';
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.96;
  renderer.shadowMap.enabled = !modelMode && !isSoftwareGpu;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  hostEl.innerHTML = '';
  hostEl.appendChild(renderer.domElement);

  const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
  const shadowDim = (isTouch || isIntegratedLaptopGpu) ? 512 : 768;
  const envRT = createBalancedEnv(THREE, renderer);
  scene.environment = envRT.texture;

  // =========================================================================
  // Dynamic Natural Daylight + Single Narrow Overhead Night Spotlight
  // =========================================================================
  const hemiLight = new THREE.HemisphereLight(0xf2f5fa, 0xb09f8a, 0.62);
  hemiLight.layers.enable(1);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff1d6, 1.76);
  sunLight.layers.enable(1);
  sunLight.position.set(-3.6, 4.1, 0.85);
  sunLight.target.position.set(0.35, 0.72, -0.52);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(shadowDim, shadowDim);
  sunLight.shadow.camera.near = 0.5;
  sunLight.shadow.camera.far = 14;
  sunLight.shadow.camera.left = -4;
  sunLight.shadow.camera.right = 4;
  sunLight.shadow.camera.top = 4;
  sunLight.shadow.camera.bottom = -4;
  sunLight.shadow.bias = -0.0006;
  scene.add(sunLight);
  scene.add(sunLight.target);

  const fillLight = new THREE.DirectionalLight(0xd8e6fa, 0.24);
  fillLight.layers.enable(1);
  fillLight.position.set(2.8, 2.6, 3.8);
  scene.add(fillLight);

  // Single Narrow Overhead Spotlight + Realistic Table Bounce Light (turns ON only AFTER night arrives!)
  const nightSpotLight = new THREE.SpotLight(0xe8effa, 0, 6.4, Math.PI * 0.195, 0.78, 1.42);
  nightSpotLight.layers.enable(1);
  nightSpotLight.position.set(0.0, 2.95, -0.34);
  nightSpotLight.target.position.set(0.0, 0.76, -0.58);
  nightSpotLight.castShadow = true;
  nightSpotLight.shadow.mapSize.set(shadowDim, shadowDim);
  nightSpotLight.shadow.camera.near = 0.6;
  nightSpotLight.shadow.camera.far = 7.5;
  nightSpotLight.shadow.bias = -0.0005;
  scene.add(nightSpotLight);
  scene.add(nightSpotLight.target);

  // Soft upward/backward bounce light reflected off the desk surface onto the corkboard pinboard & back wall!
  const deskBounceLight = new THREE.PointLight(0xd9e3f2, 0, 4.6, 1.5);
  deskBounceLight.layers.enable(1);
  deskBounceLight.position.set(0.28, 1.08, -0.82);
  scene.add(deskBounceLight);

  // Ultra-subtle dim dual-tone gradient ambient LED accent lights in Dark Mode (keeps Art-Gaeo & Shelf Speaker visible + soft color wash!)
  const nightLedLeft = new THREE.PointLight(0x7c6cf8, 0, 3.8, 1.6);
  nightLedLeft.layers.enable(1);
  nightLedLeft.position.set(-1.68, 1.68, -1.18);
  scene.add(nightLedLeft);

  const nightLedRight = new THREE.PointLight(0xe87b64, 0, 4.0, 1.6);
  nightLedRight.layers.enable(1);
  nightLedRight.position.set(1.66, 1.56, -1.32);
  scene.add(nightLedRight);

  // Subtle narrow volumetric top-down light haze (visible ONLY when overhead spotlight turns on at night!)
  const hazeCanvas = document.createElement('canvas');
  hazeCanvas.width = 128; hazeCanvas.height = 256;
  const hCtx = hazeCanvas.getContext('2d');
  const hGrad = hCtx.createLinearGradient(0, 0, 0, 256);
  hGrad.addColorStop(0.0, 'rgba(226, 236, 250, 0.55)');
  hGrad.addColorStop(0.45, 'rgba(210, 224, 246, 0.16)');
  hGrad.addColorStop(1.0, 'rgba(210, 224, 246, 0.0)');
  hCtx.fillStyle = hGrad;
  hCtx.fillRect(0, 0, 128, 256);
  const spotHazeMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(hazeCanvas),
    transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
  });
  const spotHazeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 1.12, 2.25, 32, 1, true), spotHazeMat);
  spotHazeMesh.position.set(0.0, 1.85, -0.47);
  spotHazeMesh.rotation.x = 0.095;
  spotHazeMesh.visible = false;
  spotHazeMesh.userData.skipOutline = true;
  scene.add(spotHazeMesh);

  // Balanced Mid-Tone Textured PBR Materials (Noticeable Subtle Wood, Plaster, Felt & Acoustic Fabric!)
  const wallPbr = createPatternedWallTexture(THREE, maxAniso);
  const oakPbr = createWarmOakTexture(THREE, maxAniso);
  const walnutPbr = createWalnutWoodTexture(THREE, maxAniso);
  const feltPbr = createWovenFabricTexture(THREE, maxAniso, '#262b34', 'rgba(12,14,18,0.28)', 'rgba(255,255,255,0.06)', 6);
  const speakerFabricPbr = createWovenFabricTexture(THREE, maxAniso, '#efe6d6', 'rgba(112,96,76,0.2)', 'rgba(255,255,255,0.24)', 5);

  const matWall = new THREE.MeshStandardMaterial({ map: wallPbr.map, bumpMap: wallPbr.bumpMap, bumpScale: 0.008, roughness: 0.92, metalness: 0.0 });
  const matWainscot = new THREE.MeshStandardMaterial({ color: 0xc8beae, bumpMap: wallPbr.bumpMap, bumpScale: 0.005, roughness: 0.84, metalness: 0.02 });
  const matOak = new THREE.MeshStandardMaterial({ map: oakPbr.map, bumpMap: oakPbr.bumpMap, bumpScale: 0.009, roughness: 0.56, metalness: 0.04 });
  const matWalnut = new THREE.MeshStandardMaterial({ map: walnutPbr.map, bumpMap: walnutPbr.bumpMap, bumpScale: 0.010, roughness: 0.60, metalness: 0.04 });
  const matCharcoal = new THREE.MeshStandardMaterial({ color: 0x2b3038, roughness: 0.48, metalness: 0.38 });
  const matSteel = new THREE.MeshStandardMaterial({ color: 0xc2c9d4, roughness: 0.28, metalness: 0.86 });
  const matBrass = new THREE.MeshStandardMaterial({ color: 0xcba155, roughness: 0.3, metalness: 0.82 });
  const matCork = new THREE.MeshStandardMaterial({ map: createCorkTexture(THREE, maxAniso), roughness: 0.94, metalness: 0.0 });
  const matCuttingMat = new THREE.MeshStandardMaterial({ map: createCuttingMatTexture(THREE, maxAniso), roughness: 0.86, metalness: 0.02 });
  const matCeramic = new THREE.MeshStandardMaterial({ color: 0xebe4d8, roughness: 0.38, metalness: 0.04 });

  // =========================================================================
  // Interactive Registry & Hover Outlines
  // =========================================================================
  const interactiveMap = new Map();
  const hitMeshes = [];

  const attachOutline = (group, accentHex) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentHex || '#2563eb'),
      side: THREE.BackSide, transparent: true, opacity: 0, depthWrite: false
    });
    const list = [];
    group.traverse((c) => {
      if (c.isMesh && !c.userData.skipOutline && c.material && c.material.visible !== false) list.push(c);
    });
    list.forEach((m) => {
      const shell = new THREE.Mesh(m.geometry, mat);
      shell.scale.set(1.036, 1.036, 1.036);
      shell.userData.isOutline = true;
      m.add(shell);
    });
    return mat;
  };

  const registerInteractive = (roomId, group, hitSize, hitOffset, animateFn) => {
    const meta = CREATIVE_ROOMS.find((r) => r.id === roomId);
    const outlineMat = attachOutline(group, meta?.accent || '#2563eb');
    const hitMesh = new THREE.Mesh(new THREE.BoxGeometry(...hitSize), new THREE.MeshBasicMaterial({ visible: false }));
    hitMesh.position.set(...hitOffset);
    hitMesh.userData.roomId = roomId;
    hitMesh.userData.skipOutline = true;
    group.add(hitMesh);
    hitMeshes.push(hitMesh);
    interactiveMap.set(roomId, { group, outlineMat, hoverProgress: 0, focusProgress: 0, animateFn });
  };

  // =========================================================================
  // 0. Compact Architectural Room + Patterned Walls + Studio Furniture
  // =========================================================================
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshStandardMaterial({ map: createTiledFloorTexture(THREE, maxAniso), roughness: 0.74, metalness: 0.04 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const BACK_Z = -1.78;
  const SIDE_X = 2.18;
  const WALL_H = 4.4;

  const addWallRect = (x1, x2, y1, y2, z) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(x2 - x1, y2 - y1, 0.14), matWall);
    m.position.set((x1 + x2) / 2, (y1 + y2) / 2, z - 0.07);
    m.receiveShadow = true; scene.add(m);
  };
  addWallRect(-4.2, -1.79, 0, WALL_H, BACK_Z);
  addWallRect(-1.13, 4.2, 0, WALL_H, BACK_Z);
  addWallRect(-1.79, -1.13, 0, 0.96, BACK_Z);
  addWallRect(-1.79, -1.13, 2.34, WALL_H, BACK_Z);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, WALL_H, 7.2), matWall);
  leftWall.position.set(-SIDE_X - 0.07, WALL_H / 2, 1.5); leftWall.receiveShadow = true; scene.add(leftWall);

  const addRightWallRect = (z1, z2, y1, y2) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.14, y2 - y1, z2 - z1), matWall);
    m.position.set(SIDE_X + 0.07, (y1 + y2) / 2, (z1 + z2) / 2);
    m.receiveShadow = true; scene.add(m);
  };
  addRightWallRect(-2.0, -1.38, 0, WALL_H);
  addRightWallRect(-0.38, 5.2, 0, WALL_H);
  addRightWallRect(-1.38, -0.38, 2.18, WALL_H);

  // Architectural dado molding & baseboards along back & left walls (depth & craft!)
  const dadoBack = new THREE.Mesh(new THREE.BoxGeometry(SIDE_X * 2, 0.04, 0.03), matWainscot);
  dadoBack.position.set(0, 0.88, BACK_Z + 0.015); scene.add(dadoBack);
  const bbBack = new THREE.Mesh(new THREE.BoxGeometry(SIDE_X * 2, 0.13, 0.03), matWainscot);
  bbBack.position.set(0, 0.065, BACK_Z + 0.015); scene.add(bbBack);
  const bbLeft = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.13, 6.8), matWainscot);
  bbLeft.position.set(-SIDE_X + 0.015, 0.065, 1.5); scene.add(bbLeft);

  // Studio Furniture 1: Left-Wall Floating Wooden Art Shelf + Retro-Modern Creative 3D Speaker (Replaces Books!) + Potted Plant!
  const creativeAudio = !modelMode ? createCreativeAudio(data?.artLayout?.audio || {}) : null;
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(-SIDE_X + 0.14, 1.82, -0.82);
  scene.add(shelfGroup);
  const shelfPlank = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.036, 1.18), matWalnut);
  shelfPlank.castShadow = true; shelfPlank.receiveShadow = true; shelfGroup.add(shelfPlank);

  // Retro-Modern Bauhaus Creative Speaker on the left shelf (Warm Cream + Oak + Terracotta + Brass Toggle Switch!)
  const artSpeakerGroup = new THREE.Group();
  artSpeakerGroup.position.set(0.02, 0.018, -0.22);
  artSpeakerGroup.rotation.y = Math.PI / 2 - 0.24;
  shelfGroup.add(artSpeakerGroup);

  const matSpkCream = new THREE.MeshStandardMaterial({ map: speakerFabricPbr.map, bumpMap: speakerFabricPbr.bumpMap, bumpScale: 0.008, roughness: 0.72, metalness: 0.04 });
  const matSpkTerra = new THREE.MeshStandardMaterial({ color: 0xd95b38, roughness: 0.42, metalness: 0.08 });
  const matSpkCobalt = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.42, metalness: 0.08 });
  const artSpkLedMat = new THREE.MeshStandardMaterial({
    color: 0x1a261e,
    emissive: new THREE.Color(0x22c55e),
    emissiveIntensity: 0.0,
    roughness: 0.22,
    metalness: 0.08
  });

  // Warm walnut outer wrap + ivory front cabinet
  const artSpkOuter = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.28, 0.20), matWalnut);
  artSpkOuter.position.set(0, 0.14, 0); artSpkOuter.castShadow = true; artSpeakerGroup.add(artSpkOuter);
  const artSpkFace = new THREE.Mesh(new THREE.BoxGeometry(0.255, 0.245, 0.016), matSpkCream);
  artSpkFace.position.set(0, 0.14, 0.098); artSpeakerGroup.add(artSpkFace);

  // Terracotta woofer trim + charcoal cone + brushed-brass dust cap (subtle boom-boom vibration!)
  const artWooferRim = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.009, 12, 32), matSpkTerra);
  artWooferRim.position.set(-0.026, 0.125, 0.109); artSpeakerGroup.add(artWooferRim);
  const artWooferPivot = new THREE.Group();
  artWooferPivot.position.set(-0.026, 0.125, 0.103); artSpeakerGroup.add(artWooferPivot);
  const artWooferCone = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.026, 0.026, 28, 1, true), matCharcoal);
  artWooferCone.rotation.x = Math.PI / 2; artWooferCone.position.z = -0.004; artWooferPivot.add(artWooferCone);
  const artWooferCap = new THREE.Mesh(new THREE.SphereGeometry(0.028, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), matBrass);
  artWooferCap.rotation.x = Math.PI / 2; artWooferCap.position.z = -0.008; artWooferPivot.add(artWooferCap);

  // Cobalt Bauhaus micro tweeter accent + brass accent stripe
  const artTweetRim = new THREE.Mesh(new THREE.TorusGeometry(0.030, 0.006, 10, 24), matSpkCobalt);
  artTweetRim.position.set(0.076, 0.19, 0.109); artSpeakerGroup.add(artTweetRim);
  const artTweetDome = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), matCharcoal);
  artTweetDome.rotation.x = Math.PI / 2; artTweetDome.position.set(0.076, 0.19, 0.104); artSpeakerGroup.add(artTweetDome);

  // Front-Face Tiny Circular Power Indicator Bulb (Dark when OFF, Crisp Glowing Green when ON!)
  const artFrontLedRing = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.003, 10, 20), matBrass);
  artFrontLedRing.position.set(0.082, 0.072, 0.108); artSpeakerGroup.add(artFrontLedRing);
  const artFrontLedBulb = new THREE.Mesh(new THREE.SphereGeometry(0.010, 14, 12), artSpkLedMat);
  artFrontLedBulb.position.set(0.082, 0.072, 0.109); artFrontLedBulb.userData.skipOutline = true; artSpeakerGroup.add(artFrontLedBulb);

  const artLedGlowC = document.createElement('canvas');
  artLedGlowC.width = 64; artLedGlowC.height = 64;
  const algCtx = artLedGlowC.getContext('2d');
  const algGrad = algCtx.createRadialGradient(32, 32, 2, 32, 32, 30);
  algGrad.addColorStop(0, 'rgba(74, 222, 128, 0.95)');
  algGrad.addColorStop(0.45, 'rgba(34, 197, 94, 0.42)');
  algGrad.addColorStop(1, 'rgba(34, 197, 94, 0)');
  algCtx.fillStyle = algGrad; algCtx.fillRect(0, 0, 64, 64);
  const artFrontLedHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(artLedGlowC), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  artFrontLedHalo.scale.set(0.075, 0.075, 1);
  artFrontLedHalo.position.set(0.082, 0.072, 0.122);
  artFrontLedHalo.userData.skipOutline = true;
  artSpeakerGroup.add(artFrontLedHalo);

  // Top brass toggle switch + glowing amber power LED + rotary dial
  const artSpkDeck = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.008, 0.07), matBrass);
  artSpkDeck.position.set(0, 0.284, 0.035); artSpeakerGroup.add(artSpkDeck);
  const artSpkKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.022, 0.020, 18), matSpkCream);
  artSpkKnob.position.set(-0.068, 0.296, 0.035); artSpeakerGroup.add(artSpkKnob);
  const artSpkLed = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.010, 14), artSpkLedMat);
  artSpkLed.position.set(0, 0.290, 0.035); artSpkLed.userData.skipOutline = true; artSpeakerGroup.add(artSpkLed);

  const artSpeakerSwitchPivot = new THREE.Group();
  artSpeakerSwitchPivot.position.set(0.068, 0.290, 0.035);
  artSpeakerSwitchPivot.rotation.z = 0.44;
  artSpeakerGroup.add(artSpeakerSwitchPivot);
  const artSwStick = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.004, 0.036, 12), matBrass);
  artSwStick.position.y = 0.018; artSpeakerSwitchPivot.add(artSwStick);
  const artSwTip = new THREE.Mesh(new THREE.SphereGeometry(0.008, 12, 10), matSpkTerra);
  artSwTip.position.y = 0.036; artSpeakerSwitchPivot.add(artSwTip);

  const artSpeakerHitMesh = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.42, 0.34), new THREE.MeshBasicMaterial({ visible: false }));
  artSpeakerHitMesh.position.set(0, 0.16, 0.02); artSpeakerGroup.add(artSpeakerHitMesh);

  let hoveredSpeaker = false;
  let speakerPinEl = null;
  const syncSpeakerPin = () => {
    if (!speakerPinEl) return;
    speakerPinEl.textContent = creativeAudio?.isPlaying?.() ? 'Music · On' : 'Music · Off';
  };
  const toggleSpeakerMusic = () => {
    if (!creativeAudio) return;
    const on = creativeAudio.toggle();
    syncSpeakerPin();
    if (window.gsap) {
      window.gsap.to(artSpeakerSwitchPivot.rotation, { z: on ? -0.44 : 0.44, duration: 0.22, ease: 'back.out(2.2)' });
    } else {
      artSpeakerSwitchPivot.rotation.z = on ? -0.44 : 0.44;
    }
  };
  const ensureAudioPlaying = () => {
    if (!creativeAudio || creativeAudio.isPlaying()) return;
    toggleSpeakerMusic();
  };

  // Sculptural potted studio plant on shelf
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.056, 0.12, 18), new THREE.MeshStandardMaterial({ color: 0xc26d4a, roughness: 0.8 }));
  pot.position.set(0, 0.077, 0.30); pot.castShadow = true; shelfGroup.add(pot);
  const matLeaf = new THREE.MeshStandardMaterial({ color: 0x3b7a44, roughness: 0.65 });
  for (let i = 0; i < 7; i++) {
    const ang = (i / 7) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.13, 8), matLeaf);
    leaf.position.set(Math.cos(ang) * 0.035, 0.17, 0.30 + Math.sin(ang) * 0.035);
    leaf.rotation.set(Math.sin(ang) * 0.48, 0, -Math.cos(ang) * 0.48);
    shelfGroup.add(leaf);
  }

  // Studio Furniture 2: Compact Rolling Wooden Flat-File Caddy tucked beside left desk leg
  const caddyGroup = new THREE.Group();
  caddyGroup.position.set(-1.90, 0.0, -0.84);
  scene.add(caddyGroup);
  const caddyBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.56), matWalnut);
  caddyBody.position.y = 0.34; caddyBody.castShadow = true; caddyBody.receiveShadow = true; caddyGroup.add(caddyBody);
  [0.16, 0.34, 0.52].forEach((dy) => {
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.02), matOak);
    face.position.set(0, dy, 0.285); caddyGroup.add(face);
    const pull = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.014, 0.024), matBrass);
    pull.position.set(0, dy, 0.305); caddyGroup.add(pull);
  });

  // =========================================================================
  // 1. Clickable Slim Vertical Back-Wall Window (Outside View & Inspiration!)
  // =========================================================================
  const winGroup = new THREE.Group();
  winGroup.position.set(-1.46, 1.65, BACK_Z);
  scene.add(winGroup);

  const winW = 0.66, winH = 1.38, frameT = 0.038, frameD = 0.16;
  [
    [winW + 0.02, frameT, frameD, 0, winH / 2 - frameT / 2, -0.06],
    [winW + 0.02, frameT, frameD, 0, -winH / 2 + frameT / 2, -0.06],
    [frameT, winH, frameD, -winW / 2 + frameT / 2, 0, -0.06],
    [frameT, winH, frameD, winW / 2 - frameT / 2, 0, -0.06]
  ].forEach(([w, h, d, x, y, z]) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matCharcoal);
    bar.position.set(x, y, z); winGroup.add(bar);
  });
  // Extended warm oak interior windowsill display ledge (gives Art-Gaeo a cozy perch by the window!)
  const sill = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.18, 0.036, 0.30), matOak);
  sill.position.set(0, -winH / 2 - 0.012, 0.10); sill.castShadow = true; sill.receiveShadow = true; winGroup.add(sill);

  // =========================================================================
  // 1B. 3D ART-GAEO WINDOW COMPANION ROBOT (Creative Cream/Brass/Terracotta Theme!)
  // =========================================================================
  const artGaeoGroup = new THREE.Group();
  artGaeoGroup.position.set(-1.46, 0.966, BACK_Z + 0.155);
  artGaeoGroup.rotation.y = 0.28;
  artGaeoGroup.scale.setScalar(0.36);
  scene.add(artGaeoGroup);

  const matAgCream = new THREE.MeshStandardMaterial({ color: 0xf4ece0, roughness: 0.34, metalness: 0.08 });
  const matAgWarmDark = new THREE.MeshStandardMaterial({ color: 0x2d2926, roughness: 0.46, metalness: 0.18 });
  const matAgTerra = new THREE.MeshStandardMaterial({ color: 0xd95b38, roughness: 0.36, metalness: 0.14 });
  const matAgOchre = new THREE.MeshStandardMaterial({
    color: 0xffc64b,
    emissive: new THREE.Color(0xf59e0b),
    emissiveIntensity: 0.55,
    roughness: 0.28
  });

  // Mini warm-oak hoverboard dock on the window sill
  const agDeckShape = new THREE.Shape();
  const adw = 0.35, adh = 0.14, adr = 0.10;
  agDeckShape.moveTo(-adw + adr, -adh); agDeckShape.lineTo(adw - adr, -adh);
  agDeckShape.quadraticCurveTo(adw, -adh, adw, 0); agDeckShape.quadraticCurveTo(adw, adh, adw - adr, adh);
  agDeckShape.lineTo(-adw + adr, adh); agDeckShape.quadraticCurveTo(-adw, adh, -adw, 0);
  agDeckShape.quadraticCurveTo(-adw, -adh, -adw + adr, -adh);
  const agDeckGeo = new THREE.ExtrudeGeometry(agDeckShape, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 3 });
  agDeckGeo.rotateX(-Math.PI / 2);
  const agDeckPos = agDeckGeo.attributes.position;
  for (let i = 0; i < agDeckPos.count; i++) {
    const k = Math.max(0, Math.abs(agDeckPos.getX(i)) - 0.20);
    agDeckPos.setY(i, agDeckPos.getY(i) + k * k * 1.55);
  }
  agDeckGeo.computeVertexNormals();
  const agDeckMesh = new THREE.Mesh(agDeckGeo, matWalnut);
  agDeckMesh.position.y = 0.024; agDeckMesh.castShadow = true; artGaeoGroup.add(agDeckMesh);
  const agDockRing = new THREE.Mesh(new THREE.RingGeometry(0.085, 0.102, 28), matAgOchre);
  agDockRing.rotation.x = -Math.PI / 2; agDockRing.position.set(0, 0.056, 0); agDockRing.userData.skipOutline = true; artGaeoGroup.add(agDockRing);

  const agBodyPivot = new THREE.Group();
  agBodyPivot.position.set(0, 0.054, 0);
  artGaeoGroup.add(agBodyPivot);

  const makeAgLeg = (side) => {
    const lp = new THREE.Group();
    lp.position.set(side * 0.105, 0.255, 0);
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.19, 0.115), matAgCream);
    strut.position.y = -0.095; strut.castShadow = true; lp.add(strut);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.082, 0.19), matAgCream);
    foot.position.set(0, -0.205, 0.028); foot.castShadow = true; lp.add(foot);
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.168, 0.024, 0.222), matAgTerra);
    sole.position.set(0, -0.244, 0.032); lp.add(sole);
    return lp;
  };
  const agLeftLeg = makeAgLeg(-1);
  const agRightLeg = makeAgLeg(1);
  agRightLeg.rotation.z = 0.08;
  agRightLeg.position.y = 0.262;
  agBodyPivot.add(agLeftLeg, agRightLeg);

  const agHeadPivot = new THREE.Group();
  agHeadPivot.position.set(0, 0.445, 0.01);
  agBodyPivot.add(agHeadPivot);

  const agRounded = (w, h, r) => {
    const s = new THREE.Shape(); const hw = w * 0.5, hh = h * 0.5;
    s.moveTo(-hw + r, -hh); s.lineTo(hw - r, -hh); s.quadraticCurveTo(hw, -hh, hw, -hh + r);
    s.lineTo(hw, hh - r); s.quadraticCurveTo(hw, hh, hw - r, hh); s.lineTo(-hw + r, hh);
    s.quadraticCurveTo(-hw, hh, -hw, hh - r); s.lineTo(-hw, -hh + r); s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
    return s;
  };
  const agHeadGeo = new THREE.ExtrudeGeometry(agRounded(0.36, 0.295, 0.072), { depth: 0.23, bevelEnabled: true, bevelThickness: 0.042, bevelSize: 0.034, bevelSegments: 4 });
  agHeadGeo.center();
  const agHeadShell = new THREE.Mesh(agHeadGeo, matAgCream);
  agHeadShell.castShadow = true; agHeadPivot.add(agHeadShell);

  const agBezOuter = agRounded(0.375, 0.305, 0.076);
  agBezOuter.holes.push(agRounded(0.312, 0.244, 0.056));
  const agBezGeo = new THREE.ExtrudeGeometry(agBezOuter, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.007, bevelSegments: 3 });
  agBezGeo.center();
  const agBezel = new THREE.Mesh(agBezGeo, matBrass);
  agBezel.position.set(0, 0, 0.164); agHeadPivot.add(agBezel);

  const artGaeoFace = createArtGaeoFaceCanvas(THREE, maxAniso);
  const artGaeoFaceMat = new THREE.MeshStandardMaterial({
    map: artGaeoFace.texture,
    emissive: new THREE.Color(0xffffff),
    emissiveMap: artGaeoFace.texture,
    emissiveIntensity: 1.25,
    roughness: 0.18,
    metalness: 0.04
  });
  const agFaceGeo = new THREE.ShapeGeometry(agRounded(0.318, 0.252, 0.054), 12);
  const afp = agFaceGeo.attributes.position, afu = agFaceGeo.attributes.uv;
  for (let i = 0; i < afp.count; i++) afu.setXY(i, (afp.getX(i) + 0.159) / 0.318, (afp.getY(i) + 0.126) / 0.252);
  afu.needsUpdate = true;
  const agFaceMesh = new THREE.Mesh(agFaceGeo, artGaeoFaceMat);
  agFaceMesh.position.set(0, 0, 0.161); agFaceMesh.userData.skipOutline = true; agHeadPivot.add(agFaceMesh);

  // Coral-Terracotta & Sunlit-Ochre Studio Headphones with Cobalt Accents!
  const agBand = new THREE.Mesh(new THREE.TorusGeometry(0.242, 0.022, 12, 32, Math.PI * 1.06), matAgTerra);
  agBand.rotation.z = -Math.PI * 0.03; agBand.position.set(0, 0.03, 0.01); agBand.scale.set(1.04, 0.94, 1.35);
  agHeadPivot.add(agBand);
  [-1, 1].forEach((side) => {
    const accBand = new THREE.Mesh(new THREE.TorusGeometry(0.242, 0.024, 10, 12, 0.24), matAgOchre);
    accBand.rotation.z = side < 0 ? Math.PI * 0.72 : Math.PI * 0.16;
    accBand.position.set(0, 0.03, 0.01); accBand.scale.set(1.04, 0.94, 1.38); accBand.userData.skipOutline = true;
    agHeadPivot.add(accBand);
    const cup = new THREE.Group(); cup.position.set(side * 0.236, 0.01, 0.01); agHeadPivot.add(cup);
    const cush = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.094, 0.034, 20), matAgWarmDark);
    cush.rotation.z = Math.PI / 2; cush.position.x = -side * 0.012; cup.add(cush);
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.088, 0.044, 20), matAgTerra);
    shell.rotation.z = Math.PI / 2; shell.position.x = side * 0.014; cup.add(shell);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.008, 10, 20), matAgOchre);
    ring.rotation.y = Math.PI / 2; ring.position.x = side * 0.026; ring.userData.skipOutline = true; cup.add(ring);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.012, 18), matSpkCobalt);
    cap.rotation.z = Math.PI / 2; cap.position.x = side * 0.036; cap.userData.skipOutline = true; cup.add(cap);
  });

  let artGaeoMood = 'idle';
  let artGaeoMoodTimer = null;
  let artGaeoBounce = 0;
  let lastArtGaeoDraw = 0;
  const setArtGaeoMood = (nextMood = 'idle') => {
    artGaeoMood = nextMood;
    if (nextMood === 'happy' || nextMood === 'shield') artGaeoBounce = 1;
    if (artGaeoMoodTimer) { clearTimeout(artGaeoMoodTimer); artGaeoMoodTimer = null; }
    if (nextMood === 'happy' || nextMood === 'shield') {
      artGaeoMoodTimer = setTimeout(() => { if (artGaeoMood === nextMood) artGaeoMood = 'idle'; }, 3400);
    }
    artGaeoFace.render(clock ? clock.getElapsedTime() : 0, artGaeoMood, pointerNorm.x, pointerNorm.y, focusedRoomId === 'gaeo');
  };

  if (!modelMode) {
    registerInteractive('gaeo', artGaeoGroup, [0.90, 0.90, 0.72], [0, 0.42, 0], (h, f, t) => {
      const active = Math.max(h, f);
      artGaeoBounce *= 0.91;
      agBodyPivot.position.y = 0.054 + Math.sin(t * 2.4) * 0.005 + Math.max(0, Math.sin(t * 14) * 0.028 * artGaeoBounce);
      const tapSpeed = artGaeoMood === 'happy' ? 11.0 : 3.2;
      const tapAmp = artGaeoMood === 'happy' ? 0.14 : (0.04 + active * 0.05);
      agRightLeg.rotation.z = 0.08 + Math.sin(t * tapSpeed) * tapAmp;
      agLeftLeg.rotation.z = -Math.sin(t * tapSpeed * 0.5) * 0.025;

      const targetHeadY = (f > 0.2 ? -0.14 : 0.06) + pointerNorm.x * (0.24 * active);
      const targetHeadX = (-0.12 * (1 - f)) + (artGaeoMood === 'thinking' ? -0.1 : 0) - pointerNorm.y * (0.14 * active);
      const targetHeadZ = artGaeoMood === 'shield' ? Math.sin(t * 24) * 0.11 * artGaeoBounce : Math.sin(t * 1.8) * 0.045;
      agHeadPivot.rotation.y += (targetHeadY - agHeadPivot.rotation.y) * 0.12;
      agHeadPivot.rotation.x += (targetHeadX - agHeadPivot.rotation.x) * 0.12;
      agHeadPivot.rotation.z += (targetHeadZ - agHeadPivot.rotation.z) * 0.14;
      artGaeoFaceMat.emissiveIntensity = (nightState.isNight ? 1.38 : 1.18) + active * 0.22;
      matAgOchre.emissiveIntensity = (nightState.isNight ? 0.95 : 0.45) + active * 0.35;
    });
  }

  const liveWindow = createLiveWindowScenery(THREE, maxAniso);
  const sceneryPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.65, 2.45),
    new THREE.MeshBasicMaterial({ map: liveWindow.texture, toneMapped: false })
  );
  sceneryPlane.position.set(-0.06, 0.02, -0.78);
  sceneryPlane.userData.skipOutline = true;
  winGroup.add(sceneryPlane);

  const glassPane = new THREE.Mesh(
    new THREE.PlaneGeometry(winW - frameT * 2, winH - frameT * 2),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.1, roughness: 0.08 })
  );
  glassPane.position.set(0, 0, -0.05); glassPane.userData.skipOutline = true; winGroup.add(glassPane);

  // Window acts as an interactive Day <-> Night Sun/Moon Time-Passage Switch (clickable, NO hover overlay/outline!)
  const winHitMesh = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.12, winH + 0.12, 0.24), new THREE.MeshBasicMaterial({ visible: false }));
  winHitMesh.position.set(0, 0, 0.02);
  winHitMesh.userData.skipOutline = true;
  winGroup.add(winHitMesh);

  // =========================================================================
  // 2. Ultra-Subtle Hidden Flush Return Door + Real 3D Obsidian Vestibule (Opens ONLY via Wristwatch!)
  // =========================================================================
  const doorRoomGroup = new THREE.Group();
  doorRoomGroup.position.set(SIDE_X, 0, -0.88);
  doorRoomGroup.rotation.y = -Math.PI / 2;
  scene.add(doorRoomGroup);

  // Real 3D Obsidian Dev Atelier Vestibule recessed behind the right-wall door!
  const obsidianVestibule = new THREE.Group();
  obsidianVestibule.position.set(0, 0, -0.02);
  obsidianVestibule.visible = false;
  doorRoomGroup.add(obsidianVestibule);

  const vObsWallMat = new THREE.MeshStandardMaterial({ color: 0x090b12, roughness: 0.85, metalness: 0.12 });
  const vObsFloorMat = new THREE.MeshStandardMaterial({ color: 0x0d1018, roughness: 0.42, metalness: 0.35 });
  const vDepth = 2.5;
  const ovFloor = new THREE.Mesh(new THREE.PlaneGeometry(1.15, vDepth), vObsFloorMat);
  ovFloor.rotation.x = -Math.PI / 2; ovFloor.position.set(0, 0.005, -vDepth / 2); obsidianVestibule.add(ovFloor);
  const ovCeil = new THREE.Mesh(new THREE.PlaneGeometry(1.15, vDepth), vObsWallMat);
  ovCeil.rotation.x = Math.PI / 2; ovCeil.position.set(0, 2.20, -vDepth / 2); obsidianVestibule.add(ovCeil);
  const ovLeft = new THREE.Mesh(new THREE.PlaneGeometry(vDepth, 2.22), vObsWallMat);
  ovLeft.rotation.y = Math.PI / 2; ovLeft.position.set(-0.52, 1.10, -vDepth / 2); obsidianVestibule.add(ovLeft);
  const ovRight = new THREE.Mesh(new THREE.PlaneGeometry(vDepth, 2.22), vObsWallMat);
  ovRight.rotation.y = -Math.PI / 2; ovRight.position.set(0.52, 1.10, -vDepth / 2); obsidianVestibule.add(ovRight);
  const ovBack = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 2.24), new THREE.MeshBasicMaterial({ color: 0x05060a }));
  ovBack.position.set(0, 1.10, -vDepth); obsidianVestibule.add(ovBack);
  // Subtle brushed-chrome floor guide strip leading into Obsidian Dev Atelier
  const ovChromeStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.06, vDepth * 0.85), new THREE.MeshBasicMaterial({ color: 0x7a88a8, transparent: true, opacity: 0.48 }));
  ovChromeStrip.rotation.x = -Math.PI / 2; ovChromeStrip.position.set(0, 0.012, -vDepth / 2); obsidianVestibule.add(ovChromeStrip);
  const portalObsidianLight = new THREE.PointLight(0x88a4e6, 0, 5.5, 1.4);
  portalObsidianLight.position.set(0, 1.65, -0.95); obsidianVestibule.add(portalObsidianLight);

  // Ultra-subtle hairline seam (barely noticeable against the linen wall!)
  const doorGapFrame = new THREE.Mesh(new THREE.PlaneGeometry(1.00, 2.18), new THREE.MeshBasicMaterial({ color: 0xcbc2b4 }));
  doorGapFrame.position.set(0, 1.10, -0.008); doorGapFrame.userData.skipOutline = true; doorRoomGroup.add(doorGapFrame);

  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.49, 0, 0.0);
  doorRoomGroup.add(doorPivot);

  // Identical wall material so it disappears cleanly into the right side wall until swung open!
  const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.98, 2.16, 0.042), matWall);
  doorLeaf.position.set(0.49, 1.08, 0.01); doorLeaf.receiveShadow = true; doorPivot.add(doorLeaf);

  // Tiny recessed warm-stone handle (blends subtly!)
  const matSubtleHandle = new THREE.MeshStandardMaterial({ color: 0xc5bcb0, roughness: 0.55, metalness: 0.25 });
  const doorHandleArm = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.012, 0.016), matSubtleHandle);
  doorHandleArm.position.set(0.81, 0.98, 0.036); doorPivot.add(doorHandleArm);

  // =========================================================================
  // 3. Brown Corkboard Moodboard on Back Wall (Pubmats & Visual Campaigns)
  // =========================================================================
  const corkGroup = new THREE.Group();
  corkGroup.position.set(0.56, 1.66, BACK_Z + 0.025);
  scene.add(corkGroup);

  const cbW = 2.22, cbH = 1.34;
  const corkBack = new THREE.Mesh(new THREE.BoxGeometry(cbW, cbH, 0.028), matCork);
  corkBack.receiveShadow = true; corkGroup.add(corkBack);

  const bf = 0.042;
  [
    [cbW + bf * 2, bf, 0.046, 0, cbH / 2 + bf / 2, 0.008],
    [cbW + bf * 2, bf, 0.046, 0, -cbH / 2 - bf / 2, 0.008],
    [bf, cbH, 0.046, -cbW / 2 - bf / 2, 0, 0.008],
    [bf, cbH, 0.046, cbW / 2 + bf / 2, 0, 0.008]
  ].forEach(([w, h, d, x, y, z]) => {
    const fBar = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matWalnut);
    fBar.position.set(x, y, z); fBar.castShadow = true; corkGroup.add(fBar);
  });

  const corkPosters = new Map();
  // 4 Clearly Separated Pinned Paper Series Stacks (Cohesive Top Cover Paper at Rest -> Actual Pubmats when Inside Section!)
  const posterSlots = [
    { x: -0.72, y: 0.26, w: 0.54, h: 0.56, rot: -0.028, tape: '#60a5fa' },
    { x: -0.04, y: 0.28, w: 0.54, h: 0.56, rot: 0.016, tape: '#f59e0b' },
    { x: 0.64, y: 0.25, w: 0.54, h: 0.56, rot: 0.028, tape: '#ef4444' },
    { x: -0.44, y: -0.34, w: 0.54, h: 0.48, rot: -0.015, tape: '#10b981' }
  ];
  const pubmatItems = data?.pubmats || [];
  const matStackPaper = new THREE.MeshStandardMaterial({ color: 0xf4eee4, roughness: 0.92 });
  const matStackPaperTint = new THREE.MeshStandardMaterial({ color: 0xe8dfd1, roughness: 0.94 });

  posterSlots.forEach((slot, idx) => {
    const series = pubmatItems[idx] || pubmatItems[0];
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 512; pCanvas.height = Math.round(512 * (slot.h / slot.w));
    const pCtx = pCanvas.getContext('2d');
    const pTex = new THREE.CanvasTexture(pCanvas);
    pTex.colorSpace = THREE.SRGBColorSpace; pTex.anisotropy = maxAniso;

    const drawCover = () => {
      drawCorkSeriesCover(pCtx, pCanvas.width, pCanvas.height, series, idx);
      pTex.needsUpdate = true;
    };
    const drawWork = (workObj) => {
      const renderItem = workObj
        ? { ...series, title: workObj.title || series?.title, coverImage: workObj.image ?? series?.coverImage, year: workObj.year || series?.year }
        : series;
      const repaint = () => { drawSwissEditorialPoster(pCtx, pCanvas.width, pCanvas.height, renderItem, repaint); pTex.needsUpdate = true; };
      repaint();
    };
    drawCover();

    const pHolder = new THREE.Group();
    pHolder.position.set(slot.x, slot.y, 0.024); pHolder.rotation.z = slot.rot; corkGroup.add(pHolder);

    // Physical stacked backing papers pinned underneath the top cover sheet (makes every series look like a real grouped stack!)
    const backingSheets = [
      { ox: -0.022, oy: -0.024, oz: -0.015, rz: 0.042, mat: matStackPaperTint },
      { ox: 0.018, oy: -0.015, oz: -0.010, rz: -0.032, mat: matStackPaper },
      { ox: -0.010, oy: -0.008, oz: -0.005, rz: 0.018, mat: matStackPaperTint }
    ];
    backingSheets.forEach((bs) => {
      const sheet = new THREE.Mesh(new THREE.BoxGeometry(slot.w, slot.h, 0.004), bs.mat);
      sheet.position.set(bs.ox, bs.oy, bs.oz);
      sheet.rotation.z = bs.rz;
      sheet.castShadow = true;
      sheet.userData.skipOutline = true;
      pHolder.add(sheet);
    });

    const pMesh = new THREE.Mesh(new THREE.BoxGeometry(slot.w, slot.h, 0.006), new THREE.MeshStandardMaterial({ map: pTex, roughness: 0.86 }));
    pMesh.castShadow = true; pMesh.userData.skipOutline = true; pHolder.add(pMesh);

    const tape = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.04), new THREE.MeshStandardMaterial({ color: slot.tape, transparent: true, opacity: 0.78, roughness: 0.6 }));
    tape.position.set(0, slot.h / 2 - 0.004, 0.007); tape.rotation.z = (idx % 2 === 0 ? -0.07 : 0.06); tape.userData.skipOutline = true; pHolder.add(tape);

    const pinHead = new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 12), idx % 2 === 0 ? matBrass : matSteel);
    pinHead.position.set(slot.w * 0.34, slot.h * 0.40, 0.016); pinHead.userData.skipOutline = true; pHolder.add(pinHead);
    if (series?.id) corkPosters.set(series.id, { group: pHolder, baseZ: 0.024, slotX: slot.x, slotY: slot.y, drawCover, drawWork, showingWork: false });
  });

  const resetCorkSeriesCovers = () => {
    activeCorkId = null;
    corkPosters.forEach((p) => {
      if (p.showingWork) {
        p.drawCover();
        p.showingWork = false;
      }
    });
  };

  // Decorative pink top sticky note on corkboard
  const topPinkNote = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.17, 0.004), new THREE.MeshStandardMaterial({ color: '#f7b2b2', roughness: 0.9 }));
  topPinkNote.position.set(-0.22, 0.52, 0.022); topPinkNote.rotation.z = -0.04; topPinkNote.userData.skipOutline = true; corkGroup.add(topPinkNote);

  // =========================================================================
  // 3B. INTERACTIVE CORKBOARD STICKY NOTES CLUSTER -> CREATIVE PEER REVIEWS (`reviews`)
  // Placed low & deep into the bottom-right corner of the corkboard!
  // =========================================================================
  const artReviewsGroup = new THREE.Group();
  artReviewsGroup.position.set(1.32, 1.17, BACK_Z + 0.056);
  scene.add(artReviewsGroup);

  // Supporting fanned pastel sticky notes behind the live review sticky note
  const mintBackNote = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.005), new THREE.MeshStandardMaterial({ color: '#9ee6b8', roughness: 0.9 }));
  mintBackNote.position.set(-0.15, -0.06, -0.004); mintBackNote.rotation.z = 0.08; mintBackNote.castShadow = true; artReviewsGroup.add(mintBackNote);
  const blushBackNote = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.005), new THREE.MeshStandardMaterial({ color: '#f7c5be', roughness: 0.9 }));
  blushBackNote.position.set(0.12, 0.07, -0.006); blushBackNote.rotation.z = -0.10; blushBackNote.castShadow = true; artReviewsGroup.add(blushBackNote);

  // Live Top Sticky Note (displays approved Creative Peer Review with avatar, name, role/org & quote!)
  const artReviewCanvas = createCreativeReviewNoteCanvas(THREE, maxAniso);
  const artReviewMat = new THREE.MeshStandardMaterial({
    map: artReviewCanvas.texture,
    roughness: 0.88,
    metalness: 0.0,
    transparent: true,
    opacity: 1
  });
  const artMainNote = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.008), [
    matOak, matOak, matOak, matOak, artReviewMat, matOak
  ]);
  artMainNote.rotation.z = -0.03;
  artMainNote.castShadow = true;
  artReviewsGroup.add(artMainNote);

  // Washi tape + brass pushpin anchoring the top creative review sticky note
  const revTape = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.034), new THREE.MeshStandardMaterial({ color: '#10b981', transparent: true, opacity: 0.72, roughness: 0.6 }));
  revTape.position.set(-0.04, 0.155, 0.008); revTape.rotation.z = 0.06; revTape.userData.skipOutline = true; artReviewsGroup.add(revTape);
  const revPin = new THREE.Mesh(new THREE.SphereGeometry(0.016, 12, 12), matBrass);
  revPin.position.set(0.09, 0.125, 0.014); revPin.userData.skipOutline = true; artReviewsGroup.add(revPin);

  let curArtReviewId = null;
  const setPeerReviewNote = (review, idx = 0, total = 0, instant = false) => {
    const nextId = review?.id || '__empty__';
    if (!window.gsap || instant || nextId === curArtReviewId) {
      curArtReviewId = nextId;
      artReviewCanvas.draw(review || null, idx, total);
      artReviewMat.opacity = 1;
      return;
    }
    curArtReviewId = nextId;
    window.gsap.killTweensOf(artMainNote.rotation);
    window.gsap.to(artMainNote.rotation, {
      x: -0.45,
      duration: 0.18,
      ease: 'power2.in',
      onComplete: () => {
        artReviewCanvas.draw(review || null, idx, total);
        window.gsap.to(artMainNote.rotation, { x: 0, duration: 0.28, ease: 'back.out(1.6)' });
      }
    });
  };

  registerInteractive('reviews', artReviewsGroup, [0.52, 0.42, 0.10], [0, 0, 0.03], (h, f) => {
    artMainNote.position.z = h * 0.018 + f * 0.025;
  });

  let activeCorkId = null;
  registerInteractive('pubmats', corkGroup, [cbW + 0.12, cbH + 0.12, 0.16], [0, 0, 0.02], () => {
    corkPosters.forEach((p, id) => {
      const tz = id === activeCorkId ? p.baseZ + 0.055 : p.baseZ;
      p.group.position.z += (tz - p.group.position.z) * 0.16;
    });
  });

  // =========================================================================
  // 4. Compact Warm-Oak & Mid-Slate Cutting-Mat Studio Desk + Under-Desk Drawer!
  // =========================================================================
  const deskGroup = new THREE.Group();
  const DESK_Y = 0.76;
  const DESK_Z = -0.64;
  deskGroup.position.set(0.0, 0, DESK_Z);
  scene.add(deskGroup);

  const deskW = 3.22, deskD = 1.36;
  const tabletop = new THREE.Mesh(new THREE.BoxGeometry(deskW, 0.058, deskD), matOak);
  tabletop.position.set(0, DESK_Y - 0.029, 0); tabletop.castShadow = true; tabletop.receiveShadow = true; deskGroup.add(tabletop);

  const legH = DESK_Y - 0.058;
  [[-deskW / 2 + 0.1, -deskD / 2 + 0.1], [deskW / 2 - 0.1, -deskD / 2 + 0.1], [-deskW / 2 + 0.1, deskD / 2 - 0.1], [deskW / 2 - 0.1, deskD / 2 - 0.1]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.052, legH, 0.052), matCharcoal);
    leg.position.set(lx, legH / 2, lz); leg.castShadow = true; deskGroup.add(leg);
  });
  // Deeper architectural side aprons flanking the thick center drawer bay
  const apronL = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.25, 1.14), matWalnut); apronL.position.set(-1.14, DESK_Y - 0.183, -0.02); deskGroup.add(apronL);
  const apronR = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.25, 1.14), matWalnut); apronR.position.set(1.14, DESK_Y - 0.183, -0.02); deskGroup.add(apronR);

  const cuttingMat = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.008, 0.96), matCuttingMat);
  cuttingMat.position.set(0, DESK_Y + 0.004, 0.05); cuttingMat.receiveShadow = true; deskGroup.add(cuttingMat);

  // =========================================================================
  // 5. THICK, DEEP UNDER-DESK CREATIVE TOOLS DRAWER (`stack` — Solid Box + Recessed Tray!)
  // =========================================================================
  const drawerGroup = new THREE.Group();
  const DRAWER_CLOSED_Z = -0.40;
  drawerGroup.position.set(0, DESK_Y - 0.184, DRAWER_CLOSED_Z);
  scene.add(drawerGroup);

  // Deep recessed wooden drawer box (thick walls, solid bottom slab, dark felt tray liner!)
  const dW = 1.50, dH = 0.225, dD = 0.86;
  const drawerBottom = new THREE.Mesh(new THREE.BoxGeometry(dW, 0.032, dD), matWalnut);
  drawerBottom.position.set(0, -dH / 2 + 0.016, 0); drawerBottom.castShadow = true; drawerGroup.add(drawerBottom);

  const drawerFeltLiner = new THREE.Mesh(
    new THREE.BoxGeometry(dW - 0.08, 0.03, dD - 0.08),
    new THREE.MeshStandardMaterial({ map: feltPbr.map, bumpMap: feltPbr.bumpMap, bumpScale: 0.007, roughness: 0.94 })
  );
  drawerFeltLiner.position.set(0, 0.015, 0); drawerFeltLiner.userData.skipOutline = true; drawerGroup.add(drawerFeltLiner);

  // Thick solid left, right & back walnut walls rising around the tool tray!
  const drawerWallL = new THREE.Mesh(new THREE.BoxGeometry(0.042, dH, dD), matWalnut);
  drawerWallL.position.set(-dW / 2 + 0.021, 0, 0); drawerWallL.castShadow = true; drawerGroup.add(drawerWallL);
  const drawerWallR = new THREE.Mesh(new THREE.BoxGeometry(0.042, dH, dD), matWalnut);
  drawerWallR.position.set(dW / 2 - 0.021, 0, 0); drawerWallR.castShadow = true; drawerGroup.add(drawerWallR);
  const drawerWallBack = new THREE.Mesh(new THREE.BoxGeometry(dW, dH, 0.042), matWalnut);
  drawerWallBack.position.set(0, 0, -dD / 2 + 0.021); drawerGroup.add(drawerWallBack);

  // Thick chamfered solid-oak drawer front fascia + brushed-brass bar handle & standoffs
  const drawerFront = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.248, 0.052), matOak);
  drawerFront.position.set(0, 0, dD / 2 + 0.012); drawerFront.castShadow = true; drawerGroup.add(drawerFront);
  const drawerHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.48, 16), matBrass);
  drawerHandle.rotation.z = Math.PI / 2; drawerHandle.position.set(0, 0.015, dD / 2 + 0.072); drawerGroup.add(drawerHandle);
  [-0.19, 0.19].forEach((sx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.04, 12), matBrass);
    post.rotation.x = Math.PI / 2; post.position.set(sx, 0.015, dD / 2 + 0.05); drawerGroup.add(post);
  });

  // Creative Tool Logo Cards cleanly organized in 2 rows (Back = DESIGN incl. Aseprite, Front = MOTION) inside the deep wooden drawer!
  const drawerCardMeshes = [];
  const designRow = drawerTools.filter((t) => t.group === 'DESIGN');
  const motionRow = drawerTools.filter((t) => t.group !== 'DESIGN');
  [
    { list: designRow, tz: -0.18 },
    { list: motionRow, tz: 0.15 }
  ].forEach(({ list, tz }) => {
    const count = Math.max(list.length, 1);
    const span = 1.32;
    const stepX = count > 1 ? span / count : 0;
    const startX = -((count - 1) * stepX) / 2;
    const cardW = Math.min(0.195, stepX - 0.02);
    list.forEach((tool, col) => {
      const tx = startX + col * stepX;
      const cTex = createDrawerToolTexture(THREE, maxAniso, tool);
      const cardMesh = new THREE.Mesh(
        new THREE.BoxGeometry(cardW, 0.016, 0.145),
        [matBrass, matBrass, new THREE.MeshStandardMaterial({ map: cTex, roughness: 0.48 }), matCharcoal, matBrass, matBrass]
      );
      cardMesh.position.set(tx, 0.044, tz);
      cardMesh.userData = { tool, baseY: 0.044, baseZ: tz, hoverVal: 0, skipOutline: true };
      drawerGroup.add(cardMesh);
      drawerCardMeshes.push(cardMesh);
    });
  });

  registerInteractive('stack', drawerGroup, [1.60, 0.30, 0.42], [0, 0, dD / 2 + 0.02], (h, f) => {
    drawerGroup.position.z = DRAWER_CLOSED_Z + h * 0.09 + f * 0.78;
  });

  // =========================================================================
  // 6. FLIPPABLE CANVAS EASEL STAND (`editorial` — Left, Slightly Behind the Notebook!)
  // =========================================================================
  const easelGroup = new THREE.Group();
  easelGroup.position.set(-0.56, DESK_Y, -1.04);
  easelGroup.rotation.y = 0.20;
  scene.add(easelGroup);

  [-0.14, 0.14].forEach((sx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.54, 0.022), matWalnut);
    leg.position.set(sx, 0.26, 0); leg.rotation.z = sx < 0 ? -0.14 : 0.14; leg.rotation.x = -0.18; leg.castShadow = true; easelGroup.add(leg);
  });
  const easelBackLeg = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.50, 0.022), matWalnut);
  easelBackLeg.position.set(0, 0.24, -0.14); easelBackLeg.rotation.x = 0.34; easelGroup.add(easelBackLeg);
  const easelLedge = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.024, 0.06), matWalnut);
  easelLedge.position.set(0, 0.14, 0.05); easelGroup.add(easelLedge);
  // Top brass flip-bar clip on the canvas stand!
  const easelClipBar = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.028, 0.032), matBrass);
  easelClipBar.position.set(0, 0.65, -0.036); easelGroup.add(easelClipBar);

  // Base static canvas sheet + hinged flipping canvas sheet!
  const makeCanvasSheet = () => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 640;
    const ctx = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
    return { tex, draw: (it) => { drawSwissEditorialPoster(ctx, 512, 640, it, () => { drawSwissEditorialPoster(ctx, 512, 640, it); tex.needsUpdate = true; }); tex.needsUpdate = true; } };
  };
  const easelBaseSheet = makeCanvasSheet();
  const easelFlipSheet = makeCanvasSheet();
  let curEaselItem = data?.editorial?.[0] || null;
  easelBaseSheet.draw(curEaselItem);

  const easelBackBoard = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.52, 0.016),
    [matWalnut, matWalnut, matWalnut, matWalnut, new THREE.MeshStandardMaterial({ map: easelBaseSheet.tex, roughness: 0.85 }), matWalnut]
  );
  easelBackBoard.position.set(0, 0.39, 0.008); easelBackBoard.rotation.x = -0.18; easelBackBoard.castShadow = true; easelGroup.add(easelBackBoard);

  // Reusable Precision Corner Book-Ring (Flush Punched Hole + Thin Metallic Eyelet + Clean Perpendicular Steel Ring + Clasp!)
  const matHoleDark = new THREE.MeshBasicMaterial({ color: 0x181512 });
  const matRingSteel = new THREE.MeshStandardMaterial({ color: 0xd4dbe4, roughness: 0.24, metalness: 0.88 });
  const matRingEyelet = new THREE.MeshStandardMaterial({ color: 0xc59a45, roughness: 0.32, metalness: 0.82 });
  const createCornerBinderRing = (holeX, holeY, frontZ, ringRadius = 0.025, centerZ = frontZ - 0.006) => {
    const g = new THREE.Group();
    // 1. Dark punched hole flush on front sheet
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.0072, 20), matHoleDark);
    hole.position.set(holeX, holeY, frontZ + 0.0007);
    hole.userData.skipOutline = true;
    g.add(hole);
    // 2. Ultra-thin flush metallic eyelet surrounding the hole
    const eyelet = new THREE.Mesh(new THREE.RingGeometry(0.0068, 0.0108, 24), matRingEyelet);
    eyelet.position.set(holeX, holeY, frontZ + 0.0010);
    eyelet.userData.skipOutline = true;
    g.add(eyelet);
    // 3. Sleek brushed-steel book-ring whose inner arc threads dead-center through (holeX, holeY) & outer arc loops cleanly outside the corner!
    const ringPivot = new THREE.Group();
    const diag = ringRadius * Math.SQRT1_2;
    ringPivot.position.set(holeX + diag, holeY + diag, centerZ);
    ringPivot.rotation.order = 'ZYX';
    ringPivot.rotation.z = Math.PI * 0.25;
    ringPivot.rotation.x = Math.PI * 0.5;
    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(ringRadius, 0.0025, 12, 36), matRingSteel);
    ringMesh.userData.skipOutline = true;
    ringPivot.add(ringMesh);
    // Tiny metallic clasp barrel on the outer arc of the book-ring
    const clasp = new THREE.Mesh(new THREE.CylinderGeometry(0.0036, 0.0036, 0.0085, 10), matRingSteel);
    clasp.position.set(ringRadius, 0, 0);
    clasp.userData.skipOutline = true;
    ringPivot.add(clasp);
    g.add(ringPivot);
    return g;
  };

  // Subtle multi-sheet stack edges + Precision Upper-Right Book-Ring on Easel Board!
  const easelUnderSheet = new THREE.Mesh(new THREE.BoxGeometry(0.424, 0.522, 0.008), matStackPaper);
  easelUnderSheet.position.set(0.004, 0.386, -0.002); easelUnderSheet.rotation.x = -0.18; easelUnderSheet.userData.skipOutline = true; easelGroup.add(easelUnderSheet);
  const easelRingMount = new THREE.Group();
  easelRingMount.position.set(0, 0.39, 0.008);
  easelRingMount.rotation.x = -0.18;
  easelRingMount.add(createCornerBinderRing(0.184, 0.234, 0.0085, 0.025, 0.0));
  easelGroup.add(easelRingMount);

  // Hinged top-mounted flipping canvas leaf (curls up & over the easel top bar!)
  const canvasFlipPivot = new THREE.Group();
  canvasFlipPivot.position.set(0, 0.646, -0.028);
  canvasFlipPivot.rotation.x = -0.18;
  canvasFlipPivot.visible = false;
  easelGroup.add(canvasFlipPivot);

  const flipCanvasMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.415, 0.515),
    new THREE.MeshStandardMaterial({ map: easelFlipSheet.tex, roughness: 0.86, side: THREE.DoubleSide })
  );
  flipCanvasMesh.position.set(0, -0.258, 0.012);
  flipCanvasMesh.userData.skipOutline = true;
  canvasFlipPivot.add(flipCanvasMesh);

  let activeCanvasTween = null;
  const flipCanvasSheet = (nextItem, instant = false) => {
    if (!nextItem) return;
    if (activeCanvasTween) { activeCanvasTween.kill(); activeCanvasTween = null; }
    if (!window.gsap || instant || curEaselItem?.id === nextItem.id) {
      curEaselItem = nextItem;
      easelBaseSheet.draw(nextItem);
      canvasFlipPivot.visible = false;
      return;
    }
    easelFlipSheet.draw(curEaselItem);
    curEaselItem = nextItem;
    easelBaseSheet.draw(nextItem);
    canvasFlipPivot.rotation.x = -0.18;
    canvasFlipPivot.visible = true;
    activeCanvasTween = window.gsap.to(canvasFlipPivot.rotation, {
      x: -Math.PI * 1.08,
      duration: 0.54,
      ease: 'power2.inOut',
      onComplete: () => {
        canvasFlipPivot.visible = false;
        activeCanvasTween = null;
      }
    });
  };

  registerInteractive('editorial', easelGroup, [0.56, 0.72, 0.44], [0, 0.35, 0], () => {});

  // =========================================================================
  // 7. VISUAL ARTIFACTS -> LEANING 3D ARTIFACT CARDS STACK (`artifacts` — Tilted Toward Camera!)
  // =========================================================================
  const artCardsGroup = new THREE.Group();
  artCardsGroup.position.set(-1.12, DESK_Y + 0.008, -0.60);
  artCardsGroup.rotation.y = 0.26;
  scene.add(artCardsGroup);

  // Sculpted wooden & brass angled leaning support stand so the cards tilt upright facing the camera!
  const leanBase = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.022, 0.24), matWalnut);
  leanBase.position.set(0, 0.011, 0.02); leanBase.castShadow = true; artCardsGroup.add(leanBase);
  const leanLip = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.024, 0.022), matBrass);
  leanLip.position.set(0, 0.026, 0.13); artCardsGroup.add(leanLip);
  const leanBackRest = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.26, 0.02), matWalnut);
  leanBackRest.position.set(0, 0.14, -0.07); leanBackRest.rotation.x = -0.42; leanBackRest.castShadow = true; artCardsGroup.add(leanBackRest);

  const artLeanPivot = new THREE.Group();
  artLeanPivot.position.set(0, 0.17, 0.03);
  artLeanPivot.rotation.x = -0.44; // Leaning upright facing directly toward the camera!
  artCardsGroup.add(artLeanPivot);

  const initialArtSeries = data?.artifacts?.[0] || null;
  const resolveSeriesCards = (seriesItem) => {
    if (Array.isArray(seriesItem?.works) && seriesItem.works.length) {
      return seriesItem.works.slice(0, 4).map((w) => ({
        ...seriesItem,
        id: w.id || seriesItem.id,
        title: w.title || seriesItem.title,
        coverImage: w.image ?? seriesItem.coverImage,
        year: w.year || seriesItem.year
      }));
    }
    return (data?.artifacts || []).slice(0, 4);
  };
  const artList = resolveSeriesCards(initialArtSeries);
  const artRestOffsets = [
    { x: 0.010, y: 0.006, rot: 0.025 },
    { x: -0.008, y: 0.004, rot: -0.018 },
    { x: 0.007, y: -0.005, rot: 0.015 },
    { x: -0.006, y: 0.003, rot: -0.01 }
  ];

  // Precision Upper-Right Metallic Book-Ring clipped cleanly through the tilted Artifact Card Series stack!
  const cardRingGroup = createCornerBinderRing(0.204, 0.134, 0.048, 0.028, 0.022);
  artLeanPivot.add(cardRingGroup);

  const artCardSlots = Array.from({ length: 4 }, (_, idx) => {
    const item = artList[idx] || artList[0];
    const c = document.createElement('canvas'); c.width = 512; c.height = 360;
    const ctx = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
    const paint = (it) => {
      const targetIt = it || item;
      const repaint = () => { drawSwissEditorialPoster(ctx, 512, 360, targetIt, repaint); tex.needsUpdate = true; };
      repaint();
    };
    paint(item);
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.32, 0.011),
      [matCeramic, matCeramic, matCeramic, matCeramic, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.62 }), matWalnut]
    );
    const ro = artRestOffsets[idx] || { x: 0, y: 0, rot: 0 };
    mesh.position.set(ro.x, ro.y, (3 - idx) * 0.014);
    mesh.rotation.z = ro.rot;
    mesh.castShadow = true;
    mesh.visible = idx < artList.length;
    artLeanPivot.add(mesh);
    return { mesh, paint };
  });
  const artCardMeshes = artCardSlots.map((s) => s.mesh);

  let artOrder = artList.map((_, i) => i);
  let swappingArtIdx = -1;
  const artAnim = { spread: 0 };

  const setArtifactSeries = (seriesItem) => {
    const cards = resolveSeriesCards(seriesItem);
    swappingArtIdx = -1;
    artOrder = cards.map((_, i) => i);
    artCardSlots.forEach((slot, idx) => {
      if (idx < cards.length) {
        slot.mesh.visible = true;
        slot.paint(cards[idx]);
      } else {
        slot.mesh.visible = false;
      }
    });
  };

  const swapArtifactCard = () => {
    if (swappingArtIdx !== -1 || artOrder.length < 2) return artOrder[0] || 0;
    const topIdx = artOrder.shift();
    artOrder.push(topIdx);
    const topMesh = artCardMeshes[topIdx];
    if (window.gsap && topMesh) {
      swappingArtIdx = topIdx;
      const backPos = artOrder.length - 1;
      const destX = backPos * 0.032;
      const destY = backPos * 0.022;
      const destZ = 0;
      const tl = window.gsap.timeline({ onComplete: () => { swappingArtIdx = -1; } });
      tl.to(topMesh.position, { x: -0.52, z: 0.11, duration: 0.2, ease: 'power2.out' })
        .to(topMesh.position, { z: -0.015, y: destY, duration: 0.15, ease: 'power1.inOut' })
        .to(topMesh.position, { x: destX, y: destY, z: destZ, duration: 0.22, ease: 'power2.inOut' });
    }
    onArtifactSwap?.(artOrder[0]);
    return artOrder[0];
  };

  registerInteractive('artifacts', artCardsGroup, [0.58, 0.42, 0.36], [0, 0.18, 0.02], (_h, f) => {
    artAnim.spread += (f - artAnim.spread) * 0.14;
    artOrder.forEach((mIdx, stackPos) => {
      if (mIdx === swappingArtIdx) return;
      const m = artCardMeshes[mIdx];
      const ro = artRestOffsets[stackPos] || { x: 0, y: 0, rot: 0 };
      const sp = artAnim.spread;
      const tz = (artOrder.length - 1 - stackPos) * (0.015 + sp * 0.008);
      const tx = ro.x * (1 - sp) + sp * (stackPos * 0.032);
      const ty = ro.y * (1 - sp) + sp * (stackPos * 0.022);
      const tr = ro.rot * (1 - sp) + sp * (-stackPos * 0.025);
      m.position.x += (tx - m.position.x) * 0.16;
      m.position.y += (ty - m.position.y) * 0.16;
      m.position.z += (tz - m.position.z) * 0.16;
      m.rotation.z += (tr - m.rotation.z) * 0.16;
    });
  });

  // =========================================================================
  // 8. CLOSED HARDCOVER SUMMARY NOTEBOOK (`monograph` — Closed at Rest, Opens Smoothly on Click!)
  // =========================================================================
  const notebookGroup = new THREE.Group();
  notebookGroup.position.set(0.0, DESK_Y + 0.01, -0.52);
  scene.add(notebookGroup);

  // Back cover & inner pages block (Right side when closed/open)
  const nbBackBoard = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.014, 0.66), matWalnut);
  nbBackBoard.position.set(0.245, 0.007, 0); nbBackBoard.castShadow = true; notebookGroup.add(nbBackBoard);
  const nbPageBlock = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.024, 0.62), new THREE.MeshStandardMaterial({ color: 0xf4eee3, roughness: 0.9 }));
  nbPageBlock.position.set(0.24, 0.024, 0); nbPageBlock.userData.skipOutline = true; notebookGroup.add(nbPageBlock);

  // Spine strip
  const nbSpine = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.042, 0.662), new THREE.MeshStandardMaterial({ color: 0x3b2818, roughness: 0.72 }));
  nbSpine.position.set(0.0, 0.022, 0); notebookGroup.add(nbSpine);

  const nbLeftCanvas = createNotebookPageCanvas(THREE, maxAniso);
  const nbRightCanvas = createNotebookPageCanvas(THREE, maxAniso);
  const nbFlipFront = createNotebookPageCanvas(THREE, maxAniso);
  const nbFlipBack = createNotebookPageCanvas(THREE, maxAniso);

  const enrichPage = (p) => (p?.portrait ? { ...p, portraitImage: data?.profile?.portraitImage || '', name: data?.profile?.name || 'Ricksmer Cabatingan' } : p);
  const initSp = data?.notebookSpreads?.[0] || { left: null, right: null };
  nbLeftCanvas.draw(enrichPage(initSp.left));
  nbRightCanvas.draw(initSp.right);

  const nbRightPage = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.60), new THREE.MeshStandardMaterial({ map: nbRightCanvas.texture, roughness: 0.88 }));
  nbRightPage.rotation.x = -Math.PI / 2; nbRightPage.position.set(0.238, 0.037, 0); nbRightPage.userData.skipOutline = true; notebookGroup.add(nbRightPage);

  // Hinged Hardcover Front Lid (Closed at 0 rad on overview; swings open to PI rad revealing Left Page!)
  const nbFrontCoverPivot = new THREE.Group();
  nbFrontCoverPivot.position.set(0.0, 0.038, 0);
  notebookGroup.add(nbFrontCoverPivot);

  const closedCoverTex = createClosedNotebookCoverTexture(THREE, maxAniso);
  const nbFrontLid = new THREE.Mesh(
    new THREE.BoxGeometry(0.49, 0.014, 0.66),
    [matWalnut, matWalnut, new THREE.MeshStandardMaterial({ map: closedCoverTex, roughness: 0.62 }), matWalnut, matWalnut, matWalnut]
  );
  nbFrontLid.position.set(0.245, 0.007, 0); nbFrontLid.castShadow = true; nbFrontCoverPivot.add(nbFrontLid);

  // Left Page mounted neatly on the underside of the front cover (faces UP cleanly when opened to PI!)
  const nbLeftPage = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.60), new THREE.MeshStandardMaterial({ map: nbLeftCanvas.texture, roughness: 0.88 }));
  nbLeftPage.rotation.x = Math.PI / 2; // Underside of lid -> faces straight UP once lid rotates +PI around Z!
  nbLeftPage.rotation.z = Math.PI;
  nbLeftPage.position.set(0.238, -0.0015, 0);
  nbLeftPage.userData.skipOutline = true;
  nbFrontCoverPivot.add(nbLeftPage);

  const leafGroup = new THREE.Group();
  leafGroup.position.set(0, 0.044, 0); leafGroup.visible = false; notebookGroup.add(leafGroup);
  const leafFrontGeo = new THREE.PlaneGeometry(0.45, 0.60, 18, 1);
  leafFrontGeo.rotateX(-Math.PI / 2); leafFrontGeo.translate(0.225, 0, 0);
  const leafBackGeo = leafFrontGeo.clone();
  const bUv = leafBackGeo.attributes.uv;
  for (let i = 0; i < bUv.count; i++) bUv.setX(i, 1 - bUv.getX(i));
  bUv.needsUpdate = true;
  const leafBasePos = new Float32Array(leafFrontGeo.attributes.position.array);
  const leafFrontMesh = new THREE.Mesh(leafFrontGeo, new THREE.MeshStandardMaterial({ map: nbFlipFront.texture, roughness: 0.88, side: THREE.FrontSide }));
  leafFrontMesh.userData.skipOutline = true; leafGroup.add(leafFrontMesh);
  const leafBackMesh = new THREE.Mesh(leafBackGeo, new THREE.MeshStandardMaterial({ map: nbFlipBack.texture, roughness: 0.88, side: THREE.BackSide }));
  leafBackMesh.userData.skipOutline = true; leafGroup.add(leafBackMesh);

  let curNbLeft = enrichPage(initSp.left);
  let curNbRight = initSp.right;
  let activeNbTween = null;

  const setNotebookSpread = (leftPage, rightPage, dir = 1, instant = false) => {
    const el = enrichPage(leftPage);
    if (activeNbTween) { activeNbTween.kill(); activeNbTween = null; }
    if (!window.gsap || instant || !curNbLeft || !curNbRight) {
      curNbLeft = el; curNbRight = rightPage;
      nbLeftCanvas.draw(el); nbRightCanvas.draw(rightPage);
      leafGroup.visible = false; return;
    }
    const forward = dir > 0;
    if (forward) { nbFlipFront.draw(curNbRight); nbFlipBack.draw(el); nbRightCanvas.draw(rightPage); }
    else { nbFlipBack.draw(curNbLeft); nbFlipFront.draw(rightPage); nbLeftCanvas.draw(el); }
    curNbLeft = el; curNbRight = rightPage;

    const fPos = leafFrontGeo.attributes.position, bPos = leafBackGeo.attributes.position;
    const bend = (p) => {
      const cp = Math.max(0, Math.min(1, p));
      const baseA = cp * Math.PI, lift = Math.sin(cp * Math.PI), arch = lift * 0.08;
      for (let i = 0; i < fPos.count; i++) {
        const bx = leafBasePos[i * 3], bz = leafBasePos[i * 3 + 2], u = bx / 0.45;
        const localA = Math.max(0, Math.min(Math.PI, baseA - Math.sin(u * Math.PI * 0.85) * arch * (forward ? 0.9 : -0.9)));
        const nx = Math.cos(localA) * bx;
        const ny = Math.sin(localA) * bx + Math.sin(u * Math.PI) * arch * 0.45 + lift * 0.012;
        fPos.setXYZ(i, nx, ny, bz); bPos.setXYZ(i, nx, ny, bz);
      }
      fPos.needsUpdate = true; bPos.needsUpdate = true;
    };
    const st = { p: forward ? 0 : 1 }; bend(st.p); leafGroup.visible = true;
    activeNbTween = window.gsap.to(st, {
      p: forward ? 1 : 0, duration: 0.52, ease: 'sine.inOut',
      onUpdate: () => bend(st.p),
      onComplete: () => { nbLeftCanvas.draw(curNbLeft); nbRightCanvas.draw(curNbRight); leafGroup.visible = false; activeNbTween = null; }
    });
  };

  // Center the closed book visually at x=0 on overview, slide spine to x=0 when opening!
  registerInteractive('monograph', notebookGroup, [0.58, 0.12, 0.72], [0.24, 0.04, 0], (h, f) => {
    notebookGroup.position.x = -0.245 * (1 - f);
    nbFrontCoverPivot.rotation.z = h * 0.08 + f * Math.PI;
  });

  // =========================================================================
  // 9. BRAND SYSTEMS SWATCH FAN (`branding` — Color + Typography Aa + Logo Mark Strips!)
  // =========================================================================
  const fanGroup = new THREE.Group();
  fanGroup.position.set(-0.76, DESK_Y + 0.014, -0.22);
  fanGroup.rotation.y = 0.24;
  scene.add(fanGroup);

  const defaultBrand = data?.branding?.[0] || {
    title: 'GDGoC CIT-U',
    logoMark: '<GDG>',
    palette: ['#ea4335', '#4285f4', '#34a853', '#fbbc05'],
    fonts: { display: 'Google Sans', body: 'Inter', specimen: 'Aa <GDG>' }
  };
  const defaultSwatches = ['#2563eb', '#3b82f6', '#1f8a5b', '#10b981', '#e5a928', '#d9532f', '#be4b6d', '#2b3038'];
  const fanBlades = defaultSwatches.map((hex, idx) => {
    const bp = new THREE.Group(); bp.position.set(-0.13, idx * 0.0044, 0); fanGroup.add(bp);
    const c = document.createElement('canvas'); c.width = 448; c.height = 112;
    const ctx = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = maxAniso;
    const sideMat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.55 });
    const topMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.48 });
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.0038, 0.086), [sideMat, sideMat, topMat, sideMat, sideMat, sideMat]);
    blade.position.set(0.15, 0, 0); blade.castShadow = true; bp.add(blade);
    const repaint = (bObj, palList) => {
      const hVal = palList[Math.max(0, 3 - idx) % palList.length] || hex;
      sideMat.color.set(idx >= 4 ? (palList[0] || hex) : hVal);
      drawBrandStripCanvas(ctx, 448, 112, hVal, bObj, idx, () => repaint(bObj, palList));
      tex.needsUpdate = true;
    };
    repaint(defaultBrand, defaultBrand.palette || defaultSwatches);
    return { pivot: bp, sideMat, ctx, tex, idx, repaint };
  });
  const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.046, 16), matBrass);
  rivet.position.set(-0.13, 0.018, 0); fanGroup.add(rivet);

  registerInteractive('branding', fanGroup, [0.50, 0.14, 0.38], [0, 0.05, 0], (h, f) => {
    // Wider clean spread when focused so all 8 distinct strips (Logo, 2 Fonts, Pattern, Moodboard, 4 Colors) are legible!
    const spread = 0.13 + h * 0.04 + f * 0.21;
    fanBlades.forEach(({ pivot, idx }) => { pivot.rotation.y += ((idx - 3.5) * spread - pivot.rotation.y) * 0.14; });
  });
  const previewBrandPalette = (palOrBrand) => {
    const isObj = palOrBrand && !Array.isArray(palOrBrand) && typeof palOrBrand === 'object';
    const brand = isObj ? palOrBrand : defaultBrand;
    const list = isObj
      ? (Array.isArray(brand.palette) && brand.palette.length ? brand.palette : defaultSwatches)
      : (Array.isArray(palOrBrand) && palOrBrand.length ? palOrBrand : defaultSwatches);
    fanBlades.forEach(({ repaint }) => repaint(brand, list));
  };

  // =========================================================================
  // 10. STYLUS & DRAWING PAD (`motion` — Front-Right of Cutting Mat)
  // =========================================================================
  const padGroup = new THREE.Group();
  padGroup.position.set(0.72, DESK_Y + 0.01, -0.24);
  padGroup.rotation.y = -0.10;
  scene.add(padGroup);

  const padBody = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.018, 0.34), matCharcoal);
  padBody.position.y = 0.009; padBody.castShadow = true; padGroup.add(padBody);
  const motionPad = createMotionPadCanvas(THREE, maxAniso);
  const padScreenMat = new THREE.MeshStandardMaterial({
    color: 0x10141c, map: motionPad.texture, emissive: 0xffffff, emissiveMap: motionPad.texture,
    emissiveIntensity: 0.68, roughness: 0.92, metalness: 0.0, envMapIntensity: 0.04
  });
  const padScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.28), padScreenMat);
  padScreen.rotation.x = -Math.PI / 2; padScreen.position.set(0.012, 0.02, 0); padScreen.userData.skipOutline = true; padGroup.add(padScreen);

  const stylus = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.005, 0.26, 14), matCharcoal);
  stylus.rotation.z = Math.PI / 2; stylus.rotation.y = 0.16; stylus.position.set(-0.04, 0.018, -0.22); padGroup.add(stylus);

  registerInteractive('motion', padGroup, [0.62, 0.16, 0.50], [0, 0.06, -0.04], (h, f) => {
    padScreenMat.emissiveIntensity = 0.58 + Math.max(h, f) * 0.38;
  });

  // =========================================================================
  // 11. BUY ME A COFFEE CERAMIC MUG + OPENING LID + 3D BUZZING FLY (`coffee`)
  // =========================================================================
  const cupGroup = new THREE.Group();
  cupGroup.position.set(-1.28, DESK_Y, -0.20);
  scene.add(cupGroup);

  const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.014, 24), matCeramic);
  saucer.position.y = 0.007; saucer.castShadow = true; cupGroup.add(saucer);
  const mugBody = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.068, 0.14, 24), new THREE.MeshStandardMaterial({ color: 0xd96b43, roughness: 0.44 }));
  mugBody.position.y = 0.082; mugBody.castShadow = true; cupGroup.add(mugBody);
  const mugHandle = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.009, 10, 20, Math.PI), new THREE.MeshStandardMaterial({ color: 0xd96b43, roughness: 0.44 }));
  mugHandle.position.set(0.072, 0.085, 0); mugHandle.rotation.z = -Math.PI / 2; cupGroup.add(mugHandle);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.152, -0.076);
  cupGroup.add(lidPivot);
  const mugLid = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.016, 24), matOak);
  mugLid.position.set(0, 0.008, 0.076); lidPivot.add(mugLid);

  // Playful 3D Buzzing Fly!
  const flyGroup = new THREE.Group(); flyGroup.visible = false; cupGroup.add(flyGroup);
  const flyBody = new THREE.Mesh(new THREE.SphereGeometry(0.011, 10, 8), matCharcoal);
  flyBody.scale.set(0.8, 0.75, 1.4); flyBody.userData.skipOutline = true; flyGroup.add(flyBody);
  const wingMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, side: THREE.DoubleSide });
  const wingL = new THREE.Mesh(new THREE.PlaneGeometry(0.022, 0.012), wingMat); wingL.position.set(-0.012, 0.006, 0); wingL.userData.skipOutline = true; flyGroup.add(wingL);
  const wingR = new THREE.Mesh(new THREE.PlaneGeometry(0.022, 0.012), wingMat); wingR.position.set(0.012, 0.006, 0); wingR.userData.skipOutline = true; flyGroup.add(wingR);

  const coffeeAnim = { lid: 0, fly: 0 };
  registerInteractive('coffee', cupGroup, [0.28, 0.26, 0.28], [0, 0.10, 0], (h, _f, t) => {
    lidPivot.rotation.x = -(h * 0.12 + coffeeAnim.lid * 1.9);
    if (coffeeAnim.fly > 0.02) {
      flyGroup.visible = true;
      const r = coffeeAnim.fly * 0.11;
      flyGroup.position.set(Math.sin(t * 4.0) * r, 0.14 + coffeeAnim.fly * (0.14 + Math.sin(t * 5.6) * 0.024), Math.sin(t * 8.0) * r * 0.55);
      flyGroup.rotation.y = Math.atan2(Math.cos(t * 4.0) * 4.0, Math.cos(t * 8.0) * 4.4);
      const fl = Math.sin(t * 58) * 0.65; wingL.rotation.z = fl; wingR.rotation.z = -fl;
    } else flyGroup.visible = false;
  });

  // =========================================================================
  // 12. FLOATING 3x3x3 RUBIK'S CUBE (`contact` — Placed in Easel's Old Spot at 0.86, -0.92!)
  // =========================================================================
  const rubikGroup = new THREE.Group();
  rubikGroup.position.set(0.86, DESK_Y, -0.92);
  scene.add(rubikGroup);

  const cubeCoaster = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.165, 0.018, 28), matCeramic);
  cubeCoaster.position.y = 0.009; cubeCoaster.castShadow = true; rubikGroup.add(cubeCoaster);
  const cubeCoasterRing = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.006, 10, 28), matBrass);
  cubeCoasterRing.rotation.x = Math.PI / 2; cubeCoasterRing.position.y = 0.019; rubikGroup.add(cubeCoasterRing);

  const rubikPivot = new THREE.Group();
  rubikPivot.position.y = 0.22;
  rubikGroup.add(rubikPivot);

  // Build authentic 27-subcube 3x3x3 Rubik's Cube with colorful matte stickers!
  const coreDark = new THREE.MeshStandardMaterial({ color: 0x1e222a, roughness: 0.55 });
  const faceMats = {
    px: new THREE.MeshStandardMaterial({ color: 0xd9532f, roughness: 0.42 }), // Terracotta Red
    nx: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.42 }), // Warm Orange
    py: new THREE.MeshStandardMaterial({ color: 0xf6f1e8, roughness: 0.42 }), // Cream White
    ny: new THREE.MeshStandardMaterial({ color: 0xe5a928, roughness: 0.42 }), // Sunlit Yellow
    pz: new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.42 }), // Cobalt Blue
    nz: new THREE.MeshStandardMaterial({ color: 0x1f8a5b, roughness: 0.42 })  // Emerald Green
  };
  const subSize = 0.058, gap = 0.062;
  for (let ix = -1; ix <= 1; ix++) {
    for (let iy = -1; iy <= 1; iy++) {
      for (let iz = -1; iz <= 1; iz++) {
        const mats = [
          ix === 1 ? faceMats.px : coreDark,
          ix === -1 ? faceMats.nx : coreDark,
          iy === 1 ? faceMats.py : coreDark,
          iy === -1 ? faceMats.ny : coreDark,
          iz === 1 ? faceMats.pz : coreDark,
          iz === -1 ? faceMats.nz : coreDark
        ];
        const cubie = new THREE.Mesh(new THREE.BoxGeometry(subSize, subSize, subSize), mats);
        cubie.position.set(ix * gap, iy * gap, iz * gap);
        cubie.castShadow = true;
        rubikPivot.add(cubie);
      }
    }
  }

  // Diegetic Top Face OLED Panel on the Rubik's Cube ("SEND AN EMAIL" when Contact is open!)
  const rubikTopCanvas = createRubikTopScreenCanvas(THREE, maxAniso);
  const rubikScreenMat = new THREE.MeshStandardMaterial({
    map: rubikTopCanvas.texture, emissive: 0xffffff, emissiveMap: rubikTopCanvas.texture,
    emissiveIntensity: 0.05, roughness: 0.65, metalness: 0.0
  });
  const rubikTopFace = new THREE.Mesh(new THREE.PlaneGeometry(0.184, 0.184), rubikScreenMat);
  rubikTopFace.rotation.x = -Math.PI / 2;
  rubikTopFace.position.y = 0.094;
  rubikTopFace.userData.skipOutline = true;
  rubikPivot.add(rubikTopFace);

  let rubikScreenOn = false;
  registerInteractive('contact', rubikGroup, [0.36, 0.44, 0.36], [0, 0.22, 0], (h, f, t) => {
    const active = Math.max(h, f);
    rubikPivot.position.y = 0.22 + Math.sin(t * 2.1) * 0.016 + active * 0.05;
    if (f > 0.2) {
      // Settle smoothly facing the Contact camera so "SEND AN EMAIL" on the top face is crystal-clear!
      rubikPivot.rotation.x += (0.72 - rubikPivot.rotation.x) * 0.12;
      rubikPivot.rotation.y += (-0.28 - rubikPivot.rotation.y) * 0.12;
      rubikPivot.rotation.z += (0.0 - rubikPivot.rotation.z) * 0.12;
    } else {
      rubikPivot.rotation.x = 0.42 + Math.sin(t * 0.7) * 0.14;
      rubikPivot.rotation.y = t * 0.45;
      rubikPivot.rotation.z = Math.cos(t * 0.5) * 0.1;
    }
    const wantOn = f > 0.22;
    if (wantOn !== rubikScreenOn) {
      rubikScreenOn = wantOn;
      rubikTopCanvas.draw(wantOn);
    }
    rubikScreenMat.emissiveIntensity = wantOn ? 0.85 : 0.04;
  });

  // =========================================================================
  // 12B. WRISTWATCH HOLOGRAM PROJECTOR (`watch` — Right of Desk, Projects Dev Projects Carousel!)
  // =========================================================================
  const watchGroup = new THREE.Group();
  watchGroup.position.set(1.32, DESK_Y + 0.006, -0.44);
  watchGroup.rotation.y = -0.22;
  scene.add(watchGroup);

  const watchBodyPivot = new THREE.Group();
  watchGroup.add(watchBodyPivot);

  // Curved leather strap resting smoothly on the oak desk
  const matLeather = new THREE.MeshStandardMaterial({ color: 0x3b2c22, roughness: 0.76, metalness: 0.05 });
  const strapLoop = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.018, 12, 32), matLeather);
  strapLoop.rotation.y = Math.PI / 2;
  strapLoop.scale.set(1.25, 0.52, 1.3);
  strapLoop.position.set(0, 0.044, 0);
  strapLoop.castShadow = true;
  watchBodyPivot.add(strapLoop);

  // Brushed-steel watch case, lug bezel, crown & live ticking dial face
  const watchCase = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.068, 0.024, 32), matSteel);
  watchCase.position.set(0, 0.092, 0); watchCase.castShadow = true; watchBodyPivot.add(watchCase);
  const watchBezel = new THREE.Mesh(new THREE.TorusGeometry(0.070, 0.006, 10, 32), matCharcoal);
  watchBezel.rotation.x = Math.PI / 2; watchBezel.position.set(0, 0.104, 0); watchBodyPivot.add(watchBezel);
  const watchCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.016, 12), matBrass);
  watchCrown.rotation.z = Math.PI / 2; watchCrown.position.set(0.078, 0.092, 0); watchBodyPivot.add(watchCrown);

  const watchDial = createWatchDialTexture(THREE, maxAniso);
  const watchFaceMat = new THREE.MeshStandardMaterial({
    map: watchDial.texture, emissive: 0xffffff, emissiveMap: watchDial.texture, emissiveIntensity: 0.45, roughness: 0.24
  });
  const watchFaceMesh = new THREE.Mesh(new THREE.CircleGeometry(0.064, 32), watchFaceMat);
  watchFaceMesh.rotation.x = -Math.PI / 2; watchFaceMesh.position.set(0, 0.106, 0); watchFaceMesh.userData.skipOutline = true; watchBodyPivot.add(watchFaceMesh);

  // Holographic Emitter anchored DIRECTLY ON THE FACE OF THE WATCH!
  const watchHoloGroup = new THREE.Group();
  watchHoloGroup.position.set(0, 0.108, 0); // Flush with the watch dial glass!
  watchHoloGroup.visible = false;
  watchBodyPivot.add(watchHoloGroup);

  // 1. Glowing cyan emitter ring & crystal core light right on the watch face
  const dialEmitterMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const dialEmitterRing = new THREE.Mesh(new THREE.TorusGeometry(0.060, 0.0045, 10, 36), dialEmitterMat);
  dialEmitterRing.rotation.x = Math.PI / 2;
  dialEmitterRing.position.y = 0.002;
  dialEmitterRing.userData.skipOutline = true;
  watchHoloGroup.add(dialEmitterRing);

  const dialCoreGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: createHoloGlowTexture(THREE), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  dialCoreGlow.scale.set(0.30, 0.24, 1);
  dialCoreGlow.position.set(0, 0.04, 0);
  watchHoloGroup.add(dialCoreGlow);

  // 2. Feathered Volumetric Projection Beam fanning cleanly UPWARD directly from the watch crystal (r=0.058 -> r=0.33)
  const beamCanvas = document.createElement('canvas');
  beamCanvas.width = 256; beamCanvas.height = 256;
  const bCtx = beamCanvas.getContext('2d');
  const bGrad = bCtx.createLinearGradient(0, 256, 0, 0);
  bGrad.addColorStop(0.0, 'rgba(125, 211, 252, 0.82)');
  bGrad.addColorStop(0.28, 'rgba(129, 140, 248, 0.34)');
  bGrad.addColorStop(0.72, 'rgba(129, 140, 248, 0.10)');
  bGrad.addColorStop(1.0, 'rgba(129, 140, 248, 0.0)');
  bCtx.fillStyle = bGrad;
  bCtx.fillRect(0, 0, 256, 256);
  // Subtle vertical light streaks emanating from the watch dial
  for (let i = 0; i < 18; i++) {
    const rx = (i / 18) * 256;
    const rg = bCtx.createLinearGradient(0, 256, 0, 0);
    rg.addColorStop(0, 'rgba(224, 242, 254, 0.35)');
    rg.addColorStop(0.65, 'rgba(165, 180, 252, 0.08)');
    rg.addColorStop(1, 'rgba(165, 180, 252, 0)');
    bCtx.fillStyle = rg;
    bCtx.fillRect(rx, 0, 3, 256);
  }
  const beamTex = new THREE.CanvasTexture(beamCanvas);
  beamTex.colorSpace = THREE.SRGBColorSpace;
  const holoBeamMat = new THREE.MeshBasicMaterial({
    map: beamTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
  });
  const holoBeamMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.066, 0.54, 36, 1, true), holoBeamMat);
  holoBeamMesh.position.y = 0.27;
  holoBeamMesh.userData.skipOutline = true;
  watchHoloGroup.add(holoBeamMesh);

  // 3. Two animated rising holographic pulse rings traveling up from the watch face
  const pulseRings = [0, 0.5].map((phase) => {
    const pMat = new THREE.MeshBasicMaterial({ color: 0x93c5fd, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const pMesh = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 36), pMat);
    pMesh.rotation.x = Math.PI / 2;
    pMesh.userData.skipOutline = true;
    watchHoloGroup.add(pMesh);
    return { mesh: pMesh, mat: pMat, phase };
  });

  // 4. Enlarged Commanding Orbiting Dev Project Hologram Cards cleanly ABOVE the beam & watch face (Matches Dev Pen Scale!)
  const holoRing = new THREE.Group();
  holoRing.position.set(0, 0.55, 0);
  watchHoloGroup.add(holoRing);

  const devProjectsList = data?.devProjects || [];
  const holoCount = Math.max(devProjectsList.length, 1);
  const holoRadius = 0.56;
  const holoCardMats = [];
  devProjectsList.forEach((proj, idx) => {
    const angle = (idx / holoCount) * Math.PI * 2;
    const cardTex = createDevHoloCardTexture(THREE, maxAniso, proj);
    const cMat = new THREE.MeshBasicMaterial({ map: cardTex, transparent: true, opacity: 0.92, side: THREE.DoubleSide });
    holoCardMats.push(cMat);
    const cardMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.38), cMat);
    cardMesh.position.set(Math.sin(angle) * holoRadius, 0, Math.cos(angle) * holoRadius);
    cardMesh.rotation.y = angle;
    cardMesh.userData.skipOutline = true;
    holoRing.add(cardMesh);
  });

  const watchAnim = { lift: 0, proj: 0 };
  let watchCarouselAngle = 0;
  let isDraggingWatch = false;
  let dragStartX = 0;
  let lastReportedWatchIdx = 0;

  const setWatchSlide = (idx) => {
    if (!holoCount) return;
    watchCarouselAngle = -(idx / holoCount) * Math.PI * 2;
  };

  registerInteractive('watch', watchGroup, [0.30, 0.22, 0.30], [0, 0.08, 0], (h, _f, t) => {
    watchBodyPivot.position.y = h * 0.02 + watchAnim.lift * 0.07;
    // Rotate watch straight toward camera when projecting so front hologram card is dead-centered!
    watchGroup.rotation.y = -0.22 * (1 - watchAnim.lift);
    watchFaceMat.emissiveIntensity = 0.45 + watchAnim.proj * 0.95;

    const p = watchAnim.proj;
    watchHoloGroup.visible = p > 0.01;
    // Beam & cards rise smoothly out of the watch crystal (scale Y from watch face upward!)
    holoBeamMesh.scale.set(0.4 + p * 0.6, Math.max(0.01, p), 0.4 + p * 0.6);
    holoBeamMesh.position.y = 0.27 * p;
    holoBeamMat.opacity = p * 0.56;
    dialEmitterMat.opacity = p * (0.72 + Math.sin(t * 5.0) * 0.16);
    dialCoreGlow.material.opacity = p * 0.72;

    pulseRings.forEach((pr) => {
      const cycle = (t * 0.65 + pr.phase) % 1;
      const r = 0.07 + cycle * 0.44;
      pr.mesh.scale.set(r, r, 1);
      pr.mesh.position.y = (0.02 + cycle * 0.46) * p;
      pr.mat.opacity = p * Math.sin(cycle * Math.PI) * 0.45;
    });

    holoRing.position.y = 0.05 + p * 0.50;
    holoRing.scale.setScalar(Math.max(0.01, p));
    holoCardMats.forEach((m) => { m.opacity = p * 0.94; });
  });

  // =========================================================================
  // 13. STEALTH 3D MINI SAFE BOX (Back-Right Desk Corner — Unified Edit Mode, Zero Hover!)
  // =========================================================================
  const safeGroup = new THREE.Group();
  safeGroup.position.set(1.52, DESK_Y, -1.22);
  safeGroup.rotation.y = -0.22;
  scene.add(safeGroup);

  const matStealthStone = new THREE.MeshStandardMaterial({ color: 0xa69b8d, roughness: 0.78, metalness: 0.22 });
  const safeBody = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.15, 0.15), matStealthStone);
  safeBody.position.y = 0.075; safeBody.castShadow = true; safeGroup.add(safeBody);
  const safeDoor = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.12, 0.01), new THREE.MeshStandardMaterial({ color: 0x998e80, roughness: 0.72, metalness: 0.28 }));
  safeDoor.position.set(0, 0.075, 0.078); safeGroup.add(safeDoor);
  const safeDial = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.012, 16), matCharcoal);
  safeDial.rotation.x = Math.PI / 2; safeDial.position.set(-0.025, 0.075, 0.086); safeGroup.add(safeDial);
  const safeHandlePivot = new THREE.Group();
  safeHandlePivot.position.set(0.038, 0.075, 0.086); safeGroup.add(safeHandlePivot);
  const sArm = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.008, 0.008), matCharcoal);
  sArm.position.set(0.012, 0, 0.006); safeHandlePivot.add(sArm);

  const safeHitMesh = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.24), new THREE.MeshBasicMaterial({ visible: false }));
  safeHitMesh.position.set(0, 0.08, 0.02); safeGroup.add(safeHitMesh);

  // =========================================================================
  // 14. Tactile Studio Details (Tape Dispenser, Steel Ruler, Ceramic Marker Cup)
  // =========================================================================
  const tapeGroup = new THREE.Group(); tapeGroup.position.set(1.22, DESK_Y + 0.008, -1.00); tapeGroup.rotation.y = -0.32; scene.add(tapeGroup);
  const tapeBody = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.07, 0.06), matCeramic); tapeBody.position.y = 0.035; tapeBody.castShadow = true; tapeGroup.add(tapeBody);
  const tapeRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.034, 18), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.5 }));
  tapeRoll.rotation.x = Math.PI / 2; tapeRoll.position.set(-0.012, 0.062, 0); tapeGroup.add(tapeRoll);

  const ruler = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.006, 0.042), matSteel);
  ruler.position.set(0.32, DESK_Y + 0.011, -0.90); ruler.rotation.y = -0.18; scene.add(ruler);

  const cupProps = new THREE.Group(); cupProps.position.set(0.46, DESK_Y + 0.008, -1.04); scene.add(cupProps);
  const mCup = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.052, 0.14, 22), matCeramic); mCup.position.y = 0.07; mCup.castShadow = true; cupProps.add(mCup);
  [
    { col: '#2563eb', x: -0.018, z: -0.01, rx: -0.14, rz: 0.15 },
    { col: '#d9532f', x: 0.018, z: 0.01, rx: 0.12, rz: -0.16 },
    { col: '#1f8a5b', x: 0.0, z: -0.018, rx: -0.15, rz: -0.06 },
    { col: '#e5a928', x: -0.008, z: 0.018, rx: 0.14, rz: 0.10 }
  ].forEach((mk) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.007, 0.22, 10), new THREE.MeshStandardMaterial({ color: mk.col, roughness: 0.45 }));
    m.position.set(mk.x, 0.14, mk.z); m.rotation.set(mk.rx, 0, mk.rz); cupProps.add(m);
  });

  // =========================================================================
  // Hover-Only Labels (+ Dynamic Sun/Moon Day-Night Window Pin)
  // =========================================================================
  const pinEls = new Map();
  let windowPinEl = null;
  if (pinsLayerEl && !modelMode) {
    pinsLayerEl.innerHTML = '';
    CREATIVE_ROOMS.forEach((r) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'studio-pin';
      el.dataset.room = r.id;
      el.style.setProperty('--pin-accent', r.accent);
      el.textContent = r.label;
      el.addEventListener('click', () => { if (!focusedRoomId && !isTransitioning && !isPortalRunning) focusRoom(r.id); });
      pinsLayerEl.appendChild(el);
      pinEls.set(r.id, { el, anchor: new THREE.Vector3(...r.pinOffset) });
    });
    // Art-Gaeo Window Companion Pin (not in CREATIVE_ROOMS)
    const agPin = document.createElement('button');
    agPin.type = 'button';
    agPin.className = 'studio-pin';
    agPin.dataset.room = 'gaeo';
    agPin.style.setProperty('--pin-accent', '#f59e0b');
    agPin.textContent = 'Art-Gaeo';
    agPin.addEventListener('click', () => { if (!focusedRoomId && !isTransitioning && !isPortalRunning) focusRoom('gaeo'); });
    pinsLayerEl.appendChild(agPin);
    pinEls.set('gaeo', { el: agPin, anchor: new THREE.Vector3(-1.46, 1.32, -1.62) });

    // Left Shelf Retro Creative Speaker Music Pin
    speakerPinEl = document.createElement('button');
    speakerPinEl.type = 'button';
    speakerPinEl.className = 'studio-pin';
    speakerPinEl.dataset.room = 'speaker';
    speakerPinEl.style.setProperty('--pin-accent', '#d95b38');
    syncSpeakerPin();
    speakerPinEl.addEventListener('click', () => { if (!focusedRoomId && !isTransitioning && !isPortalRunning) toggleSpeakerMusic(); });
    pinsLayerEl.appendChild(speakerPinEl);
    pinEls.set('__speaker_toggle__', { el: speakerPinEl, anchor: new THREE.Vector3(-1.92, 2.22, -1.04) });

    windowPinEl = document.createElement('button');
    windowPinEl.type = 'button';
    windowPinEl.className = 'studio-pin';
    windowPinEl.style.setProperty('--pin-accent', '#f59e0b');
    windowPinEl.textContent = 'Night Time';
    windowPinEl.addEventListener('click', () => { if (!focusedRoomId && !isTransitioning && !isPortalRunning) toggleDayNight(); });
    pinsLayerEl.appendChild(windowPinEl);
    pinEls.set('__window_toggle__', { el: windowPinEl, anchor: new THREE.Vector3(-1.46, 2.38, -1.72) });
  }

  // =========================================================================
  // Animated Sun -> Sunset -> Dim Nocturnal Night + Delayed Narrow Overhead Spotlight!
  // =========================================================================
  const nightState = { phase: 0, spot: 0, timeBoost: 0, isNight: false, animActive: false };
  const cBgDay = new THREE.Color(0xd8cfc2), cBgSunset = new THREE.Color(0x9b705f), cBgNight = new THREE.Color(0x070910);
  const cSunDay = new THREE.Color(0xfff1d6), cSunSunset = new THREE.Color(0xff8442), cSunNight = new THREE.Color(0x28385c);
  const cHemiSkyDay = new THREE.Color(0xf2f5fa), cHemiSkyNight = new THREE.Color(0x121a30);
  const cHemiGndDay = new THREE.Color(0xb09f8a), cHemiGndNight = new THREE.Color(0x05070d);
  const tmpColor = new THREE.Color();

  // Collect all standard materials once so IBL reflections dim out smoothly to near-zero in Night Mode!
  // Material albedo colors (oak, walnut, cork, walls, furniture) are NEVER altered — only lighting changes!
  const sceneStdMats = [];
  const seenMats = new Set();
  scene.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const arr = Array.isArray(obj.material) ? obj.material : [obj.material];
    arr.forEach((m) => {
      if (m && m.isMeshStandardMaterial && !seenMats.has(m)) {
        seenMats.add(m);
        sceneStdMats.push({ mat: m, baseEnv: m.envMapIntensity ?? 1.0 });
      }
    });
  });

  const applyDayNightVisuals = (p, spotLvl = nightState.spot, dynWave = 0) => {
    if (modelMode) return;
    const cp = Math.max(0, Math.min(1, p));
    const sp = Math.max(0, Math.min(1, spotLvl));

    if (cp <= 0.5) tmpColor.copy(cBgDay).lerp(cBgSunset, cp * 2);
    else tmpColor.copy(cBgSunset).lerp(cBgNight, (cp - 0.5) * 2);
    scene.background.copy(tmpColor);
    if (scene.fog) scene.fog.color.copy(tmpColor);

    // Daylight fades ALL THE WAY to 0 as night falls (so overhead spotlight is the ONLY light source in Dark Mode!)
    if (cp <= 0.5) sunLight.color.copy(cSunDay).lerp(cSunSunset, cp * 2);
    else sunLight.color.copy(cSunSunset).lerp(cSunNight, (cp - 0.5) * 2);
    const dayRemain = Math.max(0, 1 - cp);
    sunLight.intensity = Math.max(0, (1.76 + dynWave * 0.08) * Math.pow(dayRemain, 1.35));
    sunLight.position.set(-3.6 + cp * 1.1, 4.1 - Math.sin(cp * Math.PI) * 1.5 - cp * 0.8, 0.85 - cp * 0.5);

    hemiLight.color.copy(cHemiSkyDay).lerp(cHemiSkyNight, cp);
    hemiLight.groundColor.copy(cHemiGndDay).lerp(cHemiGndNight, cp);
    hemiLight.intensity = 0.06 + (0.62 - 0.06) * Math.pow(dayRemain, 1.55);

    fillLight.intensity = 0.24 * Math.pow(dayRemain, 1.6);

    // Narrow overhead spotlight + soft table bounce + subtle dim dual-tone gradient LED wash in Dark Mode!
    nightSpotLight.intensity = sp * (8.2 + dynWave * 0.30);
    deskBounceLight.intensity = sp * (1.75 + dynWave * 0.06);
    nightLedLeft.intensity = sp * (1.05 + dynWave * 0.05);
    nightLedRight.intensity = sp * (0.72 - dynWave * 0.04);
    spotHazeMesh.visible = sp > 0.01;
    spotHazeMat.opacity = sp * (0.11 + dynWave * 0.006);

    // Smoothly dim environment IBL reflections while keeping wood, desk & furniture materials true-to-life
    const envScale = 0.05 + 0.95 * Math.pow(dayRemain, 1.55);
    for (let i = 0; i < sceneStdMats.length; i++) {
      sceneStdMats[i].mat.envMapIntensity = sceneStdMats[i].baseEnv * envScale;
    }

    renderer.toneMappingExposure = 0.96 - cp * 0.16;
  };

  let themeNotified = false;
  let nightTimeline = null;
  const setNightMode = (wantNight, instant = false) => {
    if (modelMode) return;
    nightState.isNight = !!wantNight;
    if (windowPinEl) {
      windowPinEl.textContent = nightState.isNight ? 'Daytime' : 'Night Time';
      windowPinEl.style.setProperty('--pin-accent', nightState.isNight ? '#93c5fd' : '#f59e0b');
    }
    if (nightTimeline) { nightTimeline.kill(); nightTimeline = null; }
    if (instant || !window.gsap) {
      nightState.phase = nightState.isNight ? 1 : 0;
      nightState.spot = nightState.isNight ? 1 : 0;
      nightState.animActive = false;
      applyDayNightVisuals(nightState.phase, nightState.spot, 0);
      renderer.shadowMap.needsUpdate = true;
      liveWindow.render(clock.getElapsedTime(), nightState.phase, nightState.timeBoost);
      onThemeChange?.(nightState.isNight);
      return;
    }

    nightState.animActive = true;
    themeNotified = false;
    nightTimeline = window.gsap.timeline({
      onComplete: () => {
        nightState.animActive = false;
        applyDayNightVisuals(nightState.phase, nightState.spot, 0);
        onThemeChange?.(nightState.isNight);
        nightTimeline = null;
      }
    });

    if (nightState.isNight) {
      // 1. Keep overhead spotlight OFF while day smoothly fades through sunset into full dark night
      nightState.spot = 0;
      nightTimeline.to(nightState, {
        phase: 1,
        timeBoost: nightState.timeBoost + 1.8,
        duration: 2.35,
        ease: 'power2.inOut',
        onUpdate: () => {
          applyDayNightVisuals(nightState.phase, nightState.spot, 0);
          if (!themeNotified && nightState.phase >= 0.52) {
            themeNotified = true;
            onThemeChange?.(true);
          }
        }
      })
      // 2. ONLY once night transition is completely finished, gently switch ON the dim narrow overhead spotlight!
      .to(nightState, {
        spot: 1,
        duration: 0.68,
        ease: 'power2.out',
        onUpdate: () => applyDayNightVisuals(nightState.phase, nightState.spot, 0)
      }, '+=0.14');
    } else {
      // 1. Switch OFF the overhead spotlight first, then smoothly animate Moon setting & sunrise back to Day!
      nightTimeline.to(nightState, {
        spot: 0,
        duration: 0.28,
        ease: 'power2.in',
        onUpdate: () => applyDayNightVisuals(nightState.phase, nightState.spot, 0)
      })
      .to(nightState, {
        phase: 0,
        timeBoost: nightState.timeBoost - 1.8,
        duration: 2.25,
        ease: 'power2.inOut',
        onUpdate: () => {
          applyDayNightVisuals(nightState.phase, nightState.spot, 0);
          if (!themeNotified && nightState.phase <= 0.48) {
            themeNotified = true;
            onThemeChange?.(false);
          }
        }
      });
    }
  };
  const toggleDayNight = () => setNightMode(!nightState.isNight, false);

  // =========================================================================
  // Art Atelier Live Layout Sync + Built-In Model Mode (Clay Wireframe + Orbit/Drag!)
  // =========================================================================
  const defaultTransforms = new Map();
  interactiveMap.forEach((entry, id) => {
    defaultTransforms.set(id, {
      pos: [entry.group.position.x, entry.group.position.y, entry.group.position.z],
      rotY: entry.group.rotation.y,
      scale: entry.group.scale.x
    });
  });

  const applyArtLayout = (layout) => {
    if (!layout || typeof layout !== 'object') return;
    if (creativeAudio && layout.audio) creativeAudio.configure(layout.audio);
    if (layout.objects && typeof layout.objects === 'object') {
      Object.entries(layout.objects).forEach(([id, cfg]) => {
        const entry = interactiveMap.get(id);
        const def = defaultTransforms.get(id);
        if (!entry || !def || !cfg) return;
        const pos = Array.isArray(cfg.pos) ? cfg.pos : def.pos;
        entry.group.position.set(Number(pos[0]) || 0, Number(pos[1]) || 0, Number(pos[2]) || 0);
        if (typeof cfg.rotY === 'number') entry.group.rotation.y = cfg.rotY;
        if (typeof cfg.scale === 'number') entry.group.scale.setScalar(Math.max(0.3, Math.min(2.5, cfg.scale)));
        const meta = CREATIVE_ROOMS.find((r) => r.id === id);
        // Normalize any legacy object-prop names saved in Supabase to actual section titles!
        const LEGACY_PROP_NAMES = /^(corkboard.*|flippable canvas|artifact cards|summary notebook|pantone swatch deck|stylus & drawing pad|creative tools drawer|floating rubik'?s? cube|hologram wristwatch)$/i;
        const resolvedLabel = (cfg.label && LEGACY_PROP_NAMES.test(String(cfg.label).trim()))
          ? (meta?.label || cfg.label)
          : cfg.label;
        if (meta) {
          if (resolvedLabel) meta.label = resolvedLabel;
          if (cfg.accent) meta.accent = cfg.accent;
        }
        const pin = pinEls.get(id);
        if (pin) {
          if (resolvedLabel) pin.el.textContent = resolvedLabel;
          if (cfg.accent) pin.el.style.setProperty('--pin-accent', cfg.accent);
        }
      });
    }
    if (layout.camera && !modelMode) {
      if (Array.isArray(layout.camera.pos) && layout.camera.pos.length === 3) {
        OVERVIEW_CAM_POS.x = Number(layout.camera.pos[0]);
        OVERVIEW_CAM_POS.y = Number(layout.camera.pos[1]);
        OVERVIEW_CAM_POS.z = Number(layout.camera.pos[2]);
      }
      if (Array.isArray(layout.camera.target) && layout.camera.target.length === 3) {
        OVERVIEW_CAM_TARGET.x = Number(layout.camera.target[0]);
        OVERVIEW_CAM_TARGET.y = Number(layout.camera.target[1]);
        OVERVIEW_CAM_TARGET.z = Number(layout.camera.target[2]);
      }
      if (layout.camera.fov) {
        camera.fov = Number(layout.camera.fov);
        camera.updateProjectionMatrix();
      }
      camera.position.set(OVERVIEW_CAM_POS.x, OVERVIEW_CAM_POS.y, OVERVIEW_CAM_POS.z);
      lookTarget.set(OVERVIEW_CAM_TARGET.x, OVERVIEW_CAM_TARGET.y, OVERVIEW_CAM_TARGET.z);
    }
  };

  if (artLayout) applyArtLayout(artLayout);

  // Model Mode visual styling (Low-Poly Architectural Clay + Blueprint Wireframe matching Dev Model Mode!)
  let modelSelectedId = null;
  let selectionBoxHelper = null;
  const orbitState = { yaw: 0, pitch: 0.28, dist: 4.35, dragging: false, panning: false, dragObj: false, lastX: 0, lastY: 0 };
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -DESK_Y);
  const dragWallPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -BACK_Z);
  const dragHitPt = new THREE.Vector3();
  const dragOffset = new THREE.Vector3();

  const syncOrbitFromCamera = () => {
    const dx = camera.position.x - lookTarget.x;
    const dy = camera.position.y - lookTarget.y;
    const dz = camera.position.z - lookTarget.z;
    orbitState.dist = Math.max(1.2, Math.sqrt(dx * dx + dy * dy + dz * dz));
    orbitState.yaw = Math.atan2(dx, dz);
    orbitState.pitch = Math.asin(Math.max(-0.92, Math.min(0.92, dy / orbitState.dist)));
  };

  const applyOrbitToCamera = () => {
    const cp = Math.cos(orbitState.pitch);
    camera.position.set(
      lookTarget.x + Math.sin(orbitState.yaw) * cp * orbitState.dist,
      lookTarget.y + Math.sin(orbitState.pitch) * orbitState.dist,
      lookTarget.z + Math.cos(orbitState.yaw) * cp * orbitState.dist
    );
    camera.lookAt(lookTarget);
  };

  const updateSelectionHelper = (isColliding = false) => {
    if (!modelMode) return;
    if (selectionBoxHelper) { scene.remove(selectionBoxHelper); selectionBoxHelper = null; }
    if (!modelSelectedId || !interactiveMap.has(modelSelectedId)) return;
    const grp = interactiveMap.get(modelSelectedId).group;
    const box = new THREE.Box3().setFromObject(grp);
    selectionBoxHelper = new THREE.Box3Helper(box, isColliding ? 0xf59e0b : 0x7dd3fc);
    scene.add(selectionBoxHelper);
  };

  // Non-Clipping Solid Collision Solver for Art Model Mode (Stops Cleanly — Zero Physics Pushing!)
  const computeArtCollisionBox = (group, outBox) => {
    outBox.makeEmpty();
    group.updateWorldMatrix(true, true);
    group.traverse((child) => {
      if (!child.isMesh || !child.visible) return;
      if (child.userData?.roomId || child.userData?.isOutline) return;
      if (child.material && child.material.visible === false) return;
      if (!child.geometry) return;
      if (!child.geometry.boundingBox) child.geometry.computeBoundingBox();
      if (child.geometry.boundingBox) {
        const b = child.geometry.boundingBox.clone().applyMatrix4(child.matrixWorld);
        outBox.union(b);
      }
    });
    return outBox;
  };

  const _artDragBox = new THREE.Box3();
  const _artObstacles = new Map();
  const cacheArtObstacles = (dragId) => {
    _artObstacles.clear();
    const PAD = 0.02;
    interactiveMap.forEach((entry, rid) => {
      if (rid === dragId || !entry.group?.visible) return;
      const b = computeArtCollisionBox(entry.group, new THREE.Box3());
      if (!b.isEmpty()) {
        b.expandByScalar(PAD);
        _artObstacles.set(rid, b);
      }
    });
  };

  const artCollidesAt = (grp, tx, ty, tz) => {
    const ox = grp.position.x, oy = grp.position.y, oz = grp.position.z;
    grp.position.set(tx, ty, tz);
    computeArtCollisionBox(grp, _artDragBox);
    grp.position.set(ox, oy, oz);
    if (_artDragBox.isEmpty()) return false;
    for (const [, otherBox] of _artObstacles) {
      if (_artDragBox.intersectsBox(otherBox)) return true;
    }
    return false;
  };

  const moveArtObjectWithCollision = (rid, desiredX, desiredY, desiredZ) => {
    const grp = interactiveMap.get(rid)?.group;
    if (!grp) return false;
    const isWall = rid === 'pubmats';
    const cx = isWall ? Math.max(-1.8, Math.min(1.8, desiredX)) : Math.max(-1.55, Math.min(1.55, desiredX));
    const cy = isWall ? Math.max(1.0, Math.min(2.6, desiredY)) : grp.position.y;
    const cz = isWall ? grp.position.z : Math.max(-1.25, Math.min(0.05, desiredZ));
    const px = grp.position.x, py = grp.position.y, pz = grp.position.z;
    if (!_artObstacles.size) cacheArtObstacles(rid);

    let fx = cx, fy = cy, fz = cz, hit = false;
    if (artCollidesAt(grp, cx, cy, cz)) {
      hit = true;
      const aClear = !artCollidesAt(grp, cx, py, pz);
      const bClear = !artCollidesAt(grp, px, cy, cz);
      if (aClear && !bClear) {
        fx = cx;
        let lo = 0, hi = 1;
        for (let i = 0; i < 6; i++) {
          const m = (lo + hi) * 0.5;
          if (!artCollidesAt(grp, fx, py + (cy - py) * m, pz + (cz - pz) * m)) lo = m;
          else hi = m;
        }
        fy = py + (cy - py) * lo;
        fz = pz + (cz - pz) * lo;
      } else if (bClear && !aClear) {
        fy = cy; fz = cz;
        let lo = 0, hi = 1;
        for (let i = 0; i < 6; i++) {
          const m = (lo + hi) * 0.5;
          if (!artCollidesAt(grp, px + (cx - px) * m, fy, fz)) lo = m;
          else hi = m;
        }
        fx = px + (cx - px) * lo;
      } else {
        let lo = 0, hi = 1;
        for (let i = 0; i < 7; i++) {
          const m = (lo + hi) * 0.5;
          if (!artCollidesAt(grp, px + (cx - px) * m, py + (cy - py) * m, pz + (cz - pz) * m)) lo = m;
          else hi = m;
        }
        fx = px + (cx - px) * lo;
        fy = py + (cy - py) * lo;
        fz = pz + (cz - pz) * lo;
      }
    }
    grp.position.set(fx, fy, fz);
    updateSelectionHelper(hit);
    return hit;
  };

  const selectArtObject = (id) => {
    modelSelectedId = id && interactiveMap.has(id) ? id : null;
    updateSelectionHelper();
    if (modelSelectedId) {
      const grp = interactiveMap.get(modelSelectedId).group;
      const meta = CREATIVE_ROOMS.find((r) => r.id === modelSelectedId);
      onModelSelect?.({
        id: modelSelectedId,
        label: meta?.label || modelSelectedId,
        objectName: meta?.objectName || modelSelectedId,
        accent: meta?.accent || '#2563eb',
        pos: [Number(grp.position.x.toFixed(3)), Number(grp.position.y.toFixed(3)), Number(grp.position.z.toFixed(3))],
        rotY: Number(grp.rotation.y.toFixed(3)),
        scale: Number(grp.scale.x.toFixed(3))
      });
    } else {
      onModelSelect?.(null);
    }
  };

  if (modelMode) {
    scene.background = new THREE.Color(0x090b12);
    scene.fog = new THREE.FogExp2(0x090b12, 0.045);
    const matClay = new THREE.MeshStandardMaterial({ color: 0x3b4254, roughness: 0.78, metalness: 0.14 });
    const matEdge = new THREE.LineBasicMaterial({ color: 0x8ea4c8, transparent: true, opacity: 0.34 });
    const meshList = [];
    scene.traverse((obj) => {
      if (obj.isMesh && obj.visible && obj.material && obj.material.visible !== false && !obj.userData.isOutline && !obj.userData.roomId) {
        meshList.push(obj);
      }
    });
    meshList.forEach((m) => {
      if (m === floor || m === sceneryPlane) { m.visible = false; return; }
      m.material = matClay;
      m.castShadow = false;
      m.receiveShadow = false;
      try {
        const edges = new THREE.EdgesGeometry(m.geometry, 26);
        const line = new THREE.LineSegments(edges, matEdge);
        line.userData.isOutline = true;
        m.add(line);
      } catch {}
    });
    // Blueprint reference grid under desk & floor
    const gridFloor = new THREE.GridHelper(12, 36, 0x3b4c6b, 0x1b2232);
    gridFloor.position.set(0, 0.004, -0.5);
    scene.add(gridFloor);
    const gridDesk = new THREE.GridHelper(3.2, 16, 0x526b94, 0x263147);
    gridDesk.position.set(0, DESK_Y + 0.008, DESK_Z);
    scene.add(gridDesk);

    hemiLight.color.set(0xdbeafe); hemiLight.groundColor.set(0x111520); hemiLight.intensity = 1.15;
    sunLight.color.set(0xffffff); sunLight.intensity = 1.1;
    fillLight.intensity = 0.55;
    syncOrbitFromCamera();
  }

  // =========================================================================
  // Pointer, Window Day/Night Click, Drawer Card Hover, Safe Click & Model Controls
  // =========================================================================
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  const pointerNorm = { x: 0, y: 0 };
  let pointerDirty = false;
  let hoveredRoomId = null;
  let hoveredWindow = false;
  let hoveredDrawerCard = null;
  let externalDrawerCard = null;
  let focusedRoomId = null;
  let isTransitioning = false;
  let isPortalRunning = false;
  let isPaused = false;
  let rafId = null;

  const updateHover = (nextId, isWin = false, isSpk = false) => {
    if (nextId === hoveredRoomId && isWin === hoveredWindow && isSpk === hoveredSpeaker) return;
    if (hoveredRoomId && pinEls.has(hoveredRoomId)) pinEls.get(hoveredRoomId).el.classList.remove('is-hovered');
    if (hoveredWindow && windowPinEl) windowPinEl.classList.remove('is-hovered');
    if (hoveredSpeaker && speakerPinEl) speakerPinEl.classList.remove('is-hovered');
    hoveredRoomId = nextId;
    hoveredWindow = isWin;
    hoveredSpeaker = isSpk;
    if (hoveredRoomId && pinEls.has(hoveredRoomId)) pinEls.get(hoveredRoomId).el.classList.add('is-hovered');
    if (hoveredWindow && windowPinEl) windowPinEl.classList.add('is-hovered');
    if (hoveredSpeaker && speakerPinEl) speakerPinEl.classList.add('is-hovered');
    renderer.domElement.style.cursor = (hoveredRoomId || hoveredWindow || hoveredSpeaker) ? 'pointer' : 'default';
  };

  // Subtle WebGL Backdrop Veil when Watch Hologram is Active!
  const veilScene = new THREE.Scene();
  const veilCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const veilMat = new THREE.MeshBasicMaterial({ color: 0x090d16, transparent: true, opacity: 0, depthTest: false, depthWrite: false });
  veilScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), veilMat));
  const setGroupLayer = (g, l) => g.traverse((o) => o.layers.set(l));

  const onPointerDown = (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    pointerNDC.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);

    if (modelMode) {
      orbitState.lastX = e.clientX; orbitState.lastY = e.clientY;
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (e.button === 0 && !e.shiftKey && hits.length) {
        const hitId = hits[0].object.userData.roomId;
        selectArtObject(hitId);
        const grp = interactiveMap.get(hitId)?.group;
        const plane = hitId === 'pubmats' ? dragWallPlane : dragPlane;
        if (grp && raycaster.ray.intersectPlane(plane, dragHitPt)) {
          cacheArtObstacles(hitId);
          dragOffset.copy(grp.position).sub(dragHitPt);
          orbitState.dragObj = true;
          renderer.domElement.style.cursor = 'grabbing';
        }
        return;
      }
      if (e.button === 2 || e.shiftKey) orbitState.panning = true;
      else orbitState.dragging = true;
      renderer.domElement.style.cursor = 'grabbing';
      return;
    }

    if (focusedRoomId === 'watch' && watchAnim.proj > 0.5) {
      isDraggingWatch = true;
      dragStartX = e.clientX;
      renderer.domElement.style.cursor = 'grabbing';
    }
  };

  const onPointerUp = () => {
    if (modelMode) {
      if (orbitState.dragObj && modelSelectedId) {
        updateSelectionHelper(false);
        const grp = interactiveMap.get(modelSelectedId)?.group;
        if (grp) {
          onModelTransform?.({
            id: modelSelectedId,
            dragEnd: true,
            pos: [Number(grp.position.x.toFixed(3)), Number(grp.position.y.toFixed(3)), Number(grp.position.z.toFixed(3))],
            rotY: Number(grp.rotation.y.toFixed(3)),
            scale: Number(grp.scale.x.toFixed(3))
          });
        }
      }
      _artObstacles.clear();
      orbitState.dragging = false; orbitState.panning = false; orbitState.dragObj = false;
      renderer.domElement.style.cursor = 'default';
      return;
    }
    if (isDraggingWatch) {
      isDraggingWatch = false;
      renderer.domElement.style.cursor = focusedRoomId === 'watch' ? 'grab' : 'default';
    }
  };

  const onPointerMove = (e) => {
    const rect = renderer.domElement.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    pointerNDC.set(nx, ny); pointerNorm.x = nx; pointerNorm.y = ny;

    if (modelMode) {
      const dx = e.clientX - orbitState.lastX;
      const dy = e.clientY - orbitState.lastY;
      orbitState.lastX = e.clientX; orbitState.lastY = e.clientY;
      if (orbitState.dragObj && modelSelectedId && interactiveMap.has(modelSelectedId)) {
        const grp = interactiveMap.get(modelSelectedId).group;
        const plane = modelSelectedId === 'pubmats' ? dragWallPlane : dragPlane;
        raycaster.setFromCamera(pointerNDC, camera);
        if (raycaster.ray.intersectPlane(plane, dragHitPt)) {
          if (modelSelectedId === 'pubmats') {
            moveArtObjectWithCollision(modelSelectedId, dragHitPt.x + dragOffset.x, dragHitPt.y + dragOffset.y, grp.position.z);
          } else {
            moveArtObjectWithCollision(modelSelectedId, dragHitPt.x + dragOffset.x, grp.position.y, dragHitPt.z + dragOffset.z);
          }
          onModelTransform?.({
            id: modelSelectedId,
            pos: [Number(grp.position.x.toFixed(3)), Number(grp.position.y.toFixed(3)), Number(grp.position.z.toFixed(3))],
            rotY: Number(grp.rotation.y.toFixed(3)),
            scale: Number(grp.scale.x.toFixed(3))
          });
        }
        return;
      }
      if (orbitState.dragging) {
        orbitState.yaw -= dx * 0.0065;
        orbitState.pitch = Math.max(-0.2, Math.min(1.35, orbitState.pitch + dy * 0.0055));
        applyOrbitToCamera();
      } else if (orbitState.panning) {
        const panSpeed = orbitState.dist * 0.0014;
        const right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0);
        const up = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1);
        lookTarget.addScaledVector(right, -dx * panSpeed);
        lookTarget.addScaledVector(up, dy * panSpeed);
        applyOrbitToCamera();
      }
      return;
    }

    if (isDraggingWatch) {
      const dx = e.clientX - dragStartX;
      dragStartX = e.clientX;
      watchCarouselAngle += dx * 0.008;
      return;
    }
    pointerDirty = true;
  };

  const onWheel = (e) => {
    if (!modelMode) return;
    e.preventDefault();
    orbitState.dist = Math.max(1.4, Math.min(9.0, orbitState.dist + e.deltaY * 0.0035));
    applyOrbitToCamera();
  };

  const onClick = (e) => {
    if (modelMode || isPaused || isTransitioning || isPortalRunning) return;
    if (e && typeof e.clientX === 'number') {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    }
    raycaster.setFromCamera(pointerNDC, camera);

    if (focusedRoomId === 'stack') {
      const cHits = raycaster.intersectObjects(drawerCardMeshes, false);
      hoveredDrawerCard = cHits.length ? cHits[0].object : null;
      return;
    }
    if (focusedRoomId === 'artifacts') {
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length && hits[0].object.userData.roomId === 'artifacts') swapArtifactCard();
      return;
    }
    if (focusedRoomId === 'contact') {
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length && hits[0].object.userData.roomId === 'contact') {
        window.location.href = data?.profile?.email || 'mailto:ricksmer.cabatingan@cit.edu';
      }
      return;
    }
    if (focusedRoomId === 'gaeo') {
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length && hits[0].object.userData.roomId === 'gaeo') {
        setArtGaeoMood('happy');
      }
      return;
    }
    if (focusedRoomId) return;

    // Clicking the Left Shelf Retro Speaker toggles sunlit studio music ON/OFF!
    const spkHits = raycaster.intersectObject(artSpeakerHitMesh, false);
    if (spkHits.length) {
      toggleSpeakerMusic();
      return;
    }

    // Clicking the Sun / Moon Window smoothly animates passing time (Day <-> Night Dark Mode!)
    // Make sure Art-Gaeo perched on the windowsill gets priority if clicked directly!
    const directHits = raycaster.intersectObjects(hitMeshes, false);
    if (directHits.length && directHits[0].object.userData.roomId === 'gaeo') {
      focusRoom('gaeo');
      return;
    }
    const wHits = raycaster.intersectObject(winHitMesh, false);
    if (wHits.length) {
      toggleDayNight();
      return;
    }

    // Stealth 3D Safe Box click -> opens Unified Studio Editor password prompt (ZERO hover highlight!)
    if (onSafeClick) {
      const sHits = raycaster.intersectObject(safeHitMesh, false);
      if (sHits.length) {
        if (window.gsap) window.gsap.fromTo(safeHandlePivot.rotation, { z: 0 }, { z: -0.45, duration: 0.16, yoyo: true, repeat: 1 });
        onSafeClick();
        return;
      }
    }

    let targetId = hoveredRoomId;
    if (!targetId) {
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length) targetId = hits[0].object.userData.roomId;
    }
    if (!targetId) return;
    focusRoom(targetId);
  };

  const onContextMenu = (e) => { if (modelMode) e.preventDefault(); };
  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  renderer.domElement.addEventListener('pointermove', onPointerMove);
  renderer.domElement.addEventListener('wheel', onWheel, { passive: false });
  renderer.domElement.addEventListener('contextmenu', onContextMenu);
  renderer.domElement.addEventListener('click', onClick);

  const getCreativeRoomCamera = (roomId) => {
    if (roomId === 'gaeo') {
      // 50/50 split -> frame Art-Gaeo centered inside LEFT 50%
      return { cameraPos: [-1.04, 1.18, -0.72], cameraTarget: [-1.14, 1.10, -1.62] };
    }
    return CREATIVE_ROOMS.find((r) => r.id === roomId) || null;
  };

  let hoveredCorkCamTarget = null;
  const focusCorkSeries = (seriesId) => {
    if (modelMode || focusedRoomId !== 'pubmats' || isPortalRunning) return;
    const baseRoom = getCreativeRoomCamera('pubmats');
    if (!baseRoom) return;
    if (!seriesId || !corkPosters.has(seriesId)) {
      hoveredCorkCamTarget = null;
      if (window.gsap) {
        window.gsap.to(camera.position, { x: baseRoom.cameraPos[0], y: baseRoom.cameraPos[1], z: baseRoom.cameraPos[2], duration: 0.52, ease: 'power3.out', overwrite: 'auto' });
        window.gsap.to(lookTarget, { x: baseRoom.cameraTarget[0], y: baseRoom.cameraTarget[1], z: baseRoom.cameraTarget[2], duration: 0.52, ease: 'power3.out', overwrite: 'auto' });
      }
      return;
    }
    const p = corkPosters.get(seriesId);
    const tx = corkGroup.position.x + (p.slotX || 0);
    const ty = corkGroup.position.y + (p.slotY || 0);
    hoveredCorkCamTarget = { cameraPos: [tx, ty, -0.22], cameraTarget: [tx, ty, -1.72] };
    if (window.gsap) {
      window.gsap.to(camera.position, { x: tx, y: ty, z: -0.22, duration: 0.52, ease: 'power3.out', overwrite: 'auto' });
      window.gsap.to(lookTarget, { x: tx, y: ty, z: -1.72, duration: 0.52, ease: 'power3.out', overwrite: 'auto' });
    }
  };

  function focusRoom(roomId, instant = false) {
    if (modelMode) return;
    const room = getCreativeRoomCamera(roomId);
    if (!room) return;
    hoveredCorkCamTarget = null;
    focusedRoomId = roomId;
    if (roomId !== 'reviews') setPeerReviewNote(null, 0, 0, true);
    isTransitioning = !instant;
    updateHover(null, false, false);
    if (roomId === 'gaeo') setArtGaeoMood('happy');
    pinsLayerEl?.classList.add('is-hidden');
    renderer.domElement.style.cursor = roomId === 'watch' ? 'grab' : (roomId === 'artifacts' || roomId === 'contact' || roomId === 'gaeo') ? 'pointer' : 'default';

    if (window.gsap && !instant) {
      window.gsap.killTweensOf(camera.position); window.gsap.killTweensOf(lookTarget); window.gsap.killTweensOf(coffeeAnim); window.gsap.killTweensOf(watchAnim);
      if (roomId === 'coffee') {
        const tl = window.gsap.timeline();
        tl.to(coffeeAnim, { lid: 1, duration: 0.42, ease: 'power2.out' })
          .to(coffeeAnim, { fly: 1, duration: 0.45, ease: 'power2.out' }, '-=0.1');
      }
      if (roomId === 'watch') {
        const tl = window.gsap.timeline();
        tl.to(watchAnim, { lift: 1, duration: 0.5, ease: 'power3.out' })
          .to(watchAnim, { proj: 1, duration: 0.42, ease: 'back.out(1.2)' });
      }
      window.gsap.to(camera.position, { x: room.cameraPos[0], y: room.cameraPos[1], z: room.cameraPos[2], duration: 0.78, ease: 'power3.inOut' });
      window.gsap.to(lookTarget, {
        x: room.cameraTarget[0], y: room.cameraTarget[1], z: room.cameraTarget[2], duration: 0.78, ease: 'power3.inOut',
        onComplete: () => { isTransitioning = false; }
      });
    } else {
      if (roomId === 'coffee') { coffeeAnim.lid = 1; coffeeAnim.fly = 1; }
      if (roomId === 'watch') { watchAnim.lift = 1; watchAnim.proj = 1; }
      camera.position.set(...room.cameraPos); lookTarget.set(...room.cameraTarget); isTransitioning = false;
    }
    onSelectRoom?.(roomId);
  }

  function resetCamera() {
    if (modelMode) return;
    const prev = focusedRoomId;
    hoveredCorkCamTarget = null;
    focusedRoomId = null; hoveredDrawerCard = null; externalDrawerCard = null;
    resetCorkSeriesCovers();
    setPeerReviewNote(null, 0, 0, true);
    isTransitioning = true;
    pinsLayerEl?.classList.remove('is-hidden');
    renderer.domElement.style.cursor = 'default';

    if (window.gsap) {
      window.gsap.killTweensOf(camera.position); window.gsap.killTweensOf(lookTarget); window.gsap.killTweensOf(coffeeAnim); window.gsap.killTweensOf(watchAnim);
      if (prev === 'coffee') {
        const tl = window.gsap.timeline();
        tl.to(coffeeAnim, { fly: 0, duration: 0.34, ease: 'power2.in' })
          .to(coffeeAnim, { lid: 0, duration: 0.38, ease: 'power2.inOut' });
      } else { coffeeAnim.fly = 0; coffeeAnim.lid = 0; }
      if (prev === 'watch') {
        const tl = window.gsap.timeline();
        tl.to(watchAnim, { proj: 0, duration: 0.3, ease: 'power2.in' })
          .to(watchAnim, { lift: 0, duration: 0.44, ease: 'power2.inOut' });
      } else { watchAnim.proj = 0; watchAnim.lift = 0; }
      window.gsap.to(camera.position, { x: OVERVIEW_CAM_POS.x, y: OVERVIEW_CAM_POS.y, z: OVERVIEW_CAM_POS.z, duration: 0.72, ease: 'power3.out' });
      window.gsap.to(lookTarget, {
        x: OVERVIEW_CAM_TARGET.x, y: OVERVIEW_CAM_TARGET.y, z: OVERVIEW_CAM_TARGET.z, duration: 0.72, ease: 'power3.out',
        onComplete: () => { isTransitioning = false; }
      });
    } else {
      camera.position.set(OVERVIEW_CAM_POS.x, OVERVIEW_CAM_POS.y, OVERVIEW_CAM_POS.z);
      lookTarget.set(OVERVIEW_CAM_TARGET.x, OVERVIEW_CAM_TARGET.y, OVERVIEW_CAM_TARGET.z);
      isTransitioning = false;
    }
  }

  // Grounded First-Person Human POV Departure -> Walk AROUND Right Edge of Desk, Look at Door Handle, Grab & Open Door, Walk Through!
  function openDevDoorPortal() {
    if (isPortalRunning || modelMode) return;
    isPortalRunning = true; isTransitioning = true; focusedRoomId = null;
    updateHover(null, false); pinsLayerEl?.classList.add('is-hidden');
    obsidianVestibule.visible = true;
    if (window.gsap) {
      window.gsap.killTweensOf(camera.position); window.gsap.killTweensOf(lookTarget); window.gsap.killTweensOf(watchAnim);

      // Walk smoothly AROUND the right edge of the desk at steady eye-height right up to arm's reach of the door handle!
      const walkPosCurve = new THREE.CatmullRomCurve3([
        camera.position.clone(),
        new THREE.Vector3(1.80, 1.48, 0.92),
        new THREE.Vector3(1.90, 1.46, 0.06),
        new THREE.Vector3(1.78, 1.44, -0.58),
        new THREE.Vector3(1.62, 1.42, -0.70)
      ], false, 'catmullrom', 0.45);

      // Look ahead while walking, then glance cleanly DOWN onto the subtle door handle (2.144, 0.98, -0.56)!
      const walkLookCurve = new THREE.CatmullRomCurve3([
        lookTarget.clone(),
        new THREE.Vector3(1.78, 1.12, -0.25),
        new THREE.Vector3(SIDE_X, 1.24, -0.52),
        new THREE.Vector3(SIDE_X, 1.08, -0.56),
        new THREE.Vector3(SIDE_X - 0.04, 0.99, -0.56)
      ], false, 'catmullrom', 0.45);

      const walkState = { t: 0 };
      const hs = { yOff: -0.52, grip: 0, rx: 0.10, ry: -0.10, rz: 0.06, curl: 0.28, shOp: 0, swing: 0, env: 0 };
      const ptPos = new THREE.Vector3(), ptLook = new THREE.Vector3();
      const idleLocal = new THREE.Vector3();

      povRig.rigRoot.visible = true;
      povRig.shadowMesh.visible = true;

      const syncHandFrame = () => {
        camera.lookAt(lookTarget);
        idleLocal.set(0.28, hs.yOff + Math.abs(hs.swing) * 0.020 * hs.env, -0.44 - hs.swing * 0.044 * hs.env);
        povRig.placeHandWithHandle(idleLocal, doorHandleArm, hs.grip, hs.rx, hs.ry, hs.rz, hs.curl);
        povRig.shadowMat.opacity = hs.shOp;
      };
      syncHandFrame();

      // Unmistakable First-Person Human Eye-Blink Overlay (solid curved eyelids sweeping top & bottom shut, zero idle edge shadow!)
      const triggerPovBlink = (closeDur = 0.17, holdDur = 0.09, openDur = 0.23) => {
        if (!window.gsap) return;
        let wrap = document.getElementById('pov-blink-overlay');
        if (!wrap) {
          wrap = document.createElement('div');
          wrap.id = 'pov-blink-overlay';
          wrap.setAttribute('aria-hidden', 'true');
          wrap.style.cssText = 'position:fixed;inset:0;z-index:10050;pointer-events:none;overflow:hidden;visibility:hidden;';
          const vig = document.createElement('div');
          vig.className = 'pov-lid-vig';
          vig.style.cssText = 'position:absolute;inset:0;background:radial-gradient(ellipse 70% 56% at 50% 50%, rgba(0,0,0,0) 28%, rgba(0,0,0,0.95) 100%);opacity:0;';
          const topLid = document.createElement('div');
          topLid.className = 'pov-lid-top';
          topLid.style.cssText = 'position:absolute;left:-12vw;right:-12vw;top:-78vh;height:62vh;background:#010205;box-shadow:0 28px 64px 28px #010205;border-bottom-left-radius:50% 24%;border-bottom-right-radius:50% 24%;will-change:transform;';
          const botLid = document.createElement('div');
          botLid.className = 'pov-lid-bot';
          botLid.style.cssText = 'position:absolute;left:-12vw;right:-12vw;bottom:-78vh;height:62vh;background:#010205;box-shadow:0 -28px 64px 28px #010205;border-top-left-radius:50% 24%;border-top-right-radius:50% 24%;will-change:transform;';
          wrap.append(vig, topLid, botLid);
          document.body.appendChild(wrap);
        }
        const vig = wrap.querySelector('.pov-lid-vig');
        const topLid = wrap.querySelector('.pov-lid-top');
        const botLid = wrap.querySelector('.pov-lid-bot');
        if (!topLid || !botLid) return;
        window.gsap.killTweensOf([vig, topLid, botLid]);
        wrap.style.visibility = 'visible';
        const btl = window.gsap.timeline({ onComplete: () => { wrap.style.visibility = 'hidden'; } });
        btl.fromTo(topLid, { y: 0 }, { y: '76vh', duration: closeDur, ease: 'power2.in' }, 0)
          .fromTo(botLid, { y: 0 }, { y: '-76vh', duration: closeDur, ease: 'power2.in' }, 0)
          .fromTo(vig, { opacity: 0 }, { opacity: 0.95, duration: closeDur, ease: 'power1.in' }, 0)
          .to(topLid, { y: 0, duration: openDur, ease: 'power2.out' }, closeDur + holdDur)
          .to(botLid, { y: 0, duration: openDur, ease: 'power2.out' }, closeDur + holdDur)
          .to(vig, { opacity: 0, duration: openDur, ease: 'power1.out' }, closeDur + holdDur);
      };

      const tl = window.gsap.timeline();
      // 0. Clear natural human blink JUST BEFORE walking to the door + mid-walk & doorway blinks!
      tl.add(() => triggerPovBlink(0.17, 0.09, 0.23), 0.06)
        .add(() => triggerPovBlink(0.15, 0.075, 0.21), 2.45)
        .add(() => triggerPovBlink(0.16, 0.08, 0.22), 5.24)
        // 1. Calmly deproject wristwatch & raise human POV walking hand + floor shadow
        .to(watchAnim, { proj: 0, lift: 0, duration: 0.65, ease: 'power2.inOut' }, 0)
        .to(hs, { yOff: -0.34, shOp: 0.38, duration: 0.85, ease: 'power2.out', onUpdate: syncHandFrame }, 0.38)
        // 2. Unhurried grounded human walk AROUND the right side of the desk right up to the door handle
        .to(walkState, {
          t: 1,
          duration: 3.45,
          ease: 'power1.inOut',
          onUpdate: () => {
            walkPosCurve.getPoint(walkState.t, ptPos);
            walkLookCurve.getPoint(walkState.t, ptLook);
            hs.env = Math.sin(walkState.t * Math.PI);
            hs.swing = Math.sin(walkState.t * Math.PI * 10);
            camera.position.set(ptPos.x, ptPos.y + hs.swing * 0.018 * hs.env, ptPos.z);
            lookTarget.copy(ptLook);
            syncHandFrame();
            povRig.updateShadow(ptPos.x, ptPos.z, ptLook.x, ptLook.z, hs.swing * hs.env);
          }
        }, 0.40)
        // 3. Looking straight at the handle, reach hand directly onto the 3D door handle (world-space contact!)
        .to(hs, { grip: 1, rx: -0.05, ry: 0.06, rz: 0.06, curl: 0.82, duration: 0.72, ease: 'power2.out', onUpdate: syncHandFrame }, 3.90)
        // 4. Press & turn the handle down with your hand physically locked on it!
        .to(doorHandleArm.rotation, { z: -0.28, duration: 0.32, ease: 'power2.out', onUpdate: syncHandFrame }, 4.68)
        .to(hs, { rz: -0.32, duration: 0.32, ease: 'power2.out', onUpdate: syncHandFrame }, 4.68)
        .to(doorHandleArm.rotation, { z: 0, duration: 0.38, ease: 'power2.inOut', onUpdate: syncHandFrame }, 5.04)
        // 5. Push the hidden side door wide open while hand rides smoothly along the swinging handle!
        .to(doorPivot.rotation, { y: 1.50, duration: 1.65, ease: 'power2.inOut', onUpdate: syncHandFrame }, 4.98)
        .to(portalObsidianLight, { intensity: 3.6, duration: 1.25, ease: 'power2.out' }, 4.98)
        // Look up from handle into the Obsidian Dev Atelier corridor as the door opens!
        .to(lookTarget, { x: SIDE_X + 3.4, y: 1.24, z: -0.88, duration: 1.35, ease: 'power2.inOut', onUpdate: syncHandFrame }, 5.32)
        // Release the handle smoothly once door swings past arm's reach so hand NEVER clips!
        .to(hs, { grip: 0, yOff: -0.40, curl: 0.25, rz: 0.04, duration: 0.72, ease: 'power2.inOut', onUpdate: syncHandFrame }, 5.82)
        // 6. Step calmly forward THROUGH the open doorway into the dark corridor
        .to(camera.position, {
          x: SIDE_X + 1.28, y: 1.32, z: -0.88, duration: 1.75, ease: 'power1.inOut',
          onUpdate: () => {
            syncHandFrame();
            povRig.updateShadow(camera.position.x, camera.position.z, lookTarget.x, lookTarget.z, 0);
          }
        }, 6.06)
        .to(hs, { shOp: 0.08, duration: 0.9, ease: 'power2.in', onUpdate: syncHandFrame }, 6.62)
        .add(() => onDoorPortal?.(), 6.98);
    } else onDoorPortal?.();
  }

  // Grounded First-Person Human Walk-In Arrival (Steady Eye-Level Walking Around Desk — NO Drone Flying!)
  function playDoorArrival() {
    if (modelMode) return;
    isTransitioning = true;
    focusedRoomId = null;
    updateHover(null, false);
    obsidianVestibule.visible = true;
    portalObsidianLight.intensity = 2.2;
    doorPivot.rotation.y = 1.46;
    camera.position.set(SIDE_X + 0.35, 1.46, -0.88);
    lookTarget.set(0.35, 1.28, -0.78);
    camera.lookAt(lookTarget);

    if (window.gsap) {
      window.gsap.killTweensOf(camera.position);
      window.gsap.killTweensOf(lookTarget);

      // Phase A: Grounded standing eye-level walk (constant y ≈ 1.46–1.54 — ZERO drone flying!)
      const arrivePosCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(SIDE_X + 0.35, 1.46, -0.88),
        new THREE.Vector3(1.88, 1.46, -0.25),
        new THREE.Vector3(1.88, 1.48, 0.58),
        new THREE.Vector3(1.38, 1.50, 1.56),
        new THREE.Vector3(0.45, 1.54, 2.32),
        new THREE.Vector3(0.0, 1.58, 2.58)
      ], false, 'catmullrom', 0.45);

      const arriveLookCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.35, 1.28, -0.78),
        new THREE.Vector3(0.42, 1.22, -0.58),
        new THREE.Vector3(0.18, 1.18, -0.66),
        new THREE.Vector3(0.05, 1.18, -0.76),
        new THREE.Vector3(0.0, 1.18, -0.80),
        new THREE.Vector3(OVERVIEW_CAM_TARGET.x, OVERVIEW_CAM_TARGET.y, OVERVIEW_CAM_TARGET.z)
      ], false, 'catmullrom', 0.45);

      const st = { t: 0 };
      const arrHand = { yOff: -0.34, shOp: 0.36 };
      const pPos = new THREE.Vector3(), pLook = new THREE.Vector3();
      const idleLocal = new THREE.Vector3();

      povRig.rigRoot.visible = true;
      povRig.shadowMesh.visible = true;

      const tl = window.gsap.timeline({
        onComplete: () => {
          obsidianVestibule.visible = false;
          povRig.rigRoot.visible = false;
          povRig.shadowMesh.visible = false;
          isTransitioning = false;
        }
      });

      // 1. Slow, grounded human walk out of doorway & around the desk (4.25s) + unmistakable POV blinks!
      const triggerArrivalBlink = (closeDur = 0.16, holdDur = 0.085, openDur = 0.22) => {
        if (!window.gsap) return;
        let wrap = document.getElementById('pov-blink-overlay');
        if (!wrap) {
          wrap = document.createElement('div');
          wrap.id = 'pov-blink-overlay';
          wrap.setAttribute('aria-hidden', 'true');
          wrap.style.cssText = 'position:fixed;inset:0;z-index:10050;pointer-events:none;overflow:hidden;visibility:hidden;';
          const vig = document.createElement('div');
          vig.className = 'pov-lid-vig';
          vig.style.cssText = 'position:absolute;inset:0;background:radial-gradient(ellipse 70% 56% at 50% 50%, rgba(0,0,0,0) 28%, rgba(0,0,0,0.95) 100%);opacity:0;';
          const topLid = document.createElement('div');
          topLid.className = 'pov-lid-top';
          topLid.style.cssText = 'position:absolute;left:-12vw;right:-12vw;top:-78vh;height:62vh;background:#010205;box-shadow:0 28px 64px 28px #010205;border-bottom-left-radius:50% 24%;border-bottom-right-radius:50% 24%;will-change:transform;';
          const botLid = document.createElement('div');
          botLid.className = 'pov-lid-bot';
          botLid.style.cssText = 'position:absolute;left:-12vw;right:-12vw;bottom:-78vh;height:62vh;background:#010205;box-shadow:0 -28px 64px 28px #010205;border-top-left-radius:50% 24%;border-top-right-radius:50% 24%;will-change:transform;';
          wrap.append(vig, topLid, botLid);
          document.body.appendChild(wrap);
        }
        const vig = wrap.querySelector('.pov-lid-vig');
        const topLid = wrap.querySelector('.pov-lid-top');
        const botLid = wrap.querySelector('.pov-lid-bot');
        if (!topLid || !botLid) return;
        window.gsap.killTweensOf([vig, topLid, botLid]);
        wrap.style.visibility = 'visible';
        const btl = window.gsap.timeline({ onComplete: () => { wrap.style.visibility = 'hidden'; } });
        btl.fromTo(topLid, { y: 0 }, { y: '76vh', duration: closeDur, ease: 'power2.in' }, 0)
          .fromTo(botLid, { y: 0 }, { y: '-76vh', duration: closeDur, ease: 'power2.in' }, 0)
          .fromTo(vig, { opacity: 0 }, { opacity: 0.95, duration: closeDur, ease: 'power1.in' }, 0)
          .to(topLid, { y: 0, duration: openDur, ease: 'power2.out' }, closeDur + holdDur)
          .to(botLid, { y: 0, duration: openDur, ease: 'power2.out' }, closeDur + holdDur)
          .to(vig, { opacity: 0, duration: openDur, ease: 'power1.out' }, closeDur + holdDur);
      };
      tl.add(() => triggerArrivalBlink(0.16, 0.085, 0.22), 0.72)
        .add(() => triggerArrivalBlink(0.15, 0.075, 0.21), 2.95)
        .to(st, {
        t: 1,
        duration: 4.25,
        ease: 'power1.inOut',
        onUpdate: () => {
          arrivePosCurve.getPoint(st.t, pPos);
          arriveLookCurve.getPoint(st.t, pLook);
          const env = Math.sin(st.t * Math.PI);
          const swing = Math.sin(st.t * Math.PI * 12);
          camera.position.set(pPos.x, pPos.y + swing * 0.017 * env, pPos.z);
          lookTarget.copy(pLook);
          camera.lookAt(lookTarget);
          idleLocal.set(0.28, arrHand.yOff + Math.abs(swing) * 0.020 * env, -0.44 - swing * 0.044 * env);
          povRig.placeHand(idleLocal, 0.08 + swing * 0.07 * env, -0.10, 0.06, 0.28);
          povRig.shadowMat.opacity = arrHand.shOp;
          povRig.updateShadow(pPos.x, pPos.z, pLook.x, pLook.z, swing * env);
        }
      }, 0.16)
        // Side door swings quietly shut flush into the wall behind you
        .to(doorPivot.rotation, { y: 0, duration: 1.55, ease: 'power2.inOut' }, 0.85)
        .to(portalObsidianLight, { intensity: 0, duration: 1.15, ease: 'power2.in' }, 0.85)
        // Tuck hand & floor shadow cleanly away once you stop in front of the desk
        .to(arrHand, { yOff: -0.68, shOp: 0, duration: 0.75, ease: 'power2.in' }, 3.72)
        // 2. Gentle final step back/settle into the interactive desk view AFTER walking finishes
        .to(camera.position, { x: OVERVIEW_CAM_POS.x, y: OVERVIEW_CAM_POS.y, z: OVERVIEW_CAM_POS.z, duration: 1.40, ease: 'power2.inOut' }, 4.42)
        .to(lookTarget, { x: OVERVIEW_CAM_TARGET.x, y: OVERVIEW_CAM_TARGET.y, z: OVERVIEW_CAM_TARGET.z, duration: 1.40, ease: 'power2.inOut' }, 4.42);
    } else {
      doorPivot.rotation.y = 0;
      obsidianVestibule.visible = false;
      camera.position.set(OVERVIEW_CAM_POS.x, OVERVIEW_CAM_POS.y, OVERVIEW_CAM_POS.z);
      lookTarget.set(OVERVIEW_CAM_TARGET.x, OVERVIEW_CAM_TARGET.y, OVERVIEW_CAM_TARGET.z);
      isTransitioning = false;
    }
  }

  const getCameraSnapshot = () => ({
    pos: [Number(camera.position.x.toFixed(3)), Number(camera.position.y.toFixed(3)), Number(camera.position.z.toFixed(3))],
    target: [Number(lookTarget.x.toFixed(3)), Number(lookTarget.y.toFixed(3)), Number(lookTarget.z.toFixed(3))],
    fov: Math.round(camera.fov)
  });

  const setCameraSnapshot = ({ pos, target, fov } = {}) => {
    if (Array.isArray(pos) && pos.length === 3) camera.position.set(Number(pos[0]), Number(pos[1]), Number(pos[2]));
    if (Array.isArray(target) && target.length === 3) lookTarget.set(Number(target[0]), Number(target[1]), Number(target[2]));
    if (fov) { camera.fov = Number(fov); camera.updateProjectionMatrix(); }
    camera.lookAt(lookTarget);
    if (modelMode) syncOrbitFromCamera();
  };

  // =========================================================================
  // Live Render Loop
  // =========================================================================
  const clock = new THREE.Clock();
  const projVec = new THREE.Vector3();
  let lastPadDraw = 0;
  let lastWinDraw = 0;
  let winHoverProg = 0;
  let hoverVeilAlpha = 0;
  let lastActiveHoverGroup = null;

  // Real-time Adaptive FPS / Dynamic Resolution Scaler
  let drsFrames = 0;
  let drsWindowStart = performance.now();
  let drsGoodWindows = 0;

  const tick = () => {
    if (isPaused) { rafId = null; return; }
    rafId = requestAnimationFrame(tick);
    const t = clock.getElapsedTime();

    if (!modelMode) {
      drsFrames++;
      if (drsFrames >= 32) {
        const nowMs = performance.now();
        const elapsed = Math.max(1, nowMs - drsWindowStart);
        const fps = (drsFrames * 1000) / elapsed;
        drsFrames = 0;
        drsWindowStart = nowMs;
        if (fps < 42) {
          drsGoodWindows = 0;
          ecoPerfMode = true;
          const nextDpr = Math.max(0.7, Number((currentDpr - 0.14).toFixed(2)));
          if (nextDpr < currentDpr - 0.02) {
            currentDpr = nextDpr;
            renderer.setPixelRatio(currentDpr);
          }
        } else if (fps > 56 && currentDpr < maxDpr) {
          drsGoodWindows++;
          if (drsGoodWindows >= 3) {
            drsGoodWindows = 0;
            currentDpr = Math.min(maxDpr, Number((currentDpr + 0.08).toFixed(2)));
            renderer.setPixelRatio(currentDpr);
          }
        } else {
          drsGoodWindows = 0;
        }
      }

      const padInterval = (focusedRoomId === 'motion' || focusedRoomId === 'watch') ? 0.08 : (ecoPerfMode ? 0.45 : 0.20);
      if (t - lastPadDraw >= padInterval) { lastPadDraw = t; motionPad.render(t); watchDial.render(t); }
      const agInterval = focusedRoomId === 'gaeo' ? 0.075 : (hoveredRoomId === 'gaeo' ? 0.10 : (ecoPerfMode ? 0.42 : 0.20));
      if (t - lastArtGaeoDraw >= agInterval) {
        lastArtGaeoDraw = t;
        artGaeoFace.render(t, artGaeoMood, pointerNorm.x, pointerNorm.y, focusedRoomId === 'gaeo');
      }
      // Retro Shelf Speaker subtle realistic boom-boom woofer excursion & cabinet micro-vibrate!
      if (creativeAudio) {
        const on = creativeAudio.isPlaying();
        const pulse = creativeAudio.getPulse();
        const thump = on ? Math.pow(Math.max(0, pulse), 1.6) : 0;
        artWooferPivot.position.z = 0.103 + thump * 0.011;
        const cs = 1 + thump * 0.055;
        artWooferPivot.scale.set(cs, cs, 1);
        const sXZ = 1 + thump * 0.011, sY = 1 + thump * 0.014;
        artSpeakerGroup.scale.set(sXZ, sY, sXZ);
        artSpeakerGroup.position.y = 0.018 + thump * 0.0025;
        artSpeakerGroup.rotation.z = on ? Math.sin(t * 28) * thump * 0.006 : 0;
        artSpkLedMat.color.setHex(on ? 0x4ade80 : 0x1a261e);
        artSpkLedMat.emissiveIntensity = on ? (1.7 + thump * 0.7) : 0.0;
        artFrontLedHalo.material.opacity = on ? (0.72 + thump * 0.25) : 0.0;
      }
      const winInterval = nightState.animActive ? 0.06 : (ecoPerfMode ? 0.65 : 0.34);
      if (t - lastWinDraw >= winInterval) {
        lastWinDraw = t;
        liveWindow.render(t, nightState.phase, nightState.timeBoost);
      }
      // Subtle dynamic breathing in daylight clouds / night overhead spotlight
      if (!nightState.animActive) {
        const wave = Math.sin(t * 0.85) * 0.6 + Math.sin(t * 1.9) * 0.4;
        if (nightState.isNight) {
          nightSpotLight.intensity = nightState.spot * (8.2 + wave * 0.30);
          deskBounceLight.intensity = nightState.spot * (1.75 + wave * 0.06);
          spotHazeMat.opacity = nightState.spot * (0.11 + wave * 0.006);
        } else {
          sunLight.intensity = 1.76 + wave * 0.07;
        }
      }
    }

    if (!modelMode && focusedRoomId === 'watch' && watchAnim.proj > 0.7) {
      if (!isDraggingWatch) watchCarouselAngle -= 0.0044;
      holoRing.rotation.y += (watchCarouselAngle - holoRing.rotation.y) * 0.14;
      const norm = ((-holoRing.rotation.y % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const frontIdx = Math.round((norm / (Math.PI * 2)) * holoCount) % holoCount;
      if (frontIdx !== lastReportedWatchIdx) {
        lastReportedWatchIdx = frontIdx;
        onWatchIndexChange?.(frontIdx);
      }
    }

    if (!modelMode && !isTransitioning && !isPortalRunning) {
      if (!focusedRoomId) {
        const ps = isTouch ? 0 : 1;
        camera.position.x += (OVERVIEW_CAM_POS.x + pointerNorm.x * 0.28 * ps - camera.position.x) * 0.06;
        camera.position.y += (OVERVIEW_CAM_POS.y + pointerNorm.y * 0.14 * ps - camera.position.y) * 0.06;
        lookTarget.x += (OVERVIEW_CAM_TARGET.x + pointerNorm.x * 0.08 * ps - lookTarget.x) * 0.06;
      } else {
        const room = hoveredCorkCamTarget || getCreativeRoomCamera(focusedRoomId);
        if (room && focusedRoomId !== 'monograph' && focusedRoomId !== 'artifacts' && focusedRoomId !== 'watch' && !hoveredCorkCamTarget) {
          const ps = isTouch ? 0 : 1;
          camera.position.x += (room.cameraPos[0] + pointerNorm.x * 0.04 * ps - camera.position.x) * 0.08;
          camera.position.y += (room.cameraPos[1] + pointerNorm.y * 0.025 * ps - camera.position.y) * 0.08;
        }
      }
    }
    camera.lookAt(lookTarget);

    if (!modelMode && pointerDirty && !isTransitioning && !isPortalRunning) {
      pointerDirty = false;
      raycaster.setFromCamera(pointerNDC, camera);
      if (!focusedRoomId) {
        const spkHits = raycaster.intersectObject(artSpeakerHitMesh, false);
        if (spkHits.length) {
          updateHover(null, false, true);
        } else {
          const hits = raycaster.intersectObjects(hitMeshes, false);
          if (hits.length) {
            updateHover(hits[0].object.userData.roomId, false, false);
          } else {
            const wHits = raycaster.intersectObject(winHitMesh, false);
            updateHover(null, wHits.length > 0, false);
          }
        }
      } else if (focusedRoomId === 'stack') {
        const cHits = raycaster.intersectObjects(drawerCardMeshes, false);
        hoveredDrawerCard = cHits.length ? cHits[0].object : null;
        renderer.domElement.style.cursor = hoveredDrawerCard ? 'pointer' : 'default';
      }
    }

    if (!modelMode) {
      if (focusedRoomId === 'stack') {
        const activeCard = hoveredDrawerCard || externalDrawerCard;
        drawerCardMeshes.forEach((card, idx) => {
          const target = card === activeCard ? 1 : 0;
          card.userData.hoverVal += (target - card.userData.hoverVal) * 0.16;
          const hv = card.userData.hoverVal;
          const floatBob = hv > 0.02 ? Math.sin(t * 4.4 + idx * 0.65) * 0.012 * hv : 0;
          card.position.y = card.userData.baseY + hv * 0.14 + floatBob;
          card.position.z = card.userData.baseZ + hv * 0.036;
          card.rotation.x = hv * 0.72;
          card.rotation.z = hv > 0.02 ? Math.sin(t * 3.1 + idx) * 0.045 * hv : 0;
          const topMat = Array.isArray(card.material) ? card.material[2] : null;
          if (topMat && topMat.emissive) {
            topMat.emissive.setHex(0x38bdf8);
            topMat.emissiveIntensity = hv * 0.22;
          }
        });
      }

      let shadowDirty = nightState.animActive || isTransitioning || isPortalRunning;
      interactiveMap.forEach((entry, roomId) => {
        const hTarget = roomId === hoveredRoomId && !focusedRoomId ? 1 : 0;
        const fTarget = roomId === focusedRoomId ? 1 : 0;
        const df = fTarget - entry.focusProgress;
        if (Math.abs(df) > 0.005) shadowDirty = true;
        entry.hoverProgress += (hTarget - entry.hoverProgress) * 0.14;
        entry.focusProgress += df * 0.1;
        if (entry.outlineMat) entry.outlineMat.opacity = entry.hoverProgress * 0.85;
        entry.animateFn?.(entry.hoverProgress, entry.focusProgress, t);
      });
      if (shadowDirty) renderer.shadowMap.needsUpdate = true;

      // Smooth Dev-Atelier-style hover dark overlay + glowing isolated hovered item (NEVER on Window!)
      const isHoverIsolating = !ecoPerfMode && !focusedRoomId && !isPortalRunning && !!hoveredRoomId;
      hoverVeilAlpha += ((isHoverIsolating ? 1 : 0) - hoverVeilAlpha) * 0.13;
      if (hoveredRoomId && interactiveMap.has(hoveredRoomId)) {
        lastActiveHoverGroup = interactiveMap.get(hoveredRoomId).group;
      } else if (hoverVeilAlpha < 0.015) {
        lastActiveHoverGroup = null;
      }
    }

    const isWatchDarkFocus = !modelMode && focusedRoomId === 'watch' && watchAnim.proj > 0.05;
    if (isWatchDarkFocus) {
      renderer.autoClear = false;
      renderer.clear();
      camera.layers.set(0);
      renderer.render(scene, camera);
      veilMat.opacity = 0.78 * watchAnim.proj;
      renderer.render(veilScene, veilCamera);
      renderer.clearDepth();
      const prevBg = scene.background;
      scene.background = null;
      setGroupLayer(watchGroup, 1);
      camera.layers.set(1);
      renderer.render(scene, camera);
      setGroupLayer(watchGroup, 0);
      scene.background = prevBg;
      camera.layers.set(0);
      renderer.autoClear = true;
    } else if (!modelMode && hoverVeilAlpha > 0.015 && lastActiveHoverGroup) {
      // Dev-Atelier Hover Isolation: smoothly darken entire scene EXCEPT the hovered item (preserving real foreground occlusion!)
      renderer.autoClear = false;
      renderer.clear();
      camera.layers.set(0);
      renderer.render(scene, camera);
      veilMat.opacity = (nightState.isNight ? 0.36 : 0.46) * hoverVeilAlpha;
      renderer.render(veilScene, veilCamera);
      // Do NOT clearDepth() -> items physically in front of the hovered object keep accurate occlusion!
      const prevBg = scene.background;
      scene.background = null;
      setGroupLayer(lastActiveHoverGroup, 1);
      camera.layers.set(1);
      renderer.render(scene, camera);
      setGroupLayer(lastActiveHoverGroup, 0);
      scene.background = prevBg;
      camera.layers.set(0);
      renderer.autoClear = true;
    } else {
      renderer.autoClear = true;
      camera.layers.set(0);
      renderer.render(scene, camera);
    }

    if (!modelMode && !focusedRoomId && !isPortalRunning) {
      // Only project & update the 1 currently hovered pin (zero invisible DOM writes per frame!)
      const activePinKey = hoveredRoomId || (hoveredSpeaker ? '__speaker_toggle__' : (hoveredWindow ? '__window_toggle__' : null));
      if (activePinKey && pinEls.has(activePinKey)) {
        const w = hostEl.clientWidth, h = hostEl.clientHeight;
        const { el, anchor } = pinEls.get(activePinKey);
        projVec.copy(anchor).project(camera);
        el.style.transform = `translate3d(${((projVec.x * 0.5 + 0.5) * w).toFixed(1)}px, ${((-projVec.y * 0.5 + 0.5) * h).toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
    }
  };

  let baseArtFov = 38;
  const applyResponsiveFov = (w, h) => {
    const aspect = w / Math.max(h, 1);
    const mobileWideBoost = (!modelMode && aspect > 1.92 && h < 540)
      ? Math.min(7, (aspect - 1.82) * 14)
      : 0;
    camera.fov = baseArtFov + mobileWideBoost;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  };
  const resize = () => {
    const w = Math.max(hostEl.clientWidth, 1), h = Math.max(hostEl.clientHeight, 1);
    applyResponsiveFov(w, h);
    renderer.setSize(w, h);
  };
  applyResponsiveFov(Math.max(hostEl.clientWidth, 1), Math.max(hostEl.clientHeight, 1));
  window.addEventListener('resize', resize);

  let pausedByHidden = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (!isPaused) { pausedByHidden = true; isPaused = true; if (rafId) { cancelAnimationFrame(rafId); rafId = null; } }
    } else if (pausedByHidden) {
      pausedByHidden = false; isPaused = false; clock.getDelta(); tick();
    }
  });

  tick();
  onReady?.();

  return {
    focusRoom, resetCamera, openDevDoorPortal, playDoorArrival,
    toggleDayNight, setNightMode,
    applyArtLayout, selectArtObject, getCameraSnapshot, setCameraSnapshot,
    nudgeArtObject: (dx = 0, dy = 0, dz = 0) => {
      if (!modelMode || !modelSelectedId) return false;
      const grp = interactiveMap.get(modelSelectedId)?.group;
      if (!grp) return false;
      cacheArtObstacles(modelSelectedId);
      const hit = moveArtObjectWithCollision(modelSelectedId, grp.position.x + dx, grp.position.y + dy, grp.position.z + dz);
      _artObstacles.clear();
      onModelTransform?.({
        id: modelSelectedId,
        dragEnd: true,
        pos: [Number(grp.position.x.toFixed(3)), Number(grp.position.y.toFixed(3)), Number(grp.position.z.toFixed(3))],
        rotY: Number(grp.rotation.y.toFixed(3)),
        scale: Number(grp.scale.x.toFixed(3))
      });
      return hit;
    },
    setNotebookSpread,
    flipCanvasSheet,
    swapArtifactCard,
    setArtifactSeries,
    setWatchSlide,
    setPeerReviewNote,
    setArtGaeoMood,
    toggleSpeakerMusic,
    ensureAudioPlaying,
    focusCorkSeries,
    hoverDrawerTool: (toolName) => {
      if (!toolName) { externalDrawerCard = null; return; }
      const q = String(toolName).toLowerCase().replace(/[^a-z0-9]/g, '');
      externalDrawerCard = drawerCardMeshes.find((m) => {
        const n = String(m.userData.tool?.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const s = String(m.userData.tool?.slug || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        return n === q || s === q || n.includes(q) || q.includes(n);
      }) || null;
    },
    previewPubmat: (seriesId, workObj = null) => {
      if (!seriesId) { resetCorkSeriesCovers(); return; }
      activeCorkId = seriesId;
      corkPosters.forEach((p, id) => {
        if (id === seriesId) {
          p.drawWork(workObj);
          p.showingWork = true;
        } else if (p.showingWork) {
          p.drawCover();
          p.showingWork = false;
        }
      });
    },
    previewBrandPalette,
    previewMotion: (item) => motionPad.setItem(item),
    pause: () => { isPaused = true; if (rafId) { cancelAnimationFrame(rafId); rafId = null; } },
    resume: () => { if (!isPaused) return; isPaused = false; clock.getDelta(); tick(); },
    resize
  };
}
