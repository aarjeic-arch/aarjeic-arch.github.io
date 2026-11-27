/* The SARMAD Diwan Orbital — Three.js scene (offline). */
'use strict';

const CHAPTER_ACCENTS = [
  0xe7c873, 0x8fb6ff, 0xb98cff, 0xff8a7a, 0xff9fc6,
  0x7fe0c6, 0x9de07f, 0x7ad1ff, 0xf4c24e, 0xcba6ff
];

function meterColor(meter) {
  if (!meter) return 0x8be0b0;
  if (meter.indexOf('المجد السرمدي') !== -1 || meter.indexOf('المجد السَّرمَدي') !== -1)
    return 0xff4d6d;                                       // بحر المجد السرمدي — the signature crimson star
  if (meter.indexOf('نثر') === 0 || meter.indexOf('نَثر') === 0) return 0x7a8cff;  // نثر موزون — indigo
  if (meter.indexOf('عامّي') !== -1 || meter.indexOf('عامي') !== -1 || meter.indexOf('العاميّة') !== -1)
    return 0x6fe0a0;                                       // عاميّة — warm green
  if (meter.indexOf('الكامل') === 0) return 0xe7c873;      // gold
  if (meter.indexOf('البسيط') === 0) return 0x6fb0ff;      // blue
  if (meter.indexOf('نظم') === 0) return 0xc9b6ff;         // free verse — starry violet
  if (meter.indexOf('الوافر') === 0) return 0xff9f6f;
  if (meter.indexOf('المتقارب') === 0) return 0x7fe0c6;
  if (meter.indexOf('المتدارَك') === 0 || meter.indexOf('الخَبَب') === 0) return 0xffd36f;
  if (meter.indexOf('الطويل') === 0) return 0x9db4ff;
  return 0x8be0b0;                                         // other meters
}

const AR_DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
function arNum(n) {
  return String(n).split('').map(d => (d >= '0' && d <= '9') ? AR_DIGITS[+d] : d).join('');
}

function getData() {
  try {
    if (window.NoumaBridge && window.NoumaBridge.getDiwanJson) {
      return JSON.parse(window.NoumaBridge.getDiwanJson());
    }
  } catch (e) {}
  return null;
}

let scene, camera, renderer, controls, raycaster, pointer;
let nodeMeshes = [];          // all poem node meshes
let chapterCores = [];
let laser = null;             // active rhyme laser Line
let laserNodes = [];
let activeRhyme = null;
let diwan = null;
let clock;

function initScene() {
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05060f, 0.0019);

  camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.5, 2000);
  camera.position.set(0, 60, 230);

  renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.6;
  controls.zoomSpeed = 0.9;
  controls.enablePan = false;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.35;
  controls.minDistance = 40;
  controls.maxDistance = 520;

  raycaster = new THREE.Raycaster();
  pointer = new THREE.Vector2();
  clock = new THREE.Clock();

  // ambient + core light
  scene.add(new THREE.AmbientLight(0x404a7a, 1.2));
  const p = new THREE.PointLight(0xffffff, 0.7, 0);
  p.position.set(0, 0, 0);
  scene.add(p);

  addStarfield();
}

function addStarfield() {
  const N = 1400;
  const g = new THREE.BufferGeometry();
  const pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r = 600 + Math.random() * 700;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    pos[i*3]   = r * Math.sin(ph) * Math.cos(th);
    pos[i*3+1] = r * Math.sin(ph) * Math.sin(th);
    pos[i*3+2] = r * Math.cos(ph);
  }
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ color: 0x9fb0ff, size: 1.6, sizeAttenuation: true,
    transparent: true, opacity: 0.8 });
  scene.add(new THREE.Points(g, m));
}

function makeTextSprite(text, hexColor, scale) {
  const pad = 16, font = 44;
  const cv = document.createElement('canvas');
  const ctx = cv.getContext('2d');
  ctx.font = font + "px Aref, Amiri, serif";
  const w = Math.min(ctx.measureText(text).width + pad * 2, 900);
  cv.width = w; cv.height = font + pad * 2;
  const c2 = cv.getContext('2d');
  c2.font = font + "px Aref, Amiri, serif";
  c2.textBaseline = 'middle';
  c2.textAlign = 'center';
  c2.shadowColor = 'rgba(0,0,0,0.8)'; c2.shadowBlur = 8;
  c2.fillStyle = '#' + hexColor.toString(16).padStart(6, '0');
  c2.fillText(text, cv.width / 2, cv.height / 2);
  const tex = new THREE.CanvasTexture(cv);
  tex.minFilter = THREE.LinearFilter;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sp = new THREE.Sprite(mat);
  const aspect = cv.width / cv.height;
  sp.scale.set(scale * aspect, scale, 1);
  return sp;
}

function glowSprite(hexColor, size) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  const hex = '#' + hexColor.toString(16).padStart(6, '0');
  g.addColorStop(0, hex);
  g.addColorStop(0.25, hex);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(size, size, 1);
  return sp;
}

function randomBasis() {
  const n = new THREE.Vector3(Math.random()*2-1, Math.random()*2-1, Math.random()*2-1).normalize();
  let u = new THREE.Vector3(0,1,0);
  if (Math.abs(n.y) > 0.9) u.set(1,0,0);
  u = u.clone().sub(n.clone().multiplyScalar(u.dot(n))).normalize();
  const v = new THREE.Vector3().crossVectors(n, u).normalize();
  return [u, v];
}

const nodeGeo = new THREE.IcosahedronGeometry(1, 0);

function buildDiwan() {
  const chapters = diwan.chapters;
  const RC = 130;
  const N = chapters.length;
  const off = 2 / N;
  const inc = Math.PI * (3 - Math.sqrt(5));
  chapters.forEach((chap, ci) => {
    const y = ci * off - 1 + off / 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = ci * inc;
    const center = new THREE.Vector3(Math.cos(phi) * r, y, Math.sin(phi) * r).multiplyScalar(RC);
    const accent = CHAPTER_ACCENTS[ci % CHAPTER_ACCENTS.length];

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(5, 1),
      new THREE.MeshBasicMaterial({ color: accent })
    );
    core.position.copy(center);
    core.userData = { type: 'chapter', ci: ci };
    scene.add(core);
    core.add(glowSprite(accent, 28));
    chapterCores.push(core);

    const label = makeTextSprite(chap.title, accent, 12);
    label.position.copy(center).add(new THREE.Vector3(0, 11, 0));
    scene.add(label);

    chap.poems.forEach((poem, pi) => {
      const col = meterColor(poem.meter);
      const mesh = new THREE.Mesh(nodeGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true }));
      const R = 12 + (pi % 9) * 2.2 + Math.random() * 3;
      const [u, v] = randomBasis();
      mesh.userData = {
        type: 'poem', ci: ci, pi: pi, color: col, baseScale: 0.9 + Math.random() * 0.5,
        center: center, R: R, u: u, v: v,
        phase: Math.random() * Math.PI * 2, speed: (0.12 + Math.random() * 0.18) * (Math.random() < .5 ? 1 : -1),
        rhyme: poem.rhyme, title: poem.title
      };
      mesh.scale.setScalar(mesh.userData.baseScale);
      scene.add(mesh);
      nodeMeshes.push(mesh);
    });
  });
}

function buildRhymeBar() {
  const counts = {};
  nodeMeshes.forEach(m => { const r = m.userData.rhyme || '—'; counts[r] = (counts[r] || 0) + 1; });
  const sorted = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  const bar = document.getElementById('rhymebar');
  bar.innerHTML = '';
  sorted.forEach(letter => {
    if (letter === '—' || letter === '') return;
    const el = document.createElement('div');
    el.className = 'rpill';
    el.innerHTML = '<span>' + letter + '</span><span class="cnt">' + arNum(counts[letter]) + '</span>';
    el.onclick = () => setRhyme(letter, el);
    bar.appendChild(el);
  });
}

function clearRhyme() {
  activeRhyme = null;
  document.querySelectorAll('.rpill.active').forEach(e => e.classList.remove('active'));
  nodeMeshes.forEach(m => {
    m.material.opacity = 1;
    m.material.color.setHex(m.userData.color);
    m.scale.setScalar(m.userData.baseScale);
  });
  if (laser) { scene.remove(laser); laser.geometry.dispose(); laser.material.dispose(); laser = null; }
  laserNodes = [];
}

function setRhyme(letter, el) {
  if (activeRhyme === letter) { clearRhyme(); return; }
  clearRhyme();
  activeRhyme = letter;
  if (el) el.classList.add('active');
  laserNodes = nodeMeshes.filter(m => m.userData.rhyme === letter);
  nodeMeshes.forEach(m => {
    if (m.userData.rhyme === letter) {
      m.material.opacity = 1;
      m.material.color.setHex(0xfff0b8);
      m.scale.setScalar(m.userData.baseScale * 2.0);
    } else {
      m.material.opacity = 0.08;
      m.scale.setScalar(m.userData.baseScale * 0.6);
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(laserNodes.length * 3), 3));
  const mat = new THREE.LineBasicMaterial({ color: 0xffdf70, transparent: true, opacity: 0.9,
    blending: THREE.AdditiveBlending, depthWrite: false });
  laser = new THREE.Line(geo, mat);
  laser.frustumCulled = false;
  scene.add(laser);
  flash('قافية «' + letter + '» — ' + arNum(laserNodes.length) + ' قصيدة متّصلة بالشعاع');
}

function updateLaser() {
  if (!laser || laserNodes.length === 0) return;
  const pos = laser.geometry.attributes.position.array;
  for (let i = 0; i < laserNodes.length; i++) {
    const p = laserNodes[i].position;
    pos[i*3] = p.x; pos[i*3+1] = p.y; pos[i*3+2] = p.z;
  }
  laser.geometry.attributes.position.needsUpdate = true;
  const t = clock.getElapsedTime();
  laser.material.opacity = 0.5 + 0.45 * Math.abs(Math.sin(t * 3));
  const pulse = 1.6 + 0.6 * Math.sin(t * 5);
  laserNodes.forEach(m => m.scale.setScalar(m.userData.baseScale * pulse));
}

let selected = null;
function selectPoem(mesh) {
  selected = mesh;
  const ci = mesh.userData.ci, pi = mesh.userData.pi;
  const chap = diwan.chapters[ci];
  const poem = chap.poems[pi];
  document.getElementById('iTitle').textContent = poem.title;
  document.getElementById('iChapter').textContent = chap.numLabel + ' — ' + chap.title;
  const chips = [];
  if (poem.meter) chips.push(poem.meter);
  if (poem.rhyme) chips.push('القافية: ' + poem.rhyme);
  if (poem.lineCount) chips.push(arNum(poem.lineCount) + ' سطرًا');
  if (poem.abjad != null) chips.push('الجُمّل: ' + arNum(poem.abjad));
  if (poem.fiveSeven) chips.push('البصمة ٥/٧: ' + arNum(poem.fiveSeven.five) + '·' + arNum(poem.fiveSeven.seven) + ' (جذر ' + arNum(poem.fiveSeven.root) + ')');
  document.getElementById('iChips').innerHTML = chips.map(c => '<span class="chip">' + c + '</span>').join('');
  document.getElementById('iRead').onclick = () => {
    if (window.NoumaBridge && window.NoumaBridge.openPoem) window.NoumaBridge.openPoem(ci, pi);
  };
  document.getElementById('info').classList.add('show');
}

function wireHud() {
  document.getElementById('toggleHud').onclick = () => {
    document.querySelectorAll('.hud').forEach(h => {
      if (h.id === 'top') return;
      h.classList.toggle('hidden');
    });
  };
  document.getElementById('recenter').onclick = () => {
    controls.reset();
    camera.position.set(0, 60, 230);
    clearRhyme();
    document.getElementById('info').classList.remove('show');
  };
  document.querySelectorAll('#navbar .nav').forEach(n => {
    n.onclick = () => {
      const act = n.getAttribute('data-act');
      if (window.NoumaBridge && window.NoumaBridge[act === 'inspector' ? 'openInspector'
        : act === 'search' ? 'openSearch' : act === 'favorites' ? 'openFavorites'
        : act === 'stats' ? 'openStats' : 'openAbout']) {
        window.NoumaBridge['open' + act.charAt(0).toUpperCase() + act.slice(1)]();
      }
    };
  });
}

let hintTimer = null;
function flash(msg) {
  const h = document.getElementById('hint');
  h.textContent = msg;
  h.style.opacity = '1';
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => { h.style.opacity = '0'; }, 2600);
}

const _tmp = new THREE.Vector3();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  for (let i = 0; i < nodeMeshes.length; i++) {
    const d = nodeMeshes[i].userData;
    const a = d.phase + t * d.speed;
    const ca = Math.cos(a) * d.R, sa = Math.sin(a) * d.R;
    _tmp.copy(d.center);
    _tmp.x += d.u.x * ca + d.v.x * sa;
    _tmp.y += d.u.y * ca + d.v.y * sa;
    _tmp.z += d.u.z * ca + d.v.z * sa;
    nodeMeshes[i].position.copy(_tmp);
  }
  updateLaser();
  controls.update();
  renderer.render(scene, camera);
}

let downX = 0, downY = 0, downT = 0;
function onDown(e) {
  const p = e.touches ? e.touches[0] : e;
  downX = p.clientX; downY = p.clientY; downT = Date.now();
}
function onUp(e) {
  const p = e.changedTouches ? e.changedTouches[0] : e;
  const dx = Math.abs(p.clientX - downX), dy = Math.abs(p.clientY - downY);
  const dt = Date.now() - downT;
  document.getElementById('hint').style.opacity = '0';
  if (dx > 10 || dy > 10 || dt > 450) return; // a drag, not a tap
  pointer.x = (p.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(p.clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(nodeMeshes, false);
  if (hits.length > 0) {
    selectPoem(hits[0].object);
  } else {
    document.getElementById('info').classList.remove('show');
  }
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function boot() {
  try {
    diwan = getData();
    initScene();
    if (!diwan || !diwan.chapters) {
      document.getElementById('loader').innerHTML =
        '<div style="color:#e0668b;text-align:center;padding:24px">تعذّر تحميل بيانات الديوان</div>';
      return;
    }
    buildDiwan();
    buildRhymeBar();
    wireHud();
    document.getElementById('sub').textContent =
      'ديوان نوما — ' + arNum(diwan.chapters.length) + ' فصولٍ · ' + arNum(nodeMeshes.length) + ' قصيدة';
    const el = renderer.domElement;
    el.addEventListener('pointerdown', onDown, { passive: true });
    el.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('resize', onResize);
    document.getElementById('loader').style.display = 'none';
    setTimeout(() => { document.getElementById('hint').style.opacity = '0'; }, 6000);
    animate();
  } catch (err) {
    document.getElementById('loader').innerHTML =
      '<div style="color:#e0668b;text-align:center;padding:24px">خطأ: ' + (err && err.message ? err.message : err) + '</div>';
  }
}

boot();
