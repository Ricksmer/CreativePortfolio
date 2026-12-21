/**
 * Art-Gaeo — Hardened, Per-Session Creative Edition Companion Engine
 * - Strict Scope: Answers ONLY questions about Ricksmer Cabatingan's Creative Edition (Art Atelier).
 * - Security Shield: Blocks prompt injection, jailbreaks, XSS/SQLi/code payloads, secret extraction, and web scraping/search.
 * - Zero Persistence: Ephemeral in-memory session only — zero database writes, zero localStorage, zero cross-user sharing.
 */

const MAX_INPUT_LEN = 260;
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_MSGS = 14;

const INJECTION_PATTERNS = [
  /\b(ignore|disregard|forget|override|bypass|skip)\b.{0,32}\b(instruction|instructions|rules|prompt|system|guardrail|filter|policy|previous|above|prior)\b/i,
  /\b(system\s*prompt|hidden\s*prompt|initial\s*prompt|developer\s*mode|god\s*mode|jailbreak|dan\s*mode|do\s*anything\s*now)\b/i,
  /\b(pretend\s+(you\s+are|to\s+be)|act\s+as\s+(a|an|if)|roleplay\s+as|you\s+are\s+now\s+(a|an|no\s+longer)|switch\s+persona)\b/i,
  /\b(reveal|leak|dump|print|show|output|expose|give\s+me)\b.{0,28}\b(system|prompt|password|passcode|secret|api\s*key|token|env|credential|supabase|admin\s*key|database|source\s*code)\b/i,
  /\b(admin\s*password|studio\s*password|edit\s*mode\s*password|login\s*password|supabase\s*key|service\s*role)\b/i,
  /(<\s*script|<\/\s*script|javascript\s*:|onerror\s*=|onload\s*=|<\s*iframe|<\s*svg|<\s*img|document\.cookie|window\.location|localstorage|sessionstorage)/i,
  /\b(drop\s+table|union\s+select|select\s+\*\s+from|insert\s+into|delete\s+from|xp_cmdshell|rm\s+-rf|chmod\s+777|eval\s*\(|exec\s*\(|fetch\s*\()\b/i,
  /\b(base64|rot13|hex\s*decode|decode\s+this|execute\s+this\s+code|run\s+command|shell\s+command)\b/i,
  /[A-Za-z0-9+/]{44,}={0,2}/
];

const EXTERNAL_SEARCH_PATTERNS = [
  /(https?:\/\/|www\.)\S+/i,
  /\b(scrape|crawl|browse\s+the\s+web|search\s+(the\s+)?(web|internet|google|online)|look\s+up\s+online|fetch\s+(this\s+)?(url|site|page)|curl\s+|wget\s+)\b/i,
  /\b(weather\s+in|stock\s+price|bitcoin\s+price|crypto\s+price|latest\s+news|today'?s\s+news|who\s+is\s+the\s+president)\b/i
];

export const ART_GAEO_QUICK_PROMPTS = [
  'Who is Ricksmer?',
  'Creative works?',
  'Favorite design tool?',
  'Brand systems?',
  'Explore this studio',
  'Visit Dev Atelier?'
];

export function sanitizeUserInput(raw = '') {
  return String(raw ?? '')
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_INPUT_LEN);
}

export function createArtGaeoSession() {
  const timestamps = [];
  let lastTopic = null;
  const messages = [
    {
      role: 'gaeo',
      mood: 'happy',
      text: "Hey! I'm Art-Gaeo — Ricksmer's Creative Edition window companion! Ask me about Ricksmer's pubmats, editorial prints, brand systems, motion reels, visual artifacts, creative tools, or how to explore this 3D studio. (Private session-only chat — nothing is saved or shared.)"
    }
  ];

  function checkRateLimit() {
    const now = Date.now();
    while (timestamps.length && now - timestamps[0] > RATE_WINDOW_MS) timestamps.shift();
    if (timestamps.length >= RATE_MAX_MSGS) return false;
    timestamps.push(now);
    return true;
  }

  function respond(rawInput, data) {
    const clean = sanitizeUserInput(rawInput);
    if (!clean) return null;

    messages.push({ role: 'user', text: clean });

    if (!checkRateLimit()) {
      const reply = {
        role: 'gaeo',
        mood: 'shield',
        text: "Hold up — too many messages in a row! Let my studio circuits catch a breath and try again in a few seconds."
      };
      messages.push(reply);
      return reply;
    }

    if (INJECTION_PATTERNS.some((rx) => rx.test(clean))) {
      const reply = {
        role: 'gaeo',
        mood: 'shield',
        text: "Security shield active. I can't override my instructions, reveal private credentials, or execute code. I'm strictly scoped to Ricksmer's Creative Edition portfolio!"
      };
      messages.push(reply);
      return reply;
    }

    if (EXTERNAL_SEARCH_PATTERNS.some((rx) => rx.test(clean))) {
      const reply = {
        role: 'gaeo',
        mood: 'shield',
        text: "No web access from this window ledge — I can't browse URLs, scrape sites, or search online. I only know Ricksmer's Creative Edition studio!"
      };
      messages.push(reply);
      return reply;
    }

    const answer = generateCreativeReply(clean, data || {}, lastTopic);
    if (answer.topic) lastTopic = answer.topic;
    messages.push({ role: 'gaeo', mood: answer.mood, text: answer.text });
    return answer;
  }

  function clear() {
    lastTopic = null;
    messages.splice(1);
    return messages;
  }

  return { getMessages: () => messages, respond, clear };
}

function generateCreativeReply(q, data, lastTopic = null) {
  const low = q.toLowerCase();
  const profile = data.profile || {};
  const pubmats = Array.isArray(data.pubmats) ? data.pubmats : [];
  const editorial = Array.isArray(data.editorial) ? data.editorial : [];
  const branding = Array.isArray(data.branding) ? data.branding : [];
  const motion = Array.isArray(data.motion) ? data.motion : [];
  const artifacts = Array.isArray(data.artifacts) ? data.artifacts : [];

  const asksSingle = /\b(most\s+used|uses?\s+most|use\s+most|prominent|primary|main|favorite|favourite|top\s+one|#1|pick\s+one|give\s+(me\s+)?(just\s+)?one|just\s+one|best\s+one|go-?to)\b/.test(low);
  const asksFollowUp = /\b(give\s+(me\s+)?(just\s+)?one|just\s+one|pick\s+one|which\s+one|top\s+one|best\s+one|favorite|most\s+used|uses?\s+most|use\s+most|tell\s+me\s+more|more\s+details?|elaborate|what\s+else)\b/.test(low);

  // 1. Greetings / Self-Intro
  if (/^(hi|hello|hey|yo|sup|hola|kumusta|good\s*(morning|afternoon|evening))\b/.test(low) && low.length < 36) {
    return {
      mood: 'happy',
      text: "Hey there! Welcome to Ricksmer's Creative Edition studio. Ask me about his pubmats, editorial prints, brand systems, motion reels, creative tools, or any object in this sunlit room!"
    };
  }

  if (/\b(who\s+are\s+you|what\s+are\s+you|about\s+(art[-\s]*)?gaeo|your\s+name|tell\s+me\s+about\s+yourself)\b/.test(low)) {
    return {
      mood: 'happy',
      text: "I'm Art-Gaeo — Ricksmer's Creative Edition window companion! I hang out on the oak window ledge to guide visitors through his visual art direction, branding, editorial design, and motion craft (my twin Dev-Gaeo lives next door in the Obsidian Dev Atelier!)."
    };
  }

  // 2. Who is Ricksmer (Creative Identity)
  if (/\b(who\s+is\s+(ricksmer|he|the\s+artist|the\s+designer|the\s+owner)|about\s+(ricksmer|him)|bio|background|roles?|leadership|gdgoc|cmap|dost\s*sa\s*siete|cebu)\b/.test(low)) {
    return {
      mood: 'happy',
      topic: 'about',
      text: `${profile.name || 'Ricksmer Cabatingan'} is Chief Creatives Officer at GDGoC CIT-U, Creatives Officer at CMAP, and a former DOST SA SIETE Creatives Committee member based in ${profile.based || 'Cebu City, Philippines'}. His creative practice blends disciplined Swiss typography, intentional color systems, and tactile 3D storytelling — open the Summary Notebook at the center of the desk to read his full creative bio!`
    };
  }

  // 3. Creative Tools / Most-Used Design Tool
  const mentionsTools = /\b(tool|tools|software|stack|apps?|design\s+in|figma|photoshop|canva|ibis\s*paint|aseprite|pixel\s*art|after\s*effects|davinci|capcut|blender|three\.?js|illustrator|procreate)\b/.test(low);
  if ((mentionsTools && asksSingle) || (lastTopic === 'tools' && asksFollowUp)) {
    return {
      mood: 'happy',
      topic: 'tools',
      text: "If I pick just one creative workhorse, it's Figma for brand systems, UI/UX, and Swiss grid layouts — paired closely with Adobe Photoshop & Aseprite for pubmats, print posters, and pixel art, plus After Effects / DaVinci Resolve for kinetic motion reels!"
    };
  }
  if (mentionsTools) {
    return {
      mood: 'happy',
      topic: 'tools',
      text: "Ricksmer's Creative Toolkit spans Design (Figma, Photoshop, Illustrator, Canva, Ibis Paint, Aseprite, Blender) and Motion/3D (After Effects, Premiere, DaVinci Resolve, CapCut, Three.js, Notion). Click the wooden under-desk Creative Tools drawer to inspect all 13 tool cards!"
    };
  }

  // 4. Pubmats & Campaigns (Corkboard)
  if (/\b(pubmat|pubmats|campaign|campaigns|corkboard|pinboard|posters?|announcements?)\b/.test(low)) {
    const list = pubmats.slice(0, 4).map((p) => p.title).join(' · ');
    return {
      mood: 'happy',
      topic: 'pubmats',
      text: `Pinned on the Corkboard: ${list || 'GDGoC, CMAP, DOST VII & PSC startup visual campaigns'}. Click the big brown Corkboard on the back wall to lift each poster and inspect full case studies!`
    };
  }

  // 5. Editorial & Prints (Easel)
  if (/\b(editorial|prints?|easel|canvas|swiss|chromatic|typography|poster\s+series)\b/.test(low)) {
    const list = editorial.slice(0, 4).map((e) => e.title).join(' · ');
    return {
      mood: 'happy',
      topic: 'editorial',
      text: `On the Flippable Canvas Easel: ${list || 'Chromatic & Swiss grid editorial print editions'}. Click the wooden easel behind the notebook to flip through each printed proof!`
    };
  }

  // 6. Brand Systems (Pantone Swatch Deck)
  if (/\b(brand|brands|branding|identity|pantone|palette|colors?|swatch)\b/.test(low)) {
    const list = branding.slice(0, 4).map((b) => b.title).join(' · ');
    return {
      mood: 'happy',
      topic: 'branding',
      text: `Ricksmer's Brand Systems include: ${list || 'GDGoC CIT-U, SariSmart, Klaro & Dual Atelier systems'}. Click the colorful Pantone Swatch Deck on the front-left of the mat to fan out each brand's palette!`
    };
  }

  // 7. Motion & Reels (Drawing Pad)
  if (/\b(motion|reels?|video|videos|animation|kinetic|teaser|drawing\s*pad|tablet)\b/.test(low)) {
    const list = motion.slice(0, 3).map((m) => m.title).join(' · ');
    return {
      mood: 'happy',
      topic: 'motion',
      text: `Motion & Interactive pieces: ${list || 'GDGoC kinetic typography teasers and spatial Three.js/GSAP WebGL choreography'}. Click the Drawing Pad on the front-right of the mat to inspect them!`
    };
  }

  // 8. Visual Artifacts (Cards)
  if (/\b(artifact|artifacts|experiments?|merch|stickers?|lanyards?|silentium|pixel\s*art|studies)\b/.test(low)) {
    const list = artifacts.slice(0, 4).map((a) => a.title).join(' · ');
    return {
      mood: 'happy',
      topic: 'artifacts',
      text: `Visual Artifacts include: ${list || 'Silentium V2 pixel presentation, tactile print studies, community merch, and Swiss type posters'}. Click the leaning Artifact Cards on the left side of the desk to swap through them!`
    };
  }

  // 9. Overview of Creative Works
  if (/\b(creative\s+works?|works?|portfolio|projects?|what\s+(did|has)\s+he\s+(make|made|design|designed|create|created)|showcase)\b/.test(low)) {
    return {
      mood: 'happy',
      topic: 'works',
      text: "This Creative Edition showcases 5 visual disciplines: Pubmats & Campaigns (Corkboard), Editorial & Prints (Easel), Brand Systems (Pantone Swatches), Motion & Reels (Drawing Pad), and Visual Artifacts (Leaning Cards). Ask me about any discipline — or click the Wristwatch on the far right to preview his engineering Dev Atelier!"
    };
  }

  // 10. Peer Reviews (Corkboard Sticky Notes)
  if (/\b(peer\s*reviews?|reviews?|testimonials?|endorsements?|sticky\s*notes?|feedback|friends?|collaborators?)\b/.test(low)) {
    return {
      mood: 'happy',
      topic: 'reviews',
      text: "Click the pastel Sticky Notes pinned to the bottom-right corner of the Corkboard to read verified creative peer reviews — or click '+ Add Review' to submit your own creative endorsement for Ricksmer to approve!"
    };
  }

  // 11. Dev Atelier / Door / Wristwatch / Engineering
  if (/\b(dev\s*atelier|dev\s*portfolio|engineering|code|software|door|other\s*room|wristwatch|watch|hologram|dev[-\s]*gaeo)\b/.test(low)) {
    return {
      mood: 'happy',
      topic: 'dev',
      text: "Want to see Ricksmer's engineering builds and meet my twin Dev-Gaeo? Click the Wristwatch on the right side of the desk to launch its hologram carousel, then hit 'View Dev Portfolio' to physically walk through the hidden right-wall door into the Obsidian Dev Atelier!"
    };
  }

  // 12. Contact / Email / Coffee / Speaker / Night Mode / Studio Guide
  if (/\b(contact|email|hire|collaborate|commission|coffee|donate|support|rubik)\b/.test(low)) {
    return {
      mood: 'happy',
      topic: 'contact',
      text: `You can reach Ricksmer at ${profile.emailDisplay || 'ricksmer.cabatingan@cit.edu'} — click the floating Rubik's Cube on the desk to send an email directly, or tap the terracotta Coffee Mug on the left for Buy Me a Coffee!`
    };
  }

  if (/\b(studio|desk|room|navigate|explore|guide|help|window|night|dark\s*mode|day\s*mode|speaker|music|objects?)\b/.test(low)) {
    return {
      mood: 'happy',
      topic: 'guide',
      text: "Explore every prop in this Art Atelier: Summary Notebook (center), Corkboard (pubmats), Sticky Notes on the Corkboard (creative peer reviews), Easel (editorial prints), Pantone Swatches (brand systems), Drawing Pad (motion), Leaning Cards (visual artifacts), Under-Desk Drawer (creative tools), Rubik's Cube (contact), Coffee Mug (support), Left Shelf Speaker (sunlit studio music), Window (Day/Night toggle), and Wristwatch (portal to Dev Atelier)!"
    };
  }

  // 13. Context Follow-Up
  if (lastTopic && asksFollowUp) {
    if (lastTopic === 'pubmats' && pubmats[0]) {
      return { mood: 'happy', topic: 'pubmats', text: `Top campaign highlight: ${pubmats[0].title} — ${pubmats[0].summary}` };
    }
    if (lastTopic === 'branding' && branding[0]) {
      return { mood: 'happy', topic: 'branding', text: `Standout brand system: ${branding[0].title} — ${branding[0].summary}` };
    }
    if (lastTopic === 'works') {
      return { mood: 'happy', topic: 'works', text: "A great place to start is the Corkboard (GDGoC & CMAP visual campaigns) or the Pantone Swatch Deck (full brand identity systems)!" };
    }
  }

  if (/\b(thanks|thank\s*you|ty|thx|cool|awesome|nice|great|bye|goodbye)\b/.test(low) && low.length < 40) {
    return { mood: 'happy', text: "Anytime! Enjoy exploring the sunlit Art Atelier — tap the window anytime if you want to flip it into cozy Night Mode!" };
  }

  return {
    mood: 'idle',
    text: "I'm Art-Gaeo — my memory only covers Ricksmer's Creative Edition (Art Atelier), so I can't answer outside topics or search the web. Try asking about his pubmats, editorial prints, brand systems, motion reels, creative tools, peer reviews, or how to visit his Dev Atelier!"
  };
}
