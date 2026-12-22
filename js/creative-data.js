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
      id: 'pub-gdgoc-apps-close',
      title: 'GDGoC CIT-U · Applications Closed Pubmat',
      kicker: 'CHIEF CREATIVES OFFICER · GDGoC · 2026',
      client: 'Google Developer Groups on Campus CIT-U',
      year: '2026',
      palette: ['#2563eb', '#1f8a5b', '#e5a928', '#ea580c'],
      motif: 'gdgoc',
      visible: true,
      summary: 'Refractive glass-orb announcement poster closing GDGoC CIT-U core applications with bold condensed display typography and luminous chromatic diffusion.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/gdg-apps-close.jpg',
      body: [
        'Designed for Google Developer Groups on Campus CIT-U — pairing floating optical-refraction spheres over Google-spectrum atmospheric gradients with crisp towering condensed display lettering.'
      ],
      deliverables: 'Campaign Announcement Pubmat · Refractive Visual System'
    },
    {
      id: 'pub-gdgoc-membership-closed',
      title: 'GDGoC CIT-U · Membership Registration Closed',
      kicker: 'CHIEF CREATIVES OFFICER · GDGoC · 2026',
      client: 'Google Developer Groups on Campus CIT-U',
      year: '2026',
      palette: ['#6366f1', '#2563eb', '#ea580c', '#1f8a5b'],
      motif: 'gdgoc',
      visible: true,
      summary: 'Chromatic lens-refraction announcement poster over a fine architectural compass grid marking the close of GDGoC CIT-U membership registration.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/gdg-membership-closed.jpg',
      body: [
        'Crafted for GDGoC CIT-U’s 2026 membership drive finale — balancing clean white technical linework and frosted 3D typography badges against vibrant iridescent prism lenses.'
      ],
      deliverables: 'Social Campaign Poster · Optical Lens Composition'
    },
    {
      id: 'pub-gdgoc-check-teams',
      title: 'GDGoC CIT-U · "Check Your Teams!" Pubmat',
      kicker: 'CHIEF CREATIVES OFFICER · GDGoC · 2026',
      client: 'Google Developer Groups on Campus CIT-U',
      year: '2026',
      palette: ['#4f46e5', '#eab308', '#14161c', '#f8fafc'],
      motif: 'gdgoc',
      visible: true,
      summary: 'Kinetic motion-blur visual reminder directing newly onboarded GDGoC CIT-U applicants and officers to check Microsoft Teams.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/gdg-check-teams.jpg',
      body: [
        'Energetic community onboarding pubmat pairing tactile tilted glass framing, dynamic violet kinetic blur trails, and clean GDGoC footer branding.'
      ],
      deliverables: 'Onboarding Social Card · Community Reminder Graphic'
    },
    {
      id: 'pub-css-membership',
      title: 'CSS 25–26 · Membership Drive Pubmat',
      kicker: 'CMAP · COMPUTER STUDENTS’ SOCIETY · 2025',
      client: 'CIT-U Computer Students’ Society (CMAP)',
      year: '2025',
      palette: ['#d9a520', '#1c180f', '#f5f0e6', '#8a6814'],
      motif: 'cmap',
      visible: true,
      summary: 'High-contrast gold-and-obsidian perspective-grid campaign poster announcing the CSS Membership Drive extension with scannable QR registration.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/css-membership-pubmat.jpg',
      body: [
        'Designed for CIT University Computer Students’ Society under CMAP — pairing a radial dark-gold architectural tunnel backdrop with bold condensed display typography and a clean scannable QR block.'
      ],
      deliverables: 'Campaign Pubmat · QR Poster · Social Announcement'
    },
    {
      id: 'pub-cmap-editorial',
      title: 'CSS 25–26 · 1st Special Session Documentation',
      kicker: 'CREATIVES OFFICER · CMAP · 2025–2026',
      client: 'Committee on Media and Publications (CMAP · CSS)',
      year: '2025–2026',
      palette: ['#d9a520', '#18140d', '#f8fafc', '#8a6814'],
      motif: 'cmap',
      visible: true,
      summary: 'Reusable session documentation and attendance pubmat system created for official Computer Students’ Society general assemblies and virtual sessions.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/css-session-doc-pubmat.jpg',
      body: [
        'Engineered an institutional CSS 25–26 Figma pubmat template suite covering session attendance, meeting documentation, and milestone recaps — preserving crisp typographic hierarchy and consistent footer branding.'
      ],
      deliverables: 'Documentation Template · Attendance Pubmats · CSS Brand Frame'
    },
    {
      id: 'pub-psc-butilense',
      title: 'Butilense · PSC XI Pitch & Identity Visuals',
      kicker: '1ST RUNNER-UP · REGION VII · 2026',
      client: 'Team OctoCats · DICT Region VII',
      year: '2026',
      palette: ['#1f8a5b', '#84cc16', '#14532d', '#f7fee7'],
      motif: 'butilense',
      visible: true,
      summary: 'Startup pitch deck visual architecture, grain-viewfinder icon system, and product showcase boards for Butilense.',
      coverImage: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/awards/psc-xi-butilense-winner.jpg',
      body: [
        'Designed the visual identity and pitch deck for Butilense — an offline smartphone optical rice grain analyzer that won 1st Runner-Up out of 243 entries at the Philippine Startup Challenge XI Region VII Finals.'
      ],
      deliverables: 'Startup Logo · Pitch Deck · Product UI Mockups'
    },
    {
      id: 'pub-dost-siete',
      title: 'DOST SA SIETE · Scholar Community Visuals',
      kicker: 'CREATIVES COMMITTEE · 2024–2025',
      client: 'DOST Scholars Association — Region VII',
      year: '2025',
      palette: ['#1e3a8a', '#0284c7', '#f59e0b', '#f8fafc'],
      motif: 'dost',
      visible: true,
      summary: 'Regional STEM scholar event collateral, orientation visuals, and digital spotlight posters across Central Visayas.',
      coverImage: '',
      body: [
        'Produced regional visual campaigns celebrating DOST-SEI scholars across Cebu and Central Visayas, blending technical clarity with warm human storytelling.'
      ],
      deliverables: 'Regional Event Posters · Scholar Spotlights · Orientation Deck'
    }
  ],

  // 2. FLIPPABLE CANVAS EASEL STAND (Left of Desk) -> Editorial Posters & Print Proofs
  editorial: [
    {
      id: 'ed-laufey-poster',
      title: 'Laufey · Tribute Editorial Poster',
      kicker: 'EDITORIAL GRAPHIC POSTER · FIGMA · 2025',
      client: 'Personal Graphic Design Archive',
      year: '2025',
      palette: ['#e11d48', '#2563eb', '#eab308', '#14161c'],
      motif: 'bauhaus',
      visible: true,
      summary: 'Chromatic retro-editorial music poster pairing custom gradient display type, halftone CRT portrait treatment, kinetic op-art linework, and Swiss tracklist typography.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/poster-laufey.jpg',
      body: [
        'Designed in Figma as a typographic and print-texture tribute to Laufey — blending iridescent display lettering, CRT color halftone portraiture, geometric star matrices, and editorial pull-quotes over weathered charcoal grain.'
      ],
      deliverables: 'A2 Graphic Poster · Halftone Composition · Type Layout'
    },
    {
      id: 'ed-straight-forward',
      title: '"Straight Forward" · Kinetic Type Poster',
      kicker: 'GRAPHIC POSTER SERIES · 2026',
      client: 'Personal Poster Series',
      year: '2026',
      palette: ['#a3e635', '#1a1f10', '#d9f99d', '#eab308'],
      motif: 'bauhaus',
      visible: true,
      summary: 'Atmospheric brutalist tunnel composition layered with bold hand-cut display lettering, editorial micro-copy, and barcode rhythm ("Intent · Resolve · Direction · Persistence · Will").',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/poster-straight-forward.jpg',
      body: [
        'Part of an original 2026 square graphic poster series exploring visual momentum, gritty duotone photography, and high-impact editorial typography.'
      ],
      deliverables: '1080×1080 Editorial Poster · Custom Display Composition'
    },
    {
      id: 'ed-choose-uncomfortable',
      title: '"Choose to be Uncomfortable" · Editorial Poster',
      kicker: 'GRAPHIC POSTER SERIES · 2026',
      client: 'Personal Poster Series',
      year: '2026',
      palette: ['#facc15', '#0f4c4c', '#18181b', '#f97316'],
      motif: 'bauhaus',
      visible: true,
      summary: 'Teal-and-electric-yellow photographic poster contrasting flowing script against massive condensed type and structured margin annotations.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/poster-design-2.jpg',
      body: [
        'Visual meditation on creative growth ("Exposure · Resistance · Expansion · Courage · Potential") balancing cinema-graded teal depth with razor-sharp yellow Swiss typography and barcode cadence.'
      ],
      deliverables: '1080×1080 Editorial Poster · Photographic Type Overlay'
    },
    {
      id: 'ed-to-be-seen',
      title: '"To Be Seen" · Risograph Halftone Poster',
      kicker: 'GRAPHIC POSTER SERIES · 2026',
      client: 'Personal Poster Series',
      year: '2026',
      palette: ['#2c6b5e', '#eab308', '#1f100c', '#f59e0b'],
      motif: 'bauhaus',
      visible: true,
      summary: 'Two-tone emerald-and-amber crosshatch halftone portrait poster pairing intimate editorial prose with sweeping calligraphic display script.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/poster-design-7.jpg',
      body: [
        'Print-inspired duotone halftone study ("Presence · Honesty · Connection") layering fine engraving textures, warm spotlight masking, and expressive gold display script.'
      ],
      deliverables: '1080×1080 Risograph Poster · Halftone Print Study'
    },
    {
      id: 'ed-yellowstone-esci',
      title: 'Yellowstone National Park · Ecosystem Poster',
      kicker: 'EDITORIAL PRINT · A4 MAGAZINE SPREAD',
      client: 'Environmental Science Editorial · CIT-U',
      year: '2025',
      palette: ['#0f98a6', '#facc15', '#1e3a2f', '#f4f7f5'],
      motif: 'bauhaus',
      visible: true,
      summary: 'A4 editorial wildlife spread pairing organic wave masks, layered kinetic display type ("It Takes a Pack to Make an Ecosystem"), and structured three-column conservation copy.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/yellowstone-editorial-poster.jpg',
      body: [
        'Composed an A4 nature magazine poster celebrating Yellowstone’s ecological balance — integrating layered typography around the wolf focal subject, clean cyan-and-gold visual contrast, and a three-column geology/wildlife/conservation layout.'
      ],
      deliverables: 'A4 Editorial Poster · Layered Typography · Photo Strip Layout'
    },
    {
      id: 'ed-rawgrid-brochure',
      title: 'RawGrid · Streetwear Tri-Fold Brochure',
      kicker: 'PRINT COLLATERAL · MULTIMEDIA · #WEARTHEGRIT',
      client: 'RawGrid Streetwear Concept',
      year: '2025',
      palette: ['#7f1d1d', '#d6c7a9', '#141212', '#991b1b'],
      motif: 'bauhaus',
      visible: true,
      summary: 'Three-panel grunge-meets-Swiss streetwear brochure combining custom hand-styled display lettering, crimson photography overlays, perspective wireframes, and splatter texture.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/rawgrid-brochure.jpg',
      body: [
        'Designed a full print-ready tri-fold brand brochure for the RawGrid streetwear concept — balancing raw distressed ink textures and crimson editorial photography against structured wireframe grids and clear contact panels.'
      ],
      deliverables: 'Tri-Fold Brochure · Custom Display Mark · Print Layout'
    },
    {
      id: 'ed-rawgrid-flyer',
      title: 'RawGrid · Streetwear Promotional Flyer',
      kicker: 'PROMOTIONAL PRINT · MULTIMEDIA',
      client: 'RawGrid Streetwear Concept',
      year: '2025',
      palette: ['#6b1616', '#d6c7a9', '#181414', '#b91c1c'],
      motif: 'bauhaus',
      visible: true,
      summary: 'Streetwear launch flyer highlighting graphic tee drops, pop-up community showcases, barcode accents, and QR-linked store details.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/rawgrid-flyer.jpg',
      body: [
        'Companion promotional flyer for RawGrid translating the brochure’s crimson-and-parchment grit aesthetic into a scannable single-sheet retail handout featuring apparel mockups and structured offering highlights.'
      ],
      deliverables: 'Promotional Flyer · Apparel Mockup Layout · Print Assets'
    },
    {
      id: 'ed-pinoy-party-keyart',
      title: 'Pinoy Party · ICon Exhibition Key Art',
      kicker: 'GAME ART & POSTER · DOST ICON',
      client: 'Team Clutch Five · DOST Region VII',
      year: '2026',
      palette: ['#f97316', '#38bdf8', '#22c55e', '#facc15'],
      motif: 'pinoy',
      visible: true,
      summary: 'Exhibition portrait poster, pixel-art title emblem, and character lineup showcasing Filipino folk games.',
      coverImage: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/awards/pinoy-party-portrait.png',
      body: [
        'Created the exhibition poster and visual presentation materials for Pinoy Party at the DOST ICon Game Development Showcase.'
      ],
      deliverables: 'Exhibition Portrait Poster · Title Crest · Character UI'
    }
  ],

  // 3. PANTONE COLOR SWATCH FAN -> Brand Systems & Visual Identity
  branding: [
    {
      id: 'br-gdgoc-dept-logos',
      title: 'GDGoC CIT-U · 2026–2027 Department Logos',
      kicker: 'CHIEF CREATIVES OFFICER · LOGO SYSTEM · 2026',
      client: 'Google Developer Groups on Campus CIT-U',
      year: '2026',
      palette: ['#ea4335', '#4285f4', '#34a853', '#fbbc05'],
      motif: 'gdgoc',
      visible: true,
      summary: 'Complete 7-department visual identity family crafted around the GDGoC angle-bracket mark — spanning Technical, Operation, Community Dev, Creatives, Finance, HR, and Network & Linkages.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/gdg-dept-logos.jpg',
      body: [
        'Authored the unified 2026–2027 department emblem architecture for Google Developer Groups on Campus CIT-U as Chief Creatives Officer — preserving the iconic Google primary color quartet and bracket geometry across seven distinct department symbols.'
      ],
      deliverables: '7 Custom Department Marks · Square Avatars · Lockup System'
    },
    {
      id: 'br-renttabai',
      title: 'RentTaBai · Brand Identity & Mobile System',
      kicker: 'COMPLETE BRAND GUIDE & UI · 2026',
      client: 'RentTaBai Cebu Rental Platform',
      year: '2026',
      palette: ['#BF4B40', '#78350F', '#EAB308', '#1F1F1F', '#FFFBEB'],
      motif: 'sarismart',
      visible: true,
      summary: 'Warm Cebuano housing & rental brand identity featuring a modular roof-monogram logo mark, terracotta-espresso-gold palette, Anton + Montserrat typography, and full mobile app prototype.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/renttabai-brand-guide.jpg',
      body: [
        'Built the complete brand architecture for RentTaBai from logo ideation through a cohesive branding guide and interactive mobile prototype — pairing approachable local warmth (terracotta, espresso brown, golden yellow, cream) with crisp geometric roof iconography.'
      ],
      deliverables: 'Primary & Secondary Logos · Color & Type Guide · Custom Icons · Mobile UI'
    },
    {
      id: 'br-nagaalaga',
      title: 'NagaAlaga · Maternal Health Brand System',
      kicker: 'NAGA CITY MAYORAL HACKATHON · BRAND & UI · 2026',
      client: 'Team Techalang · 1st Naga City Mayoral Hackathon',
      year: '2026',
      palette: ['#5A6CFF', '#3F2870', '#FFD23F', '#1B1530'],
      motif: 'klaro',
      visible: true,
      summary: 'Full civic healthcare brand system created for NagaAlaga — uniting an expressive heart-and-cradling-hands emblem, royal violet/indigo/gold palette, Anton + Poppins type scale, and 25+ mobile screens.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/nagaalaga-branding.jpg',
      body: [
        'Designed the complete brand identity, custom maternal-care iconography, wave pattern system, and interactive Figma mobile prototype for NagaAlaga — Semifinalist in the Hospital/Health Track of the 1st Naga City Mayoral Hackathon.'
      ],
      deliverables: 'Primary & Secondary Logos · Color & Type Guide · Custom Icons · Mobile UI'
    },
    {
      id: 'br-butilense-logo',
      title: 'Butilense · Optical Rice Analyzer Identity',
      kicker: 'PSC XI 1ST RUNNER-UP · STARTUP MARK · 2026',
      client: 'Team OctoCats · DICT Region VII',
      year: '2026',
      palette: ['#84cc16', '#22c55e', '#14532d', '#f7fee7'],
      motif: 'butilense',
      visible: true,
      summary: 'Agri-tech brand mark combining a clean camera-scanner viewfinder frame with a stylized rice stalk silhouette representing offline smartphone grain analysis.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/butilense-logo.jpg',
      body: [
        'Crafted the minimalist agri-tech logo mark and wordmark for Butilense — visually marrying smartphone optical scanning brackets with organic palay grains for instant recognition on pitch decks and mobile interfaces.'
      ],
      deliverables: 'Primary Logo Mark · Wordmark · Vector Identity'
    },
    {
      id: 'br-sarismart',
      title: 'SariSmart · Retail OS Brand & UI System',
      kicker: 'PRODUCT & BRAND SYSTEM · 2026',
      client: 'SariSmart Platform',
      year: '2026',
      palette: ['#059669', '#a7f3d0', '#7f1d1d', '#0f172a'],
      motif: 'sarismart',
      visible: true,
      summary: 'Complete interlocking-S monogram logo, emerald-and-slate token system, reusable UI cards, and end-to-end Android inventory app screens designed in Figma.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/sarismart-brand-ui.jpg',
      body: [
        'Crafted an approachable yet high-precision visual identity in Figma spanning custom geometric brand marks, modular alert/content cards, and complete mobile screens (Login, Register, Dashboard, Profile, Inventory, and Add Product) for Filipino neighborhood sari-sari store owners.'
      ],
      deliverables: 'Logo Mark · Design Tokens · Component Library · Mobile App Screens'
    },
    {
      id: 'br-hci-health',
      title: 'Maternal Care HCI · Design System & Prototype',
      kicker: 'HCI DESIGN SYSTEM · FIGMA · 2026',
      client: 'Human-Computer Interaction · CIT-U',
      year: '2026',
      palette: ['#6366f1', '#ec4899', '#f8fafc', '#1e1b4b'],
      motif: 'klaro',
      visible: true,
      summary: 'Accessible healthcare design system featuring color accessibility scales, semantic UI tokens, modular component variants, and interactive maternal-care flows.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/hci-design-system.jpg',
      body: [
        'Engineered a structured Figma design system and interactive mobile prototype focused on maternal health workflows — combining warm accessible color tokens, crisp typography scales, and reusable form/card primitives.'
      ],
      deliverables: 'Design System · Component Variants · Interactive Mobile Prototype'
    },
    {
      id: 'br-klaro',
      title: 'Klaro · Civic Transparency System',
      kicker: 'CIVIC PLATFORM IDENTITY',
      client: 'Klaro Philippines',
      year: '2026',
      palette: ['#1e3a8a', '#3b82f6', '#f8fafc', '#0f172a'],
      motif: 'klaro',
      visible: true,
      summary: 'Authoritative deep-navy civic design language engineered for neutrality, source-cited clarity, and effortless public reading.',
      coverImage: '',
      body: [
        'Developed a calm, high-contrast civic editorial system pairing authoritative navy surfaces with structured comparison cards and plain-language typography.'
      ],
      deliverables: 'Brand Palette · Editorial Components · Directory UI'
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

  // 5. SWAPPABLE 3D ARTIFACT CARDS (Left of Desk) -> Apparel, Pixel Game Art & Event Collateral
  artifacts: [
    {
      id: 'art-ccs-jersey',
      title: 'CCS Intrams · Royal Regal Jersey Design',
      kicker: 'APPAREL & JERSEY DESIGN · CHINESE COLLAR · 2026',
      client: 'College of Computer Studies · CIT-U',
      year: '2026',
      palette: ['#1e3a8a', '#e8d8b9', '#991b1b', '#eab308'],
      motif: 'gdgoc',
      visible: true,
      summary: 'Custom sublimated Chinese-collar college jersey blending cream sunburst shoulders, royal blue damask patterning, crimson-and-gold trim, and embossed CCS crest.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/ccs-intrams-jersey-spread.jpg',
      body: [
        'Designed the official revised Chinese-collar intramurals jersey for CIT-U’s College of Computer Studies — combining regal sunburst linework across cream shoulders, ornate royal-blue baroque filigree, crimson-gold accents, and custom front/back sublimation templates.'
      ],
      deliverables: 'Front & Back Sublimation Layouts · Collar Variants · CCS Crest Detailing'
    },
    {
      id: 'art-pinoyparty-emblem',
      title: 'Pinoy Party · Pixel-Art Game Emblem',
      kicker: 'ASEPRITE · GAME ART & BRANDING · 2026',
      client: 'Team Clutch Five · DOST ICon Showcase',
      year: '2026',
      palette: ['#f97316', '#38bdf8', '#22c55e', '#facc15'],
      motif: 'pinoy',
      visible: true,
      summary: 'Hand-crafted pixel-art title emblem and festival star crest created in Aseprite for the 4-player Filipino folk party game Pinoy Party.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/pinoyparty-logo.jpg',
      body: [
        'Designed the vibrant hand-pixelated title emblem for Pinoy Party in Aseprite — pairing chunky fiesta-colored lettering, bold drop contours, and golden star accents for the DOST ICon exhibition.'
      ],
      deliverables: 'Pixel-Art Title Logo · In-Game Splash Emblem · Merch Crest'
    },
    {
      id: 'art-bitrot-tileset',
      title: 'BitRot · Pixel-Art Game Tileset & Assets',
      kicker: 'ASEPRITE · GAME ENVIRONMENT ART · 2026',
      client: 'BitRot Game Jam Build',
      year: '2026',
      palette: ['#22c55e', '#18181b', '#e2e8f0', '#16a34a'],
      motif: 'silentium',
      visible: true,
      summary: 'Modular cyber-industrial 2D pixel tilesets, glowing emerald firewall nodes, hazards, and UI buttons crafted in Aseprite for BitRot.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/gdrive/bitrot-tileset.jpg',
      body: [
        'Illustrated modular platformer tilesets, multi-state interactive UI buttons, neon firewall barriers, and hazard sprites in Aseprite for BitRot.'
      ],
      deliverables: 'Modular Level Tilesets · Interactive UI Sprites · Hazard Art'
    },
    {
      id: 'art-akwe-emerald',
      title: 'CCS 2026 Acquaintance · Baroque Emerald Frame',
      kicker: 'EVENT PHOTO FRAME · THE SOCIETY’S GRAND AFFAIR',
      client: 'Computer Students’ Society 26–27',
      year: '2026',
      palette: ['#114b3c', '#eab308', '#d4af37', '#1a1a1a'],
      motif: 'proofs',
      visible: true,
      summary: 'Portrait social photo frame crafted for CCS 2026 Acquaintance Party featuring gilded baroque acanthus moldings over a rich emerald botanical damask backdrop.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/ccs-akwe-emerald-frame.jpg',
      body: [
        'Created the gilded portrait photo frame series for "CCS 2026 Acquaintance Party: The Society’s Grand Affair" — pairing ornate 3D gold filigree framing with custom calligraphic headline lettering and subtle emerald damask texture.'
      ],
      deliverables: '1080×1920 Portrait Event Frame · Calligraphic Title Lockup'
    },
    {
      id: 'art-akwe-mirror',
      title: 'CCS 2026 Acquaintance · Victorian Mirror Frame',
      kicker: 'EVENT PHOTO FRAME · THE SOCIETY’S GRAND AFFAIR',
      client: 'Computer Students’ Society 26–27',
      year: '2026',
      palette: ['#92400e', '#f59e0b', '#3f1d0b', '#181412'],
      motif: 'proofs',
      visible: true,
      summary: 'Atmospheric mahogany-and-amber heirloom mirror photo frame variant bathed in warm sunlit glare for CCS 2026 Acquaintance Party.',
      coverImage: 'https://cabatingan-creative.vercel.app/assets/figma/ccs-akwe-mirror-frame.jpg',
      body: [
        'Companion grand-hall mirror edition for the CCS 2026 Acquaintance Party frame collection — framing attendee portraits inside a carved Victorian mirror lit by warm directional amber sunbeams.'
      ],
      deliverables: '1080×1920 Mirror Frame Variant · Atmospheric Lighting Composite'
    },
    {
      id: 'art-silentium-ui',
      title: 'Silentium V2 · Pixel Art & RPG Presentation',
      kicker: 'GAME VISUAL DIRECTION · LIBGDX',
      client: 'Silentium V2 Team',
      year: '2026',
      palette: ['#312e81', '#eab308', '#c084fc', '#0f172a'],
      motif: 'silentium',
      visible: true,
      summary: 'Atmospheric dark-fantasy pixel art presentation, musical staff motifs, and character portrait framing.',
      coverImage: 'https://dccpthjjdrlzfyazjgvt.supabase.co/storage/v1/object/public/portfolio-assets/projects/silentium.png',
      body: [
        'Contributed to the visual presentation and dark-fantasy musical identity of Silentium V2, blending moonlit pixel environments with clear turn-based combat UI.'
      ],
      deliverables: 'Title Art Framing · UI Presentation · Visual Theme'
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
