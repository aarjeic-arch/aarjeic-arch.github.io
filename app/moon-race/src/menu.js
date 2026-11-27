/* ============================================================
   SELENE GP — menu.js
   The entire front-end (menu + HUD). Owns every DOM node in #ui.
   main.js imports createMenu(hooks) and drives it through the
   returned object — that object is the only integration seam.
   ============================================================ */

const LS_KEY = "selene-settings";
const QUALITIES = ["HIGH", "MEDIUM", "LOW"];

/* ---------- tiny helpers ---------- */
function mk(tag, cls) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  return e;
}
function fmtTime(s) {
  if (s == null || !isFinite(s)) return "—";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  const cc = Math.floor((s * 100) % 100);
  return `${m}:${String(sec).padStart(2, "0")}.${String(cc).padStart(2, "0")}`;
}
const STEP = 10; // degrees between items on the dial

/**
 * createMenu(hooks)
 * hooks (all optional):
 *   onStartRace(), onResume(), onRestart(), onQuitToMenu()
 *   onSettingChanged({ quality, sound })
 *   getSettings() -> { quality, sound }   (used at creation; else localStorage)
 */
export function createMenu(hooks) {
  hooks = hooks || {};
  const fire = (name, ...a) => {
    if (typeof hooks[name] === "function") {
      try {
        hooks[name](...a);
      } catch (e) {
        /* a broken hook must never kill the UI */
        console.warn("[selene] hook", name, "threw:", e);
      }
    }
  };

  /* ---------- settings ---------- */
  function normalize(s) {
    s = s || {};
    return {
      quality: QUALITIES.includes(s.quality) ? s.quality : "HIGH",
      sound: typeof s.sound === "boolean" ? s.sound : true,
    };
  }
  function loadSettings() {
    if (typeof hooks.getSettings === "function") {
      const fromHook = normalize(hooks.getSettings());
      if (fromHook) return fromHook;
    }
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) return normalize(JSON.parse(raw));
    } catch (e) {}
    return { quality: "HIGH", sound: true };
  }
  const settings = loadSettings();
  function persist() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(settings));
    } catch (e) {}
    fire("onSettingChanged", { quality: settings.quality, sound: settings.sound });
  }
  function cycleQuality(dir) {
    let i = QUALITIES.indexOf(settings.quality);
    i = (i + dir + QUALITIES.length) % QUALITIES.length;
    settings.quality = QUALITIES[i];
    persist();
    refreshValues();
  }
  function toggleSound() {
    settings.sound = !settings.sound;
    persist();
    refreshValues();
  }

  /* ---------- audio (lazy, synthesized, no assets) ---------- */
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }
  function blip(kind) {
    if (!settings.sound) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const t0 = ctx.currentTime;
    if (kind === "confirm") {
      // quick two-tone rise 900 -> 1400 Hz over ~80ms
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(900, t0);
      osc.frequency.exponentialRampToValueAtTime(1400, t0 + 0.08);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.04, t0 + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.095);
      osc.connect(g).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.12);
    } else {
      // nav tick: 2.1kHz sine, 50ms, gain 0.035
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(2100, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.035, t0 + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05);
      osc.connect(g).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.07);
    }
  }

  /* ---------- navigation actions ---------- */
  function resume() {
    fire("onResume");
    showScreen("none");
  }
  function quitToMenu() {
    showCountdown(null); // a quit mid-countdown must not leave the numeral stuck
    fire("onQuitToMenu");
    showScreen("main");
  }
  function raceAgain() {
    if (typeof hooks.onRestart === "function") fire("onRestart");
    else fire("onStartRace");
  }

  /* ---------- quality labels + camera-control (hand-yoke) state ---------- */
  const QUALITY_AR = { HIGH: "عالية", MEDIUM: "متوسطة", LOW: "منخفضة" };
  const qualityLabel = (q) => QUALITY_AR[q] || q;

  // Camera hand-yoke control state, persisted separately. main.js owns the
  // tracker; the menu owns these settings and reflects live status (numHands).
  const CAM_KEY = "selene-camera";
  function loadCam() {
    try { return { enabled: false, deviceId: "", sensitivity: 1.0, preview: true, ...JSON.parse(localStorage.getItem(CAM_KEY) || "{}") }; }
    catch { return { enabled: false, deviceId: "", sensitivity: 1.0, preview: true }; }
  }
  const camState = loadCam();
  camState.numHands = 0;      // live hand count from the tracker
  camState.status = "متوقف";  // live status caption
  camState.devices = [];      // [{deviceId,label}]
  function persistCam() {
    try { localStorage.setItem(CAM_KEY, JSON.stringify({ enabled: camState.enabled, deviceId: camState.deviceId, sensitivity: camState.sensitivity, preview: camState.preview })); } catch (e) {}
    fire("onCameraSettingChanged", { enabled: camState.enabled, deviceId: camState.deviceId, sensitivity: camState.sensitivity, preview: camState.preview });
  }
  function toggleCam() { camState.enabled = !camState.enabled; persistCam(); refreshValues(); }
  function camDeviceLabel() {
    if (!camState.devices.length) return "تلقائي";
    const d = camState.devices.find((x) => x.deviceId === camState.deviceId) || camState.devices[0];
    const lbl = d.label || "كاميرا";
    return lbl.length > 16 ? lbl.slice(0, 15) + "…" : lbl;
  }
  function cycleCamDevice(dir) {
    if (!camState.devices.length) return;
    let i = Math.max(0, camState.devices.findIndex((x) => x.deviceId === camState.deviceId));
    i = (i + (dir > 0 ? 1 : -1) + camState.devices.length) % camState.devices.length;
    camState.deviceId = camState.devices[i].deviceId;
    persistCam(); refreshValues();
  }
  function cycleCamSens(dir) {
    camState.sensitivity = Math.max(0.5, Math.min(2.0, +(camState.sensitivity + (dir > 0 ? 0.1 : -0.1)).toFixed(1)));
    persistCam(); refreshValues();
  }

  /* ---------- screen configuration ---------- */
  // Each screen: `sub` = wordmark suffix, `footer` = bottom hint line.
  // An item's `ro()` returns { v, u, l } for the bottom-left digital
  // readout shown while that item sits at the needle (u = unit, l = caption).
  const pad2 = (n) => String(n).padStart(2, "0");
  const ESC_RO = { v: "Esc", l: "رجوع" };
  const screens = {
    main: {
      sub: "جائزة الليل القمري الكبرى",
      footer: "↑↓ اختيار   Enter تأكيد",
      items: [
        {
          label: "ابدأ السباق",
          action: () => fire("onStartRace"),
          ro: () =>
            lastResults && isFinite(lastResults.bestLap)
              ? { v: fmtTime(lastResults.bestLap), l: "أفضل لفة في الجلسة" }
              : { v: raceInfo.trackKm != null ? raceInfo.trackKm.toFixed(2) : "—", u: "كم", l: "حلبة بحر الأمطار" },
        },
        { label: "التحكم بالكاميرا", action: () => openScreen("camera", "main"), ro: () => ({ v: camState.enabled ? "مفعّل" : "متوقف", l: "مقود الكاميرا" }) },
        { label: "التحكم", action: () => openScreen("controls", "main"), ro: () => ({ v: "7", l: "مفاتيح التحكم" }) },
        { label: "الإعدادات", action: () => openScreen("settings", "main"), ro: () => ({ v: qualityLabel(settings.quality), l: "جودة الرسوم" }) },
      ],
    },
    controls: {
      sub: "إرشادات القيادة",
      footer: "Esc رجوع",
      rows: [
        ["تسارع / فرملة", "W · S  /  ↑ ↓"],
        ["التوجيه", "A · D  /  ← →"],
        ["دفع نيترو", "Shift"],
        ["فرملة اليد", "مسافة"],
        ["استخدام القوة", "Q / E"],
        ["إعادة السيارة", "R"],
        ["إيقاف مؤقت", "Esc"],
      ],
      note: "القوى الخارقة — ستة صناديق في كل صف على خط السباق · موزة / صاروخ / درع / توربو",
      items: [{ label: "رجوع", action: goBack, ro: () => ESC_RO }],
    },
    settings: {
      sub: "المرآب",
      footer: "↑↓ اختيار   ‹ › تعديل   Esc رجوع",
      items: [
        { label: "الجودة", value: true, get: () => qualityLabel(settings.quality), cycle: cycleQuality, ro: () => ({ v: qualityLabel(settings.quality), l: "جودة الرسوم" }) },
        { label: "الصوت", value: true, get: () => (settings.sound ? "تشغيل" : "إيقاف"), cycle: toggleSound, ro: () => ({ v: settings.sound ? "تشغيل" : "إيقاف", l: "الصوت" }) },
        { label: "رجوع", action: goBack, ro: () => ESC_RO },
      ],
    },
    camera: {
      sub: "مقود الكاميرا باليدين",
      footer: "↑↓ اختيار   ‹ › تعديل   Esc رجوع",
      note: "أمسك مقوداً وهمياً بكلتا يديك أمام الكاميرا · أدِر المقود للتوجيه · أنزل يديك للفرملة · ارفعهما للدفع · اقبض قبضة لاستخدام القوة",
      items: [
        { label: "تفعيل المقود", value: true, get: () => (camState.enabled ? "مفعّل" : "متوقف"), cycle: () => toggleCam(), ro: () => ({ v: camState.numHands >= 2 ? "يدان" : camState.numHands === 1 ? "يد" : (camState.enabled ? "ابحث" : "متوقف"), l: camState.status }) },
        { label: "الكاميرا", value: true, get: () => camDeviceLabel(), cycle: (d) => cycleCamDevice(d), ro: () => ({ v: camState.devices.length ? String(camState.devices.length) : "0", l: "كاميرات متاحة" }) },
        { label: "الحساسية", value: true, get: () => camState.sensitivity.toFixed(1) + "×", cycle: (d) => cycleCamSens(d), ro: () => ({ v: camState.sensitivity.toFixed(1) + "×", l: "حساسية التوجيه" }) },
        { label: "المعاينة", value: true, get: () => (camState.preview ? "تشغيل" : "إيقاف"), cycle: () => { camState.preview = !camState.preview; persistCam(); refreshValues(); }, ro: () => ({ v: camState.preview ? "تشغيل" : "إيقاف", l: "معاينة الكاميرا" }) },
        { label: "معايرة المركز", action: () => fire("onCameraCalibrate"), ro: () => ({ v: "⊹", l: "اجعل يديك في الوسط" }) },
        { label: "رجوع", action: goBack, ro: () => ESC_RO },
      ],
    },
    pause: {
      sub: "محطة الإصلاح",
      footer: "↑↓ اختيار   Enter تأكيد   Esc متابعة",
      items: [
        { label: "متابعة", action: resume, ro: () => ({ v: fmtTime(lastHud.clock), l: "زمن السباق" }) },
        { label: "إعادة السباق", action: () => fire("onRestart"), ro: () => ({ v: pad2(lastHud.lapsTotal || 3), l: "اللفات" }) },
        { label: "التحكم بالكاميرا", action: () => openScreen("camera", "pause"), ro: () => ({ v: camState.enabled ? "مفعّل" : "متوقف", l: "مقود الكاميرا" }) },
        { label: "التحكم", action: () => openScreen("controls", "pause"), ro: () => ({ v: "7", l: "مفاتيح التحكم" }) },
        { label: "الإعدادات", action: () => openScreen("settings", "pause"), ro: () => ({ v: qualityLabel(settings.quality), l: "جودة الرسوم" }) },
        { label: "الخروج للقائمة", action: quitToMenu, ro: () => ({ v: "القائمة", l: "إنهاء السباق" }) },
      ],
    },
    results: {
      sub: "انتهى السباق",
      footer: "↑↓ اختيار   Enter تأكيد",
      // زمن النهاية هو القراءة — لا يتبع الاختيار
      roFixed: () => ({ v: fmtTime(lastResults && lastResults.totalTime), l: "الزمن الكلي" }),
      items: [
        { label: "سباق جديد", action: raceAgain },
        { label: "الخروج للقائمة", action: quitToMenu },
      ],
    },
  };

  /* ---------- live data the readout draws on ---------- */
  // Track facts from main.js, a cache of the last HUD frame (shown on the
  // pause screen), and the last results payload (shown on main + results).
  const raceInfo = (() => {
    try {
      const r = typeof hooks.getRaceInfo === "function" ? hooks.getRaceInfo() : null;
      if (r && isFinite(r.trackKm)) return { trackKm: r.trackKm };
    } catch (e) {}
    return { trackKm: null };
  })();
  let lastHud = {};
  let lastResults = null;

  /* ---------- build DOM ---------- */
  let ui = document.getElementById("ui");
  if (!ui) {
    ui = mk("div");
    ui.id = "ui";
    document.body.appendChild(ui);
  }

  // letterbox bars
  const lbTop = mk("div", "letterbox letterbox-top");
  const lbBottom = mk("div", "letterbox letterbox-bottom");
  ui.appendChild(lbTop);
  ui.appendChild(lbBottom);

  // menu layer
  const menuLayer = mk("div", "menu-layer");
  ui.appendChild(menuLayer);

  const screenEls = {};
  const valueEls = {}; // per screen -> array of value span elements (parallel to items)
  const selIndex = {}; // per screen -> selected index

  function buildTicks(dial, n) {
    const last = (n - 1) * STEP;
    for (let a = -STEP; a <= last + STEP; a += STEP / 2) {
      const major = a % STEP === 0 && a >= 0 && a <= last;
      const t = mk("i", "tick" + (major ? " major" : ""));
      // tick sits on the ring, its outer end flush with the dial circle;
      // 180° = the leftmost point of the dial, where the needle lives,
      // and items run downward from it (CSS angles grow counterclockwise here)
      t.style.transform = `rotate(${180 - a}deg) translateX(calc(var(--dial-r) - 100%))`;
      dial.appendChild(t);
    }
  }

  function buildItems(name, cfg, dial) {
    valueEls[name] = [];
    cfg.items.forEach((it, i) => {
      const A = i * STEP;
      const btn = mk("button", "arc-item" + (it.value ? " item-value" : ""));
      btn.type = "button";
      btn.dataset.angle = A;
      const line = mk("span", "arc-line");
      const label = mk("span", "item-label");
      label.textContent = it.label;
      line.appendChild(label);
      if (it.value) {
        const val = mk("span", "item-val");
        const lc = mk("span", "chev");
        lc.textContent = "‹";
        const vt = mk("span", "vt");
        vt.textContent = it.get();
        const rc = mk("span", "chev");
        rc.textContent = "›";
        val.appendChild(lc);
        val.appendChild(vt);
        val.appendChild(rc);
        line.appendChild(val);
        valueEls[name][i] = vt;
        it._valEl = vt;
      }
      btn.addEventListener("mouseenter", () => {
        if (active !== name) return;
        if ((selIndex[name] || 0) !== i) blip("nav");
        setSelected(name, i);
      });
      btn.addEventListener("click", () => {
        if (active !== name) return;
        setSelected(name, i);
        confirmSelected();
        btn.blur(); // so Space can't re-trigger the click
      });
      btn.appendChild(line);
      dial.appendChild(btn);
    });
  }

  function buildScreen(name) {
    const cfg = screens[name];
    const sec = mk("section", "screen screen-" + name);
    sec.dataset.screen = name;

    // the fixed pointer the dial rotates the selected item into
    sec.appendChild(mk("div", "needle"));

    // bottom-left digital readout
    const ro = mk("div", "readout");
    const roNum = mk("div", "ro-num");
    roNum.appendChild(mk("span", "ro-v"));
    roNum.appendChild(mk("span", "ro-u"));
    ro.appendChild(roNum);
    ro.appendChild(mk("div", "ro-l"));
    sec.appendChild(ro);

    if (name === "results") {
      const body = mk("div", "results-body");
      const grid = mk("div", "stat-grid");
      const sPos = mk("div", "stat");
      sPos.innerHTML = '<span class="k">المركز</span><span class="v" data-res="position">—</span>';
      const sBest = mk("div", "stat");
      sBest.innerHTML = '<span class="k">أفضل لفة</span><span class="v" data-res="bestlap">—</span>';
      grid.appendChild(sPos);
      grid.appendChild(sBest);
      body.appendChild(grid);
      const laps = mk("div", "lap-times");
      laps.dataset.res = "laptimes";
      body.appendChild(laps);
      const standings = mk("div", "standings");
      standings.dataset.res = "standings";
      body.appendChild(standings);
      sec.appendChild(body);
    } else if (cfg.rows) {
      const rows = mk("div", "rows");
      cfg.rows.forEach(([k, v]) => {
        const r = mk("div", "row");
        const kk = mk("span", "k");
        kk.textContent = k;
        const vv = mk("span", "v");
        vv.textContent = v;
        r.appendChild(kk);
        r.appendChild(vv);
        rows.appendChild(r);
      });
      if (cfg.note) {
        const note = mk("div", "note");
        note.textContent = cfg.note;
        rows.appendChild(note);
      }
      sec.appendChild(rows);
    }

    // dial-based screens may also carry a guidance note (e.g. camera yoke)
    if (cfg.note && !cfg.rows) {
      const note = mk("div", "note note-dial");
      note.textContent = cfg.note;
      sec.appendChild(note);
    }

    const dial = mk("div", "dial");
    buildTicks(dial, cfg.items.length);
    buildItems(name, cfg, dial);
    sec.appendChild(dial);

    menuLayer.appendChild(sec);
    screenEls[name] = sec;
    selIndex[name] = 0;
  }

  ["main", "controls", "settings", "camera", "pause", "results"].forEach(buildScreen);

  // wordmark (top-left, small) + shared footer hint
  const wm = mk("div", "wordmark");
  wm.innerHTML =
    '<svg class="wm-gauge" viewBox="0 0 20 20" aria-hidden="true">' +
    '<circle class="ring" cx="10" cy="10" r="8.1"/>' +
    '<line class="hand" x1="10" y1="10" x2="14.7" y2="5.6"/>' +
    '<circle class="hub" cx="10" cy="10" r="1.3"/>' +
    "</svg>" +
    '<span class="wm-title">سباق القمر</span>' +
    '<span class="wm-sub"></span>';
  menuLayer.appendChild(wm);
  const wmSub = wm.querySelector(".wm-sub");
  const footer = mk("div", "footer");
  menuLayer.appendChild(footer);

  // HUD layer
  const hud = mk("div", "hud-layer");
  hud.innerHTML = `
    <div class="hud-top">
      <div class="pos" data-hud="pos">1/8</div>
      <div class="hud-clock" data-hud="clock">0:00.00</div>
      <div class="lap" data-hud="lap">لفة 1/3</div>
    </div>
    <div class="hud-standings" data-hud="standings"></div>
    <div class="hud-progress"><div class="hud-progress-fill" data-hud="progress"></div></div>
    <div class="hud-item hidden" data-hud="itemwrap">
      <canvas class="hud-item-glyph" data-hud="itemglyph"></canvas>
      <div class="hud-item-key">Q</div>
      <div class="hud-item-name" data-hud="itemname">—</div>
    </div>
    <div class="hud-speed">
      <div class="hud-speed-row">
        <div class="hud-speed-val" data-hud="speed">0</div>
        <div class="hud-speed-unit">كم/س</div>
      </div>
      <div class="hud-boost" data-hud="boostwrap"><div class="hud-boost-fill" data-hud="boost"></div></div>
    </div>
    <div class="hud-bottomleft">
      <canvas class="minimap" data-hud="minimap"></canvas>
      <div class="hud-hints" data-hud="hints">
        <span><b>Shift</b> دفع</span><span><b>Q·E</b> قوة</span><span><b>مسافة</b> فرملة</span><span><b>R</b> إعادة</span>
      </div>
    </div>`;
  ui.appendChild(hud);

  const hudEls = {};
  hud.querySelectorAll("[data-hud]").forEach((e) => (hudEls[e.dataset.hud] = e));

  // minimap canvas sizing (crisp on hi-dpi)
  const mmCanvas = hudEls.minimap;
  const MM = 150;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  mmCanvas.width = MM * dpr;
  mmCanvas.height = MM * dpr;
  const mmCtx = mmCanvas.getContext("2d");
  const trackCanvas = document.createElement("canvas");
  trackCanvas.width = MM * dpr;
  trackCanvas.height = MM * dpr;
  const trackCtx = trackCanvas.getContext("2d");
  let mmTransform = null;
  let mmTrackRef = null;

  // notice layer
  const noticeLayer = mk("div", "notice-layer");
  const cdEl = mk("div", "center-notice countdown");
  const alertEl = mk("div", "center-notice alert");
  noticeLayer.appendChild(cdEl);
  noticeLayer.appendChild(alertEl);
  ui.appendChild(noticeLayer);

  /* ---------- telemetry tape (right edge) ---------- */
  // A scrolling distance scale + speed band, driven by the camera's focus
  // car while the attract loop / results roll is running. Pure chrome: it
  // lives in the menu layer, so it fades out with the letterbox on race start.
  const tlm = mk("canvas", "telemetry");
  menuLayer.appendChild(tlm);
  const tlmCtx = tlm.getContext("2d");
  const TLM = { acc: 0, raw: 0, has: false, speed: 0, w: 0, h: 0 };
  const TLM_ACC = "#9fd4ff";
  const TLM_PXM = 0.55; // pixels per meter

  function drawTelemetry() {
    const c = tlmCtx, w = TLM.w, h = TLM.h;
    if (!w || !h) return;
    c.save();
    c.scale(dpr, dpr);
    c.clearRect(0, 0, w, h);
    const baseX = w - 26;
    const midY = h / 2;
    // distance tape: minor tick 20 m, mid 100 m, labeled major every 200 m
    const span = h / TLM_PXM;
    const v0 = Math.floor((TLM.acc - span / 2) / 20) * 20;
    const v1 = TLM.acc + span / 2;
    c.lineWidth = 1;
    c.textAlign = "right";
    c.textBaseline = "middle";
    for (let v = v0; v <= v1; v += 20) {
      const y = midY - (v - TLM.acc) * TLM_PXM;
      const major = v % 200 === 0;
      const mid = v % 100 === 0;
      c.strokeStyle = major || mid ? "rgba(226,238,250,0.42)" : "rgba(226,238,250,0.2)";
      c.beginPath();
      c.moveTo(baseX - (major ? 14 : mid ? 10 : 6), y + 0.5);
      c.lineTo(baseX, y + 0.5);
      c.stroke();
      if (major && v >= 0) {
        c.font = '9px "Geist Mono", ui-monospace, monospace';
        c.fillStyle = "rgba(226,238,250,0.5)";
        c.fillText((v / 1000).toFixed(1), baseX - 18, y + 0.5);
      }
    }
    // hairline the ticks hang from
    c.strokeStyle = "rgba(226,238,250,0.3)";
    c.beginPath(); c.moveTo(baseX + 0.5, 0); c.lineTo(baseX + 0.5, h); c.stroke();
    // speed band on the outer edge, 0..320 km/h from the bottom
    const k = Math.max(0, Math.min(1, TLM.speed / 320));
    c.fillStyle = "rgba(226,238,250,0.14)";
    c.fillRect(w - 2, 0, 2, h);
    c.fillStyle = TLM_ACC;
    c.fillRect(w - 2, h - k * h, 2, k * h);
    // center marker + live readout
    c.strokeStyle = TLM_ACC;
    c.beginPath(); c.moveTo(0, midY + 0.5); c.lineTo(baseX + 8, midY + 0.5); c.stroke();
    c.font = '300 17px "Geist Mono", ui-monospace, monospace';
    c.textAlign = "right";
    c.fillText(String(Math.max(0, Math.round(TLM.speed))), baseX - 10, midY - 14);
    c.font = '8px "Geist Mono", ui-monospace, monospace';
    c.fillStyle = "rgba(226,238,250,0.45)";
    c.fillText("كم/س", baseX - 10, midY + 14);
    // dissolve both ends of the tape
    c.globalCompositeOperation = "destination-in";
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(0.12, "rgba(0,0,0,1)");
    g.addColorStop(0.88, "rgba(0,0,0,1)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.restore();
  }

  function sizeTelemetry() {
    const r = tlm.getBoundingClientRect();
    TLM.w = r.width;
    TLM.h = r.height;
    tlm.width = Math.max(1, Math.round(r.width * dpr));
    tlm.height = Math.max(1, Math.round(r.height * dpr));
    drawTelemetry();
  }

  // dist wraps at wrapLen (arc position) — accumulate so the tape never jumps
  function setTelemetry(dist, speedKmh, wrapLen) {
    if (wrapLen && TLM.has) {
      let d = dist - TLM.raw;
      if (d > wrapLen / 2) d -= wrapLen;
      if (d < -wrapLen / 2) d += wrapLen;
      TLM.acc += d;
    } else {
      TLM.acc = dist || 0;
    }
    TLM.raw = dist || 0;
    TLM.has = true;
    TLM.speed = speedKmh || 0;
    if (active !== "none") drawTelemetry();
  }

  /* ---------- selection + confirm ---------- */
  function itemsOf(name) {
    return screens[name] ? screens[name].items : [];
  }
  function setSelected(name, idx) {
    selIndex[name] = idx;
    const sec = screenEls[name];
    // rotate the dial so item idx lands on the needle; labels stay level
    const phi = idx * STEP;
    sec.querySelector(".dial").style.transform = `rotate(${phi}deg)`;
    sec.querySelectorAll(".arc-item").forEach((b, i) => {
      const A = 180 - +b.dataset.angle;
      b.style.transform = `rotate(${A}deg) translateX(var(--dial-r)) rotate(${-A - phi}deg)`;
      b.classList.toggle("selected", i === idx);
    });
    sec.querySelectorAll(".tick.major").forEach((t, i) => t.classList.toggle("on", i === idx));
    updateReadout(name);
  }

  /* ---------- digital readout (bottom-left) ---------- */
  function updateReadout(name) {
    const cfg = screens[name];
    const sec = screenEls[name];
    if (!cfg || !sec) return;
    let r = null;
    if (cfg.roFixed) r = cfg.roFixed();
    else {
      const it = cfg.items[selIndex[name] || 0];
      if (it && it.ro) r = it.ro();
    }
    if (!r) return;
    const vEl = sec.querySelector(".ro-v");
    const changed = vEl.textContent !== String(r.v);
    vEl.textContent = r.v;
    sec.querySelector(".ro-u").textContent = r.u || "";
    sec.querySelector(".ro-l").textContent = r.l || "";
    if (changed) {
      const num = sec.querySelector(".ro-num");
      num.classList.remove("pulse");
      void num.offsetWidth;
      num.classList.add("pulse");
    }
  }
  function confirmSelected() {
    const items = itemsOf(active);
    const it = items[selIndex[active] || 0];
    if (!it) return;
    blip("confirm");
    if (it.value) it.cycle(+1);
    else if (it.action) it.action();
  }
  function moveSelection(delta) {
    const items = itemsOf(active);
    if (!items.length) return;
    let idx = selIndex[active] || 0;
    idx = (idx + delta + items.length) % items.length;
    setSelected(active, idx);
    blip("nav");
  }
  function cycleSelected(dir) {
    const items = itemsOf(active);
    const it = items[selIndex[active] || 0];
    if (it && it.value) {
      it.cycle(dir);
      blip("nav");
    }
  }

  /* ---------- value display refresh ---------- */
  function refreshValues() {
    Object.keys(valueEls).forEach((name) => {
      const arr = valueEls[name];
      screens[name].items.forEach((it, i) => {
        if (it.value && arr[i]) arr[i].textContent = it.get();
      });
    });
    Object.keys(screenEls).forEach(updateReadout);
  }

  /* ---------- screen switching ---------- */
  let active = "main";
  let navReturn = "main";
  let hintsTimer = null;

  function triggerStagger(sec) {
    const dial = sec.querySelector(".dial");
    if (!dial) return;
    dial.querySelectorAll(".tick").forEach((t, i) => (t.style.animationDelay = (i * 0.02).toFixed(3) + "s"));
    dial.querySelectorAll(".arc-line").forEach((l, i) => (l.style.animationDelay = (0.08 + i * 0.065).toFixed(3) + "s"));
    dial.classList.remove("stagger");
    void dial.offsetWidth; // reflow to restart the animation
    dial.classList.add("stagger");
  }

  function goBack() {
    if (active === "controls" || active === "settings" || active === "camera") openScreen(navReturn || "main");
    else if (active === "pause") resume();
  }

  function openScreen(name, returnTo) {
    if (returnTo) navReturn = returnTo;
    showScreen(name);
  }

  function showScreen(name) {
    if (name !== "none" && !screens[name]) name = "main";
    active = name;
    const playing = name === "none";
    ui.classList.toggle("playing", playing);

    if (playing) {
      Object.values(screenEls).forEach((s) => s.classList.remove("active"));
      hud.classList.remove("hidden");
      // fade the control hints ~8s after gameplay starts
      hudEls.hints.classList.remove("faded");
      clearTimeout(hintsTimer);
      hintsTimer = setTimeout(() => hudEls.hints.classList.add("faded"), 8000);
    } else {
      clearTimeout(hintsTimer);
      hudEls.hints.classList.remove("faded");
      wmSub.textContent = screens[name].sub || "";
      footer.textContent = screens[name].footer || "";
      Object.entries(screenEls).forEach(([key, el]) => {
        if (key === name) {
          el.classList.add("active");
          setSelected(name, 0);
          triggerStagger(el);
        } else {
          el.classList.remove("active");
        }
      });
    }
  }

  /* ---------- center notices ---------- */
  function pop(el) {
    el.style.transition = "none";
    el.classList.remove("show");
    void el.offsetWidth;
    el.style.transition = "";
    el.classList.add("show");
  }
  function showCountdown(text) {
    if (text === null || text === undefined) {
      cdEl.classList.remove("show");
      return;
    }
    cdEl.textContent = text;
    cdEl.classList.toggle("go", String(text) === "انطلق" || String(text).toUpperCase() === "GO");
    pop(cdEl);
  }
  let noticeTimer = null;
  function showNotice(text, ms) {
    alertEl.textContent = text;
    pop(alertEl);
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => alertEl.classList.remove("show"), ms || 1400);
  }

  /* ---------- results ---------- */
  function setResults(data) {
    data = data || {};
    lastResults = data;
    const sec = screenEls.results;
    sec.querySelector('[data-res="position"]').textContent =
      data.position != null ? `${data.position} / ${data.total}` : "—";
    sec.querySelector('[data-res="bestlap"]').textContent =
      data.bestLap != null ? fmtTime(data.bestLap) : "—";

    const lapsWrap = sec.querySelector('[data-res="laptimes"]');
    lapsWrap.innerHTML = "";
    (data.laps || []).forEach((lt, i) => {
      const c = mk("div", "lt");
      const k = mk("span", "k");
      k.textContent = "لفة " + (i + 1);
      const v = mk("span", "v");
      v.textContent = fmtTime(lt);
      c.appendChild(k);
      c.appendChild(v);
      lapsWrap.appendChild(c);
    });

    const stWrap = sec.querySelector('[data-res="standings"]');
    stWrap.innerHTML = "";
    (data.standings || []).forEach((s, i) => {
      const row = mk("div", "srow" + (s.isPlayer ? " player" : ""));
      const pos = mk("span", "pos");
      pos.textContent = String(i + 1);
      const name = mk("span", "name");
      name.textContent = s.name;
      const time = mk("span", "time");
      if (s.time != null) time.textContent = fmtTime(s.time);
      else if (s.gap != null) time.textContent = "+" + Number(s.gap).toFixed(2);
      else time.textContent = "—";
      row.appendChild(pos);
      row.appendChild(name);
      row.appendChild(time);
      stWrap.appendChild(row);
    });
  }

  /* ---------- power-up glyph ---------- */
  const glyphCanvas = hudEls.itemglyph;
  const GMM = 48;
  glyphCanvas.width = GMM * dpr;
  glyphCanvas.height = GMM * dpr;
  const gCtx = glyphCanvas.getContext("2d");
  let curItem = null;
  const ITEM_LABEL = { banana: "موزة", rocket: "صاروخ", shield: "درع", turbo: "توربو" };
  function drawGlyph(type) {
    const c = gCtx, s = GMM * dpr, m = s / 96;
    c.clearRect(0, 0, s, s);
    c.save();
    c.scale(m, m);
    c.lineCap = "round"; c.lineJoin = "round";
    if (type === "banana") {
      c.strokeStyle = "#ffe14d"; c.lineWidth = 10;
      c.beginPath(); c.arc(48, 44, 26, Math.PI * 0.15, Math.PI * 1.15); c.stroke();
      c.fillStyle = "#ffe14d";
      c.beginPath(); c.arc(30, 68, 5, 0, Math.PI * 2); c.fill();
    } else if (type === "rocket") {
      c.fillStyle = "#ff5544";
      c.beginPath(); c.moveTo(58, 20); c.lineTo(44, 52); c.lineTo(64, 56); c.closePath(); c.fill();
      c.fillStyle = "#eef5fc";
      c.fillRect(40, 50, 12, 22);
      c.fillStyle = "#72adf7";
      c.beginPath(); c.moveTo(42, 74); c.lineTo(48, 88); c.lineTo(54, 74); c.closePath(); c.fill();
    } else if (type === "shield") {
      c.strokeStyle = "#66ccff"; c.lineWidth = 7;
      c.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = Math.PI / 6 + i * Math.PI / 3;
        const x = 48 + Math.cos(a) * 26, y = 48 + Math.sin(a) * 26;
        i === 0 ? c.moveTo(x, y) : c.lineTo(x, y);
      }
      c.closePath(); c.stroke();
    } else if (type === "turbo") {
      c.strokeStyle = "#8fffd0"; c.lineWidth = 9;
      for (let k = 0; k < 2; k++) {
        const x = 26 + k * 22;
        c.beginPath(); c.moveTo(x, 30); c.lineTo(x + 20, 48); c.lineTo(x, 66); c.stroke();
      }
    }
    c.restore();
  }
  let rollTimer = null;
  function setHudItem(type) {
    if (type === curItem) return;
    const wasEmpty = !curItem;
    curItem = type;
    const wrap = hudEls.itemwrap;
    if (rollTimer) { clearInterval(rollTimer); rollTimer = null; }
    if (!type) { wrap.classList.add("hidden"); return; }
    wrap.classList.remove("hidden", "pop");
    void wrap.offsetWidth;
    if (wasEmpty) {
      // slot-machine roll: cycle glyphs fast, then settle on the real item
      const pool = Object.keys(ITEM_LABEL);
      let ticks = 0;
      hudEls.itemname.textContent = "· · ·";
      drawGlyph(pool[(Math.random() * pool.length) | 0]);
      rollTimer = setInterval(() => {
        ticks++;
        if (ticks >= 9 || curItem !== type) {
          clearInterval(rollTimer); rollTimer = null;
          if (curItem === type) {
            drawGlyph(type);
            hudEls.itemname.textContent = ITEM_LABEL[type] || "—";
            wrap.classList.remove("pop");
            void wrap.offsetWidth;
            wrap.classList.add("pop");
          }
          return;
        }
        drawGlyph(pool[ticks % pool.length]);
      }, 75);
    } else {
      drawGlyph(type);
      hudEls.itemname.textContent = ITEM_LABEL[type] || "—";
      wrap.classList.add("pop");
    }
  }

  /* ---------- HUD ---------- */
  function updateHud(s) {
    s = s || {};
    Object.assign(lastHud, s); // pause-screen readout draws on this cache
    if (s.visible === false) hud.classList.add("hidden");
    else hud.classList.remove("hidden");

    if (s.speedKmh != null) hudEls.speed.textContent = String(Math.max(0, Math.round(s.speedKmh)));
    if (s.clock != null) hudEls.clock.textContent = fmtTime(s.clock);
    if (s.position != null && s.total != null) hudEls.pos.textContent = `${s.position}/${s.total}`;
    if (s.lap != null && s.lapsTotal != null) hudEls.lap.textContent = `لفة ${s.lap}/${s.lapsTotal}`;
    if (s.item !== undefined) setHudItem(s.item);
    if (s.standings) {
      hudEls.standings.style.display = s.standings.length ? '' : 'none';
      hudEls.standings.innerHTML = s.standings.map((r, i) =>
        `<div class="stand-row${r.me ? " me" : ""}"><span class="pos">${i + 1}</span><i style="background:${r.color}"></i><span>${r.name}</span><span class="lapinfo">${r.finished ? "🏁" : "ل" + r.lap}</span></div>`,
      ).join("");
    }

    if (s.raceProgress != null) {
      const p = Math.max(0, Math.min(1, s.raceProgress));
      hudEls.progress.style.height = (p * 100).toFixed(1) + "%";
    }
    if (s.boost != null) {
      const b = Math.max(0, Math.min(1, s.boost));
      hudEls.boost.style.transform = `scaleX(${b.toFixed(3)})`;
      hudEls.boostwrap.classList.toggle("empty", b <= 0.001);
    }
  }

  /* ---------- minimap ---------- */
  function buildTransform(points) {
    let minX = Infinity,
      maxX = -Infinity,
      minZ = Infinity,
      maxZ = -Infinity;
    points.forEach((p) => {
      const x = p[0],
        z = p[1];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    });
    const pad = 16 * dpr;
    const w = MM * dpr,
      h = MM * dpr;
    const spanX = maxX - minX || 1;
    const spanZ = maxZ - minZ || 1;
    const scale = Math.min((w - 2 * pad) / spanX, (h - 2 * pad) / spanZ);
    const usedW = spanX * scale,
      usedH = spanZ * scale;
    const offX = (w - usedW) / 2;
    const offZ = (h - usedH) / 2;
    mmTransform = {
      px: (x) => offX + (x - minX) * scale,
      pz: (z) => h - (offZ + (z - minZ) * scale), // flip Z so "forward" reads as up
    };
  }

  function cacheTrack(track) {
    buildTransform(track);
    const c = trackCtx;
    c.clearRect(0, 0, trackCanvas.width, trackCanvas.height);
    c.lineJoin = "round";
    c.lineCap = "round";
    c.strokeStyle = "rgba(226,238,250,0.34)";
    c.lineWidth = 2 * dpr;
    c.beginPath();
    track.forEach((p, i) => {
      const x = mmTransform.px(p[0]),
        y = mmTransform.pz(p[1]);
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    });
    c.closePath(); // it's a circuit
    c.stroke();
    // start line
    const a = track[0],
      b = track[1] || track[0];
    const ax = mmTransform.px(a[0]),
      ay = mmTransform.pz(a[1]);
    const bx = mmTransform.px(b[0]),
      by = mmTransform.pz(b[1]);
    const ang = Math.atan2(by - ay, bx - ax) + Math.PI / 2;
    const len = 7 * dpr;
    c.strokeStyle = "rgba(159, 212, 255, 0.9)";
    c.lineWidth = 2 * dpr;
    c.beginPath();
    c.moveTo(ax + Math.cos(ang) * len, ay + Math.sin(ang) * len);
    c.lineTo(ax - Math.cos(ang) * len, ay - Math.sin(ang) * len);
    c.stroke();
  }

  function setMinimap(data) {
    if (!data) return;
    const track = data.track;
    const cars = data.cars || [];
    if (track && track.length && track !== mmTrackRef) {
      mmTrackRef = track;
      cacheTrack(track);
    } else if (!mmTransform && cars.length) {
      buildTransform(cars.map((c) => [c.x, c.z]));
    }
    const c = mmCtx;
    c.clearRect(0, 0, mmCanvas.width, mmCanvas.height);
    if (trackCanvas.width) c.drawImage(trackCanvas, 0, 0);
    if (!mmTransform) return;
    cars.forEach((car) => {
      const x = mmTransform.px(car.x),
        y = mmTransform.pz(car.z);
      if (car.isPlayer) {
        c.beginPath();
        c.strokeStyle = "rgba(159, 212, 255, 0.55)";
        c.lineWidth = 1.5 * dpr;
        c.arc(x, y, 6 * dpr, 0, Math.PI * 2);
        c.stroke();
        c.beginPath();
        c.fillStyle = "#9fd4ff";
        c.arc(x, y, 3 * dpr, 0, Math.PI * 2);
        c.fill();
      } else {
        c.beginPath();
        c.fillStyle = car.color || "#eef5fc";
        c.arc(x, y, 2.6 * dpr, 0, Math.PI * 2);
        c.fill();
      }
    });
  }

  /* ---------- keyboard ---------- */
  function onKey(e) {
    if (active === "none") return; // gameplay input handled elsewhere (main.js owns it)
    const k = e.key;
    let handled = true;
    if (k === "ArrowUp" || k === "w" || k === "W") {
      moveSelection(-1);
    } else if (k === "ArrowDown" || k === "s" || k === "S") {
      moveSelection(1);
    } else if (k === "ArrowLeft") {
      cycleSelected(-1);
    } else if (k === "ArrowRight") {
      cycleSelected(1);
    } else if (k === "Enter" || k === " " || k === "Spacebar") {
      confirmSelected();
    } else if (k === "Escape") {
      goBack();
    } else {
      handled = false;
    }
    if (handled) {
      // The menu owns input while a screen is active: consume the key so it
      // can't leak into the game (main.js has a global Escape/keys handler).
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }

  // unlock audio on the very first gesture
  function firstGesture() {
    ensureAudio();
    window.removeEventListener("pointerdown", firstGesture);
    window.removeEventListener("keydown", firstGesture);
  }

  window.addEventListener("keydown", onKey);
  window.addEventListener("pointerdown", firstGesture);
  window.addEventListener("keydown", firstGesture);
  window.addEventListener("resize", sizeTelemetry);

  /* ---------- init ---------- */
  refreshValues();
  showScreen("main");
  sizeTelemetry();

  /* ---------- public API ---------- */
  return {
    showScreen,
    showCountdown,
    showNotice,
    setResults,
    updateHud,
    setMinimap,
    setTelemetry,
    currentScreen: () => active,
    blip,
    // camera hand-yoke integration seam (main.js owns the tracker)
    getCameraSettings: () => ({ enabled: camState.enabled, deviceId: camState.deviceId, sensitivity: camState.sensitivity, preview: camState.preview }),
    setCameraStatus(info) {
      info = info || {};
      if (typeof info.numHands === "number") camState.numHands = info.numHands;
      if (typeof info.status === "string") camState.status = info.status;
      if (Array.isArray(info.devices) && info.devices.length) camState.devices = info.devices;
      // NOTE: camState.enabled is owned by the toggle (persistCam), never by
      // the tracker's transient running state — otherwise it flickers off
      // while the model loads.
      // reflect live values if the camera screen is open
      if (active === "camera") { refreshValues(); updateReadout("camera"); }
    },
    destroy() {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", firstGesture);
      window.removeEventListener("keydown", firstGesture);
      window.removeEventListener("resize", sizeTelemetry);
      clearTimeout(hintsTimer);
      clearTimeout(noticeTimer);
      if (audioCtx) audioCtx.close();
      ui.innerHTML = "";
    },
  };
}
