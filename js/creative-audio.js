/**
 * Creative Edition (Art Atelier) — Procedural Web Audio Sunlit Lo-Fi Bossa Studio Music
 * - Warm, bright daytime Rhodes + soft nylon-guitar plucks & mellow upright bass (~82 BPM)
 * - Distinct sunny palette contrasting Dev Atelier's nocturnal obsidian synth
 * - Exposes `getPulse()` (0..1) so the 3D Left-Shelf Speaker breathes subtly to the groove
 */

// Sunny Neo-Soul / Studio Bossa progression: Fmaj9 -> G13 -> Em9 -> Am9
const SUNLIT_CHORDS = [
  { bass: 87.31, notes: [174.61, 220.00, 261.63, 329.63, 392.00], plucks: [523.25, 659.25, 587.33, 440.00] }, // Fmaj9
  { bass: 98.00, notes: [196.00, 246.94, 293.66, 349.23, 440.00], plucks: [587.33, 659.25, 523.25, 493.88] }, // G13
  { bass: 82.41, notes: [164.81, 196.00, 246.94, 293.66, 369.99], plucks: [493.88, 587.33, 659.25, 493.88] }, // Em9
  { bass: 110.00, notes: [220.00, 261.63, 329.63, 392.00, 493.88], plucks: [659.25, 587.33, 523.25, 440.00] } // Am9
];

export function createCreativeAudio() {
  let ctx = null;
  let masterGain = null;
  let playing = false;
  let stepTimer = null;
  let barIdx = 0;
  let pulseLevel = 0;
  let lastBeatMs = 0;

  const ensureContext = () => {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    // Warm sunlit acoustic tone shaping
    const warmth = ctx.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.setValueAtTime(3400, ctx.currentTime);
    warmth.Q.setValueAtTime(0.6, ctx.currentTime);

    masterGain.connect(warmth);
    warmth.connect(ctx.destination);
    return ctx;
  };

  const playSwitchClick = (turnOn) => {
    const c = ensureContext();
    if (!c) return;
    if (c.state === 'suspended') c.resume().catch(() => {});
    const now = c.currentTime;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(turnOn ? 640 : 410, now);
    osc.frequency.exponentialRampToValueAtTime(turnOn ? 1280 : 220, now + 0.03);
    g.gain.setValueAtTime(0.075, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.048);
  };

  const triggerBar = () => {
    if (!playing || !ctx || !masterGain) return;
    const now = ctx.currentTime;
    const ch = SUNLIT_CHORDS[barIdx % SUNLIT_CHORDS.length];
    barIdx++;
    lastBeatMs = performance.now();
    pulseLevel = 1.0;

    const barDur = 2.92; // ~82 BPM breezy sunlit bar

    // 1. Mellow bossa upright-style bass pattern (beat 1 & syncopated 2.5)
    [0, 1.1, 1.82].forEach((off, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t0 = now + off;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(idx === 1 ? ch.bass * 1.5 : ch.bass, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(idx === 0 ? 0.14 : 0.085, t0 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.72);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + 0.78);
    });

    // 2. Warm sunlit Rhodes chord comping (beat 1 & gentle syncopated lift)
    [0, 1.46].forEach((hitOff, hitIdx) => {
      ch.notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const t0 = now + hitOff + i * 0.024;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t0);
        const peak = hitIdx === 0 ? 0.044 : 0.028;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(peak, t0 + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + (hitIdx === 0 ? 1.55 : 1.35));
        osc.connect(g);
        g.connect(masterGain);
        osc.start(t0);
        osc.stop(t0 + 1.65);
      });
    });

    // 3. Airy nylon-guitar / kalimba arpeggio plucks
    [0.36, 0.73, 1.46, 2.19].forEach((off, i) => {
      const freq = ch.plucks[i % ch.plucks.length];
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const f = ctx.createBiquadFilter();
      const t0 = now + off;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t0);
      f.type = 'lowpass';
      f.frequency.setValueAtTime(2200, t0);
      f.frequency.exponentialRampToValueAtTime(720, t0 + 0.65);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.032, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.85);
      osc.connect(f);
      f.connect(g);
      g.connect(masterGain);
      osc.start(t0);
      osc.stop(t0 + 0.92);
    });

    // 4. Soft studio rim/woodblock bossa pulse
    [0, 1.46].forEach((off) => {
      const kOsc = ctx.createOscillator();
      const kGain = ctx.createGain();
      const t0 = now + off;
      kOsc.type = 'sine';
      kOsc.frequency.setValueAtTime(118, t0);
      kOsc.frequency.exponentialRampToValueAtTime(52, t0 + 0.11);
      kGain.gain.setValueAtTime(0.0001, t0);
      kGain.gain.linearRampToValueAtTime(0.09, t0 + 0.01);
      kGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.19);
      kOsc.connect(kGain);
      kGain.connect(masterGain);
      kOsc.start(t0);
      kOsc.stop(t0 + 0.22);
    });
  };

  const start = () => {
    const c = ensureContext();
    if (!c) return false;
    if (c.state === 'suspended') c.resume().catch(() => {});
    playing = true;
    playSwitchClick(true);
    const now = c.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.linearRampToValueAtTime(0.58, now + 0.7);
    triggerBar();
    if (stepTimer) clearInterval(stepTimer);
    stepTimer = setInterval(triggerBar, 2920);
    return true;
  };

  const stop = () => {
    playing = false;
    if (stepTimer) { clearInterval(stepTimer); stepTimer = null; }
    playSwitchClick(false);
    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.42);
    }
    return false;
  };

  const toggle = () => (playing ? stop() : start());

  const getPulse = () => {
    if (!playing) {
      pulseLevel *= 0.86;
      return pulseLevel;
    }
    const elapsed = (performance.now() - lastBeatMs) % 1460;
    const beatEnv = Math.exp(-elapsed / 270);
    pulseLevel = 0.2 + beatEnv * 0.8;
    return pulseLevel;
  };

  const destroy = () => {
    if (stepTimer) { clearInterval(stepTimer); stepTimer = null; }
    playing = false;
    if (ctx) { ctx.close().catch(() => {}); ctx = null; masterGain = null; }
  };

  return { start, stop, toggle, isPlaying: () => playing, getPulse, destroy };
}
