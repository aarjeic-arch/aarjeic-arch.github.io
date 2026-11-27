/* ============================================================
   سباق القمر — handcam.js
   مقود القيادة باليدين عبر الكاميرا.
   المحرّك: MediaPipe Tasks Vision — HandLandmarker (مُضمّن محليًا).
   يحوّل حركة اليدين إلى دخل قيادة:
     • إدارة المقود (ميل اليدين)           → توجيه يمين/يسار
     • رفع اليدين فوق المركز                → دفع نيترو + تسارع كامل
     • إنزال اليدين تحت المركز              → فرملة
     • وضع عادي (يدان ممسكتان)             → تسارع تلقائي
     • قبض قبضة                            → استخدام القوة الخارقة
   يرسم معاينة حيّة (صورة الكاميرا + هيكل اليدين + مقود هولوغرامي).

   ملاحظات متانة:
     - Tasks Vision يعمل على Chromium الحديث (على عكس حلّ Hands القديم الذي كان
       يُجهِض WASM على إصدارات Chromium الجديدة).
     - detectForVideo متزامن ويُعيد 21 نقطة لكل يد (نفس طوبولوجيا الحل القديم).
     - لا نبتلع الأخطاء: تُسجَّل وتُعرَض في الحالة وفي getDebug().
     - فيديو الالتقاط يبقى حيًّا حتى عند إيقاف المعاينة (opacity لا display:none).
     - مراقِب يرصد توقّف النتائج ويبلّغ عنه.
   ============================================================ */

const TV = 'assets/tasks-vision/';     // مسار نسبي من جذر الصفحة

const CONNECTIONS = [
  [0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],
  [9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17],
];

export function createHandYoke({ onStatus } = {}) {
  let landmarker = null, video = null, stream = null, raf = 0, running = false;
  let modelLoaded = false, deviceId = '', sensitivity = 1.0, preview = true;
  let centerY = 0.5;            // معايرة الوسط العمودي
  let devices = [];
  let lastFistEdge = 0;         // منع تكرار استخدام القوة
  let delegate = '';            // GPU / CPU (تشخيص)

  // عدّادات تشخيص
  const dbg = { framesSent: 0, results: 0, lastResultAt: 0, lastErr: '', started: 0, warned: false };

  // دخل القيادة المُصفّى
  const input = {
    active: false, steer: 0, throttle: 0, brake: 0, boost: false, handbrake: false, useItem: false,
    numHands: 0, wheelDeg: 0, status: 'متوقف',
  };
  let smoothSteer = 0, smoothVert = 0;
  let hintHands = [];           // آخر إطار يدين للرسم

  /* ---------- preview overlay DOM ---------- */
  const panel = document.createElement('div');
  panel.className = 'handcam hidden';
  panel.innerHTML = `
    <div class="handcam-head"><span class="handcam-dot"></span><span class="handcam-title">مقود الكاميرا</span></div>
    <div class="handcam-body">
      <video class="handcam-video" playsinline autoplay muted></video>
      <canvas class="handcam-canvas" width="240" height="180"></canvas>
      <div class="handcam-status">أظهر يديك للكاميرا</div>
    </div>`;
  document.body.appendChild(panel);
  const vEl = panel.querySelector('.handcam-video');
  const cEl = panel.querySelector('.handcam-canvas');
  const sEl = panel.querySelector('.handcam-status');
  const ctx = cEl.getContext('2d');

  function reflectPreview() {
    panel.classList.toggle('hidden', !running);
    panel.classList.toggle('compact', running && !preview);
  }

  function emitStatus() {
    if (onStatus) onStatus({ numHands: input.numHands, status: input.status, devices, enabled: running });
  }

  async function enumerate() {
    try {
      const list = await navigator.mediaDevices.enumerateDevices();
      devices = list.filter(d => d.kind === 'videoinput').map((d, i) => ({ deviceId: d.deviceId, label: d.label || ('كاميرا ' + (i + 1)) }));
    } catch { devices = []; }
    return devices;
  }

  const isVirtual = (l) => /virtual|obs|ndi|droidcam|iriun|snap ?cam|manycam|xsplit|avatar|screen|capture card|elgato|dummy/i.test(l || '');

  async function loadModel() {
    if (modelLoaded && landmarker) return true;
    const base = document.baseURI;
    const bundleURL = new URL(TV + 'vision_bundle.mjs', base).href;
    const wasmURL = new URL(TV + 'wasm', base).href;
    const modelURL = new URL(TV + 'hand_landmarker.task', base).href;
    let mod;
    try { mod = await import(bundleURL); }
    catch (e) { dbg.lastErr = 'import: ' + (e && e.message || e); console.error('[handcam] فشل تحميل حزمة Tasks Vision:', e); throw e; }
    const { HandLandmarker, FilesetResolver } = mod;
    const fileset = await FilesetResolver.forVisionTasks(wasmURL);
    const opts = (del) => ({
      baseOptions: { modelAssetPath: modelURL, delegate: del },
      numHands: 2, runningMode: 'VIDEO',
      minHandDetectionConfidence: 0.5, minHandPresenceConfidence: 0.5, minTrackingConfidence: 0.5,
    });
    try {
      landmarker = await HandLandmarker.createFromOptions(fileset, opts('GPU'));
      delegate = 'GPU';
    } catch (eGpu) {
      console.warn('[handcam] تعذّر تفويض GPU، التحويل إلى CPU:', eGpu);
      landmarker = await HandLandmarker.createFromOptions(fileset, opts('CPU'));
      delegate = 'CPU';
    }
    modelLoaded = true;
    return true;
  }

  async function openStream(id) {
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    const vc = id ? { deviceId: { exact: id }, width: { ideal: 640 }, height: { ideal: 480 } }
                  : { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } };
    stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: vc });
    video = vEl;
    video.srcObject = stream;
    await video.play().catch(() => {});
    const t0 = performance.now();
    while (video.videoWidth === 0 && performance.now() - t0 < 3000) {
      await new Promise(r => setTimeout(r, 60));
    }
  }

  async function start() {
    if (running) return true;
    input.status = 'جارِ تحميل متتبّع اليد…'; emitStatus();
    dbg.framesSent = 0; dbg.results = 0; dbg.lastResultAt = 0; dbg.lastErr = ''; dbg.warned = false;
    try {
      await loadModel();
      await openStream(deviceId || null);
      await enumerate();
      // فضّل كاميرا حقيقية إن كان المختار افتراضيًا
      if (!deviceId) {
        const cur = stream?.getVideoTracks()[0]?.getSettings?.().deviceId;
        const curCam = devices.find(d => d.deviceId === cur);
        if ((!curCam || isVirtual(curCam.label))) {
          const real = devices.find(d => !isVirtual(d.label));
          if (real && real.deviceId !== cur) { deviceId = real.deviceId; await openStream(deviceId); }
        }
      }
      running = true;
      dbg.started = performance.now();
      input.status = 'أظهر يديك للكاميرا';
      reflectPreview();
      pump();
      emitStatus();
      return true;
    } catch (e) {
      running = false;
      dbg.lastErr = dbg.lastErr || String(e && e.message || e);
      input.status = 'تعذّر تشغيل الكاميرا: ' + (e && e.name === 'NotAllowedError' ? 'الإذن مرفوض' : (dbg.lastErr || 'خطأ'));
      input.active = false;
      console.error('[handcam] فشل البدء:', e);
      reflectPreview();
      emitStatus();
      return false;
    }
  }

  function stop() {
    running = false;
    cancelAnimationFrame(raf);
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    if (video) video.srcObject = null;
    input.active = false; input.numHands = 0; input.throttle = 0; input.brake = 0; input.boost = false; input.useItem = false;
    input.status = 'متوقف';
    reflectPreview();
    emitStatus();
  }

  let lastTs = -1;
  const pump = () => {
    if (!running || !video) return;
    if (landmarker && video.readyState >= 2 && video.videoWidth > 0) {
      let ts = performance.now();
      if (ts <= lastTs) ts = lastTs + 1;   // يجب أن يتزايد الطابع الزمني
      lastTs = ts;
      try {
        const res = landmarker.detectForVideo(video, ts);
        dbg.framesSent++;
        onResults({ multiHandLandmarks: (res && res.landmarks) || [] });
      } catch (e) {
        dbg.lastErr = 'detect: ' + (e && e.message || e);
        console.error('[handcam] خطأ كشف اليد:', e);
      }
    }
    // مراقِب: أُرسلت إطارات لكن لا نتائج بعد ~4 ثوانٍ
    if (running && !dbg.warned && dbg.framesSent > 15 && dbg.results === 0 && performance.now() - dbg.started > 4000) {
      dbg.warned = true;
      input.status = 'الكاميرا تعمل لكن تعذّر رصد اليدين — جرّب إضاءة أفضل أو كاميرا أخرى';
      console.warn('[handcam] لا نتائج رغم إرسال', dbg.framesSent, 'إطار. آخر خطأ:', dbg.lastErr || 'لا يوجد');
      emitStatus();
    }
    if (running) raf = requestAnimationFrame(pump);
  };

  function computeHand(lms) {
    const cx = 1 - (lms[0].x + lms[5].x + lms[17].x) / 3; // مرآة
    const cy = (lms[0].y + lms[5].y + lms[17].y) / 3;
    const wrist = lms[0], midMcp = lms[9];
    const palm = Math.hypot(midMcp.x - wrist.x, midMcp.y - wrist.y) + 1e-5;
    let avg = 0;
    for (const i of [8,12,16,20]) avg += Math.hypot(lms[i].x - wrist.x, lms[i].y - wrist.y);
    avg /= 4;
    const isFist = (avg / palm) < 1.45;
    return { cx, cy, isFist, lms };
  }

  function onResults(r) {
    dbg.results++; dbg.lastResultAt = performance.now();
    const raw = r.multiHandLandmarks || [];
    const hs = raw.map(computeHand);
    hintHands = hs;
    input.numHands = hs.length;

    let steer = 0, vert = 0, fist = false, wheelDeg = 0;
    if (hs.length >= 2) {
      const s = [...hs].sort((a, b) => a.cx - b.cx);
      const L = s[0], R = s[1];
      const ang = Math.atan2(R.cy - L.cy, R.cx - L.cx);
      wheelDeg = ang * 180 / Math.PI;
      steer = Math.max(-1, Math.min(1, -(ang / (Math.PI / 4))));      // إدارة المقود
      vert = ((L.cy + R.cy) / 2) - centerY;                            // + للأسفل
      fist = L.isFist || R.isFist;
      input.status = 'أمسك المقود — أدِر، ارفع للدفع، أنزل للفرملة';
    } else if (hs.length === 1) {
      const h = hs[0];
      steer = Math.max(-1, Math.min(1, (0.5 - h.cx) * 2.4));
      vert = h.cy - centerY;
      fist = h.isFist;
      input.status = 'أظهر يدك الأخرى لإمساك المقود';
    } else {
      input.status = running ? 'أظهر يديك للكاميرا' : 'متوقف';
    }

    // تنعيم
    smoothSteer = smoothSteer * 0.6 + steer * 0.4;
    smoothVert = smoothVert * 0.7 + vert * 0.3;
    const active = hs.length >= 1;

    input.active = active;
    input.steer = Math.max(-1, Math.min(1, smoothSteer * sensitivity));
    input.wheelDeg = +wheelDeg.toFixed(1);

    // عمودي → تسارع/فرملة/دفع
    if (active) {
      if (smoothVert < -0.07) { input.throttle = 1; input.boost = true; input.brake = 0; }
      else if (smoothVert > 0.12) { input.throttle = 0; input.boost = false; input.brake = Math.min(1, (smoothVert - 0.12) * 4); }
      else { input.throttle = 1; input.boost = false; input.brake = 0; }
    } else {
      input.throttle = 0; input.boost = false; input.brake = 0;
    }
    input.handbrake = false;

    // قبضة → استخدام القوة (edge، مع فترة سماح)
    const now = performance.now();
    if (fist && (now - lastFistEdge) > 650) { input.useItem = true; lastFistEdge = now; }
    else input.useItem = false;

    if (preview) drawPreview(fist);
    emitStatus();
  }

  function drawPreview(firing) {
    const W = cEl.width, H = cEl.height;
    ctx.clearRect(0, 0, W, H);
    // ارسم صورة الكاميرا (معكوسة) خلف الهيكل كي يرى المستخدم يده فعلًا
    if (video && video.videoWidth > 0) {
      ctx.save();
      ctx.translate(W, 0); ctx.scale(-1, 1);
      try { ctx.drawImage(video, 0, 0, W, H); } catch {}
      ctx.restore();
      ctx.fillStyle = 'rgba(6,11,20,0.28)'; ctx.fillRect(0, 0, W, H);
    }
    const accent = firing ? '#ffcf4a' : '#9fd4ff';
    for (const hand of hintHands) {
      ctx.strokeStyle = firing ? 'rgba(255,207,74,0.9)' : 'rgba(159,212,255,0.9)';
      ctx.lineWidth = 2.4;
      for (const [a, b] of CONNECTIONS) {
        const la = hand.lms[a], lb = hand.lms[b];
        ctx.beginPath();
        ctx.moveTo((1 - la.x) * W, la.y * H);
        ctx.lineTo((1 - lb.x) * W, lb.y * H);
        ctx.stroke();
      }
      for (const l of hand.lms) {
        ctx.beginPath(); ctx.arc((1 - l.x) * W, l.y * H, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = hand.isFist ? '#ffe14d' : '#cfe9ff'; ctx.fill();
      }
    }
    if (hintHands.length >= 2) {
      const s = [...hintHands].sort((a, b) => a.cx - b.cx);
      const L = s[0], R = s[1];
      const Lx = L.cx * W, Ly = L.cy * H, Rx = R.cx * W, Ry = R.cy * H;
      const mx = (Lx + Rx) / 2, my = (Ly + Ry) / 2;
      const rad = Math.max(20, Math.hypot(Rx - Lx, Ry - Ly) / 2);
      const ang = Math.atan2(Ry - Ly, Rx - Lx);
      ctx.save(); ctx.translate(mx, my); ctx.rotate(ang);
      ctx.strokeStyle = accent; ctx.lineWidth = 3; ctx.shadowColor = accent; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-rad, 0); ctx.lineTo(rad, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -rad * 0.5); ctx.lineTo(0, -rad); ctx.stroke();
      ctx.restore();
    }
    sEl.textContent = input.numHands >= 2 ? 'يدان ●●' : input.numHands === 1 ? 'يد ●' : input.status;
    sEl.style.color = input.numHands >= 2 ? '#8fffd0' : input.numHands === 1 ? '#ffcf4a' : 'rgba(226,238,250,0.6)';
  }

  return {
    el: panel,
    start, stop,
    isRunning: () => running,
    getInput: () => input,
    getDebug: () => ({ ...dbg, delegate, ageMs: dbg.lastResultAt ? Math.round(performance.now() - dbg.lastResultAt) : -1,
                       videoW: video ? video.videoWidth : 0, readyState: video ? video.readyState : -1 }),
    listDevices: enumerate,
    setDevice(id) { deviceId = id || ''; if (running) openStream(deviceId || null).catch(() => {}); },
    setSensitivity(s) { sensitivity = Math.max(0.3, Math.min(2.5, s || 1)); },
    setPreview(p) { preview = !!p; reflectPreview(); if (!preview) ctx.clearRect(0, 0, cEl.width, cEl.height); },
    calibrate() {
      if (hintHands.length) centerY = hintHands.reduce((a, h) => a + h.cy, 0) / hintHands.length;
      else centerY = 0.5;
    },
    // اختبار (محاكاة يدين دون كاميرا): ax/ay/bx/by بإحداثيات معيارية، fist قبضة
    simulate(ax = 0.35, ay = 0.5, bx = 0.65, by = 0.5, fist = false) {
      const mk = (cx, cy, f) => {
        const lms = [];
        for (let i = 0; i < 21; i++) lms.push({ x: cx + Math.cos(i) * (f ? 0.03 : 0.08), y: cy + Math.sin(i) * (f ? 0.03 : 0.08), z: 0 });
        lms[0] = { x: cx, y: cy + 0.08, z: 0 };
        lms[9] = { x: cx, y: cy, z: 0 };
        lms[5] = { x: cx - 0.04, y: cy + 0.02, z: 0 };
        lms[17] = { x: cx + 0.04, y: cy + 0.02, z: 0 };
        [8, 12, 16, 20].forEach((t, k) => { lms[t] = { x: cx + (k - 1.5) * 0.02, y: f ? cy + 0.02 : cy - 0.14, z: 0 }; });
        return lms;
      };
      onResults({ multiHandLandmarks: [mk(1 - ax, ay, fist), mk(1 - bx, by, fist)] });
    },
  };
}
