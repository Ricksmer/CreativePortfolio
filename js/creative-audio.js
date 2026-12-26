/**
 * Creative Edition (Art Atelier) — Studio Background Music Player
 * Track: "Circe" by Zak Azoury (Continuous seamless loop)
 * - Plays immediately after clicking "Yes" (and toggles via the 3D shelf speaker switch)
 * - Uses Web Audio AnalyserNode to extract live low-frequency groove energy (`getPulse()` 0..1)
 *   so the 3D shelf speaker woofer & LED breathe in real time with the music
 */

const TRACK_URL = './assets/audio/circe-zak-azoury.mp3';

export function createCreativeAudio(initialCfg = {}) {
  let ctx = null;
  let audioEl = null;
  let sourceNode = null;
  let masterGain = null;
  let analyser = null;
  let freqData = null;
  let playing = false;
  let pulseLevel = 0;
  let fadeTimer = null;
  let unlockCleanup = null;
  let targetVolume = typeof initialCfg.volume === 'number' ? Math.max(0, Math.min(1, initialCfg.volume)) : 0.56;
  let activeTrackUrl = (initialCfg.trackUrl && String(initialCfg.trackUrl).trim()) || TRACK_URL;

  const configure = (cfg = {}) => {
    if (typeof cfg.volume === 'number' && !Number.isNaN(cfg.volume)) {
      targetVolume = Math.max(0, Math.min(1, cfg.volume));
      if (playing && ctx && masterGain) {
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, targetVolume), now + 0.18);
      } else if (playing && audioEl) {
        audioEl.volume = targetVolume;
      }
    }
    const nextUrl = (cfg.trackUrl && String(cfg.trackUrl).trim()) || TRACK_URL;
    if (nextUrl !== activeTrackUrl) {
      activeTrackUrl = nextUrl;
      if (audioEl) {
        const wasPlaying = playing;
        audioEl.src = activeTrackUrl;
        audioEl.load();
        if (wasPlaying) audioEl.play().catch(() => {});
      }
    }
  };

  const clearUnlockListeners = () => {
    if (unlockCleanup) {
      unlockCleanup();
      unlockCleanup = null;
    }
  };

  const ensureAudioGraph = () => {
    if (!audioEl) {
      audioEl = new Audio(activeTrackUrl);
      audioEl.loop = true;
      audioEl.preload = 'auto';
      audioEl.crossOrigin = 'anonymous';
      audioEl.playsInline = true;
      // Extra continuous-loop guard across mobile Safari / iOS edge cases
      audioEl.addEventListener('ended', () => {
        if (!playing || !audioEl) return;
        audioEl.currentTime = 0;
        audioEl.play().catch(() => {});
      });
    }

    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        try {
          ctx = new AudioCtx();
          masterGain = ctx.createGain();
          masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
          analyser = ctx.createAnalyser();
          analyser.fftSize = 256;
          analyser.smoothingTimeConstant = 0.78;
          freqData = new Uint8Array(analyser.frequencyBinCount);

          sourceNode = ctx.createMediaElementSource(audioEl);
          sourceNode.connect(analyser);
          analyser.connect(masterGain);
          masterGain.connect(ctx.destination);
        } catch {
          ctx = null;
          masterGain = null;
          analyser = null;
        }
      }
    }
    return audioEl;
  };

  const playSwitchClick = (turnOn) => {
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(turnOn ? 640 : 410, now);
      osc.frequency.exponentialRampToValueAtTime(turnOn ? 1280 : 220, now + 0.03);
      g.gain.setValueAtTime(0.065, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.048);
    } catch {}
  };

  const attachUnlockFallback = () => {
    if (unlockCleanup) return;
    const events = ['pointerdown', 'keydown', 'touchstart', 'click'];
    const unlock = () => {
      clearUnlockListeners();
      if (!playing || !audioEl) return;
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().then(() => {
          if (!playing || !masterGain || !ctx) return;
          const now = ctx.currentTime;
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
          masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, targetVolume), now + 0.65);
        }).catch(() => {});
      }
      if (audioEl.paused) {
        audioEl.play().catch(() => {});
      }
    };
    events.forEach((ev) => window.addEventListener(ev, unlock, { passive: true, capture: true }));
    unlockCleanup = () => events.forEach((ev) => window.removeEventListener(ev, unlock, { capture: true }));
  };

  const start = () => {
    const el = ensureAudioGraph();
    if (!el) return false;
    clearTimeout(fadeTimer);
    clearUnlockListeners();
    playing = true;

    if (ctx && masterGain) {
      const rampIn = () => {
        if (!playing || !ctx || !masterGain) return;
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
        masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, targetVolume), now + 0.85);
      };
      if (ctx.state === 'suspended') {
        ctx.resume().then(() => {
          rampIn();
        }).catch(() => {
          attachUnlockFallback();
        });
        attachUnlockFallback();
      } else {
        playSwitchClick(true);
        rampIn();
      }
    } else {
      el.volume = targetVolume;
    }

    el.loop = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.then(() => {
        if (!ctx || ctx.state === 'running') clearUnlockListeners();
      }).catch(() => {
        attachUnlockFallback();
      });
    }
    return true;
  };

  const stop = () => {
    playing = false;
    clearTimeout(fadeTimer);
    clearUnlockListeners();
    playSwitchClick(false);
    if (ctx && masterGain) {
      const now = ctx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.36);
      fadeTimer = setTimeout(() => {
        if (!playing && audioEl) audioEl.pause();
      }, 390);
    } else if (audioEl) {
      audioEl.pause();
    }
    return false;
  };

  const toggle = () => (playing ? stop() : start());

  const getPulse = () => {
    if (!playing) {
      pulseLevel *= 0.86;
      return pulseLevel;
    }
    if (analyser && freqData) {
      analyser.getByteFrequencyData(freqData);
      // Sample low-mid bass & percussion bins (warm acoustic bass + hand drums)
      let sum = 0;
      const bins = Math.min(12, freqData.length);
      for (let i = 1; i < bins; i++) sum += freqData[i];
      const avg = sum / Math.max(1, (bins - 1) * 255);
      const target = Math.min(1, Math.max(0, (avg - 0.14) * 2.1));
      pulseLevel += (target - pulseLevel) * 0.28;
      return pulseLevel;
    }
    // Fallback gentle pulse if AnalyserNode isn't available
    const t = (performance.now() % 1150) / 1150;
    const env = Math.exp(-t * 4.2);
    pulseLevel = 0.18 + env * 0.72;
    return pulseLevel;
  };

  const destroy = () => {
    playing = false;
    clearTimeout(fadeTimer);
    clearUnlockListeners();
    if (audioEl) {
      audioEl.pause();
      audioEl.src = '';
      audioEl = null;
    }
    if (ctx) {
      ctx.close().catch(() => {});
      ctx = null;
      masterGain = null;
      analyser = null;
      sourceNode = null;
    }
  };

  return { start, stop, toggle, configure, isPlaying: () => playing, getPulse, destroy };
}
