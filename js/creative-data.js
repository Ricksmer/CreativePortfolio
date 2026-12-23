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

  // 1. BROWN CORKBOARD MOODBOARD -> Curated Publication & Campaign Series (Pinned Paper Stacks!)
  pubmats: [
    {
      id: 'series-gdgoc-pubmats',
      seriesCode: 'SERIES 01',
      title: 'GDGoC CIT-U · 2026 Campaign Series',
      subtitle: '2026 Social Campaigns',
      kicker: 'CHIEF CREATIVES OFFICER · 3 PUBMATS · 2026',
      client: 'Google Developer Groups on Campus CIT-U',
      year: '2026',
      palette: ['#2563eb', '#1f8a5b', '#e5a928', '#ea580c'],
      motif: 'gdgoc',
      visible: true,
      summary: 'Cohesive refractive-glass and kinetic-blur social campaign series directing GDGoC CIT-U’s 2026 recruitment, membership closing, and onboarding announcements.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/gdg-apps-close.jpg',
      works: [
        {
          id: 'pub-gdgoc-apps-close',
          title: 'Applications Closed Pubmat',
          caption: 'Refractive glass-orb announcement closing core team applications with towering condensed display type.',
          image: 'https://cabatingan-creative.vercel.app/assets/gdrive/gdg-apps-close.jpg',
          year: '2026'
        },
        {
          id: 'pub-gdgoc-membership-closed',
          title: 'Membership Registration Closed',
          caption: 'Chromatic prism lenses over an architectural compass grid marking the close of 2026 membership registration.',
          image: 'https://cabatingan-creative.vercel.app/assets/gdrive/gdg-membership-closed.jpg',
          year: '2026'
        },
        {
          id: 'pub-gdgoc-check-teams',
          title: '"Check Your Teams!" Onboarding Pubmat',
          caption: 'Kinetic motion-blur social card directing newly accepted officers and members to Microsoft Teams.',
          image: 'https://cabatingan-creative.vercel.app/assets/gdrive/gdg-check-teams.jpg',
          year: '2026'
        }
      ],
      body: [
        'Authored as Chief Creatives Officer for Google Developer Groups on Campus CIT-U — unifying recruitment milestones, registration finales, and onboarding reminders under one luminous optical-glass visual language.'
      ],
      deliverables: '3 Campaign Pubmats · Refractive Lens System · Social Templates'
    },
    {
      id: 'series-css-pubmats',
      seriesCode: 'SERIES 02',
      title: 'CSS 25–26 · CMAP Publication Series',
      subtitle: 'CMAP Event & Membership',
      kicker: 'CREATIVES OFFICER · 2 PUBMATS · 2025–2026',
      client: 'CIT-U Computer Students’ Society (CMAP)',
      year: '2025–2026',
      palette: ['#d9a520', '#1c180f', '#f5f0e6', '#8a6814'],
      motif: 'cmap',
      visible: true,
      summary: 'High-contrast gold-and-obsidian institutional campaign and session documentation series crafted for CIT-U’s Computer Students’ Society.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/css-membership-pubmat.jpg',
      works: [
        {
          id: 'pub-css-membership',
          title: 'CSS 25–26 · Membership Drive Pubmat',
          caption: 'Radial gold-obsidian architectural tunnel poster with condensed headline type and scannable QR registration.',
          image: 'https://cabatingan-creative.vercel.app/assets/figma/css-membership-pubmat.jpg',
          year: '2025'
        },
        {
          id: 'pub-cmap-editorial',
          title: 'CSS 25–26 · 1st Special Session Documentation',
          caption: 'Reusable Figma session attendance and official documentation pubmat frame for general assemblies.',
          image: 'https://cabatingan-creative.vercel.app/assets/figma/css-session-doc-pubmat.jpg',
          year: '2026'
        }
      ],
      body: [
        'Built an institutional CMAP Figma pubmat suite for Computer Students’ Society 25–26 — pairing bold gold-and-obsidian geometry with disciplined editorial footers for both membership drives and live session recaps.'
      ],
      deliverables: 'Membership Drive Poster · Documentation Frame · Reusable CSS System'
    },
    {
      id: 'series-ccs-akwe',
      seriesCode: 'SERIES 03',
      title: 'CCS 2026 · Grand Affair Event Series',
      subtitle: 'Acquaintance Party Frames',
      kicker: 'EVENT PHOTO FRAMES · 2 EDITIONS · 2026',
      client: 'Computer Students’ Society 26–27',
      year: '2026',
      palette: ['#114b3c', '#eab308', '#92400e', '#1a1a1a'],
      motif: 'proofs',
      visible: true,
      summary: 'Twin portrait social event photo frames created for "CCS 2026 Acquaintance Party: The Society’s Grand Affair" in gilded emerald baroque and sunlit Victorian mirror editions.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/ccs-akwe-emerald-frame.jpg',
      works: [
        {
          id: 'art-akwe-emerald',
          title: 'Baroque Emerald Photo Frame',
          caption: 'Gilded 3D acanthus gold moldings over emerald botanical damask with calligraphic event lockup.',
          image: 'https://cabatingan-creative.vercel.app/assets/figma/ccs-akwe-emerald-frame.jpg',
          year: '2026'
        },
        {
          id: 'art-akwe-mirror',
          title: 'Victorian Mirror Photo Frame',
          caption: 'Heirloom carved mahogany-and-amber mirror edition bathed in warm atmospheric sunbeams.',
          image: 'https://cabatingan-creative.vercel.app/assets/figma/ccs-akwe-mirror-frame.jpg',
          year: '2026'
        }
      ],
      body: [
        'Directed the complete 1080×1920 social DP frame collection for CCS 2026 Acquaintance Party — uniting ornate baroque framing, custom calligraphic titling, and cohesive event atmosphere.'
      ],
      deliverables: '2 Portrait Event Frames · Calligraphic Lockup · Social Kit'
    },
    {
      id: 'series-startup-regional',
      seriesCode: 'SERIES 04',
      title: 'Startup & Regional Campaigns Series',
      subtitle: 'PSC XI & DOST Region VII',
      kicker: 'PITCH & SCHOLAR VISUALS · 2 CAMPAIGNS',
      client: 'Team OctoCats · DOST SA SIETE Region VII',
      year: '2025–2026',
      palette: ['#1f8a5b', '#84cc16', '#1e3a8a', '#f59e0b'],
      motif: 'butilense',
      visible: true,
      summary: 'Startup pitch visuals for Butilense (PSC XI 1st Runner-Up out of 243 entries) alongside regional STEM scholar campaigns for DOST SA SIETE.',
      coverImage: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/awards/psc-xi-butilense-winner.jpg',
      works: [
        {
          id: 'pub-psc-butilense',
          title: 'Butilense · PSC XI Pitch & Identity Visuals',
          caption: 'Regional 1st Runner-Up pitch deck visual system and product showcase boards for offline grain analysis.',
          image: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/awards/psc-xi-butilense-winner.jpg',
          year: '2026'
        },
        {
          id: 'pub-dost-siete',
          title: 'DOST SA SIETE · Scholar Community Visuals',
          caption: 'Regional STEM scholar orientation collateral and spotlight posters across Central Visayas.',
          image: '',
          year: '2025'
        }
      ],
      body: [
        'Combined high-stakes startup pitch storytelling for Butilense at DICT’s Philippine Startup Challenge XI with community-wide regional campaigns celebrating DOST-SEI scholars across Region VII.'
      ],
      deliverables: 'Pitch Deck Visuals · Regional Event Posters · Scholar Spotlights'
    }
  ],

  // 2. FLIPPABLE CANVAS EASEL STAND (Upper-Right Ring Binder) -> Poster & Print Series
  editorial: [
    {
      id: 'series-mindset-posters',
      seriesCode: 'SERIES 01',
      title: '"Mindset" · 2026 Graphic Poster Series',
      kicker: 'PERSONAL POSTER SERIES · 3 POSTERS · 2026',
      client: 'Personal Graphic Design Archive',
      year: '2026',
      palette: ['#facc15', '#0f4c4c', '#a3e635', '#2c6b5e'],
      motif: 'bauhaus',
      visible: true,
      summary: 'Three-part 1080×1080 editorial poster collection exploring momentum, discomfort, and presence through duotone photography, risograph halftone texture, and bold Swiss type.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/poster-design-2.jpg',
      works: [
        {
          id: 'ed-choose-uncomfortable',
          title: '"Choose to be Uncomfortable"',
          caption: 'Teal-and-electric-yellow photographic poster contrasting flowing script against massive condensed Swiss type.',
          image: 'https://cabatingan-creative.vercel.app/assets/gdrive/poster-design-2.jpg',
          year: '2026'
        },
        {
          id: 'ed-straight-forward',
          title: '"Straight Forward" · Kinetic Type',
          caption: 'Brutalist tunnel composition layered with bold hand-cut display lettering and barcode rhythm.',
          image: 'https://cabatingan-creative.vercel.app/assets/gdrive/poster-straight-forward.jpg',
          year: '2026'
        },
        {
          id: 'ed-to-be-seen',
          title: '"To Be Seen" · Risograph Halftone',
          caption: 'Two-tone emerald-and-amber crosshatch halftone portrait pairing intimate prose with calligraphic script.',
          image: 'https://cabatingan-creative.vercel.app/assets/gdrive/poster-design-7.jpg',
          year: '2026'
        }
      ],
      body: [
        'An original 2026 typographic poster series balancing gritty duotone photography, risograph engraving textures, structured margin annotations, and high-impact display lettering.'
      ],
      deliverables: '3 Graphic Posters (1080×1080) · Halftone & Type Studies'
    },
    {
      id: 'series-editorial-music',
      seriesCode: 'SERIES 02',
      title: 'Editorial & Music Poster Series',
      kicker: 'A2 & A4 PRINT POSTERS · 2 WORKS · 2025',
      client: 'Personal & Academic Editorial',
      year: '2025',
      palette: ['#e11d48', '#0f98a6', '#eab308', '#14161c'],
      motif: 'bauhaus',
      visible: true,
      summary: 'Expressive print spreads pairing chromatic halftone portraiture and op-art typography (Laufey Tribute) with layered nature-magazine layout (Yellowstone Ecosystem).',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/poster-laufey.jpg',
      works: [
        {
          id: 'ed-laufey-poster',
          title: 'Laufey · Tribute Editorial Poster',
          caption: 'Chromatic retro-editorial music poster with iridescent display type, CRT halftone portrait, and Swiss tracklist.',
          image: 'https://cabatingan-creative.vercel.app/assets/gdrive/poster-laufey.jpg',
          year: '2025'
        },
        {
          id: 'ed-yellowstone-esci',
          title: 'Yellowstone National Park · Ecosystem Spread',
          caption: 'A4 wildlife magazine spread pairing organic wave masks, layered kinetic display type, and 3-column conservation copy.',
          image: 'https://cabatingan-creative.vercel.app/assets/figma/yellowstone-editorial-poster.jpg',
          year: '2025'
        }
      ],
      body: [
        'Explores multi-layer print storytelling across music tribute poster design and editorial conservation spreads — emphasizing focal masking, clear reading grids, and tactile grain.'
      ],
      deliverables: 'A2 Music Tribute Poster · A4 Editorial Wildlife Spread'
    },
    {
      id: 'series-rawgrid-print',
      seriesCode: 'SERIES 03',
      title: 'RawGrid · Streetwear Print Series',
      kicker: 'PRINT COLLATERAL · 2 PIECES · #WEARTHEGRIT',
      client: 'RawGrid Streetwear Concept',
      year: '2025',
      palette: ['#7f1d1d', '#d6c7a9', '#141212', '#b91c1c'],
      motif: 'bauhaus',
      visible: true,
      summary: 'Cohesive grunge-meets-Swiss streetwear print system spanning a three-panel tri-fold brochure and companion launch flyer in crimson, parchment, and distressed ink.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/rawgrid-brochure.jpg',
      works: [
        {
          id: 'ed-rawgrid-brochure',
          title: 'RawGrid · Tri-Fold Brochure',
          caption: 'Three-panel streetwear brochure combining hand-styled display lettering, crimson photography, and perspective wireframes.',
          image: 'https://cabatingan-creative.vercel.app/assets/figma/rawgrid-brochure.jpg',
          year: '2025'
        },
        {
          id: 'ed-rawgrid-flyer',
          title: 'RawGrid · Promotional Launch Flyer',
          caption: 'Retail drop flyer highlighting graphic tees, pop-up community showcases, barcode accents, and QR store links.',
          image: 'https://cabatingan-creative.vercel.app/assets/figma/rawgrid-flyer.jpg',
          year: '2025'
        }
      ],
      body: [
        'Translated RawGrid’s raw streetwear grit across multi-fold and single-sheet print collateral while keeping retail specs, mockups, and store links razor-sharp.'
      ],
      deliverables: 'Tri-Fold Print Brochure · Promotional Flyer · Custom Display Mark'
    },
    {
      id: 'series-icon-keyart',
      seriesCode: 'SERIES 04',
      title: 'Pinoy Party · ICon Exhibition Key Art',
      kicker: 'EXHIBITION POSTER · DOST ICON · 2026',
      client: 'Team Clutch Five · DOST Region VII',
      year: '2026',
      palette: ['#f97316', '#38bdf8', '#22c55e', '#facc15'],
      motif: 'pinoy',
      visible: true,
      summary: 'Portrait exhibition key art and character lineup poster crafted for Pinoy Party at the DOST Region VII ICon Game Development Showcase.',
      coverImage: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/awards/pinoy-party-portrait.png',
      works: [
        {
          id: 'ed-pinoy-party-keyart',
          title: 'Pinoy Party · ICon Exhibition Key Art',
          caption: 'Vertical exhibition standee poster showcasing Filipino folk mini-games and fiesta color energy.',
          image: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/awards/pinoy-party-portrait.png',
          year: '2026'
        }
      ],
      body: [
        'Created the exhibition portrait poster and presentation key art introducing Pinoy Party to showcase judges and visitors at DOST ICon.'
      ],
      deliverables: 'Exhibition Portrait Poster · Key Art Composition'
    }
  ],

  // 3. PANTONE COLOR + TYPOGRAPHY + LOGO SWATCH FAN -> Brand Systems & Visual Identity
  branding: [
    {
      id: 'br-gdgoc-dept-logos',
      seriesCode: 'BRAND 01',
      title: 'GDGoC CIT-U · 2026–2027 Department Logos',
      kicker: 'LOGO ARCHITECTURE · TYPOGRAPHY · COLOR',
      client: 'Google Developer Groups on Campus CIT-U',
      year: '2026',
      palette: ['#ea4335', '#4285f4', '#34a853', '#fbbc05'],
      fonts: { display: 'Google Sans Bold', body: 'Inter Regular', specimen: 'Aa <GDG>' },
      logoMark: '<GDG>',
      motif: 'gdgoc',
      visible: true,
      summary: 'Complete 7-department emblem suite built around the GDGoC angle-bracket geometry — spanning Technical, Operation, Community Dev, Creatives, Finance, HR, and Network & Linkages.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/gdg-dept-logos.jpg',
      moodImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/gdg-apps-close.jpg',
      body: [
        'Authored the unified 2026–2027 department logo family for GDGoC CIT-U as Chief Creatives Officer — preserving the iconic Google color quartet, geometric bracket structure, and crisp sans-serif lockups across all seven departments.'
      ],
      deliverables: '7 Department Logos · Type Lockups · Color Spec Sheet'
    },
    {
      id: 'br-renttabai',
      seriesCode: 'BRAND 02',
      title: 'RentTaBai · Brand Identity & Type System',
      kicker: 'COMPLETE BRAND GUIDE · LOGO · TYPOGRAPHY',
      client: 'RentTaBai Cebu Rental Platform',
      year: '2026',
      palette: ['#BF4B40', '#78350F', '#EAB308', '#1F1F1F', '#FFFBEB'],
      fonts: { display: 'Anton Display', body: 'Montserrat Sans', specimen: 'Aa RTB' },
      logoMark: 'RTB',
      motif: 'sarismart',
      visible: true,
      summary: 'Warm Cebuano housing & rental brand identity featuring a modular roof-monogram logo mark, terracotta-espresso-gold palette, and Anton + Montserrat typography.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/renttabai-brand-guide.jpg',
      moodImage: 'https://cabatingan-creative.vercel.app/assets/figma/rawgrid-brochure.jpg',
      body: [
        'Built the complete brand architecture for RentTaBai from roof-monogram ideation through color specifications, Anton + Montserrat typographic hierarchy, custom housing icons, and mobile app screens.'
      ],
      deliverables: 'Roof Monogram Logo · Anton + Montserrat Spec · Color Guide'
    },
    {
      id: 'br-nagaalaga',
      seriesCode: 'BRAND 03',
      title: 'NagaAlaga · Maternal Health Brand System',
      kicker: 'CIVIC HEALTHCARE IDENTITY · LOGO & TYPE',
      client: 'Team Techalang · 1st Naga City Mayoral Hackathon',
      year: '2026',
      palette: ['#5A6CFF', '#3F2870', '#FFD23F', '#1B1530'],
      fonts: { display: 'Anton Bold', body: 'Poppins Medium', specimen: 'Aa NAGA' },
      logoMark: 'NA',
      motif: 'klaro',
      visible: true,
      summary: 'Full civic maternal-care identity uniting an expressive heart-and-cradling-hands logo emblem, royal violet/indigo/gold palette, and Anton + Poppins type scale.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/nagaalaga-branding.jpg',
      moodImage: 'https://cabatingan-creative.vercel.app/assets/figma/hci-design-system.jpg',
      body: [
        'Designed the complete brand identity, cradling-heart emblem, wave pattern system, and Anton + Poppins typography guide for NagaAlaga — Semifinalist in the Hospital/Health Track of the 1st Naga City Mayoral Hackathon.'
      ],
      deliverables: 'Primary & Secondary Logos · Type Scale · Custom Care Icons'
    },
    {
      id: 'br-butilense-logo',
      seriesCode: 'BRAND 04',
      title: 'Butilense · Optical Rice Analyzer Identity',
      kicker: 'AGRI-TECH STARTUP MARK · PSC XI 1ST RUNNER-UP',
      client: 'Team OctoCats · DICT Region VII',
      year: '2026',
      palette: ['#84cc16', '#22c55e', '#14532d', '#f7fee7'],
      fonts: { display: 'Plus Jakarta Sans', body: 'DM Sans', specimen: 'Aa [B]' },
      logoMark: '[B]',
      motif: 'butilense',
      visible: true,
      summary: 'Minimalist agri-tech brand mark merging smartphone camera-scanner brackets with a stylized palay grain stalk and clean geometric wordmark.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/butilense-logo.jpg',
      moodImage: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/awards/psc-xi-butilense-winner.jpg',
      body: [
        'Crafted the optical-scanner rice stalk logo mark, Plus Jakarta Sans wordmark, and fresh lime-forest color system for Butilense.'
      ],
      deliverables: 'Scanner-Grain Logo Mark · Wordmark · Agri-Tech Palette'
    },
    {
      id: 'br-sarismart',
      seriesCode: 'BRAND 05',
      title: 'SariSmart · Retail OS Brand Identity',
      kicker: 'LOGO MONOGRAM · TYPE & COLOR TOKENS',
      client: 'SariSmart Platform',
      year: '2026',
      palette: ['#059669', '#a7f3d0', '#7f1d1d', '#0f172a'],
      fonts: { display: 'Plus Jakarta Sans', body: 'Inter UI', specimen: 'Aa S·S' },
      logoMark: 'SS',
      motif: 'sarismart',
      visible: true,
      summary: 'Interlocking-S geometric monogram, emerald-and-slate semantic token palette, and approachable retail typography engineered for Filipino neighborhood store owners.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/sarismart-brand-ui.jpg',
      moodImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/poster-design-7.jpg',
      body: [
        'Established SariSmart’s interlocking-S monogram logo, accessible emerald/mint/slate contrast system, and Plus Jakarta Sans + Inter UI typographic scale.'
      ],
      deliverables: 'Monogram Logo · Semantic Color Tokens · Typography Scale'
    },
    {
      id: 'br-klaro',
      seriesCode: 'BRAND 06',
      title: 'Klaro · Civic Transparency Identity',
      kicker: 'EDITORIAL CIVIC TYPE & NAVY PALETTE',
      client: 'Klaro Philippines',
      year: '2026',
      palette: ['#1e3a8a', '#3b82f6', '#f8fafc', '#0f172a'],
      fonts: { display: 'Instrument Serif', body: 'Plus Jakarta Sans', specimen: 'Aa KLR' },
      logoMark: 'KLR',
      motif: 'klaro',
      visible: true,
      summary: 'Authoritative deep-navy civic design language pairing Instrument Serif editorial headlines with crisp Plus Jakarta Sans reading typography.',
      coverImage: '',
      moodImage: 'https://cabatingan-creative.vercel.app/assets/figma/ccs-intrams-jersey-spread.jpg',
      body: [
        'Developed a neutral, high-contrast civic editorial identity pairing deep navy surfaces, source-citation badges, and refined serif/sans typographic contrast.'
      ],
      deliverables: 'Brand Palette · Serif/Sans Type System · Civic Wordmark'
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
      visible: true,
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
      visible: true,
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
      visible: true,
      summary: 'Real-time raymarching experiments, iridescent crystal physics, and generative audio-reactive 3D surfaces.',
      coverImage: '',
      body: [
        'Interactive WebGL shader studies exploring light dispersion, procedural motion, and real-time audio reactivity.'
      ],
      deliverables: 'GLSL Shaders · Three.js Experiments · Audio-Reactive Motion'
    }
  ],

  // 5. RING-BOUND SWAPPABLE 3D ARTIFACT CARDS -> Game Assets, UI Components & Apparel Series
  artifacts: [
    {
      id: 'series-pixel-game-art',
      seriesCode: 'SERIES 01',
      title: 'Pixel Game Art & Sprites Series',
      kicker: 'ASEPRITE · GAME ASSETS · 3 CARDS · 2026',
      client: 'Pinoy Party · BitRot · Silentium V2',
      year: '2026',
      palette: ['#f97316', '#22c55e', '#312e81', '#facc15'],
      motif: 'pinoy',
      visible: true,
      summary: 'Hand-crafted Aseprite pixel-art game emblems, modular cyber-industrial level tilesets, interactive UI sprites, and dark-fantasy RPG art.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/pinoyparty-logo.jpg',
      works: [
        {
          id: 'art-pinoyparty-emblem',
          title: 'Pinoy Party · Pixel-Art Game Emblem',
          caption: 'Hand-pixelated fiesta title emblem and star crest crafted in Aseprite for the 4-player folk party game.',
          image: 'https://cabatingan-creative.vercel.app/assets/gdrive/pinoyparty-logo.jpg',
          year: '2026'
        },
        {
          id: 'art-bitrot-tileset',
          title: 'BitRot · Pixel Tileset & UI Assets',
          caption: 'Modular 2D cyber-industrial platformer tilesets, neon emerald firewall barriers, hazards, and UI buttons.',
          image: 'https://cabatingan-creative.vercel.app/assets/gdrive/bitrot-tileset.jpg',
          year: '2026'
        },
        {
          id: 'art-silentium-ui',
          title: 'Silentium V2 · Pixel RPG Presentation',
          caption: 'Atmospheric dark-fantasy pixel art presentation, musical staff motifs, and turn-based combat UI.',
          image: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/projects/silentium.png',
          year: '2026'
        }
      ],
      body: [
        'A ring-bound collection of original 2D pixel game assets, modular tilesets, title emblems, and HUD components created in Aseprite and LibGDX/Godot across three shipped student game builds.'
      ],
      deliverables: 'Pixel Title Logos · Level Tilesets · UI Sprites & HUD Art'
    },
    {
      id: 'series-ui-components',
      seriesCode: 'SERIES 02',
      title: 'UI Design Systems & Components Series',
      kicker: 'FIGMA COMPONENTS & TOKENS · 2 SYSTEMS · 2026',
      client: 'SariSmart · Maternal Care HCI',
      year: '2026',
      palette: ['#059669', '#6366f1', '#ec4899', '#0f172a'],
      motif: 'sarismart',
      visible: true,
      summary: 'Reusable Figma component libraries, accessible color scales, modular cards, and end-to-end mobile interface flows for retail and maternal healthcare.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/sarismart-brand-ui.jpg',
      works: [
        {
          id: 'art-sarismart-ui',
          title: 'SariSmart · Component Library & Mobile UI',
          caption: 'Modular inventory cards, alert banners, and full Android app screens for sari-sari store owners.',
          image: 'https://cabatingan-creative.vercel.app/assets/figma/sarismart-brand-ui.jpg',
          year: '2026'
        },
        {
          id: 'art-hci-components',
          title: 'Maternal Care HCI · Accessible Design System',
          caption: 'WCAG-minded color ramps, semantic UI tokens, form variants, and maternal-care mobile prototypes.',
          image: 'https://cabatingan-creative.vercel.app/assets/figma/hci-design-system.jpg',
          year: '2026'
        }
      ],
      body: [
        'Engineered scalable Figma component systems uniting design tokens, reusable UI primitives, and interactive mobile prototypes tested with real end users.'
      ],
      deliverables: 'Component Variants · Semantic Tokens · Mobile UI Kits'
    },
    {
      id: 'series-ccs-apparel',
      seriesCode: 'SERIES 03',
      title: 'CCS Intrams · Apparel & Merch Series',
      kicker: 'SUBLIMATION JERSEY DESIGN · 2026',
      client: 'College of Computer Studies · CIT-U',
      year: '2026',
      palette: ['#1e3a8a', '#e8d8b9', '#991b1b', '#eab308'],
      motif: 'gdgoc',
      visible: true,
      summary: 'Custom sublimated Chinese-collar college jersey blending cream sunburst shoulders, royal blue baroque damask, crimson-gold trim, and embossed CCS crest.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/ccs-intrams-jersey-spread.jpg',
      works: [
        {
          id: 'art-ccs-jersey',
          title: 'CCS Intrams · Royal Regal Jersey Spread',
          caption: 'Front and back sublimation layout with Chinese collar variants, sunburst linework, and royal damask filigree.',
          image: 'https://cabatingan-creative.vercel.app/assets/figma/ccs-intrams-jersey-spread.jpg',
          year: '2026'
        }
      ],
      body: [
        'Designed the official revised Chinese-collar intramurals jersey for CIT-U’s College of Computer Studies — ready for full-garment dye sublimation.'
      ],
      deliverables: 'Front & Back Sublimation Layouts · Collar Variants · Crest Artwork'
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
      merged.devProjects = remote.projects
        .filter((p) => p && p.visible !== false)
        .slice(0, 6)
        .map((p) => ({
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
    // Respect per-item `visible !== false` display toggles!
    const onlyVisible = (arr) => (Array.isArray(arr) ? arr.filter((x) => x && x.visible !== false) : []);
    const cs = remote.creativeStudio;
    if (cs && typeof cs === 'object') {
      if (Array.isArray(cs.pubmats)) merged.pubmats = onlyVisible(cs.pubmats);
      if (Array.isArray(cs.editorial)) merged.editorial = onlyVisible(cs.editorial);
      if (Array.isArray(cs.branding)) merged.branding = onlyVisible(cs.branding);
      if (Array.isArray(cs.motion)) merged.motion = onlyVisible(cs.motion);
      if (Array.isArray(cs.artifacts)) merged.artifacts = onlyVisible(cs.artifacts);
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
      `${SUPABASE_URL}/rest/v1/peer_reviews?portfolio=eq.art&status=eq.approved&is_displayed=eq.true&order=featured_order.asc,created_at.desc&select=*`,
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
