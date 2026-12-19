/* ============================================================================
 * NOUMA Launcher — renderer application (screens, state, physics)
 * Faithful port of the Android UI behaviour:
 *   · SphereLauncherScreen.kt  — orbit/pinch/fling physics, top bar, search,
 *                                long-press action dialog
 *   · AppListScreens.kt        — adaptive grid + minimal list
 *   · OnboardingScreen.kt      — 3-page pager with dots, Skip/Next/Launch
 *   · WallpaperSettingsScreen.kt — live / shape themes / crystal / Bing daily
 *   · PrivacyVaultActivity.kt  — gated hidden & locked app management
 * All bridge access goes through window.nouma (see ../BRIDGE_CONTRACT.md).
 * ==========================================================================*/
'use strict';

(() => {

  const nouma = window.nouma;
  const E = Engine3D;

  /* ── Tunables mirrored from the Android app ────────────────────────────── */
  const MIN_SCALE = 0.6;              // NoumaPrefs.MIN_SHAPE_SCALE
  const MAX_SCALE = 1.8;              // NoumaPrefs.MAX_SHAPE_SCALE
  const DRAG_FACTOR = 0.008;          // rotationY += pan.x * 0.008
  const TILT_CLAMP = 1.2;             // rotationX clamp ±1.2
  const FLING_FACTOR = 0.010;         // velocityY = pan.x * 0.010
  const FRICTION = 0.94;              // velocity *= 0.94 per 16 ms frame
  const ZOOM_DEBOUNCE_MS = 700;       // pinch/scale persist debounce
  const IDLE_AUTOROTATE_MS = 5000;    // idle delay before slow auto-rotation
  const AUTOROTATE_SPEED = 0.0025;    // rad per frame when idle
  const HIT_RADIUS = 110;             // Android passes 110f to hitTest
  const LONG_PRESS_MS = 500;
  const TAP_SLOP_PX = 8;

  const MODES = ['sphere', 'cube', 'pyramid', 'grid', 'list'];
  const SHAPES_3D = ['sphere', 'cube', 'pyramid'];
  const THEMES = ['scifi', 'math', 'golden'];

  /* ── Global state ──────────────────────────────────────────────────────── */
  const state = {
    settings: null,
    apps: [],
    screen: 'home',            // home | onboarding | wallpaper | vault
    mode: 'sphere',
    searchQuery: '',
    themeArt: null,            // cached getThemeArt() result
    bing: null,                // cached fetchBingDaily() result
    themeShape: null           // last shape used for a theme wallpaper apply
  };

  /* 3-D physics state (Android Shape3DView defaults) */
  const phys = {
    rotationX: 0.15,
    rotationY: -0.3,
    velocityY: 0,
    dragging: false,
    shapeScale: 1.0,
    lastInteraction: 0,
    pointers: new Map(),
    pinchDist: 0,
    longPressTimer: null,
    longPressFired: false,
    downPos: null
  };

  /* ── DOM shortcuts ─────────────────────────────────────────────────────── */
  const $ = id => document.getElementById(id);
  const els = {};

  /* ══════════════════════════════════════════════════════════════════════
   * Utilities
   * ════════════════════════════════════════════════════════════════════*/

  const t = (key, vars) => I18N.t(key, vars);

  /** Deterministic hue from an app name (letter-avatar colour). */
  function hashHue(name) {
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
    return h % 360;
  }

  function firstLetter(name) {
    const ch = (name || '?').trim().charAt(0);
    return ch.toUpperCase();
  }

  /** sha256 hex via WebCrypto; cyrb53 fallback for non-secure contexts. */
  async function hashPin(pin) {
    try {
      if (crypto && crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(pin));
        return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
      }
    } catch (e) { /* fall through */ }
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < pin.length; i++) {
      const ch = pin.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 'fb:' + (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  function visibleApps() {
    return state.apps.filter(a => !a.hidden);
  }

  /** Grid/list order: most recently used first, then alphabetical. */
  function byRecency(apps) {
    return [...apps].sort((a, b) => (b.lastUsed - a.lastUsed) || a.name.localeCompare(b.name));
  }

  function toast(msg, ms = 2200) {
    const el = document.createElement('div');
    el.className = 'toast glass-card';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), ms);
  }

  function lockBadgeSVG(size) {
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="6" y="11" width="12" height="8" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/></svg>`;
  }

  /* ══════════════════════════════════════════════════════════════════════
   * Letter avatars — offscreen canvas cache for the 3-D renderer,
   * DOM nodes for grid/list/search.
   * ════════════════════════════════════════════════════════════════════*/

  const avatarCache = new Map(); // appId -> HTMLCanvasElement (144×144)

  function avatarCanvas(app) {
    let c = avatarCache.get(app.id);
    if (c) return c;
    c = document.createElement('canvas');
    c.width = 144; c.height = 144;
    const ctx = c.getContext('2d');
    if (app.icon) {
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, 144, 144);
        ctx.save();
        ctx.beginPath(); ctx.arc(72, 72, 72, 0, Math.PI * 2); ctx.clip();
        ctx.drawImage(img, 0, 0, 144, 144);
        ctx.restore();
      };
      img.src = app.icon;
      paintLetterAvatar(ctx, app); // placeholder until the image loads
    } else {
      paintLetterAvatar(ctx, app);
    }
    avatarCache.set(app.id, c);
    return c;
  }

  function paintLetterAvatar(ctx, app) {
    const hue = hashHue(app.name);
    const g = ctx.createLinearGradient(0, 0, 144, 144);
    g.addColorStop(0, `hsl(${hue}, 78%, 60%)`);
    g.addColorStop(1, `hsl(${(hue + 70) % 360}, 82%, 42%)`);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(72, 72, 72, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '600 64px "Space Grotesk", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(firstLetter(app.name), 72, 76);
  }

  /** DOM avatar for grid / list / search / dialog / vault rows. */
  function avatarNode(app, size) {
    const wrap = document.createElement('div');
    wrap.className = 'avatar-wrap';
    const av = document.createElement('div');
    av.className = 'avatar';
    av.style.width = av.style.height = size + 'px';
    av.style.fontSize = Math.round(size * 0.44) + 'px';
    if (app.icon) {
      const img = document.createElement('img');
      img.src = app.icon; img.alt = '';
      av.appendChild(img);
    } else {
      const hue = hashHue(app.name);
      av.style.background = `linear-gradient(135deg, hsl(${hue},78%,60%), hsl(${(hue + 70) % 360},82%,42%))`;
      av.textContent = firstLetter(app.name);
    }
    wrap.appendChild(av);
    if (app.locked) {
      const badge = document.createElement('span');
      badge.className = 'lock-badge';
      badge.innerHTML = lockBadgeSVG(11);
      wrap.appendChild(badge);
    }
    return wrap;
  }

  /* ══════════════════════════════════════════════════════════════════════
   * Cosmic background — port of the 60 fps live wallpaper:
   * 180 Fibonacci-sphere glowing nodes + 120 twinkling stars +
   * mouse parallax (0.15 factor, eased 0.06/frame).
   * ════════════════════════════════════════════════════════════════════*/

  const bg = {
    canvas: null, ctx: null, w: 0, h: 0,
    nodes: [], stars: [], sprite: null,
    rotY: 0, rotX: 0.35,
    px: 0, py: 0, tx: 0, ty: 0,       // parallax current / target
    paused: false
  };

  function initBackground() {
    bg.canvas = $('bg-canvas');
    bg.ctx = bg.canvas.getContext('2d');
    bg.nodes = E.calculateSpherePositions(180, 1).map((p, i) => ({
      p, tw: Math.random() * Math.PI * 2, sp: 0.4 + Math.random() * 0.8
    }));
    bg.stars = Array.from({ length: 120 }, () => ({
      x: Math.random(), y: Math.random(),
      r: 0.4 + Math.random() * 1.2,
      base: 0.25 + Math.random() * 0.5,
      ph: Math.random() * Math.PI * 2,
      sp: 0.5 + Math.random() * 1.6
    }));
    // Pre-rendered glow sprite (cheap alternative to per-node shadowBlur)
    const s = document.createElement('canvas');
    s.width = s.height = 64;
    const sc = s.getContext('2d');
    const g = sc.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(160,150,255,0.9)');
    g.addColorStop(0.25, 'rgba(108,99,255,0.55)');
    g.addColorStop(0.6, 'rgba(0,229,255,0.18)');
    g.addColorStop(1, 'rgba(0,229,255,0)');
    sc.fillStyle = g;
    sc.fillRect(0, 0, 64, 64);
    bg.sprite = s;

    window.addEventListener('mousemove', e => {
      bg.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      bg.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    });
    sizeBackground();
  }

  function sizeBackground() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    bg.w = window.innerWidth; bg.h = window.innerHeight;
    bg.canvas.width = bg.w * dpr;
    bg.canvas.height = bg.h * dpr;
    bg.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawBackground(time) {
    if (bg.paused) return;
    const ctx = bg.ctx, w = bg.w, h = bg.h;
    // ease parallax towards target (0.06/frame), 0.15 spatial factor
    bg.px += (bg.tx - bg.px) * 0.06;
    bg.py += (bg.ty - bg.py) * 0.06;
    const offX = bg.px * 0.15 * w * 0.12;
    const offY = bg.py * 0.15 * h * 0.12;

    ctx.clearRect(0, 0, w, h);
    const grad = ctx.createRadialGradient(w / 2, h * 0.42, 0, w / 2, h / 2, Math.max(w, h) * 0.75);
    grad.addColorStop(0, '#12122A');
    grad.addColorStop(0.55, '#0A0A14');
    grad.addColorStop(1, '#06060E');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Twinkling stars
    for (const st of bg.stars) {
      const a = st.base + Math.sin(time * 0.001 * st.sp + st.ph) * 0.3;
      ctx.globalAlpha = Math.max(0.05, Math.min(1, a));
      ctx.fillStyle = '#CFDAFF';
      ctx.beginPath();
      ctx.arc(st.x * w + offX * 0.4, st.y * h + offY * 0.4, st.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Fibonacci node sphere
    bg.rotY += 0.0008;
    const R = Math.min(w, h) * 0.42;
    const cx = w / 2 + offX, cy = h / 2 + offY;
    const cosY = Math.cos(bg.rotY), sinY = Math.sin(bg.rotY);
    const cosX = Math.cos(bg.rotX), sinX = Math.sin(bg.rotX);
    for (const n of bg.nodes) {
      const x1 = n.p.x * cosY + n.p.z * sinY;
      const z1 = -n.p.x * sinY + n.p.z * cosY;
      const y1 = n.p.y * cosX - z1 * sinX;
      const z2 = n.p.y * sinX + z1 * cosX;
      const pr = E.project({ x: x1 * R, y: y1 * R, z: z2 * R }, cx, cy);
      const tw = 0.55 + Math.sin(time * 0.001 * n.sp + n.tw) * 0.3;
      const size = 26 * pr.scale;
      ctx.globalAlpha = pr.alpha * tw;
      ctx.drawImage(bg.sprite, pr.x - size / 2, pr.y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;
  }

  /* ══════════════════════════════════════════════════════════════════════
   * Wallpaper visuals (live canvas vs static image)
   * ════════════════════════════════════════════════════════════════════*/

  /**
   * Normalize a wallpaper source into a URL usable by <img>/CSS. Theme art and
   * the browser mock already hand us file://, http(s):// or data: URLs; the real
   * bridge returns raw Windows paths (e.g. Bing daily in
   * "…\NOUMA Launcher\bing-daily.jpg" — note the space) which must become a
   * properly-encoded file:// URL or CSS url()/img.src silently fails.
   */
  function toDisplayURL(p) {
    if (!p) return p;
    if (/^(data:|blob:|file:|https?:)/i.test(p)) return p;
    let s = String(p).replace(/\\/g, '/');
    if (/^[a-zA-Z]:\//.test(s)) s = '/' + s;      // C:/… → /C:/…
    return 'file://' + encodeURI(s).replace(/#/g, '%23').replace(/\?/g, '%3F');
  }

  function setWallpaperImage(rawUrl) {
    const url = toDisplayURL(rawUrl);
    const el = $('wallpaper-image');
    if (!url) {
      el.classList.remove('visible');
      bg.paused = false;
      return;
    }
    const probe = new Image();
    probe.onload = () => {
      el.style.backgroundImage = `url("${url}")`;
      el.classList.add('visible');
      bg.paused = true; // static image covers the live canvas
    };
    probe.onerror = () => { el.classList.remove('visible'); bg.paused = false; };
    probe.src = url;
  }

  /** Reflect settings.wallpaper onto the backdrop layers. */
  async function applyWallpaperVisuals() {
    const wp = state.settings.wallpaper || { source: 'live' };
    if (!state.themeArt) state.themeArt = await nouma.getThemeArt();
    switch (wp.source) {
      case 'theme': {
        const shape = state.themeShape || shapeOfMode(state.mode) || 'sphere';
        const theme = wp.theme || state.settings.shapeTheme || 'scifi';
        const leaf = state.themeArt[shape] && state.themeArt[shape][theme];
        setWallpaperImage(leaf ? leaf.home : null);
        break;
      }
      case 'crystal':
        setWallpaperImage(state.themeArt.crystal);
        break;
      case 'bing': {
        const cached = localStorage.getItem('nouma.bingPath');
        if (cached) { setWallpaperImage(cached); break; }
        try {
          state.bing = await nouma.fetchBingDaily();
          localStorage.setItem('nouma.bingPath', state.bing.path);
          setWallpaperImage(state.bing.path);
        } catch (e) { setWallpaperImage(null); }
        break;
      }
      case 'none':
        setWallpaperImage(null);
        bg.paused = true;
        break;
      case 'live':
      default:
        setWallpaperImage(null);
        break;
    }
  }

  function shapeOfMode(mode) {
    return SHAPES_3D.includes(mode) ? mode : null;
  }

  /* ══════════════════════════════════════════════════════════════════════
   * 3-D shape renderer + gesture physics (SphereLauncherScreen.kt port)
   * ════════════════════════════════════════════════════════════════════*/

  const cv = { el: null, ctx: null, w: 0, h: 0, dpr: 1 };

  function initShapeCanvas() {
    cv.el = $('shape-canvas');
    cv.ctx = cv.el.getContext('2d');
    sizeShapeCanvas();

    /* ── Pointer gestures: drag-orbit, pinch-zoom, tap, long-press ────── */
    cv.el.addEventListener('pointerdown', e => {
      cv.el.setPointerCapture(e.pointerId);
      phys.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      phys.dragging = true;
      phys.velocityY = 0;
      phys.longPressFired = false;
      phys.downPos = { x: e.clientX, y: e.clientY };
      cv.el.classList.add('dragging');
      markInteraction();
      if (phys.pointers.size === 2) {
        const [a, b] = [...phys.pointers.values()];
        phys.pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      }
      if (phys.pointers.size === 1) {
        clearTimeout(phys.longPressTimer);
        phys.longPressTimer = setTimeout(() => {
          if (phys.pointers.size === 1 && phys.downPos) {
            const idx = hitAt(phys.downPos.x, phys.downPos.y);
            if (idx != null) {
              phys.longPressFired = true;
              const app = visibleApps()[idx];
              if (app) openAppDialog(app);
            }
          }
        }, LONG_PRESS_MS);
      }
    });

    cv.el.addEventListener('pointermove', e => {
      if (!phys.pointers.has(e.pointerId)) return;
      const prev = phys.pointers.get(e.pointerId);
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      phys.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      markInteraction();

      if (phys.pointers.size === 2) {
        // Pinch → resize (Android calculateZoom)
        const [a, b] = [...phys.pointers.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (phys.pinchDist > 0 && d > 0) applyScale(phys.shapeScale * (d / phys.pinchDist));
        phys.pinchDist = d;
        clearTimeout(phys.longPressTimer);
        return;
      }
      // Single-finger pan → orbit (exact Android deltas)
      if (dx || dy) {
        phys.rotationY += dx * DRAG_FACTOR;
        phys.rotationX = E.clamp(phys.rotationX + dy * DRAG_FACTOR, -TILT_CLAMP, TILT_CLAMP);
        phys.velocityY = dx * FLING_FACTOR;
      }
      if (phys.downPos && Math.hypot(e.clientX - phys.downPos.x, e.clientY - phys.downPos.y) > TAP_SLOP_PX) {
        clearTimeout(phys.longPressTimer);
      }
    });

    const endPointer = e => {
      phys.pointers.delete(e.pointerId);
      if (phys.pointers.size < 2) phys.pinchDist = 0;
      if (phys.pointers.size === 0) {
        phys.dragging = false;
        cv.el.classList.remove('dragging');
        clearTimeout(phys.longPressTimer);
        // Tap detection: short, stationary press that wasn't a long-press
        if (!phys.longPressFired && phys.downPos &&
            Math.hypot(e.clientX - phys.downPos.x, e.clientY - phys.downPos.y) <= TAP_SLOP_PX) {
          const idx = hitAt(e.clientX, e.clientY);
          if (idx != null) {
            const app = visibleApps()[idx];
            if (app) launchApp(app);
          }
        }
        phys.downPos = null;
      }
      markInteraction();
    };
    cv.el.addEventListener('pointerup', endPointer);
    cv.el.addEventListener('pointercancel', endPointer);

    // Wheel = pinch-zoom (0.6–1.8, persisted with a 700 ms debounce)
    cv.el.addEventListener('wheel', e => {
      e.preventDefault();
      applyScale(phys.shapeScale * Math.exp(-e.deltaY * 0.0012));
      markInteraction();
    }, { passive: false });

    // Right-click → context dialog
    cv.el.addEventListener('contextmenu', e => {
      e.preventDefault();
      const idx = hitAt(e.clientX, e.clientY);
      if (idx != null) {
        const app = visibleApps()[idx];
        if (app) openAppDialog(app);
      }
    });
  }

  function sizeShapeCanvas() {
    cv.dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.w = window.innerWidth; cv.h = window.innerHeight;
    cv.el.width = cv.w * cv.dpr;
    cv.el.height = cv.h * cv.dpr;
    cv.ctx.setTransform(cv.dpr, 0, 0, cv.dpr, 0, 0);
  }

  let zoomSaveTimer = null;
  function applyScale(v) {
    phys.shapeScale = E.clamp(v, MIN_SCALE, MAX_SCALE);
    clearTimeout(zoomSaveTimer);
    zoomSaveTimer = setTimeout(() => {
      nouma.setSettings({ shapeScale: phys.shapeScale });
    }, ZOOM_DEBOUNCE_MS);
  }

  function markInteraction() { phys.lastInteraction = performance.now(); }

  function shapePoints(apps, radius) {
    switch (state.mode) {
      case 'cube': return E.calculateCubePositions(apps.length, radius);
      case 'pyramid': return E.calculatePyramidPositions(apps.length, radius);
      default: return E.calculateSpherePositions(apps.length, radius);
    }
  }

  function shapeEdges(radius) {
    switch (state.mode) {
      case 'cube': return E.cubeEdges(radius);
      case 'pyramid': return E.pyramidEdges(radius);
      default: return [];
    }
  }

  function projectPoint(p, cx, cy) {
    return E.project(E.rotatedY(E.rotatedX(p, phys.rotationX), phys.rotationY), cx, cy);
  }

  /** Hit test in CSS-pixel space, radius 110 (same as Android). */
  function hitAt(x, y) {
    const apps = visibleApps();
    if (!apps.length) return null;
    const radius = Math.min(cv.w, cv.h) * 0.33 * phys.shapeScale;
    const cx = cv.w / 2, cy = cv.h / 2;
    const proj = shapePoints(apps, radius).map(p => projectPoint(p, cx, cy));
    return E.hitTest(x, y, proj, HIT_RADIUS);
  }

  function drawShape() {
    const apps = visibleApps();
    const ctx = cv.ctx;
    ctx.clearRect(0, 0, cv.w, cv.h);

    if (!apps.length) {
      ctx.fillStyle = '#8A8AA0';
      ctx.font = '15px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(t('noAppsFound'), cv.w / 2, cv.h / 2);
      return;
    }

    const radius = Math.min(cv.w, cv.h) * 0.33 * phys.shapeScale;
    const cx = cv.w / 2, cy = cv.h / 2;

    // Translucent purple wireframe under the icons (cube / pyramid)
    const edges = shapeEdges(radius);
    if (edges.length) {
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      for (const [a, b] of edges) {
        const pa = projectPoint(a, cx, cy);
        const pb = projectPoint(b, cx, cy);
        const depthT = E.clamp((((pa.scale + pb.scale) * 0.5) - 0.35) / (1.4 - 0.35), 0, 1);
        ctx.strokeStyle = `rgba(108, 99, 255, ${0.10 + 0.28 * depthT})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }
    }

    const proj = shapePoints(apps, radius).map(p => projectPoint(p, cx, cy));
    const sorted = proj.map((p, i) => [i, p]).sort((a, b) => a[1].depth - b[1].depth);

    for (const [idx, p] of sorted) {
      const sizePx = Math.max(Math.round(72 * p.scale), 28);

      // Glow halo for icons near the front
      if (p.scale > 1.05) {
        ctx.fillStyle = 'rgba(108, 99, 255, 0.18)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, sizePx * 0.95, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = p.alpha;
      ctx.drawImage(avatarCanvas(apps[idx]), p.x - sizePx / 2, p.y - sizePx / 2, sizePx, sizePx);
      ctx.globalAlpha = 1;

      // Lock badge (bottom-end of the icon)
      if (apps[idx].locked) {
        const br = Math.max(8 * p.scale, 6);
        const bx = p.x + sizePx * 0.36, by = p.y + sizePx * 0.36;
        ctx.fillStyle = 'rgba(26,26,62,0.95)';
        ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(0,229,255,0.6)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = Math.max(1.4, br * 0.16);
        ctx.strokeRect(bx - br * 0.42, by - br * 0.05, br * 0.84, br * 0.55);
        ctx.beginPath();
        ctx.arc(bx, by - br * 0.05, br * 0.3, Math.PI, 0);
        ctx.stroke();
      }
    }

    // Name label on the front-most icon (largest scale)
    let frontIdx = 0;
    for (let i = 1; i < proj.length; i++) if (proj[i].scale > proj[frontIdx].scale) frontIdx = i;
    const fp = proj[frontIdx];
    const fSize = Math.round(72 * fp.scale);
    ctx.font = '600 15px "Space Grotesk", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.shadowColor = 'rgba(0,0,0,0.9)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(apps[frontIdx].name, fp.x, fp.y + fSize / 2 + 30);
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
  }

  /* ══════════════════════════════════════════════════════════════════════
   * Grid + List layouts (AppListScreens.kt port)
   * ════════════════════════════════════════════════════════════════════*/

  /** Wire click / long-press (500 ms) / right-click onto any element. */
  function bindAppGestures(el, app) {
    let lpTimer = null, lpFired = false;
    el.addEventListener('pointerdown', () => {
      lpFired = false;
      lpTimer = setTimeout(() => { lpFired = true; openAppDialog(app); }, LONG_PRESS_MS);
    });
    el.addEventListener('pointerup', () => clearTimeout(lpTimer));
    el.addEventListener('pointerleave', () => clearTimeout(lpTimer));
    el.addEventListener('click', () => { if (!lpFired) launchApp(app); });
    el.addEventListener('contextmenu', e => {
      e.preventDefault();
      clearTimeout(lpTimer);
      openAppDialog(app);
    });
  }

  function renderGrid() {
    const view = $('grid-view');
    view.innerHTML = '';
    const apps = byRecency(visibleApps());
    if (!apps.length) {
      view.innerHTML = `<div class="search-empty">${t('noAppsFound')}</div>`;
      return;
    }
    for (const app of apps) {
      const cell = document.createElement('div');
      cell.className = 'grid-cell';
      cell.appendChild(avatarNode(app, 56));
      const name = document.createElement('div');
      name.className = 'app-name';
      name.textContent = app.name;
      cell.appendChild(name);
      bindAppGestures(cell, app);
      view.appendChild(cell);
    }
  }

  function makeAppRow(app, showMeta) {
    const row = document.createElement('div');
    row.className = 'list-row';
    row.appendChild(avatarNode(app, 42));
    const name = document.createElement('div');
    name.className = 'app-name';
    name.textContent = app.name;
    row.appendChild(name);
    if (showMeta && app.launchCount > 0) {
      const meta = document.createElement('div');
      meta.className = 'app-meta';
      meta.textContent = t('launches', { n: app.launchCount });
      row.appendChild(meta);
    }
    bindAppGestures(row, app);
    return row;
  }

  function renderList() {
    const view = $('list-view');
    view.innerHTML = '';
    const apps = byRecency(visibleApps());
    if (!apps.length) {
      view.innerHTML = `<div class="search-empty">${t('noAppsFound')}</div>`;
      return;
    }
    for (const app of apps) view.appendChild(makeAppRow(app, true));
  }

  /* ══════════════════════════════════════════════════════════════════════
   * Search overlay (scrim rgba(10,10,20,0.9), instant filter,
   * Enter launches first result, Esc closes)
   * ════════════════════════════════════════════════════════════════════*/

  function initSearch() {
    const input = $('search-input');
    input.addEventListener('input', () => {
      state.searchQuery = input.value;
      $('search-clear').hidden = !input.value;
      renderSearchResults();
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const first = searchMatches()[0];
        if (first) { launchApp(first); closeSearch(); }
      } else if (e.key === 'Escape') {
        closeSearch();
        input.blur();
      }
    });
    $('search-clear').addEventListener('click', closeSearch);
  }

  function searchMatches() {
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return [];
    return visibleApps().filter(a => a.name.toLowerCase().includes(q));
  }

  function renderSearchResults() {
    const overlay = $('search-overlay');
    if (!state.searchQuery.trim()) { overlay.hidden = true; return; }
    overlay.hidden = false;
    const box = $('search-results');
    box.innerHTML = '';
    const matches = searchMatches();
    if (!matches.length) {
      box.innerHTML = `<div class="search-empty">${t('noMatchingApps')}</div>`;
      return;
    }
    for (const app of matches) {
      const row = makeAppRow(app, false);
      row.addEventListener('click', closeSearch);
      box.appendChild(row);
    }
  }

  function closeSearch() {
    state.searchQuery = '';
    $('search-input').value = '';
    $('search-clear').hidden = true;
    $('search-overlay').hidden = true;
  }

  /* ══════════════════════════════════════════════════════════════════════
   * App launching + context dialog (cosmic glass)
   * ════════════════════════════════════════════════════════════════════*/

  async function launchApp(app) {
    // The main process handles the locked-app gate itself; mock resolves true.
    try { await nouma.launchApp(app.id); } catch (e) { /* noop */ }
  }

  function openAppDialog(app) {
    closeDialog();
    const root = $('dialog-root');
    const scrim = document.createElement('div');
    scrim.className = 'dialog-scrim';
    scrim.addEventListener('click', e => { if (e.target === scrim) closeDialog(); });

    const dlg = document.createElement('div');
    dlg.className = 'dialog glass-card';

    const title = document.createElement('div');
    title.className = 'dialog-title';
    title.appendChild(avatarNode(app, 40));
    const nm = document.createElement('div');
    nm.className = 'app-name';
    nm.textContent = app.name;
    title.appendChild(nm);
    dlg.appendChild(title);

    const addAction = (label, fn, danger) => {
      const b = document.createElement('button');
      b.className = 'dialog-action' + (danger ? ' danger' : '');
      b.textContent = label;
      b.addEventListener('click', async () => { closeDialog(); await fn(); });
      dlg.appendChild(b);
    };

    addAction(t('dlgLaunch'), () => launchApp(app));
    addAction(t('dlgAppInfo'), () => nouma.openAppInfo(app.id));
    addAction(t('dlgHide'), async () => {
      await nouma.setAppHidden(app.id, true);
      await refreshApps();
    });
    addAction(app.locked ? t('dlgUnlock') : t('dlgLock'), async () => {
      await nouma.setAppLocked(app.id, !app.locked);
      await refreshApps();
    });
    if (!app.system) {
      addAction(t('dlgUninstall'), () => nouma.uninstallApp(app.id), true);
    }

    const closeRow = document.createElement('div');
    closeRow.className = 'dialog-close-row';
    const closeBtn = document.createElement('button');
    closeBtn.className = 'btn btn-text';
    closeBtn.textContent = t('dlgClose');
    closeBtn.addEventListener('click', closeDialog);
    closeRow.appendChild(closeBtn);
    dlg.appendChild(closeRow);

    scrim.appendChild(dlg);
    root.appendChild(scrim);
  }

  function closeDialog() { $('dialog-root').innerHTML = ''; }

  /* ══════════════════════════════════════════════════════════════════════
   * Top bar + mode cycling
   * ════════════════════════════════════════════════════════════════════*/

  const MODE_ICONS = {
    sphere: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="8.5" ry="3.4"/><ellipse cx="12" cy="12" rx="3.4" ry="8.5"/></svg>',
    cube: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12L4 7.5M12 12v9"/></svg>',
    pyramid: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 4l9 16H3l9-16z"/><path d="M12 4v16"/></svg>',
    grid: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/></svg>',
    list: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><circle cx="5" cy="6" r="1.1" fill="currentColor"/><circle cx="5" cy="12" r="1.1" fill="currentColor"/><circle cx="5" cy="18" r="1.1" fill="currentColor"/></svg>'
  };
  const MODE_LABEL_KEYS = {
    sphere: 'modeSphere', cube: 'modeCube', pyramid: 'modePyramid',
    grid: 'modeGrid', list: 'modeList'
  };

  function initTopbar() {
    $('btn-mode').addEventListener('click', cycleMode);
    $('btn-wallpaper').addEventListener('click', () => { renderWallpaperScreen(); showScreen('wallpaper'); });
    $('btn-vault').addEventListener('click', () => { renderVaultScreen(); showScreen('vault'); });
    $('btn-lang').addEventListener('click', toggleLanguage);
    $('btn-min').addEventListener('click', () => nouma.windowMinimize());
    $('btn-full').addEventListener('click', () => nouma.windowToggleFullscreen());
    $('btn-close').addEventListener('click', () => nouma.windowClose());
  }

  function renderTopbar() {
    $('search-input').placeholder = t('searchPlaceholder');
    $('btn-mode').innerHTML = MODE_ICONS[state.mode];
    const nextMode = MODES[(MODES.indexOf(state.mode) + 1) % MODES.length];
    $('btn-mode').title = `${t('switchLayout')} · ${t(MODE_LABEL_KEYS[nextMode])}`;
    $('btn-wallpaper').title = t('wallpapers');
    $('btn-vault').title = t('privacyVault');
    $('btn-lang').textContent = I18N.getLang() === 'en' ? 'ع' : 'EN';
    $('btn-lang').title = t('toggleLanguage');
    $('btn-min').title = t('minimize');
    $('btn-full').title = t('fullscreen');
    $('btn-close').title = t('closeWindow');
  }

  async function cycleMode() {
    const next = MODES[(MODES.indexOf(state.mode) + 1) % MODES.length];
    await setMode(next);
  }

  async function setMode(mode) {
    state.mode = mode;
    state.settings = await nouma.setSettings({ launcherMode: mode });
    // Choosing a 3-D layout auto-suggests its matching theme artwork
    // (applied only while the wallpaper source is 'theme').
    const shape = shapeOfMode(mode);
    if (shape && state.settings.wallpaper && state.settings.wallpaper.source === 'theme') {
      state.themeShape = shape;
      const theme = state.settings.shapeTheme;
      await nouma.applyDesktopWallpaper({ source: 'theme', shape, theme, target: 'home' });
      await nouma.applyDesktopWallpaper({ source: 'theme', shape, theme, target: 'lock' });
      await applyWallpaperVisuals();
    }
    renderTopbar();
    updateLayoutVisibility();
  }

  function updateLayoutVisibility() {
    const is3D = SHAPES_3D.includes(state.mode);
    $('shape-canvas').hidden = !is3D;
    $('grid-view').hidden = state.mode !== 'grid';
    $('list-view').hidden = state.mode !== 'list';
    if (state.mode === 'grid') renderGrid();
    if (state.mode === 'list') renderList();
  }

  async function toggleLanguage() {
    const next = I18N.getLang() === 'en' ? 'ar' : 'en';
    I18N.setLang(next);
    state.settings = await nouma.setSettings({ language: next });
    renderTopbar();
    updateLayoutVisibility();
    closeSearch();
    if (state.screen === 'wallpaper') renderWallpaperScreen();
    if (state.screen === 'vault') renderVaultScreen();
    if (state.screen === 'onboarding') renderOnboarding();
  }

  /* ══════════════════════════════════════════════════════════════════════
   * Onboarding — 3-page pager (OnboardingScreen.kt port)
   * ════════════════════════════════════════════════════════════════════*/

  const ONB_PAGES = [
    { art: 'assets/art/nouma_onboarding.webp', titleKey: 'onb1Title', bodyKey: 'onb1Body' },
    { art: 'assets/art/nouma_infographic.webp', titleKey: 'onb2Title', bodyKey: 'onb2Body' },
    { art: 'assets/art/nouma_banner.webp', titleKey: 'onb3Title', bodyKey: 'onb3Body' }
  ];
  let onbPage = 0;

  function renderOnboarding() {
    onbPage = 0;
    const sec = $('screen-onboarding');
    sec.innerHTML = `
      <div class="onb-pager"><div class="onb-track" id="onb-track">
        ${ONB_PAGES.map(p => `
          <div class="onb-page">
            <img class="onb-art" src="${p.art}" alt=""/>
            <div class="onb-title">${t(p.titleKey)}</div>
            <div class="onb-body">${t(p.bodyKey)}</div>
          </div>`).join('')}
      </div></div>
      <div class="onb-dots" id="onb-dots"></div>
      <div class="onb-controls">
        <button class="btn btn-text" id="onb-skip">${t('skip')}</button>
        <button class="btn btn-primary" id="onb-next">${t('next')}</button>
      </div>`;
    const track = $('onb-track');
    const dots = $('onb-dots');
    const nextBtn = $('onb-next');
    // Hide any onboarding artwork that fails to load (CSP-safe; replaces the
    // former inline onerror handler).
    sec.querySelectorAll('.onb-art').forEach(img =>
      img.addEventListener('error', () => { img.style.display = 'none'; }));

    const update = () => {
      const dir = I18N.isRTL() ? 1 : -1;
      track.style.transform = `translateX(${dir * onbPage * 100}%)`;
      dots.innerHTML = ONB_PAGES.map((_, i) =>
        `<div class="onb-dot${i === onbPage ? ' active' : ''}"></div>`).join('');
      nextBtn.textContent = onbPage < ONB_PAGES.length - 1 ? t('next') : t('launch');
    };
    $('onb-skip').addEventListener('click', finishOnboarding);
    nextBtn.addEventListener('click', () => {
      if (onbPage < ONB_PAGES.length - 1) { onbPage++; update(); }
      else finishOnboarding();
    });
    update();
    showScreen('onboarding');
  }

  async function finishOnboarding() {
    state.settings = await nouma.setSettings({ onboardingDone: true });
    showScreen('home');
  }

  /* ══════════════════════════════════════════════════════════════════════
   * Cosmic Wallpaper Engine (WallpaperSettingsScreen.kt port)
   * ════════════════════════════════════════════════════════════════════*/

  function themeLabel(theme) {
    return t({ scifi: 'themeScifi', math: 'themeMath', golden: 'themeGolden' }[theme]);
  }
  function shapeLabel(shape) {
    return t({ sphere: 'shapeSphere', cube: 'shapeCube', pyramid: 'shapePyramid' }[shape]);
  }

  async function renderWallpaperScreen() {
    const sec = $('screen-wallpaper');
    if (!state.themeArt) state.themeArt = await nouma.getThemeArt();
    const art = state.themeArt;
    const wp = state.settings.wallpaper;
    const activeShape = shapeOfMode(state.mode);
    const previewShape = activeShape || state.themeShape || 'sphere';

    sec.innerHTML = `
      <div class="subscreen-scroll"><div class="subscreen-inner">
        <div class="subscreen-header">
          <button class="icon-btn" id="wp-back" title="${t('back')}">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="back-arrow" d="M15 5l-7 7 7 7"/></svg>
          </button>
          <h1>${t('wpTitle')}</h1>
        </div>

        <div class="section-title">${t('wpLiveTitle')}</div>
        <div class="glass-card wp-card">
          <div class="section-desc">${t('wpLiveDesc')}</div>
          <button class="btn btn-primary btn-block" id="wp-live-btn">
            ${wp.source === 'live' ? t('wpLiveActive') : t('wpSetLive')}
          </button>
        </div>

        <div class="section-title">${t('wpThemesTitle')}</div>
        <div class="section-desc">${activeShape ? t('wpThemesPaired', { shape: shapeLabel(activeShape) }) : t('wpThemesUnpaired')}</div>
        <div id="wp-theme-groups">
          ${SHAPES_3D.map(shape => `
            <div class="theme-shape-group">
              <div class="theme-shape-name">${shapeLabel(shape)}</div>
              <div class="theme-row">
                ${THEMES.map(theme => {
                  const selected = wp.source === 'theme' && wp.theme === theme && shape === previewShape;
                  return `
                  <button class="theme-card${selected ? ' selected' : ''}" data-shape="${shape}" data-theme="${theme}">
                    <div class="theme-thumbs">
                      <img src="${art[shape][theme].home}" alt="${themeLabel(theme)} ${t('homeTab')}" loading="lazy"/>
                      <img src="${art[shape][theme].lock}" alt="${themeLabel(theme)} ${t('lockTab')}" loading="lazy"/>
                    </div>
                    <div class="theme-card-label">${themeLabel(theme)}</div>
                  </button>`;
                }).join('')}
              </div>
            </div>`).join('')}
        </div>

        <div class="section-title">${t('wpCrystalTitle')}</div>
        <div class="glass-card wp-card">
          <img class="wp-preview" src="${art.crystal}" alt=""/>
          <div class="section-desc">${t('wpCrystalDesc')}</div>
          <button class="btn btn-outline btn-block" id="wp-crystal-btn">${t('wpApplyCrystal')}</button>
        </div>

        <div class="section-title">${t('wpBingTitle')}</div>
        <div class="section-desc">${t('wpBingNote')}</div>
        <div class="glass-card wp-card">
          <img class="wp-preview" id="wp-bing-preview" src="" alt="" hidden/>
          <div id="wp-bing-title">${t('wpBingLoading')}</div>
          <div class="wp-actions">
            <button class="btn btn-primary btn-block" id="wp-bing-apply" disabled>${t('wpApplyBing')}</button>
            <button class="btn btn-outline btn-block" id="wp-bing-refresh">${t('wpRefresh')}</button>
          </div>
        </div>

        <div class="wp-footer">
          <div class="section-title">${t('wpBackupTitle')}</div>
          <div class="section-desc">${t('wpBackupDesc')}</div>
          <div class="glass-card wp-card">
            <div class="wp-actions" style="margin-top:0">
              <button class="btn btn-outline btn-block" id="wp-export">${t('wpExport')}</button>
              <button class="btn btn-outline btn-block" id="wp-import">${t('wpImport')}</button>
            </div>
          </div>
        </div>

        <div class="wp-status" id="wp-status"></div>
      </div></div>`;

    const status = msg => { $('wp-status').textContent = msg; };

    $('wp-back').addEventListener('click', () => showScreen('home'));

    /* Live */
    $('wp-live-btn').addEventListener('click', async () => {
      state.settings = await nouma.setSettings({ wallpaper: { source: 'live' } });
      await applyWallpaperVisuals();
      status(t('statusLiveApplied'));
      renderWallpaperScreen();
    });

    /* Shape themes — applies BOTH desktop 'home' and 'lock', remembers choice */
    sec.querySelectorAll('.theme-card').forEach(card => {
      card.addEventListener('click', async () => {
        const shape = card.dataset.shape, theme = card.dataset.theme;
        state.themeShape = shape;
        state.settings = await nouma.setSettings({
          shapeTheme: theme,
          wallpaper: { source: 'theme', theme }
        });
        await nouma.applyDesktopWallpaper({ source: 'theme', shape, theme, target: 'home' });
        await nouma.applyDesktopWallpaper({ source: 'theme', shape, theme, target: 'lock' });
        await applyWallpaperVisuals();
        status(t('statusThemeApplied', { theme: themeLabel(theme) }));
        renderWallpaperScreen();
        $('wp-status').textContent = t('statusThemeApplied', { theme: themeLabel(theme) });
      });
    });

    /* Crystal still */
    $('wp-crystal-btn').addEventListener('click', async () => {
      await nouma.applyDesktopWallpaper({ source: 'crystal' });
      state.settings = await nouma.setSettings({ wallpaper: { source: 'crystal' } });
      await applyWallpaperVisuals();
      status(t('statusCrystal'));
    });

    /* Bing daily */
    const loadBing = async () => {
      try {
        state.bing = await nouma.fetchBingDaily();
        if (state.bing && state.bing.path) {
          const img = $('wp-bing-preview');
          if (img) { img.src = toDisplayURL(state.bing.path); img.hidden = false; }
          const titleEl = $('wp-bing-title');
          if (titleEl) titleEl.textContent = 'Bing · Daily UHD';
          const applyBtn = $('wp-bing-apply');
          if (applyBtn) applyBtn.disabled = false;
        }
      } catch (e) {
        const titleEl = $('wp-bing-title');
        if (titleEl) titleEl.textContent = t('statusBingFail');
      }
    };
    loadBing();
    $('wp-bing-apply').addEventListener('click', async () => {
      if (!state.bing) return;
      const ok = await nouma.applyDesktopWallpaper({ source: 'bing' });
      if (ok) {
        localStorage.setItem('nouma.bingPath', state.bing.path);
        state.settings = await nouma.setSettings({ wallpaper: { source: 'bing' } });
        await applyWallpaperVisuals();
        status(t('statusBing'));
      } else status(t('statusBingFail'));
    });
    $('wp-bing-refresh').addEventListener('click', async () => {
      localStorage.removeItem('nouma.bingPath');
      await loadBing();
      if (state.bing) status(t('wpBingNote'));
    });

    /* Backup / restore */
    $('wp-export').addEventListener('click', async () => {
      const path = await nouma.exportBackup();
      status(path ? t('statusExported') : t('statusExportCancel'));
    });
    $('wp-import').addEventListener('click', async () => {
      const ok = await nouma.importBackup();
      if (ok) {
        status(t('statusImported'));
        await refreshAll();
        renderWallpaperScreen();
        $('wp-status').textContent = t('statusImported');
      } else status(t('statusImportFailed'));
    });
  }

  /* ══════════════════════════════════════════════════════════════════════
   * Privacy Vault (PrivacyVaultActivity.kt port) — Hello gate → PIN fallback
   * ════════════════════════════════════════════════════════════════════*/

  const vault = { pinStage: 'enter', pinBuf: '', pinFirst: '' };

  async function renderVaultScreen() {
    const sec = $('screen-vault');
    sec.innerHTML = `
      <div class="vault-gate" id="vault-gate">
        <div class="gate-icon">
          <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
        </div>
        <h2>${t('vaultTitle')}</h2>
        <p>${t('vaultSubtitle')}</p>
      </div>`;
    showScreen('vault');

    let result = 'unavailable';
    try { result = await nouma.tryWindowsHello(t('vaultTitle')); } catch (e) { /* fall back */ }
    if (state.screen !== 'vault') return; // user navigated away meanwhile

    if (result === 'ok') renderVaultContent();
    else if (result === 'cancel') renderVaultLockedPlaceholder();
    else renderPinGate();
  }

  function renderVaultLockedPlaceholder() {
    const sec = $('screen-vault');
    sec.innerHTML = `
      <div class="vault-gate">
        <div class="gate-icon">
          <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
        </div>
        <h2>${t('vaultLocked')}</h2>
        <button class="btn btn-primary" id="vault-retry">${t('vaultUnlock')}</button>
        <button class="btn btn-text" id="vault-back">${t('back')}</button>
      </div>`;
    $('vault-retry').addEventListener('click', renderVaultScreen);
    $('vault-back').addEventListener('click', () => showScreen('home'));
  }

  /* ── PIN pad gate (set on first use, verify afterwards) ───────────────── */

  function renderPinGate(errorKey) {
    const hasPin = !!state.settings.vaultPinHash;
    if (!hasPin && vault.pinStage === 'enter') vault.pinStage = 'set';
    const titleKey =
      vault.pinStage === 'set' ? 'pinSetTitle' :
      vault.pinStage === 'confirm' ? 'pinConfirmTitle' : 'pinEnterTitle';

    const sec = $('screen-vault');
    sec.innerHTML = `
      <div class="vault-gate">
        <div class="gate-icon">
          <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
        </div>
        <h2>${t(titleKey)}</h2>
        ${vault.pinStage === 'set' ? `<p>${t('pinSetBody')}</p>` : ''}
        <div class="pin-display" id="pin-display">
          ${[0, 1, 2, 3].map(() => '<div class="pin-dot"></div>').join('')}
        </div>
        <div class="pin-error" id="pin-error">${errorKey ? t(errorKey) : ''}</div>
        <div class="pin-pad">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button class="pin-key" data-key="${n}">${n}</button>`).join('')}
          <button class="pin-key utility" data-key="clear">C</button>
          <button class="pin-key" data-key="0">0</button>
          <button class="pin-key utility" data-key="back">⌫</button>
        </div>
        <button class="btn btn-text" id="vault-back" style="margin-top:14px">${t('back')}</button>
      </div>`;

    $('vault-back').addEventListener('click', () => showScreen('home'));
    const dots = () => {
      sec.querySelectorAll('.pin-dot').forEach((d, i) =>
        d.classList.toggle('filled', i < vault.pinBuf.length));
    };
    sec.querySelectorAll('.pin-key').forEach(key => {
      key.addEventListener('click', async () => {
        const k = key.dataset.key;
        if (k === 'clear') vault.pinBuf = '';
        else if (k === 'back') vault.pinBuf = vault.pinBuf.slice(0, -1);
        else if (vault.pinBuf.length < 4) vault.pinBuf += k;
        dots();
        if (vault.pinBuf.length === 4) {
          const buf = vault.pinBuf;
          vault.pinBuf = '';
          await submitPin(buf);
        }
      });
    });
    dots();
  }

  async function submitPin(pin) {
    if (vault.pinStage === 'set') {
      vault.pinFirst = pin;
      vault.pinStage = 'confirm';
      renderPinGate();
      return;
    }
    if (vault.pinStage === 'confirm') {
      if (pin === vault.pinFirst) {
        const hash = await hashPin(pin);
        state.settings = await nouma.setSettings({ vaultPinHash: hash });
        vault.pinStage = 'enter';
        renderVaultContent();
      } else {
        vault.pinStage = 'set';
        renderPinGate('pinMismatch');
      }
      return;
    }
    // verify
    const hash = await hashPin(pin);
    if (hash === state.settings.vaultPinHash) renderVaultContent();
    else renderPinGate('pinWrong');
  }

  /* ── Vault content: hidden + locked sections ──────────────────────────── */

  function renderVaultContent() {
    const sec = $('screen-vault');
    const hiddenApps = state.apps.filter(a => a.hidden);
    const lockedApps = state.apps.filter(a => a.locked);

    sec.innerHTML = `
      <div class="subscreen-scroll"><div class="subscreen-inner">
        <div class="subscreen-header">
          <button class="icon-btn" id="vault-back" title="${t('back')}">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
          </button>
          <h1>${t('vaultTitle')}</h1>
        </div>

        <div class="section-title">${t('vaultHidden', { n: hiddenApps.length })}</div>
        <div id="vault-hidden-list">
          ${hiddenApps.length ? '' : `<div class="vault-empty">${t('vaultEmptyHidden')}</div>`}
        </div>

        <div class="section-title">${t('vaultLockedN', { n: lockedApps.length })}</div>
        <div id="vault-locked-list">
          ${lockedApps.length ? '' : `<div class="vault-empty">${t('vaultEmptyLocked')}</div>`}
        </div>
      </div></div>`;

    $('vault-back').addEventListener('click', () => showScreen('home'));

    const fill = (container, apps, label, fn) => {
      for (const app of apps) {
        const el = document.createElement('div');
        el.className = 'glass-card vault-row';
        el.appendChild(avatarNode(app, 36));
        const nm = document.createElement('div');
        nm.className = 'app-name';
        nm.textContent = app.name;
        el.appendChild(nm);
        const btn = document.createElement('button');
        btn.className = 'btn btn-text';
        btn.style.color = 'var(--neon-cyan)';
        btn.textContent = label;
        btn.addEventListener('click', async () => { await fn(app); await refreshApps(); renderVaultContent(); });
        el.appendChild(btn);
        container.appendChild(el);
      }
    };
    fill($('vault-hidden-list'), hiddenApps, t('unhide'), app => nouma.setAppHidden(app.id, false));
    fill($('vault-locked-list'), lockedApps, t('unlockAction'), app => nouma.setAppLocked(app.id, false));
  }

  /* ══════════════════════════════════════════════════════════════════════
   * Screen routing + app state refresh
   * ════════════════════════════════════════════════════════════════════*/

  function showScreen(name) {
    state.screen = name;
    ['home', 'onboarding', 'wallpaper', 'vault'].forEach(s => {
      $('screen-' + s).hidden = s !== name;
    });
    if (name === 'home') updateLayoutVisibility();
    closeDialog();
  }

  async function refreshApps() {
    state.apps = await nouma.getApps();
    if (state.screen === 'home') updateLayoutVisibility();
    if (state.searchQuery) renderSearchResults();
  }

  /** Full reload after a backup import. */
  async function refreshAll() {
    state.settings = await nouma.getSettings();
    state.mode = state.settings.launcherMode || 'sphere';
    phys.shapeScale = E.clamp(state.settings.shapeScale || 1, MIN_SCALE, MAX_SCALE);
    I18N.setLang(state.settings.language || 'en');
    state.themeArt = null;
    await refreshApps();
    await applyWallpaperVisuals();
    renderTopbar();
    updateLayoutVisibility();
  }

  /* ══════════════════════════════════════════════════════════════════════
   * Render loop — inertia, idle auto-rotation, background
   * ════════════════════════════════════════════════════════════════════*/

  function frame(time) {
    requestAnimationFrame(frame);
    window.__NOUMA_FRAMES = (window.__NOUMA_FRAMES || 0) + 1; // render-loop liveness hook
    drawBackground(time);
    if (state.screen !== 'home' || !SHAPES_3D.includes(state.mode)) return;

    if (!phys.dragging) {
      // Fling inertia: velocity *= 0.94 per 16 ms frame (Android LaunchedEffect)
      if (Math.abs(phys.velocityY) > 0.0005) {
        phys.rotationY += phys.velocityY;
        phys.velocityY *= FRICTION;
      } else if (time - phys.lastInteraction > IDLE_AUTOROTATE_MS) {
        phys.rotationY += AUTOROTATE_SPEED; // idle slow auto-rotation
      }
    }
    drawShape();
  }

  /* ══════════════════════════════════════════════════════════════════════
   * Boot
   * ════════════════════════════════════════════════════════════════════*/

  async function boot() {
    // Collect DOM refs used across the app
    ['bg-canvas', 'wallpaper-image', 'shape-canvas', 'grid-view', 'list-view',
     'topbar', 'search-input', 'search-clear', 'search-overlay', 'search-results',
     'btn-mode', 'btn-wallpaper', 'btn-vault', 'btn-lang',
     'btn-min', 'btn-full', 'btn-close', 'dialog-root',
     'screen-home', 'screen-onboarding', 'screen-wallpaper', 'screen-vault'
    ].forEach(id => { els[id] = $(id); });

    state.settings = await nouma.getSettings();
    state.mode = MODES.includes(state.settings.launcherMode) ? state.settings.launcherMode : 'sphere';
    phys.shapeScale = E.clamp(state.settings.shapeScale || 1, MIN_SCALE, MAX_SCALE);
    I18N.setLang(state.settings.language || 'en');

    state.apps = await nouma.getApps();
    if (typeof nouma.onAppsChanged === 'function') {
      nouma.onAppsChanged(apps => { state.apps = apps; if (state.screen === 'home') updateLayoutVisibility(); });
    }

    initBackground();
    initShapeCanvas();
    initSearch();
    initTopbar();
    renderTopbar();
    await applyWallpaperVisuals();

    window.addEventListener('resize', () => { sizeBackground(); sizeShapeCanvas(); });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeDialog(); closeSearch(); }
    });

    // Re-render avatars once the display font is actually available
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => avatarCache.clear());
    }

    markInteraction();
    requestAnimationFrame(frame);

    if (!state.settings.onboardingDone) renderOnboarding();
    else showScreen('home');

    window.__NOUMA_BOOTED = true; // observability hook for the e2e harness
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

})();
