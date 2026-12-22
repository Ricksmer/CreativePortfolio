/**
 * Creative Portfolio Content Store & Live Supabase Sync
 * Syncs with `portfolio_workspace` (`id = 'main'`) -> `content.creativeStudio`
 * so the single unified Studio Editor manages BOTH Dev Atelier and Art Atelier!
 */

export const SUPABASE_URL = 'https://dccpthjjdrlzfyazjgvt.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_g-JZorBRovpXQnEPmHPI3w_eEHAvU83';
export const ADMIN_EMAIL = 'ricksmer.cabatingan@cit.edu';

export function resolveDevAtelierUrl(savedUrl = '') {
  const host = window.location.hostname;
  if (host === 'localhost' || host === '127.0.0.1') {
    return `http://${host}:4173/?portal=door`;
  }
  if (savedUrl && /^https?:\/\//.test(savedUrl)) {
    const sep = savedUrl.includes('?') ? '&' : '?';
    return `${savedUrl}${sep}portal=door`;
  }
  return 'https://cabatingan-portfolio.vercel.app/?portal=door';
}

export function resolveUnifiedStudioUrl(savedDevUrl = '') {
  const host = window.location.hostname;
  if (host === 'localhost' || host === '127.0.0.1') {
    return `http://${host}:4173/studio.html?portfolio=art`;
  }
  if (savedDevUrl && /^https?:\/\//.test(savedDevUrl)) {
    const clean = savedDevUrl.replace(/\/+$/, '');
    return `${clean}/studio.html?portfolio=art`;
  }
  return 'https://cabatingan-portfolio.vercel.app/studio.html?portfolio=art';
}

export const CREATIVE_DRAWER_TOOLS = [
  { name: 'Figma', slug: 'figma', group: 'DESIGN' },
  { name: 'Photoshop', slug: 'adobephotoshop', group: 'DESIGN' },
  { name: 'Illustrator', slug: 'adobeillustrator', group: 'DESIGN' },
  { name: 'Canva', slug: 'canva', group: 'DESIGN' },
  { name: 'Ibis Paint', slug: 'ibispaint', group: 'DESIGN' },
  { name: 'Aseprite', slug: 'aseprite', group: 'DESIGN' },
  { name: 'Blender', slug: 'blender', group: 'DESIGN' },
  { name: 'After Effects', slug: 'adobeaftereffects', group: 'MOTION' },
  { name: 'Premiere', slug: 'adobepremierepro', group: 'MOTION' },
  { name: 'DaVinci', slug: 'davinciresolve', group: 'MOTION' },
  { name: 'CapCut', slug: 'bytedance', group: 'MOTION' },
  { name: 'Three.js', slug: 'threedotjs', group: 'MOTION' },
  { name: 'Notion', slug: 'notion', group: 'MOTION' }
];

export const DEFAULT_CREATIVE_DATA = {
  profile: {
    name: 'Ricksmer Cabatingan',
    role: 'Chief Creatives Officer · Visual Designer & Art Director',
    institution: 'Cebu Institute of Technology – University (CIT-U)',
    based: 'Cebu City, Philippines',
    portraitImage: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/profile/ricksmer-portrait.jpg?v=1797815584917',
    lead: 'Bridging Swiss graphic clarity, tactile print craft, and interactive web engineering — directing visual identities, publication campaigns, and motion systems across university tech communities and startups.',
    email: 'mailto:ricksmer.cabatingan@cit.edu',
    emailDisplay: 'ricksmer.cabatingan@cit.edu',
    github: 'https://github.com/Ricksmer',
    phone: 'tel:+639429560278',
    phoneDisplay: '+63 942 956 0278',
    buyMeACoffee: 'https://buymeacoffee.com/ricksmer'
  },

  // 1. BROWN CORKBOARD MOODBOARD -> Pubmats & Visual Campaigns
  pubmats: [
    {
      id: 'pub-gdgoc-season',
      title: 'GDGoC CIT-U · Visual Campaign System',
      kicker: 'CHIEF CREATIVES OFFICER · 2026',
      client: 'Google Developer Groups on Campus CIT-U',
      year: '2026',
      palette: ['#2563eb', '#e5a928', '#1f8a5b', '#d9532f'],
      motif: 'gdgoc',
      summary: 'Modular poster & social announcement architecture directing flagship developer workshops, Info Sessions, and hackathons.',
      coverImage: '',
      body: [
        'Directed the complete visual system for Google Developer Groups on Campus CIT-U — unifying event pubmats, speaker cards, countdown reels, and stage backdrops under a crisp Swiss-grid layout language.',
        'Engineered reusable Figma component templates so creative officers ship consistent, accessible publication materials rapidly without sacrificing visual craft.'
      ],
      deliverables: 'Event Pubmats · Speaker Cards · Stage Graphics · Brand Templates'
    },
    {
      id: 'pub-cmap-editorial',
      title: 'CMAP · Institutional Publication Series',
      kicker: 'CREATIVES OFFICER · 2025–2026',
      client: 'Committee on Media and Publications (CMAP)',
      year: '2025–2026',
      palette: ['#d9532f', '#2563eb', '#f4c542', '#14161c'],
      motif: 'cmap',
      summary: 'High-impact editorial infographics, institutional announcements, and campus publication mastheads.',
      coverImage: '',
      body: [
        'Crafted official university publication materials, editorial infographics, and milestone feature cards balancing clear information hierarchy with bold typographic rhythm.'
      ],
      deliverables: 'Editorial Infographics · Publication Covers · Feature Spreads'
    },
    {
      id: 'pub-dost-siete',
      title: 'DOST SA SIETE · Scholar Community Visuals',
      kicker: 'CREATIVES COMMITTEE · 2024–2025',
      client: 'DOST Scholars Association — Region VII',
      year: '2025',
      palette: ['#1e3a8a', '#0284c7', '#f59e0b', '#f8fafc'],
      motif: 'dost',
      summary: 'Regional STEM scholar event collateral, orientation visuals, and digital spotlight posters across Central Visayas.',
      coverImage: '',
      body: [
        'Produced regional visual campaigns celebrating DOST-SEI scholars across Cebu and Central Visayas, blending technical clarity with warm human storytelling.'
      ],
      deliverables: 'Regional Event Posters · Scholar Spotlights · Orientation Deck'
    },
    {
      id: 'pub-psc-butilense',
      title: 'Butilense · PSC XI Pitch & Identity Visuals',
      kicker: '1ST RUNNER-UP · REGION VII · 2026',
      client: 'Team OctoCats · DICT Region VII',
      year: '2026',
      palette: ['#1f8a5b', '#84cc16', '#14532d', '#f7fee7'],
      motif: 'butilense',
      summary: 'Startup pitch deck visual architecture, grain-viewfinder icon system, and product showcase boards for Butilense.',
      coverImage: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/awards/psc-xi-butilense-winner.jpg',
      body: [
        'Designed the visual identity and pitch deck for Butilense — an offline smartphone optical rice grain analyzer that won 1st Runner-Up out of 243 entries at the Philippine Startup Challenge XI Region VII Finals.'
      ],
      deliverables: 'Startup Logo · Pitch Deck · Product UI Mockups'
    }
  ],

  // 2. FLIPPABLE CANVAS EASEL STAND (Right of Desk) -> Editorial Posters & Print Proofs
  editorial: [
    {
      id: 'ed-bauhaus-grid',
      title: 'Chromatic Grid Specimen 01',
      kicker: 'EDITORIAL POSTER · SWISS GEOMETRY',
      client: 'Personal Print Archive',
      year: '2026',
      palette: ['#2563eb', '#d9532f', '#e5a928', '#1f8a5b'],
      motif: 'bauhaus',
      summary: 'Exploratory Bauhaus and International Typographic Style poster series studying rhythm, tension, and primary color balance.',
      coverImage: '',
      body: [
        'A print-focused geometric composition study exploring modular 3×4 Swiss grids, quarter-circle arcs, and warm uncoated cotton rag paper textures.'
      ],
      deliverables: 'A2 Print Proof · Modular Grid System · Type Specimen'
    },
    {
      id: 'ed-pinoy-party-keyart',
      title: 'Pinoy Party · ICon Exhibition Key Art',
      kicker: 'GAME ART & POSTER · DOST ICON',
      client: 'Team Clutch Five · DOST Region VII',
      year: '2026',
      palette: ['#f97316', '#38bdf8', '#22c55e', '#facc15'],
      motif: 'pinoy',
      summary: 'Exhibition portrait poster, pixel-art title emblem, and character lineup showcasing Filipino folk games.',
      coverImage: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/awards/pinoy-party-portrait.png',
      body: [
        'Created the exhibition poster and visual presentation materials for Pinoy Party at the DOST ICon Game Development Showcase.'
      ],
      deliverables: 'Exhibition Portrait Poster · Title Crest · Character UI'
    },
    {
      id: 'ed-chroma-monograph',
      title: 'ARCHIVUM · Monograph Editorial Layout',
      kicker: 'BOOK & PRINT DIRECTION · 2026',
      client: 'Obsidian Atelier Series',
      year: '2026',
      palette: ['#14161c', '#94a3b8', '#e6dfd5', '#818cf8'],
      motif: 'monograph',
      summary: 'Multi-spread editorial layout system balancing hairline structural dividers, typographic contrast, and generous negative space.',
      coverImage: '',
      body: [
        'Designed the multi-page editorial monograph system that bridges architectural minimalism with tactile book proportions.'
      ],
      deliverables: 'Book Spread System · Editorial Grid · Print Tokens'
    },
    {
      id: 'ed-neochrome-posters',
      title: 'Neo-Chrome Poster Series',
      kicker: 'ACID GRAPHIC & 3D · PRINT SERIES',
      client: 'Personal Creative Archive',
      year: '2026',
      palette: ['#14161c', '#818cf8', '#e2e8f0', '#c4b5fd'],
      motif: 'bauhaus',
      summary: 'Experimental typography posters exploring chromatic aberration, procedural glass distortions, and high-contrast Swiss brutalism.',
      coverImage: '',
      body: [
        'An experimental poster series exploring liquid-chrome refraction, modular typography, and high-contrast layout tension.'
      ],
      deliverables: 'Experimental Posters · Typography · Chrome Glass Studies'
    }
  ],

  // 3. PANTONE COLOR SWATCH FAN -> Brand Systems & Visual Identity
  branding: [
    {
      id: 'br-sarismart',
      title: 'SariSmart · Retail OS Identity',
      kicker: 'PRODUCT & BRAND SYSTEM',
      client: 'SariSmart Platform',
      year: '2026',
      palette: ['#059669', '#10b981', '#0f172a', '#f8fafc'],
      motif: 'sarismart',
      summary: 'Trustworthy emerald-and-slate brand identity built for Filipino neighborhood sari-sari store owners and modern web telemetry.',
      coverImage: '',
      body: [
        'Crafted an approachable yet high-precision visual identity spanning Android mobile inventory interfaces, printable PDF price sheets, and a clean Next.js web OS.'
      ],
      deliverables: 'Design Tokens · UI Kit · Print Sheet Layout · Mark'
    },
    {
      id: 'br-klaro',
      title: 'Klaro · Civic Transparency System',
      kicker: 'CIVIC PLATFORM IDENTITY',
      client: 'Klaro Philippines',
      year: '2026',
      palette: ['#1e3a8a', '#3b82f6', '#f8fafc', '#0f172a'],
      motif: 'klaro',
      summary: 'Authoritative deep-navy civic design language engineered for neutrality, source-cited clarity, and effortless public reading.',
      coverImage: '',
      body: [
        'Developed a calm, high-contrast civic editorial system pairing authoritative navy surfaces with structured comparison cards and plain-language typography.'
      ],
      deliverables: 'Brand Palette · Editorial Components · Directory UI'
    },
    {
      id: 'br-obsidian-creative',
      title: 'Dual Atelier · Architectural Identity',
      kicker: 'PERSONAL BRAND SYSTEM · 2026',
      client: 'Ricksmer Dual Portfolio',
      year: '2026',
      palette: ['#0a0b10', '#f4efe8', '#2563eb', '#d9532f'],
      motif: 'dual',
      summary: 'Connected dual-room spatial identity pairing midnight liquid-chrome engineering with sunlit torn-paper creative direction.',
      coverImage: '',
      body: [
        'Conceived a unified spatial brand system across two standalone websites linked by an architectural studio door — obsidian chrome for engineering, sunlit cotton paper and primary pigments for creative work.'
      ],
      deliverables: 'Spatial Art Direction · Dual Token Architecture · 3D Props'
    }
  ],

  // 4. STYLUS & DRAWING PAD -> Motion, Reels & Interactive Media
  motion: [
    {
      id: 'mo-gdgoc-reels',
      title: 'GDGoC · Event Teasers & Kinetic Type',
      kicker: 'AFTER EFFECTS · CAPCUT · 2026',
      client: 'GDGoC CIT-U',
      year: '2026',
      palette: ['#6366f1', '#2563eb', '#f43f5e', '#facc15'],
      motif: 'kinetic',
      summary: 'Fast-cut kinetic typography trailers, speaker reveal reels, and stage loop visuals engineered for live developer events.',
      coverImage: '',
      body: [
        'Produced crisp motion graphics and countdown reels using After Effects and DaVinci Resolve — emphasizing tight rhythmic easing, bold Swiss type transitions, and clean audio sync.'
      ],
      deliverables: 'Event Teasers · Kinetic Type · Stage Visual Loops'
    },
    {
      id: 'mo-webgl-atelier',
      title: 'Spatial WebGL Motion & Micro-Interactions',
      kicker: 'THREE.JS · GSAP · INTERACTIVE',
      client: 'Ricksmer Interactive Lab',
      year: '2026',
      palette: ['#818cf8', '#0ea5e9', '#14161c', '#f8fafc'],
      motif: 'webgl',
      summary: 'Real-time 3D paper-curl flips, spring-physics pull switches, holographic carousels, and architectural door transitions.',
      coverImage: '',
      body: [
        'Choreographed physically grounded browser motion using Three.js and GSAP — turning rigid web navigation into tactile spatial storytelling.'
      ],
      deliverables: '3D Camera Choreography · Paper Physics · UI Motion'
    },
    {
      id: 'mo-3d-shaders',
      title: 'Interactive 3D Shaders & Creative Code',
      kicker: 'WEBGL · THREE.JS · SHADER LAB',
      client: 'Ricksmer Interactive Lab',
      year: '2026',
      palette: ['#6366f1', '#38bdf8', '#c084fc', '#0f172a'],
      motif: 'webgl',
      summary: 'Real-time raymarching experiments, iridescent crystal physics, and generative audio-reactive 3D surfaces.',
      coverImage: '',
      body: [
        'Interactive WebGL shader studies exploring light dispersion, procedural motion, and real-time audio reactivity.'
      ],
      deliverables: 'GLSL Shaders · Three.js Experiments · Audio-Reactive Motion'
    }
  ],

  // 5. SWAPPABLE 3D ARTIFACT CARDS (Left of Desk) -> Visual Experiments & Artifacts
  artifacts: [
    {
      id: 'art-silentium-ui',
      title: 'Silentium V2 · Pixel Art & RPG Presentation',
      kicker: 'GAME VISUAL DIRECTION · LIBGDX',
      client: 'Silentium V2 Team',
      year: '2026',
      palette: ['#312e81', '#eab308', '#c084fc', '#0f172a'],
      motif: 'silentium',
      summary: 'Atmospheric dark-fantasy pixel art presentation, musical staff motifs, and character portrait framing.',
      coverImage: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/projects/silentium.png',
      body: [
        'Contributed to the visual presentation and dark-fantasy musical identity of Silentium V2, blending moonlit pixel environments with clear turn-based combat UI.'
      ],
      deliverables: 'Title Art Framing · UI Presentation · Visual Theme'
    },
    {
      id: 'art-print-studies',
      title: 'Tactile Paper & Color Proof Studies',
      kicker: 'VISUAL EXPERIMENTS · 2025–2026',
      client: 'Personal Creative Archive',
      year: '2025–2026',
      palette: ['#d9532f', '#2563eb', '#1f8a5b', '#f4efe8'],
      motif: 'proofs',
      summary: 'Curated studies in deckle-edge layering, color contrast, Risograph halftone texture, and analog-meets-digital composition.',
      coverImage: '',
      body: [
        'Ongoing collection of print-inspired visual studies exploring how physical warmth, tape, paper grain, and primary pigments elevate digital interfaces.'
      ],
      deliverables: 'Color Proofs · Texture Studies · Print Experiments'
    },
    {
      id: 'art-gdgoc-badges',
      title: 'Community Merch, Lanyards & Stickers',
      kicker: 'PHYSICAL COLLATERAL · 2026',
      client: 'GDGoC CIT-U & Campus Events',
      year: '2026',
      palette: ['#2563eb', '#1f8a5b', '#e5a928', '#d9532f'],
      motif: 'gdgoc',
      summary: 'Die-cut sticker sheets, event ID lanyards, and speaker appreciation tokens crafted for real-world developer meetups.',
      coverImage: '',
      body: [
        'Translated digital community branding into tangible physical collectibles handed out at workshops, hackathons, and university tech assemblies.'
      ],
      deliverables: 'Sticker Packs · Lanyards · Print Certificates'
    },
    {
      id: 'art-type-posters',
      title: 'Swiss Grid & Kinetic Type Posters',
      kicker: 'TYPOGRAPHIC STUDIES · 2025',
      client: 'Personal Exploration',
      year: '2025',
      palette: ['#14161c', '#d9532f', '#2563eb', '#f4efe8'],
      motif: 'bauhaus',
      summary: 'High-contrast typographic explorations pairing editorial serif headlines with rigid monospace metadata.',
      coverImage: '',
      body: [
        'A personal studio sketchbook of typographic grids, spacing proportions, and print-first optical balance.'
      ],
      deliverables: 'Type Specimens · Grid Systems · Layout Rules'
    }
  ],

  // 6. WINDOW SECTION -> Outside View & Studio Inspiration
  windowSection: {
    kicker: 'STUDIO WINDOW · CEBU HILLSIDE',
    title: 'Outside Looking In',
    lead: 'Where sunlight, architecture, and everyday Cebu scenery feed every palette and layout.',
    notes: [
      { label: 'ATMOSPHERE', title: 'Golden-Hour Daylight & Botanicals', desc: 'Natural daylight and living foliage keep creative decisions grounded in real color temperature rather than sterile dark-room screens.' },
      { label: 'INFLUENCES', title: 'Swiss Grids · Analog Print · Spatial 3D', desc: 'Inspired by International Typographic Style posters, Risograph zines, architectural mockups, and tactile paper craft.' },
      { label: 'LOCATION', title: 'Cebu City, Philippines (UTC+8)', desc: 'Working between CIT-U campus tech communities, regional startup competitions, and late-night design explorations.' }
    ]
  },

  // 7. SUMMARY NOTEBOOK -> Spread 1 has Ricksmer's Portrait (Left) + Summary (Right)
  notebookSpreads: [
    {
      left: { portrait: true, pageLabel: '01' },
      right: {
        kicker: 'CREATIVE SUMMARY · OVERVIEW',
        title: 'Ricksmer\nCabatingan',
        body: [
          'Chief Creatives Officer at GDGoC CIT-U, Creatives Officer at CMAP, and full-stack software builder — uniting visual direction with interactive engineering.',
          'Every campaign, poster, brand system, and 3D space in this studio is crafted around disciplined Swiss typography, intentional color, and tactile warmth.'
        ],
        palette: ['#2563eb', '#d9532f', '#1f8a5b', '#e5a928'],
        pageLabel: '02'
      }
    },
    {
      left: {
        kicker: 'ROLES & LEADERSHIP',
        title: 'Creative Direction',
        items: [
          { heading: 'GDGoC CIT-U', sub: 'Chief Creatives Officer · 2026', desc: 'Leading visual identity, developer event campaigns, and modular design systems.' },
          { heading: 'CMAP CIT-U', sub: 'Creatives Officer · 2025–Present', desc: 'Directing institutional pubmats, infographics, and campus editorial releases.' },
          { heading: 'DOST SA SIETE', sub: 'Creatives Committee · 2024–2025', desc: 'Regional STEM scholar campaigns across Central Visayas.' }
        ],
        pageLabel: '03'
      },
      right: {
        kicker: 'TOOLKIT · CRAFT',
        title: 'Analog Taste,\nDigital Precision.',
        items: [
          { heading: 'Figma & Design Systems', sub: 'UI/UX · Tokens · Components', desc: 'Scalable multi-brand component libraries and editorial web layouts.' },
          { heading: 'Photoshop & Ibis Paint', sub: 'Visual Art · Pubmats · Print', desc: 'Layered poster compositions, halftone treatments, and campaign graphics.' },
          { heading: 'After Effects & DaVinci', sub: 'Motion · Reels · Color', desc: 'Kinetic typography, event teasers, and rhythmic motion direction.' }
        ],
        pageLabel: '04'
      }
    }
  ]
};

export async function loadCreativeWorkspace() {
  const merged = JSON.parse(JSON.stringify(DEFAULT_CREATIVE_DATA));
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/portfolio_workspace?id=eq.main&select=content,scene_layout`, {
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY }
    });
    if (!res.ok) return merged;
    const rows = await res.json();
    const remote = rows?.[0]?.content;
    merged.artLayout = rows?.[0]?.scene_layout?.artLayout || null;
    if (!remote) return merged;

    if (remote.profile) {
      merged.profile = {
        ...merged.profile,
        name: remote.profile.name || merged.profile.name,
        portraitImage: remote.profile.portraitImage || merged.profile.portraitImage
      };
    }
    if (remote.contact) {
      merged.profile.email = remote.contact.email || merged.profile.email;
      merged.profile.emailDisplay = remote.contact.emailDisplay || merged.profile.emailDisplay;
      merged.profile.github = remote.contact.github || merged.profile.github;
      merged.profile.phone = remote.contact.phone || merged.profile.phone;
      merged.profile.phoneDisplay = remote.contact.phoneDisplay || merged.profile.phoneDisplay;
      merged.profile.buyMeACoffee = remote.contact.buyMeACoffee || merged.profile.buyMeACoffee;
      merged.devPortfolioUrl = remote.contact.devPortfolio || '';
    }

    // Pull live Dev Projects from Supabase for the 3D Wristwatch Hologram Teaser Carousel!
    if (Array.isArray(remote.projects) && remote.projects.length) {
      merged.devProjects = remote.projects.slice(0, 6).map((p) => ({
        id: p.id,
        title: p.title || p.name || 'Project',
        kicker: p.kicker || 'DEV PROJECT',
        summary: p.summary || p.lead || '',
        coverImage: p.coverImage || ''
      }));
    } else {
      merged.devProjects = [
        { id: 'sarismart', title: 'SariSmart', kicker: 'OFFLINE-FIRST RETAIL OS', summary: 'Android inventory & Next.js web telemetry for neighborhood sari-sari stores.', coverImage: '' },
        { id: 'klaro', title: 'Klaro', kicker: 'CIVIC TRANSPARENCY PORTAL', summary: 'Verified Philippine officials directory, civic dictionary, and claim comparisons.', coverImage: '' },
        { id: 'pinoy-party', title: 'Pinoy Party', kicker: 'MULTIPLAYER FOLK GAME', summary: '4-player Godot digital board game celebrating Filipino Laro ng Lahi.', coverImage: '' },
        { id: 'silentium', title: 'Silentium V2', kicker: 'MUSICAL TURN-BASED RPG', summary: 'LibGDX dark-fantasy RPG with Metronome combat & 3-note chord combos.', coverImage: '' }
      ];
    }

    // Merge live Art Atelier edits saved from the unified Studio Editor (`content.creativeStudio`)
    const cs = remote.creativeStudio;
    if (cs && typeof cs === 'object') {
      if (Array.isArray(cs.pubmats) && cs.pubmats.length) merged.pubmats = cs.pubmats;
      if (Array.isArray(cs.editorial) && cs.editorial.length) merged.editorial = cs.editorial;
      if (Array.isArray(cs.branding) && cs.branding.length) merged.branding = cs.branding;
      if (Array.isArray(cs.motion) && cs.motion.length) merged.motion = cs.motion;
      if (Array.isArray(cs.artifacts) && cs.artifacts.length) merged.artifacts = cs.artifacts;
      if (cs.windowSection) merged.windowSection = { ...merged.windowSection, ...cs.windowSection };
    }
  } catch {
    // Graceful offline fallback
  }
  return merged;
}

export async function loadCreativePeerReviews() {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/peer_reviews?portfolio=eq.art&status=eq.approved&order=featured_order.asc,created_at.desc&select=*`,
      { headers: { apikey: SUPABASE_PUBLISHABLE_KEY } }
    );
    if (!res.ok) return [];
    const rows = await res.json();
    return Array.isArray(rows) ? rows : [];
  } catch {
    return [];
  }
}

export async function uploadCreativePeerAvatar(file) {
  if (!file) return '';
  if (!/^image\/(jpeg|jpg|png|webp|gif)$/i.test(file.type || '')) {
    throw new Error('Please upload a JPG, PNG, or WebP image.');
  }
  const blob = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 240; canvas.height = 240;
        const ctx = canvas.getContext('2d');
        const side = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 240, 240);
        canvas.toBlob((out) => (out ? resolve(out) : reject(new Error('Compression failed.'))), 'image/jpeg', 0.86);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  const sb = window.supabase?.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
  if (!sb) throw new Error('Storage client unavailable.');
  const path = `peer-avatars/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { error } = await sb.storage.from('portfolio-assets').upload(path, blob, { cacheControl: '3600', upsert: false, contentType: 'image/jpeg' });
  if (error) throw error;
  const { data } = sb.storage.from('portfolio-assets').getPublicUrl(path);
  return data?.publicUrl || '';
}

export async function submitCreativePeerReview({ reviewer_name, organization = '', position = '', review_text, avatarFile = null }) {
  const cleanName = String(reviewer_name || '').trim().slice(0, 80);
  const cleanOrg = String(organization || '').trim().slice(0, 120);
  const cleanPos = String(position || '').trim().slice(0, 120);
  const cleanText = String(review_text || '').trim().slice(0, 500);
  if (!cleanName) throw new Error('Please enter your name.');
  if (cleanText.length < 5) throw new Error('Please write at least a short review (5+ characters).');

  let avatar_url = '';
  if (avatarFile) avatar_url = await uploadCreativePeerAvatar(avatarFile);

  const res = await fetch(`${SUPABASE_URL}/rest/v1/peer_reviews`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify([{
      reviewer_name: cleanName,
      organization: cleanOrg,
      position: cleanPos,
      avatar_url,
      review_text: cleanText,
      portfolio: 'art',
      status: 'pending'
    }])
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(errText || 'Could not submit review.');
  }
  return true;
}

export async function signInUnifiedStudio(password) {
  const sb = window.supabase?.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: 'atelier_supabase_auth' }
  });
  if (!sb) throw new Error('Supabase SDK unavailable.');
  const { data, error } = await sb.auth.signInWithPassword({ email: ADMIN_EMAIL, password: String(password || '') });
  if (error) throw new Error('Invalid password.');
  return data.session;
}
