/*
 * AURA TITAN — Holographic Conductor
 * Vanilla high-performance canvas engine for Galaxy Watch Ultra (480x480 round).
 * You don't play — you conduct light.
 */
'use strict';

(() => {
  // ------------------------------------------------------------------
  // Canvas & viewport
  // ------------------------------------------------------------------
  const canvas = document.getElementById('stage');
  const ctx = canvas.getContext('2d', { alpha: false });
  let W = 0, H = 0, CX = 0, CY = 0, R = 0, DPR = 1;

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    CX = W / 2; CY = H / 2;
    R = Math.min(W, H) / 2;
  }
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', resize);
  resize();

  // ------------------------------------------------------------------
  // Movements (4 symphonies)
  // ------------------------------------------------------------------
  const MOVEMENTS = [
    {
      name: 'DAWN',
      colors: ['#00f0ff', '#38bdf8', '#67e8f9', '#a5f3fc', '#e0fbff'],
      accent: '#00f0ff', accent2: '#38bdf8',
      bg: [0, 6, 14], tempo: 72, swirl: 0.55, fade: 0.16,
      scale: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0],
      root: 110.0
    },
    {
      name: 'ZENITH',
      colors: ['#ff6a00', '#f59e0b', '#fbbf24', '#fde68a', '#fff7e0'],
      accent: '#ff8a00', accent2: '#fbbf24',
      bg: [12, 6, 0], tempo: 104, swirl: 0.9, fade: 0.2,
      scale: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
      root: 130.81
    },
    {
      name: 'ECLIPSE',
      colors: ['#ff00e6', '#a855f7', '#d946ef', '#f0abfc', '#fde7ff'],
      accent: '#ff00e6', accent2: '#a855f7',
      bg: [8, 0, 14], tempo: 124, swirl: 1.25, fade: 0.24,
      scale: [246.94, 277.18, 329.63, 369.99, 415.30, 493.88],
      root: 123.47
    },
    {
      name: 'AURORA',
      colors: ['#7cf6c8', '#22d3ee', '#a78bfa', '#f472b6', '#fde68a'],
      accent: '#7cf6c8', accent2: '#a78bfa',
      bg: [2, 10, 10], tempo: 92, swirl: 0.75, fade: 0.18,
      scale: [293.66, 329.63, 369.99, 440.0, 493.88, 587.33],
      root: 146.83, rainbow: true
    }
  ];

  // ------------------------------------------------------------------
  // State
  // ------------------------------------------------------------------
  const state = {
    mv: 0, started: false, muted: false, hudHidden: false,
    flow: { x: 0, y: 0 }, targetFlow: { x: 0, y: 0 },
    rot: 0.21, zoom: 1.0, octave: 0,
    lastBeat: 0, harmony: 0, harmonyTarget: 0,
    tiltActive: false, lastTiltTime: 0,
    flash: { active: 0, cooldownUntil: 0 },
    blackhole: null
  };

  const bio = {
    hr: 74, hrTarget: 74, stress: 20, stressTarget: 20,
    skinTemp: 34.0, water: 54, pressure: 1010, lux: 120
  };

  function pick(a) { return a[(Math.random() * a.length) | 0]; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function hexToRgb(h) {
    const n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  // ------------------------------------------------------------------
  // Glow sprites (pre-rendered for cheap additive bloom)
  // ------------------------------------------------------------------
  let glowSprites = [];
  const SPRITE_SIZE = 64;
  function buildSprites() {
    const mv = MOVEMENTS[state.mv];
    glowSprites = mv.colors.map((col) => {
      const c = document.createElement('canvas');
      c.width = c.height = SPRITE_SIZE;
      const g = c.getContext('2d');
      const grad = g.createRadialGradient(SPRITE_SIZE / 2, SPRITE_SIZE / 2, 0, SPRITE_SIZE / 2, SPRITE_SIZE / 2, SPRITE_SIZE / 2);
      const [r, gg, b] = hexToRgb(col);
      grad.addColorStop(0, `rgba(${r},${gg},${b},1)`);
      grad.addColorStop(0.25, `rgba(${r},${gg},${b},0.55)`);
      grad.addColorStop(1, `rgba(${r},${gg},${b},0)`);
      g.fillStyle = grad;
      g.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
      return c;
    });
    const wc = document.createElement('canvas');
    wc.width = wc.height = SPRITE_SIZE;
    const wg = wc.getContext('2d');
    const wgrad = wg.createRadialGradient(32, 32, 0, 32, 32, 32);
    wgrad.addColorStop(0, 'rgba(255,255,255,1)');
    wgrad.addColorStop(0.3, 'rgba(255,255,255,0.5)');
    wgrad.addColorStop(1, 'rgba(255,255,255,0)');
    wg.fillStyle = wgrad;
    wg.fillRect(0, 0, 64, 64);
    glowSprites.whiteCore = wc;
  }

  // ------------------------------------------------------------------
  // Particle system (light ribbons)
  // ------------------------------------------------------------------
  const MAX = 900;
  const particles = [];
  for (let i = 0; i < MAX; i++) particles.push({ active: false });
  let cursor = 0;
  function spawn(x, y, vx, vy, life, size, spriteIdx, kind) {
    const p = particles[cursor];
    cursor = (cursor + 1) % MAX;
    p.active = true;
    p.x = x; p.y = y; p.vx = vx; p.vy = vy;
    p.life = life; p.maxLife = life;
    p.size = size;
    p.sprite = spriteIdx == null ? (Math.random() * glowSprites.length) | 0 : spriteIdx;
    p.kind = kind || 'ribbon';
  }

  function emitAmbient(n) {
    const mv = MOVEMENTS[state.mv];
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const rr = rand(R * 0.08, R * 0.22);
      const x = CX + Math.cos(a) * rr;
      const y = CY + Math.sin(a) * rr;
      const tang = a + Math.PI / 2;
      const sp = rand(0.4, 1.4) * mv.swirl;
      spawn(x, y, Math.cos(tang) * sp, Math.sin(tang) * sp, rand(80, 180), rand(6, 16), null, 'ribbon');
    }
  }

  function beatPulse() {
    const n = 26 + ((bio.stress / 100) * 20) | 0;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + state.rot;
      const sp = rand(2.2, 4.0) * (0.8 + state.zoom * 0.3);
      spawn(CX, CY, Math.cos(a) * sp, Math.sin(a) * sp, rand(60, 120), rand(8, 18), null, 'pulse');
    }
  }

  function burst(x, y, power, white) {
    const n = (18 + power * 30) | 0;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = rand(1.5, 5.5) * power;
      spawn(x, y, Math.cos(a) * sp, Math.sin(a) * sp, rand(40, 110), rand(7, 20), white ? -1 : null, 'burst');
    }
  }

  function spiralGalaxy(x, y) {
    const arms = 3, n = 60;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const a = t * Math.PI * 4 + (i % arms) * (Math.PI * 2 / arms);
      const rr = t * R * 0.5;
      const px = x + Math.cos(a) * rr;
      const py = y + Math.sin(a) * rr;
      const tang = a + Math.PI / 2;
      spawn(px, py, Math.cos(tang) * 2.2, Math.sin(tang) * 2.2, rand(80, 160), rand(6, 14), null, 'ribbon');
    }
  }

  function titanFlash() {
    const now = performance.now();
    if (now < state.flash.cooldownUntil) return;
    state.flash.active = 1;
    state.flash.cooldownUntil = now + 8000;
    for (let i = 0; i < 160; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = rand(4, 13);
      spawn(CX, CY, Math.cos(a) * sp, Math.sin(a) * sp, rand(50, 130), rand(10, 26), Math.random() < 0.5 ? -1 : null, 'burst');
    }
    audio.supernova();
    if (navigator.vibrate) navigator.vibrate([40, 30, 80]);
    flashBtn.classList.add('cooling');
    cooldownEl.classList.add('active');
  }

  // ------------------------------------------------------------------
  // Audio engine (generative Web Audio orchestra)
  // ------------------------------------------------------------------
  const audio = {
    ctx: null, master: null, reverb: null, wet: null, pad: [], padGain: null,
    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.9;
      this.master.connect(this.ctx.destination);
      this.reverb = this.ctx.createConvolver();
      this.reverb.buffer = this.makeImpulse(3.2, 2.6);
      this.wet = this.ctx.createGain();
      this.wet.gain.value = 0.5;
      this.reverb.connect(this.wet);
      this.wet.connect(this.master);
      this.padGain = this.ctx.createGain();
      this.padGain.gain.value = 0.0;
      this.padGain.connect(this.master);
      this.padGain.connect(this.reverb);
      this.startPad();
    },
    makeImpulse(dur, decay) {
      const rate = this.ctx.sampleRate;
      const len = rate * dur;
      const buf = this.ctx.createBuffer(2, len, rate);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
      return buf;
    },
    startPad() {
      const mv = MOVEMENTS[state.mv];
      const freqs = [mv.root, mv.root * 1.5, mv.root * 2];
      this.pad = freqs.map((f, i) => {
        const o = this.ctx.createOscillator();
        o.type = i === 2 ? 'triangle' : 'sawtooth';
        o.frequency.value = f;
        const g = this.ctx.createGain();
        g.gain.value = i === 0 ? 0.14 : 0.07;
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.frequency.value = 600;
        o.connect(lp); lp.connect(g); g.connect(this.padGain);
        o.start();
        return { o, g, lp };
      });
      this.padGain.gain.linearRampToValueAtTime(0.6, this.ctx.currentTime + 2.5);
    },
    retunePad() {
      if (!this.ctx) return;
      const mv = MOVEMENTS[state.mv];
      const freqs = [mv.root, mv.root * 1.5, mv.root * 2];
      this.pad.forEach((p, i) => {
        p.o.frequency.linearRampToValueAtTime(freqs[i] * Math.pow(2, state.octave), this.ctx.currentTime + 0.8);
      });
    },
    note(freq, dur, vol) {
      if (!this.ctx || state.muted) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = freq * Math.pow(2, state.octave);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(this.master); g.connect(this.reverb);
      o.start(t); o.stop(t + dur + 0.05);
    },
    beat() { this.note(pick(MOVEMENTS[state.mv].scale), 0.5, 0.12); },
    pluck() { this.note(pick(MOVEMENTS[state.mv].scale) * 2, 0.35, 0.16); },
    supernova() {
      if (!this.ctx || state.muted) return;
      const t = this.ctx.currentTime;
      const o = this.ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(880, t);
      o.frequency.exponentialRampToValueAtTime(110, t + 1.2);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.4, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
      o.connect(g); g.connect(this.master); g.connect(this.reverb);
      o.start(t); o.stop(t + 1.4);
    },
    resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }
  };

  // ------------------------------------------------------------------
  // HUD
  // ------------------------------------------------------------------
  const hud = document.getElementById('hud');
  const movementNameEl = document.getElementById('movementName');
  const bpmEl = document.getElementById('bpm');
  const harmonyEl = document.getElementById('harmony');
  const flashBtn = document.getElementById('flashBtn');
  const cooldownEl = document.getElementById('cooldown');
  const muteBtn = document.getElementById('muteBtn');
  const hideBtn = document.getElementById('hideBtn');
  const intro = document.getElementById('intro');
  const mvButtons = Array.from(document.querySelectorAll('.mv'));

  function applyMovement(i) {
    state.mv = i;
    const mv = MOVEMENTS[i];
    document.documentElement.style.setProperty('--accent', mv.accent);
    document.documentElement.style.setProperty('--accent2', mv.accent2);
    document.documentElement.style.setProperty('--bg', `rgb(${mv.bg[0]},${mv.bg[1]},${mv.bg[2]})`);
    movementNameEl.textContent = mv.name;
    mvButtons.forEach((b, idx) => b.classList.toggle('active', idx === i));
    buildSprites();
    bio.hrTarget = mv.tempo + rand(-4, 6);
    if (audio.ctx) audio.retunePad();
  }

  mvButtons.forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); applyMovement(+b.dataset.mv); }));
  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    state.muted = !state.muted;
    muteBtn.classList.toggle('off', state.muted);
    muteBtn.textContent = state.muted ? '♪̸' : '♪';
    if (audio.padGain) audio.padGain.gain.value = state.muted ? 0 : 0.6;
  });
  hideBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    state.hudHidden = !state.hudHidden;
    hud.classList.toggle('hidden', state.hudHidden);
  });
  flashBtn.addEventListener('click', (e) => { e.stopPropagation(); titanFlash(); });

  // ------------------------------------------------------------------
  // Input — tilt, touch gestures, crown (wheel / native rotary bridge)
  // ------------------------------------------------------------------
  function onOrientation(e) {
    if (e.gamma == null && e.beta == null) return;
    state.tiltActive = true;
    state.lastTiltTime = performance.now();
    const gx = clamp((e.gamma || 0) / 35, -1, 1);
    const gy = clamp(((e.beta || 0) - 20) / 35, -1, 1);
    state.targetFlow.x = gx;
    state.targetFlow.y = gy;
  }
  function enableTilt() {
    const DOE = window.DeviceOrientationEvent;
    if (!DOE) return;
    if (typeof DOE.requestPermission === 'function') {
      DOE.requestPermission().then((r) => {
        if (r === 'granted') window.addEventListener('deviceorientation', onOrientation);
      }).catch(() => {});
    } else {
      window.addEventListener('deviceorientation', onOrientation);
    }
  }

  function onRotary(delta) {
    state.zoom = clamp(state.zoom + delta * 0.0012, 0.6, 2.4);
    state.rot += delta * 0.0009;
    const newOct = Math.round((state.zoom - 1.0) * 2);
    if (newOct !== state.octave) { state.octave = clamp(newOct, -2, 3); audio.retunePad(); }
  }
  window.addEventListener('wheel', (e) => { onRotary(e.deltaY); }, { passive: true });
  window.addEventListener('rotary', (e) => { onRotary(e.detail || 0); });

  const ptr = { down: false, x: 0, y: 0, startX: 0, startY: 0, startT: 0, lpTimer: 0, moved: 0, path: [] };
  function toLocal(ev) { const t = ev.touches ? ev.touches[0] : ev; return { x: t.clientX, y: t.clientY }; }
  function pointerDown(ev) {
    ev.preventDefault();
    firstGesture();
    const { x, y } = toLocal(ev);
    ptr.down = true; ptr.x = x; ptr.y = y; ptr.startX = x; ptr.startY = y;
    ptr.startT = performance.now(); ptr.moved = 0; ptr.path = [{ x, y, t: ptr.startT }];
    ptr.lpTimer = setTimeout(() => {
      if (ptr.down && ptr.moved < 24) {
        state.blackhole = { x: ptr.x, y: ptr.y, strength: 0 };
        if (navigator.vibrate) navigator.vibrate(30);
      }
    }, 460);
    registerHarmony();
  }
  function pointerMove(ev) {
    if (!ptr.down) return;
    ev.preventDefault();
    const { x, y } = toLocal(ev);
    const dx = x - ptr.x, dy = y - ptr.y;
    ptr.moved += Math.hypot(dx, dy);
    ptr.x = x; ptr.y = y;
    ptr.path.push({ x, y, t: performance.now() });
    if (ptr.path.length > 40) ptr.path.shift();
    if (state.blackhole) { state.blackhole.x = x; state.blackhole.y = y; return; }
    state.targetFlow.x = clamp((x - CX) / (R * 0.8), -1, 1);
    state.targetFlow.y = clamp((y - CY) / (R * 0.8), -1, 1);
    spawn(x, y, dx * 0.15, dy * 0.15, rand(50, 100), rand(7, 15), null, 'ribbon');
    if (Math.random() < 0.3) audio.pluck();
  }
  function pointerUp() {
    if (!ptr.down) return;
    clearTimeout(ptr.lpTimer);
    const now = performance.now();
    const dt = now - ptr.startT;
    const dist = Math.hypot(ptr.x - ptr.startX, ptr.y - ptr.startY);
    if (state.blackhole) {
      burst(state.blackhole.x, state.blackhole.y, 2.2, true);
      audio.note(MOVEMENTS[state.mv].root * 0.5, 0.8, 0.22);
      state.blackhole = null;
    } else if (dt < 300 && dist < 22) {
      burst(ptr.x, ptr.y, 1.2, false);
      audio.note(pick(MOVEMENTS[state.mv].scale) * 2, 0.4, 0.18);
      registerHarmony(true);
    } else if (isCircular(ptr.path)) {
      spiralGalaxy(ptr.startX, ptr.startY);
      audio.note(MOVEMENTS[state.mv].scale[0] * 2, 0.6, 0.18);
    }
    ptr.down = false;
  }
  function isCircular(path) {
    if (path.length < 12) return false;
    let cx = 0, cy = 0;
    path.forEach((p) => { cx += p.x; cy += p.y; });
    cx /= path.length; cy /= path.length;
    let prevA = null, total = 0;
    for (const p of path) {
      const a = Math.atan2(p.y - cy, p.x - cx);
      if (prevA != null) {
        let d = a - prevA;
        while (d > Math.PI) d -= Math.PI * 2;
        while (d < -Math.PI) d += Math.PI * 2;
        total += d;
      }
      prevA = a;
    }
    return Math.abs(total) > Math.PI * 1.4;
  }
  canvas.addEventListener('pointerdown', pointerDown);
  window.addEventListener('pointermove', pointerMove);
  window.addEventListener('pointerup', pointerUp);
  window.addEventListener('pointercancel', pointerUp);

  function registerHarmony(strong) {
    const since = (performance.now() - state.lastBeat);
    const beatMs = 60000 / bio.hr;
    const phase = Math.min(since, beatMs - since) / (beatMs / 2);
    const score = (1 - phase) * (strong ? 1 : 0.6);
    state.harmonyTarget = clamp(state.harmonyTarget + score * 6, 0, 100);
  }

  function firstGesture() {
    if (state.started) return;
    state.started = true;
    audio.init();
    audio.resume();
    enableTilt();
    intro.classList.add('gone');
    setTimeout(() => { intro.style.display = 'none'; }, 700);
  }
  intro.addEventListener('pointerdown', (e) => { e.preventDefault(); firstGesture(); });

  let bioTimer = 0;
  function updateBio(dt) {
    bioTimer += dt;
    if (bioTimer > 2.5) {
      bioTimer = 0;
      const mv = MOVEMENTS[state.mv];
      bio.hrTarget = clamp(mv.tempo + rand(-8, 12) + state.harmony * 0.1, 56, 168);
      bio.stressTarget = clamp(bio.stressTarget + rand(-14, 14), 5, 95);
      bio.skinTemp = clamp(bio.skinTemp + rand(-0.2, 0.2), 31, 37);
      bio.water = clamp(bio.water + rand(-1, 1), 40, 65);
      bio.pressure = clamp(bio.pressure + rand(-1, 1), 995, 1025);
    }
    bio.hr = lerp(bio.hr, bio.hrTarget, 0.02);
    bio.stress = lerp(bio.stress, bio.stressTarget, 0.02);
  }

  // ------------------------------------------------------------------
  // Main loop
  // ------------------------------------------------------------------
  let last = performance.now();
  let ambientAcc = 0;

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const mv = MOVEMENTS[state.mv];

    updateBio(dt);

    if (!state.tiltActive && !ptr.down) {
      state.targetFlow.x = Math.sin(now * 0.0003) * 0.5;
      state.targetFlow.y = Math.cos(now * 0.00022) * 0.4;
    }
    if (state.tiltActive && now - state.lastTiltTime > 2000) state.tiltActive = false;
    state.flow.x = lerp(state.flow.x, state.targetFlow.x, 0.05);
    state.flow.y = lerp(state.flow.y, state.targetFlow.y, 0.05);

    state.harmonyTarget = lerp(state.harmonyTarget, Math.max(20, state.harmonyTarget - 0.05), 0.01);
    state.harmony = lerp(state.harmony, state.harmonyTarget, 0.04);

    const beatMs = 60000 / bio.hr;
    if (now - state.lastBeat > beatMs) {
      state.lastBeat = now;
      beatPulse();
      if (state.started) audio.beat();
    }

    ambientAcc += dt;
    if (ambientAcc > 0.045) { ambientAcc = 0; emitAmbient(5); }

    // trail fade
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = `rgba(${mv.bg[0]},${mv.bg[1]},${mv.bg[2]},${mv.fade})`;
    ctx.fillRect(0, 0, W, H);

    if (state.flash.active > 0) {
      ctx.fillStyle = `rgba(255,255,255,${state.flash.active * 0.85})`;
      ctx.fillRect(0, 0, W, H);
      state.flash.active = Math.max(0, state.flash.active - dt * 1.8);
    }

    ctx.globalCompositeOperation = 'lighter';
    const beatT = 1 - clamp((now - state.lastBeat) / beatMs, 0, 1);
    const coreSize = R * (0.16 + beatT * 0.1) * state.zoom;
    ctx.globalAlpha = 0.9;
    ctx.drawImage(glowSprites[0], CX - coreSize, CY - coreSize, coreSize * 2, coreSize * 2);
    ctx.globalAlpha = 0.5 + beatT * 0.3;
    ctx.drawImage(glowSprites.whiteCore, CX - coreSize * 0.5, CY - coreSize * 0.5, coreSize, coreSize);

    const rayCount = 16;
    ctx.save();
    ctx.translate(CX, CY);
    ctx.rotate(state.rot + now * 0.0002);
    ctx.strokeStyle = mv.accent;
    ctx.globalAlpha = 0.08 + beatT * 0.08;
    ctx.lineWidth = 2;
    for (let i = 0; i < rayCount; i++) {
      const a = (i / rayCount) * Math.PI * 2;
      const len = R * (0.9 + beatT * 0.1) * state.zoom;
      ctx.beginPath(); ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
      ctx.stroke();
    }
    ctx.restore();

    const flowX = state.flow.x, flowY = state.flow.y;
    const bh = state.blackhole;
    if (bh && bh.strength < 1) bh.strength = Math.min(1, bh.strength + dt * 3);
    ctx.globalAlpha = 1;
    for (let i = 0; i < MAX; i++) {
      const p = particles[i];
      if (!p.active) continue;
      if (bh) {
        const dx = bh.x - p.x, dy = bh.y - p.y;
        const d = Math.hypot(dx, dy) + 0.01;
        const f = (bh.strength * 60) / d;
        p.vx += (dx / d) * f * dt;
        p.vy += (dy / d) * f * dt;
      } else {
        const dx = p.x - CX, dy = p.y - CY;
        const d = Math.hypot(dx, dy) + 0.01;
        const tang = Math.atan2(dy, dx) + Math.PI / 2;
        const sw = mv.swirl * 18 / Math.max(1, d / R);
        p.vx += Math.cos(tang) * sw * dt + flowX * 26 * dt;
        p.vy += Math.sin(tang) * sw * dt + flowY * 26 * dt;
      }
      p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx; p.y += p.vy;
      p.life -= dt * 60;
      if (p.life <= 0) { p.active = false; continue; }
      const lifeT = p.life / p.maxLife;
      const s = p.size * (0.4 + lifeT * 0.8) * state.zoom;
      const sprite = p.sprite === -1 ? glowSprites.whiteCore : glowSprites[p.sprite % glowSprites.length];
      ctx.globalAlpha = lifeT * 0.9;
      ctx.drawImage(sprite, p.x - s, p.y - s, s * 2, s * 2);
    }
    ctx.globalAlpha = 1;

    if (bh) {
      ctx.globalCompositeOperation = 'source-over';
      const g = ctx.createRadialGradient(bh.x, bh.y, 0, bh.x, bh.y, R * 0.18);
      g.addColorStop(0, 'rgba(0,0,0,0.95)');
      g.addColorStop(0.7, 'rgba(0,0,0,0.6)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(bh.x, bh.y, R * 0.18, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = mv.accent; ctx.globalAlpha = 0.6; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(bh.x, bh.y, R * 0.18 * bh.strength, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 1;
    }

    // circular edge vignette (round-screen framing)
    ctx.globalCompositeOperation = 'source-over';
    const vig = ctx.createRadialGradient(CX, CY, R * 0.72, CX, CY, R * 1.02);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, `rgba(${mv.bg[0]},${mv.bg[1]},${mv.bg[2]},0.9)`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    if (now < state.flash.cooldownUntil) {
      const frac = 1 - (state.flash.cooldownUntil - now) / 8000;
      cooldownEl.style.setProperty('--cd', (frac * 360) + 'deg');
    } else if (cooldownEl.classList.contains('active')) {
      cooldownEl.classList.remove('active');
      flashBtn.classList.remove('cooling');
    }

    bpmEl.textContent = Math.round(bio.hr);
    harmonyEl.textContent = Math.round(state.harmony) + '%';

    requestAnimationFrame(frame);
  }

  // ------------------------------------------------------------------
  // Boot
  // ------------------------------------------------------------------
  (function autoMovement() {
    const h = new Date().getHours();
    let i = 0;
    if (h >= 5 && h < 11) i = 0;
    else if (h >= 11 && h < 16) i = 1;
    else if (h >= 16 && h < 20) i = 3;
    else i = 2;
    applyMovement(i);
  })();

  buildSprites();
  emitAmbient(120);
  requestAnimationFrame(frame);

  window.AURA = { state, bio, applyMovement, titanFlash, onRotary };
})();
